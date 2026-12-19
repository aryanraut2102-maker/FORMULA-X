import { useEffect, useState } from "react";

const API_URL = `${import.meta.env.VITE_API_URL}/predictions`;

const initialForm = {
  season: 2025,
  round: 1,
  grid_position: 5,
  driver_id: "max_verstappen",
  constructor: "Red Bull",
  circuit: "Albert Park Grand Prix Circuit",
  country: "Australia",
};

export default function Predictions() {
  const [form, setForm] = useState(initialForm);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");
  const [clearing, setClearing] = useState(false);

  // Evaluation states
  const [actualPositions, setActualPositions] = useState({});
  const [evaluatingId, setEvaluatingId] = useState(null);
  const [evaluationError, setEvaluationError] = useState("");
  const [evaluationSuccess, setEvaluationSuccess] = useState("");
  const [evaluations, setEvaluations] = useState([]);

  // FETCH HISTORY
  const fetchHistory = async () => {
    try {
      setHistoryError("");

      const response = await fetch(`${API_URL}/history`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load history");
      }

      setHistory(result.data || []);
    } catch (err) {
      setHistoryError(err.message);
    } finally {
      setHistoryLoading(false);
    }
  };

  // FETCH EVALUATIONS
  const fetchEvaluations = async () => {
    try {
      const response = await fetch(`${API_URL}/evaluations`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load evaluations");
      }

      setEvaluations(
        result.evaluations ||
        result.data ||
        []
      );
    } catch (err) {
      setEvaluationError(err.message);
    }
  };

  useEffect(() => {
    fetchHistory();
    fetchEvaluations();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPrediction(null);
    setError("");
  };

  // GENERATE PREDICTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setPrediction(null);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          season: Number(form.season),
          round: Number(form.round),
          grid_position: Number(form.grid_position),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || data.error || "Prediction failed."
        );
      }

      setPrediction(data);

      await fetchHistory();
      await fetchEvaluations();

    } catch (err) {
      setError(
        err.message || "Unable to connect to FORMULA X ML Engine."
      );
    } finally {
      setLoading(false);
    }
  };

  // EVALUATE PREDICTION
  const handleEvaluate = async (item) => {
    const actualPosition = Number(actualPositions[item.id]);

    if (!Number.isInteger(actualPosition) || actualPosition < 1) {
      setEvaluationError("Enter a valid actual finishing position.");
      return;
    }

    setEvaluatingId(item.id);
    setEvaluationError("");
    setEvaluationSuccess("");

    try {
      const response = await fetch(
        `${API_URL}/${encodeURIComponent(item.id)}/evaluate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            actual_position: actualPosition,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to evaluate prediction."
        );
      }

      setEvaluationSuccess(
        "Prediction successfully evaluated!"
      );

      await fetchHistory();
      await fetchEvaluations();

    } catch (err) {
      setEvaluationError(err.message);
    } finally {
      setEvaluatingId(null);
    }
  };

  // CLEAR HISTORY
  const clearHistory = async () => {
    if (history.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all prediction history?"
    );

    if (!confirmed) return;

    try {
      setClearing(true);

      const response = await fetch(`${API_URL}/history`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to clear history");
      }

      setHistory([]);
      setEvaluations([]);
      setEvaluationSuccess("");
      setEvaluationError("");
      setHistoryError("");

    } catch (err) {
      setHistoryError(err.message);
    } finally {
      setClearing(false);
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleString();
  };

  // CHECK EVALUATION
  const getEvaluation = (item) => {
    return item.evaluation || null;
  };

  const evaluatedCount = history.filter(
    (item) => getEvaluation(item)
  ).length;

  const averageError =
    evaluatedCount > 0
      ? (
          history
            .filter((item) => getEvaluation(item))
            .reduce(
              (sum, item) =>
                sum + Number(item.evaluation.absolute_error || 0),
              0
            ) / evaluatedCount
        ).toFixed(2)
      : "N/A";

  const styles = {
    page: {
      minHeight: "100vh",
      background:
        "radial-gradient(circle at 50% 0%, #102c3e 0%, #080d18 45%, #050811 100%)",
      color: "#ffffff",
      padding: "110px 5% 60px",
      fontFamily: "Arial, sans-serif",
    },

    container: {
      maxWidth: "1200px",
      margin: "0 auto",
    },

    heading: {
      fontSize: "clamp(32px, 5vw, 55px)",
      fontWeight: 900,
      letterSpacing: "2px",
      marginBottom: "10px",
    },

    accent: {
      color: "#00eaff",
    },

    subtitle: {
      color: "#9aaabb",
      marginBottom: "40px",
      lineHeight: 1.7,
    },

    panel: {
      background: "rgba(15, 25, 42, 0.88)",
      border: "1px solid rgba(0, 234, 255, 0.2)",
      borderRadius: "18px",
      padding: "30px",
      boxShadow: "0 15px 50px rgba(0,0,0,0.3)",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "22px",
    },

    label: {
      display: "block",
      color: "#b9c8d8",
      fontSize: "12px",
      fontWeight: 700,
      letterSpacing: "1px",
      marginBottom: "9px",
    },

    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "14px",
      borderRadius: "9px",
      border: "1px solid #263c52",
      background: "#0a1422",
      color: "#ffffff",
      outline: "none",
      fontSize: "14px",
    },

    button: {
      width: "100%",
      marginTop: "28px",
      padding: "16px",
      background: "#00eaff",
      color: "#06111b",
      border: "none",
      borderRadius: "9px",
      fontWeight: 900,
      fontSize: "15px",
      letterSpacing: "1px",
      cursor: "pointer",
    },

    result: {
      marginTop: "30px",
      padding: "28px",
      borderRadius: "15px",
      border: "1px solid rgba(0, 234, 255, 0.4)",
      background: "rgba(0, 234, 255, 0.07)",
      textAlign: "center",
    },

    number: {
      fontSize: "65px",
      fontWeight: 900,
      color: "#00eaff",
      margin: "15px 0",
    },

    error: {
      color: "#ff7373",
      marginTop: "20px",
      padding: "15px",
      background: "rgba(255, 70, 70, 0.08)",
      borderRadius: "8px",
    },

    success: {
      color: "#48e69a",
      marginTop: "18px",
      padding: "14px",
      background: "rgba(72, 230, 154, 0.08)",
      borderRadius: "8px",
    },

    historyGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
      gap: "18px",
      marginBottom: "25px",
    },

    historyCard: {
      background: "#0a1422",
      border: "1px solid rgba(0,234,255,0.18)",
      padding: "22px",
      borderRadius: "12px",
    },

    historyLabel: {
      color: "#8da0b5",
      fontSize: "11px",
      letterSpacing: "1px",
      fontWeight: 700,
    },

    historyValue: {
      color: "#00eaff",
      fontSize: "30px",
      fontWeight: 900,
      marginTop: "12px",
    },

    tableWrapper: {
      width: "100%",
      overflowX: "auto",
      marginTop: "25px",
    },

    table: {
      width: "100%",
      minWidth: "1100px",
      borderCollapse: "collapse",
      textAlign: "left",
    },

    th: {
      padding: "16px 12px",
      color: "#00eaff",
      fontSize: "11px",
      letterSpacing: "1px",
      borderBottom: "1px solid #263c52",
    },

    td: {
      padding: "16px 12px",
      color: "#c3d0df",
      fontSize: "12px",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    },

    position: {
      color: "#00eaff",
      fontSize: "19px",
      fontWeight: 900,
    },

    historyButton: {
      padding: "11px 15px",
      borderRadius: "7px",
      border: "1px solid #00eaff",
      background: "transparent",
      color: "#00eaff",
      fontWeight: 800,
      cursor: "pointer",
      fontSize: "11px",
    },

    deleteButton: {
      padding: "11px 15px",
      borderRadius: "7px",
      border: "1px solid #ff5364",
      background: "rgba(255,83,100,0.08)",
      color: "#ff6574",
      fontWeight: 800,
      cursor: "pointer",
      fontSize: "11px",
    },

    evaluateButton: {
      padding: "10px 13px",
      borderRadius: "7px",
      border: "none",
      background: "#00eaff",
      color: "#06111b",
      fontWeight: 900,
      cursor: "pointer",
      fontSize: "11px",
      whiteSpace: "nowrap",
    },

    footer: {
      color: "#78899c",
      fontSize: "12px",
      textAlign: "center",
      marginTop: "30px",
      lineHeight: 1.7,
    },
  };

  const fields = [
    { name: "season", label: "RACE SEASON", type: "number" },
    { name: "round", label: "RACE ROUND", type: "number" },
    { name: "grid_position", label: "STARTING GRID POSITION", type: "number" },
    { name: "driver_id", label: "DRIVER ID", type: "text" },
    { name: "constructor", label: "CONSTRUCTOR / TEAM", type: "text" },
    { name: "circuit", label: "CIRCUIT NAME", type: "text" },
    { name: "country", label: "COUNTRY", type: "text" },
  ];

  return (
    <main style={styles.page}>
      <div style={styles.container}>

        <p style={{
          color: "#00eaff",
          letterSpacing: "4px",
          fontSize: "11px",
          fontWeight: 800
        }}>
          FORMULA X / ARTIFICIAL INTELLIGENCE
        </p>

        <h1 style={styles.heading}>
          RACE <span style={styles.accent}>PREDICTIONS</span>
        </h1>

        <p style={styles.subtitle}>
          Predict Formula 1 driver finishing positions using our
          Machine Learning powered Random Forest model.
        </p>

        {/* PREDICTION FORM */}

        <section style={styles.panel}>
          <h2 style={{ marginTop: 0, marginBottom: "28px" }}>
            RACE CONFIGURATION
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={styles.grid}>
              {fields.map((field) => (
                <div key={field.name}>
                  <label style={styles.label}>
                    {field.label}
                  </label>

                  <input
                    style={styles.input}
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    required
                    min={field.type === "number" ? 1 : undefined}
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.button,
                opacity: loading ? 0.6 : 1,
              }}
            >
              {loading
                ? "ANALYZING RACE DATA..."
                : "GENERATE ML PREDICTION →"}
            </button>
          </form>

          {error && (
            <div style={styles.error}>
              ERROR: {error}
            </div>
          )}

          {prediction && (
            <div style={styles.result}>
              <p style={{
                color: "#00eaff",
                letterSpacing: "3px",
                fontWeight: 800,
              }}>
                AI PREDICTION GENERATED
              </p>

              <p style={{ color: "#aab9c9" }}>
                PREDICTED FINISHING POSITION
              </p>

              <div style={styles.number}>
                P{prediction.predicted_position}
              </div>

              <h3>
                {form.driver_id.replaceAll("_", " ").toUpperCase()}
              </h3>

              <p style={{ color: "#aab9c9" }}>
                Team: {form.constructor}
              </p>

              <p style={{ color: "#aab9c9" }}>
                Model: {prediction.model}
              </p>

              <p style={{ color: "#00eaff", fontSize: "12px" }}>
                {prediction.history_saved
                  ? "✓ Prediction saved to history"
                  : "Prediction generated"}
              </p>

              <p style={{ color: "#78899c", fontSize: "12px" }}>
                This is an estimated position, not a guaranteed race result.
              </p>
            </div>
          )}
        </section>

        {/* EVALUATION DASHBOARD */}

        <section style={{
          ...styles.panel,
          marginTop: "30px"
        }}>
          <p style={{
            color: "#00eaff",
            fontSize: "10px",
            letterSpacing: "3px",
            fontWeight: 800
          }}>
            ML ENGINE / PERFORMANCE TRACKING
          </p>

          <h2 style={{ marginTop: "8px" }}>
            PREDICTION EVALUATION
          </h2>

          <p style={{
            color: "#8da0b5",
            fontSize: "13px",
            lineHeight: 1.7
          }}>
            Compare your ML predictions with actual race finishing
            positions to measure prediction error.
          </p>

          <div style={styles.historyGrid}>
            <div style={styles.historyCard}>
              <div style={styles.historyLabel}>
                TOTAL EVALUATED
              </div>
              <div style={styles.historyValue}>
                {evaluatedCount}
              </div>
            </div>

            <div style={styles.historyCard}>
              <div style={styles.historyLabel}>
                AVERAGE POSITION ERROR
              </div>
              <div style={styles.historyValue}>
                {averageError}
              </div>
            </div>

            <div style={styles.historyCard}>
              <div style={styles.historyLabel}>
                PENDING EVALUATIONS
              </div>
              <div style={styles.historyValue}>
                {Math.max(history.length - evaluatedCount, 0)}
              </div>
            </div>
          </div>

          {evaluationError && (
            <div style={styles.error}>
              {evaluationError}
            </div>
          )}

          {evaluationSuccess && (
            <div style={styles.success}>
              ✓ {evaluationSuccess}
            </div>
          )}

          <p style={{
            color: "#8294a9",
            fontSize: "12px",
            lineHeight: 1.7
          }}>
            Note: Enter the actual finishing position only after the
            corresponding race has been completed. Evaluation is
            currently based on manually entered race results.
          </p>
        </section>

        {/* PREDICTION HISTORY */}

        <section style={{
          ...styles.panel,
          marginTop: "30px"
        }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            marginBottom: "25px"
          }}>
            <div>
              <p style={{
                color: "#00eaff",
                fontSize: "10px",
                letterSpacing: "3px",
                fontWeight: 800
              }}>
                ML ENGINE / ARCHIVE
              </p>

              <h2 style={{ margin: "8px 0 0" }}>
                PREDICTION HISTORY
              </h2>
            </div>

            <div style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap"
            }}>
              <button
                style={styles.historyButton}
                onClick={() => {
                  fetchHistory();
                  fetchEvaluations();
                }}
                disabled={historyLoading}
              >
                ↻ REFRESH
              </button>

              <button
                style={{
                  ...styles.deleteButton,
                  opacity: history.length === 0 || clearing ? 0.5 : 1
                }}
                onClick={clearHistory}
                disabled={history.length === 0 || clearing}
              >
                {clearing ? "CLEARING..." : "CLEAR HISTORY"}
              </button>
            </div>
          </div>

          <div style={styles.historyGrid}>
            <div style={styles.historyCard}>
              <div style={styles.historyLabel}>
                TOTAL PREDICTIONS
              </div>
              <div style={styles.historyValue}>
                {history.length}
              </div>
            </div>

            <div style={styles.historyCard}>
              <div style={styles.historyLabel}>
                LATEST PREDICTION
              </div>
              <div style={{
                ...styles.historyValue,
                fontSize: "18px"
              }}>
                {history.length > 0
                  ? formatDate(history[0].created_at)
                  : "NO DATA"}
              </div>
            </div>
          </div>

          {historyError && (
            <div style={styles.error}>
              {historyError}
            </div>
          )}

          {historyLoading ? (
            <p style={{
              color: "#00eaff",
              textAlign: "center",
              padding: "30px"
            }}>
              LOADING PREDICTION HISTORY...
            </p>
          ) : history.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "45px 15px",
              background: "#0a1422",
              borderRadius: "12px"
            }}>
              <h3 style={{ color: "#00eaff" }}>
                NO PREDICTIONS YET
              </h3>

              <p style={{
                color: "#8294a9",
                fontSize: "13px"
              }}>
                Generate your first ML prediction to create history.
              </p>
            </div>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>NO.</th>
                    <th style={styles.th}>DRIVER</th>
                    <th style={styles.th}>TEAM</th>
                    <th style={styles.th}>CIRCUIT</th>
                    <th style={styles.th}>GRID</th>
                    <th style={styles.th}>PREDICTED</th>
                    <th style={styles.th}>ACTUAL</th>
                    <th style={styles.th}>ERROR</th>
                    <th style={styles.th}>EVALUATION</th>
                    <th style={styles.th}>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((item, index) => {
                    const input = item.input || {};
                    const result = item.prediction || {};
                    const evaluation = getEvaluation(item);

                    return (
                      <tr key={item.id || index}>
                        <td style={styles.td}>
                          {index + 1}
                        </td>

                        <td style={{
                          ...styles.td,
                          fontWeight: 800,
                          color: "#ffffff"
                        }}>
                          {(input.driver_id || "N/A")
                            .replaceAll("_", " ")
                            .toUpperCase()}
                        </td>

                        <td style={styles.td}>
                          {input.constructor || "N/A"}
                        </td>

                        <td style={styles.td}>
                          {input.circuit || "N/A"}
                        </td>

                        <td style={styles.td}>
                          P{input.grid_position ?? "N/A"}
                        </td>

                        <td style={styles.td}>
                          <span style={styles.position}>
                            P{result.predicted_position ?? "N/A"}
                          </span>
                        </td>

                        <td style={styles.td}>
                          {evaluation
                            ? `P${evaluation.actual_position}`
                            : "Pending"}
                        </td>

                        <td style={styles.td}>
                          {evaluation
                            ? Number(evaluation.absolute_error).toFixed(2)
                            : "—"}
                        </td>

                        <td style={styles.td}>
                          {evaluation ? (
                            <span style={{
                              color: evaluation.exact_match
                                ? "#48e69a"
                                : "#ffbd59",
                              fontWeight: 800
                            }}>
                              {evaluation.exact_match
                                ? "EXACT MATCH"
                                : "EVALUATED"}
                            </span>
                          ) : (
                            <span style={{ color: "#8294a9" }}>
                              NOT EVALUATED
                            </span>
                          )}
                        </td>

                        <td style={styles.td}>
                          {evaluation ? (
                            <span style={{ color: "#48e69a" }}>
                              ✓ DONE
                            </span>
                          ) : (
                            <div style={{
                              display: "flex",
                              gap: "7px",
                              alignItems: "center"
                            }}>
                              <input
                                type="number"
                                min="1"
                                placeholder="Actual P"
                                value={actualPositions[item.id] || ""}
                                onChange={(e) => {
                                  setActualPositions((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value
                                  }));
                                  setEvaluationError("");
                                }}
                                style={{
                                  ...styles.input,
                                  width: "85px",
                                  padding: "9px",
                                  fontSize: "12px"
                                }}
                              />

                              <button
                                style={{
                                  ...styles.evaluateButton,
                                  opacity: evaluatingId === item.id ? 0.5 : 1
                                }}
                                disabled={evaluatingId === item.id}
                                onClick={() => handleEvaluate(item)}
                              >
                                {evaluatingId === item.id
                                  ? "..."
                                  : "EVALUATE"}
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div style={styles.footer}>
          FORMULA X MACHINE LEARNING ENGINE
          <br />
          Powered by Python, Scikit-learn and Random Forest Regressor.
          <br />
          Predictions are experimental estimates based on historical data.
        </div>
      </div>
    </main>
  );
}