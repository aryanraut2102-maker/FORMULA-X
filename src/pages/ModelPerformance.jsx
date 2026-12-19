import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

import {
  Activity,
  Database,
  BrainCircuit,
  Target,
  RefreshCw,
  TrendingUp,
  CheckCircle2,
  Gauge,
  Cpu,
  ChartNoAxesCombined,
  ShieldCheck
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL}/model-metrics`;

export default function ModelPerformance() {

  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  // ========================================
  // FETCH MODEL METRICS
  // ========================================

  const fetchMetrics = async () => {

    try {

      setError("");

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to load model metrics"
        );
      }

      setMetrics(result.data);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);
      setRefreshing(false);

    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  const refreshMetrics = () => {
    setRefreshing(true);
    fetchMetrics();
  };

  // ========================================
  // SAFE METRIC VALUES
  // ========================================

  const number = (value, digits = 3) => {

    const parsed = Number(value);

    return Number.isFinite(parsed)
      ? parsed.toFixed(digits)
      : "N/A";
  };

  const cv = metrics?.cross_validation || {};

  const cvScores = Array.isArray(cv.fold_mae_scores)
    ? cv.fold_mae_scores
    : [];

  // ========================================
  // CHART DATA
  // ========================================

  const chartData = metrics
    ? [
        {
          name: "Training",
          records: metrics.training_records
        },
        {
          name: "Testing",
          records: metrics.testing_records
        }
      ]
    : [];

  const splitData = metrics
    ? [
        {
          name: "Training",
          value: metrics.training_records
        },
        {
          name: "Testing",
          value: metrics.testing_records
        }
      ]
    : [];

  const cvChartData = cvScores.map((score, index) => ({
    name: `Fold ${index + 1}`,
    mae: score
  }));

  const trainingPercentage =
    metrics && metrics.total_records
      ? (
          (metrics.training_records / metrics.total_records) * 100
        ).toFixed(1)
      : "0";

  const testingPercentage =
    metrics && metrics.total_records
      ? (
          (metrics.testing_records / metrics.total_records) * 100
        ).toFixed(1)
      : "0";

  // ========================================
  // PERFORMANCE CARDS
  // ========================================

  const cards = metrics
    ? [
        {
          title: "TOTAL RECORDS",
          value: Number(metrics.total_records).toLocaleString(),
          description: "Valid dataset records",
          icon: Database
        },
        {
          title: "MAE",
          value: number(metrics.mean_absolute_error),
          description: "Mean Absolute Error",
          icon: Target
        },
        {
          title: "RMSE",
          value: number(metrics.root_mean_squared_error),
          description: "Root Mean Squared Error",
          icon: Gauge
        },
        {
          title: "R² SCORE",
          value: number(metrics.r2_score),
          description: "Coefficient of determination",
          icon: TrendingUp
        },
        {
          title: "CV MAE",
          value: number(cv.mean_mae),
          description: "Average cross-validation error",
          icon: ShieldCheck
        },
        {
          title: "ESTIMATORS",
          value: metrics.n_estimators,
          description: "Random Forest decision trees",
          icon: BrainCircuit
        }
      ]
    : [];

  // ========================================
  // STYLES
  // ========================================

  const styles = {

    page: {
      minHeight: "100vh",
      padding: "115px 5% 70px",
      background:
        "radial-gradient(ellipse at 50% 0%, #152b40 0%, #090f1b 42%, #050811 100%)",
      color: "#f4f7fb",
      fontFamily: "Arial, sans-serif"
    },

    container: {
      maxWidth: "1250px",
      margin: "auto"
    },

    topLine: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "30px"
    },

    eyebrow: {
      color: "#00eaff",
      fontSize: "11px",
      letterSpacing: "4px",
      fontWeight: 800
    },

    badge: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "9px 14px",
      background: "rgba(0,234,255,0.08)",
      border: "1px solid rgba(0,234,255,0.25)",
      borderRadius: "30px",
      color: "#00eaff",
      fontSize: "11px",
      fontWeight: 700
    },

    heading: {
      fontSize: "clamp(35px, 5vw, 62px)",
      fontWeight: 950,
      letterSpacing: "-2px",
      margin: "0 0 12px"
    },

    accent: {
      color: "#00eaff"
    },

    subtitle: {
      color: "#91a2b7",
      maxWidth: "700px",
      lineHeight: 1.8,
      fontSize: "14px",
      marginBottom: "35px"
    },

    sectionHeading: {
      fontSize: "17px",
      fontWeight: 800,
      letterSpacing: "1px",
      marginBottom: "20px"
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
      gap: "18px"
    },

    card: {
      background: "linear-gradient(145deg, #15263a, #0c1625)",
      border: "1px solid rgba(0,234,255,0.17)",
      borderRadius: "15px",
      padding: "22px",
      minHeight: "150px",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 12px 30px rgba(0,0,0,0.15)"
    },

    cardIcon: {
      color: "#00eaff",
      marginBottom: "17px"
    },

    cardTitle: {
      color: "#92a5ba",
      fontSize: "10px",
      letterSpacing: "1.5px",
      fontWeight: 800
    },

    cardValue: {
      fontSize: "32px",
      color: "#fff",
      fontWeight: 900,
      margin: "12px 0 7px"
    },

    cardDescription: {
      color: "#8092a8",
      fontSize: "11px"
    },

    panelGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "20px",
      marginTop: "25px"
    },

    panel: {
      padding: "25px",
      background: "linear-gradient(145deg, #132237, #0b1421)",
      border: "1px solid rgba(0,234,255,0.16)",
      borderRadius: "16px",
      minWidth: 0
    },

    panelTitle: {
      fontSize: "16px",
      fontWeight: 800,
      marginBottom: "7px"
    },

    panelSubtitle: {
      color: "#8092a8",
      fontSize: "11px",
      marginBottom: "25px",
      lineHeight: 1.7
    },

    infoGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "14px",
      marginTop: "20px"
    },

    infoBox: {
      background: "#0a1422",
      border: "1px solid rgba(255,255,255,0.06)",
      padding: "19px",
      borderRadius: "10px"
    },

    infoLabel: {
      color: "#8193a9",
      fontSize: "10px",
      letterSpacing: "1px",
      marginBottom: "11px",
      fontWeight: 700
    },

    infoValue: {
      color: "#f4f7fb",
      fontWeight: 800,
      fontSize: "14px",
      overflowWrap: "anywhere"
    },

    refreshButton: {
      display: "flex",
      alignItems: "center",
      gap: "9px",
      background: "#00d9ef",
      color: "#04101a",
      border: "none",
      borderRadius: "8px",
      padding: "12px 17px",
      fontWeight: 900,
      fontSize: "11px",
      letterSpacing: "1px",
      cursor: "pointer"
    },

    footer: {
      textAlign: "center",
      color: "#718398",
      fontSize: "11px",
      lineHeight: 1.8,
      marginTop: "35px"
    },

    legend: {
      display: "flex",
      justifyContent: "space-around",
      flexWrap: "wrap",
      gap: "15px"
    }

  };

  // ========================================
  // LOADING
  // ========================================

  if (loading) {

    return (
      <main style={styles.page}>
        <div style={styles.container}>
          <h2>Loading Model Performance...</h2>

          <p style={{ color: "#00eaff" }}>
            Connecting to FORMULA X ML Engine
          </p>
        </div>
      </main>
    );

  }

  // ========================================
  // ERROR
  // ========================================

  if (error) {

    return (
      <main style={styles.page}>
        <div style={styles.container}>

          <h2>Unable to load model metrics</h2>

          <p style={{ color: "#ff7777" }}>
            {error}
          </p>

          <button
            style={styles.refreshButton}
            onClick={refreshMetrics}
          >
            <RefreshCw size={15} />
            RETRY CONNECTION
          </button>

        </div>
      </main>
    );

  }

  // ========================================
  // MAIN DASHBOARD
  // ========================================

  return (

    <main style={styles.page}>

      <div style={styles.container}>

        {/* HEADER */}

        <div style={styles.topLine}>

          <div style={styles.eyebrow}>
            FORMULA X / ARTIFICIAL INTELLIGENCE
          </div>

          <div style={styles.badge}>
            <CheckCircle2 size={14} />
            MODEL TRAINED SUCCESSFULLY
          </div>

        </div>

        <h1 style={styles.heading}>
          MODEL <span style={styles.accent}>PERFORMANCE</span>
        </h1>

        <p style={styles.subtitle}>
          Explore the evaluation results, training dataset,
          cross-validation performance and machine learning
          configuration of the FORMULA X Formula 1 prediction engine.
        </p>

        {/* PERFORMANCE OVERVIEW */}

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "20px"
        }}>

          <h2 style={styles.sectionHeading}>
            PERFORMANCE OVERVIEW
          </h2>

          <button
            style={styles.refreshButton}
            onClick={refreshMetrics}
            disabled={refreshing}
          >
            <RefreshCw size={14} />
            {refreshing ? "REFRESHING..." : "REFRESH METRICS"}
          </button>

        </div>

        {/* METRIC CARDS */}

        <div style={styles.grid}>

          {cards.map((card) => {

            const Icon = card.icon;

            return (

              <div style={styles.card} key={card.title}>

                <div style={styles.cardIcon}>
                  <Icon size={23} />
                </div>

                <div style={styles.cardTitle}>
                  {card.title}
                </div>

                <div style={styles.cardValue}>
                  {card.value}
                </div>

                <div style={styles.cardDescription}>
                  {card.description}
                </div>

              </div>

            );

          })}

        </div>

        {/* DATASET CHARTS */}

        <div style={styles.panelGrid}>

          <section style={styles.panel}>

            <h2 style={styles.panelTitle}>
              DATASET DISTRIBUTION
            </h2>

            <p style={styles.panelSubtitle}>
              Training and testing record comparison
            </p>

            <ResponsiveContainer width="100%" height={260}>

              <BarChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 5
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#25384c"
                />

                <XAxis
                  dataKey="name"
                  stroke="#9aabba"
                  tick={{ fontSize: 11 }}
                />

                <YAxis
                  stroke="#9aabba"
                  tick={{ fontSize: 11 }}
                />

                <Tooltip
                  contentStyle={{
                    background: "#101d2c",
                    border: "1px solid #00eaff",
                    borderRadius: "8px",
                    color: "#fff"
                  }}
                />

                <Bar
                  dataKey="records"
                  fill="#00eaff"
                  radius={[7, 7, 0, 0]}
                  barSize={65}
                />

              </BarChart>

            </ResponsiveContainer>

          </section>

          <section style={styles.panel}>

            <h2 style={styles.panelTitle}>
              TRAIN / TEST SPLIT
            </h2>

            <p style={styles.panelSubtitle}>
              Proportion of records used in model development
            </p>

            <ResponsiveContainer width="100%" height={200}>

              <PieChart>

                <Pie
                  data={splitData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={82}
                  paddingAngle={5}
                >

                  <Cell fill="#00eaff" />
                  <Cell fill="#ff4b5c" />

                </Pie>

                <Tooltip
                  contentStyle={{
                    background: "#101d2c",
                    border: "1px solid #00eaff",
                    borderRadius: "8px"
                  }}
                />

              </PieChart>

            </ResponsiveContainer>

            <div style={styles.legend}>

              <div>
                <div style={{
                  color: "#00eaff",
                  fontWeight: 900
                }}>
                  {trainingPercentage}%
                </div>

                <div style={{
                  color: "#8fa1b6",
                  fontSize: "11px"
                }}>
                  TRAINING
                </div>
              </div>

              <div>
                <div style={{
                  color: "#ff6574",
                  fontWeight: 900
                }}>
                  {testingPercentage}%
                </div>

                <div style={{
                  color: "#8fa1b6",
                  fontSize: "11px"
                }}>
                  TESTING
                </div>
              </div>

            </div>

          </section>

        </div>

        {/* MODEL EVALUATION */}

        <section style={{
          ...styles.panel,
          marginTop: "22px"
        }}>

          <h2 style={styles.panelTitle}>
            MODEL EVALUATION
          </h2>

          <p style={styles.panelSubtitle}>
            Evaluation on the held-out 2025 testing dataset
          </p>

          <div style={styles.infoGrid}>

            <div style={styles.infoBox}>

              <div style={styles.infoLabel}>
                MEAN ABSOLUTE ERROR
              </div>

              <div style={{
                ...styles.infoValue,
                fontSize: "27px",
                color: "#00eaff"
              }}>
                {number(metrics.mean_absolute_error)}
              </div>

              <p style={{
                color: "#8395a9",
                fontSize: "11px",
                lineHeight: 1.6
              }}>
                Average absolute difference between predicted
                and actual finishing positions.
              </p>

            </div>

            <div style={styles.infoBox}>

              <div style={styles.infoLabel}>
                ROOT MEAN SQUARED ERROR
              </div>

              <div style={{
                ...styles.infoValue,
                fontSize: "27px",
                color: "#00eaff"
              }}>
                {number(metrics.root_mean_squared_error)}
              </div>

              <p style={{
                color: "#8395a9",
                fontSize: "11px",
                lineHeight: 1.6
              }}>
                Measures prediction error while giving larger
                errors more weight.
              </p>

            </div>

            <div style={styles.infoBox}>

              <div style={styles.infoLabel}>
                R² SCORE
              </div>

              <div style={{
                ...styles.infoValue,
                fontSize: "27px",
                color: "#00eaff"
              }}>
                {number(metrics.r2_score)}
              </div>

              <p style={{
                color: "#8395a9",
                fontSize: "11px",
                lineHeight: 1.6
              }}>
                Measures how well the model explains variation
                in finishing positions.
              </p>

            </div>

          </div>

        </section>

        {/* CROSS VALIDATION */}

        <section style={{
          ...styles.panel,
          marginTop: "22px"
        }}>

          <h2 style={styles.panelTitle}>
            <ShieldCheck
              size={18}
              color="#00eaff"
              style={{
                verticalAlign: "middle",
                marginRight: "8px"
              }}
            />
            CROSS-VALIDATION ANALYSIS
          </h2>

          <p style={styles.panelSubtitle}>
            GroupKFold validation grouped by racing season.
            Lower MAE indicates smaller average prediction error.
          </p>

          <div style={styles.infoGrid}>

            <div style={styles.infoBox}>

              <div style={styles.infoLabel}>
                VALIDATION METHOD
              </div>

              <div style={styles.infoValue}>
                {cv.method || "N/A"}
              </div>

            </div>

            <div style={styles.infoBox}>

              <div style={styles.infoLabel}>
                NUMBER OF FOLDS
              </div>

              <div style={styles.infoValue}>
                {cv.folds ?? "N/A"}
              </div>

            </div>

            <div style={styles.infoBox}>

              <div style={styles.infoLabel}>
                AVERAGE CV MAE
              </div>

              <div style={{
                ...styles.infoValue,
                color: "#00eaff",
                fontSize: "24px"
              }}>
                {number(cv.mean_mae)}
              </div>

            </div>

            <div style={styles.infoBox}>

              <div style={styles.infoLabel}>
                CV STANDARD DEVIATION
              </div>

              <div style={{
                ...styles.infoValue,
                color: "#00eaff",
                fontSize: "24px"
              }}>
                {number(cv.std_mae)}
              </div>

            </div>

          </div>

          <div style={{
            marginTop: "30px"
          }}>

            <h3 style={{
              fontSize: "13px",
              marginBottom: "5px"
            }}>
              FOLD-WISE MAE SCORES
            </h3>

            <p style={styles.panelSubtitle}>
              Individual validation errors across each fold
            </p>

            {cvChartData.length > 0 ? (

              <ResponsiveContainer width="100%" height={250}>

                <BarChart
                  data={cvChartData}
                  margin={{
                    top: 10,
                    right: 15,
                    left: -15,
                    bottom: 5
                  }}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#25384c"
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#9aabba"
                  />

                  <YAxis
                    stroke="#9aabba"
                    domain={[0, "auto"]}
                  />

                  <Tooltip
                    contentStyle={{
                      background: "#101d2c",
                      border: "1px solid #00eaff",
                      borderRadius: "8px",
                      color: "#fff"
                    }}
                  />

                  <Bar
                    dataKey="mae"
                    name="Fold MAE"
                    fill="#00eaff"
                    radius={[6, 6, 0, 0]}
                    barSize={45}
                  />

                </BarChart>

              </ResponsiveContainer>

            ) : (

              <p style={{
                color: "#ffb86b",
                fontSize: "12px"
              }}>
                Cross-validation scores are not available in the API response.
              </p>

            )}

          </div>

        </section>

        {/* MODEL CONFIGURATION */}

        <section style={{
          ...styles.panel,
          marginTop: "22px"
        }}>

          <h2 style={styles.panelTitle}>
            <Cpu
              size={18}
              color="#00eaff"
              style={{
                verticalAlign: "middle",
                marginRight: "8px"
              }}
            />
            MACHINE LEARNING CONFIGURATION
          </h2>

          <p style={styles.panelSubtitle}>
            Technical information about the trained model
          </p>

          <div style={styles.infoGrid}>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>ALGORITHM</div>
              <div style={styles.infoValue}>
                {metrics.model_name}
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>TRAINING SEASONS</div>
              <div style={styles.infoValue}>
                {metrics.training_seasons}
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>TEST SEASON</div>
              <div style={styles.infoValue}>
                {metrics.testing_season}
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>ESTIMATORS</div>
              <div style={styles.infoValue}>
                {metrics.n_estimators} Trees
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>TRAINING RECORDS</div>
              <div style={styles.infoValue}>
                {Number(metrics.training_records).toLocaleString()}
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>TESTING RECORDS</div>
              <div style={styles.infoValue}>
                {Number(metrics.testing_records).toLocaleString()}
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>MODEL STATUS</div>
              <div style={{
                ...styles.infoValue,
                color: "#00eaff"
              }}>
                {metrics.status}
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoLabel}>LAST TRAINED</div>
              <div style={styles.infoValue}>
                {new Date(metrics.last_trained).toLocaleString()}
              </div>
            </div>

          </div>

        </section>

        {/* FOOTER */}

        <div style={styles.footer}>

          <Activity
            size={20}
            color="#00eaff"
            style={{
              marginBottom: "10px"
            }}
          />

          <div>
            FORMULA X MACHINE LEARNING ENGINE
          </div>

          <div>
            Model evaluation metrics are generated from the trained dataset.
            R² is not percentage prediction accuracy.
          </div>

        </div>

      </div>

    </main>

  );

}
