import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from "recharts";

import {
  BrainCircuit,
  RefreshCw,
  TrendingUp,
  Activity,
  Target,
  Database,
  Lightbulb,
  ShieldCheck,
  Gauge
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_API_URL}/feature-importance`;

const COLORS = [
  "#00eaff",
  "#00b8d4",
  "#008da8",
  "#ff4b5c",
  "#d946ef",
  "#8b5cf6",
  "#64748b"
];

const FEATURE_INFO = {
  grid_position: {
    title: "Grid Position",
    description:
      "Starting position of the driver on the race grid. The model uses this feature to learn historical relationships between starting position and finishing position."
  },

  constructor: {
    title: "Constructor",
    description:
      "The team or constructor associated with the driver. Captures historical patterns in finishing positions across different teams."
  },

  round: {
    title: "Race Round",
    description:
      "The championship round number. Helps the model identify historical differences across races within a season."
  },

  driver_id: {
    title: "Driver Identity",
    description:
      "Identifies the driver and allows the model to learn historical finishing-position patterns associated with each driver."
  },

  season: {
    title: "Season",
    description:
      "The championship year. Helps the model account for historical differences across Formula 1 seasons."
  },

  circuit: {
    title: "Circuit",
    description:
      "The race circuit where the event takes place. Captures historical performance patterns across different tracks."
  },

  country: {
    title: "Country",
    description:
      "The country associated with the race event. Represents additional historical context in the dataset."
  }
};

export default function FeatureImportance() {

  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  // ========================================
  // FETCH FEATURE IMPORTANCE
  // ========================================

  const fetchFeatures = async () => {

    try {

      setError("");

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to load feature importance"
        );
      }

      if (!Array.isArray(result.data)) {
        throw new Error("Invalid feature importance data");
      }

      setFeatures(
        [...result.data]
          .filter(item =>
            item.feature &&
            Number.isFinite(Number(item.importance))
          )
          .sort(
            (a, b) =>
              Number(b.importance) - Number(a.importance)
          )
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);
      setRefreshing(false);

    }
  };

  useEffect(() => {
    fetchFeatures();
  }, []);

  const refreshData = () => {
    setRefreshing(true);
    fetchFeatures();
  };

  // ========================================
  // FORMAT DATA
  // ========================================

  const chartData = features.map((item, index) => {

    const importance = Number(item.importance) * 100;

    return {
      originalFeature: item.feature,
      feature: item.feature
        .replaceAll("_", " ")
        .toUpperCase(),
      importance: Number(importance.toFixed(2)),
      color: COLORS[index % COLORS.length]
    };

  });

  const topFeature = chartData[0];

  const totalImportance = chartData.reduce(
    (sum, item) => sum + item.importance,
    0
  );

  // ========================================
  // FEATURE EXPLANATION
  // ========================================

  const getFeatureInfo = (feature) => {

    return FEATURE_INFO[feature] || {
      title: feature.replaceAll("_", " "),
      description:
        "This variable provides additional information used by the trained machine learning model."
    };

  };

  // ========================================
  // STYLES
  // ========================================

  const styles = {

    page: {
      minHeight: "100vh",
      padding: "115px 5% 70px",
      background:
        "radial-gradient(ellipse at top, #172c41, #080e19 55%, #050811)",
      color: "#f4f7fb",
      fontFamily: "Arial, sans-serif"
    },

    container: {
      maxWidth: "1200px",
      margin: "auto"
    },

    eyebrow: {
      color: "#00eaff",
      letterSpacing: "4px",
      fontSize: "11px",
      fontWeight: 800
    },

    heading: {
      fontSize: "clamp(34px, 5vw, 58px)",
      fontWeight: 950,
      margin: "18px 0 12px",
      letterSpacing: "-2px"
    },

    accent: {
      color: "#00eaff"
    },

    subtitle: {
      color: "#91a2b7",
      lineHeight: 1.8,
      maxWidth: "700px",
      fontSize: "14px",
      marginBottom: "35px"
    },

    panel: {
      background: "linear-gradient(145deg, #14253a, #0b1422)",
      border: "1px solid rgba(0,234,255,0.18)",
      borderRadius: "16px",
      padding: "25px",
      marginBottom: "22px"
    },

    button: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      background: "#00d9ef",
      color: "#04101a",
      border: "none",
      borderRadius: "8px",
      padding: "12px 17px",
      fontWeight: 900,
      cursor: "pointer"
    },

    grid: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "18px"
    },

    card: {
      background: "#0b1726",
      border: "1px solid rgba(0,234,255,0.15)",
      borderRadius: "12px",
      padding: "22px",
      minWidth: 0
    },

    label: {
      color: "#8195aa",
      fontSize: "10px",
      letterSpacing: "1.5px",
      fontWeight: 800
    },

    value: {
      color: "#00eaff",
      fontSize: "25px",
      fontWeight: 900,
      marginTop: "12px",
      textTransform: "capitalize"
    },

    featureGrid: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "15px",
      marginTop: "22px"
    },

    featureCard: {
      background: "#0b1726",
      border: "1px solid rgba(0,234,255,0.12)",
      borderRadius: "12px",
      padding: "19px"
    },

    featureDescription: {
      color: "#8497ad",
      fontSize: "12px",
      lineHeight: 1.8,
      marginTop: "10px"
    }

  };

  // ========================================
  // LOADING
  // ========================================

  if (loading) {

    return (
      <main style={styles.page}>
        <div style={styles.container}>
          <h2>Loading Feature Importance...</h2>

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

          <h2>Unable to load feature importance</h2>

          <p style={{ color: "#ff6574" }}>
            {error}
          </p>

          <button
            style={styles.button}
            onClick={refreshData}
          >
            <RefreshCw size={15} />
            RETRY
          </button>

        </div>

      </main>
    );

  }

  // ========================================
  // EMPTY DATA
  // ========================================

  if (features.length === 0) {

    return (
      <main style={styles.page}>

        <div style={styles.container}>

          <h2>No feature importance data found</h2>

          <p style={{ color: "#91a2b7" }}>
            Train the ML model to generate feature importance data.
          </p>

          <button
            style={styles.button}
            onClick={refreshData}
          >
            <RefreshCw size={15} />
            REFRESH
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

        <div style={styles.eyebrow}>
          FORMULA X / MACHINE LEARNING
        </div>

        <h1 style={styles.heading}>
          FEATURE <span style={styles.accent}>IMPORTANCE</span>
        </h1>

        <p style={styles.subtitle}>
          Discover which input variables contribute most to
          the Random Forest model's predictions of Formula 1
          finishing positions.
        </p>

        {/* ACTION BAR */}

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "20px"
        }}>

          <h2 style={{ fontSize: "17px" }}>
            FEATURE ANALYSIS
          </h2>

          <button
            style={styles.button}
            onClick={refreshData}
            disabled={refreshing}
          >
            <RefreshCw size={14} />

            {refreshing
              ? "REFRESHING..."
              : "REFRESH DATA"}
          </button>

        </div>

        {/* OVERVIEW CARDS */}

        <section style={styles.grid}>

          <div style={styles.card}>

            <BrainCircuit color="#00eaff" size={23} />

            <p style={styles.label}>
              TOTAL FEATURES
            </p>

            <div style={styles.value}>
              {features.length}
            </div>

          </div>

          <div style={styles.card}>

            <TrendingUp color="#00eaff" size={23} />

            <p style={styles.label}>
              TOP FEATURE
            </p>

            <div style={{
              ...styles.value,
              fontSize: "19px"
            }}>
              {topFeature?.feature || "N/A"}
            </div>

          </div>

          <div style={styles.card}>

            <Target color="#00eaff" size={23} />

            <p style={styles.label}>
              TOP IMPORTANCE
            </p>

            <div style={styles.value}>
              {topFeature?.importance ?? 0}%
            </div>

          </div>

          <div style={styles.card}>

            <Database color="#00eaff" size={23} />

            <p style={styles.label}>
              TOTAL IMPORTANCE
            </p>

            <div style={styles.value}>
              {totalImportance.toFixed(1)}%
            </div>

          </div>

        </section>

        {/* TOP FEATURE HIGHLIGHT */}

        {topFeature && (

          <section style={{
            ...styles.panel,
            marginTop: "25px",
            borderColor: "rgba(0,234,255,0.4)"
          }}>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px"
            }}>

              <Lightbulb
                size={25}
                color="#00eaff"
              />

              <div>

                <div style={styles.label}>
                  MOST INFLUENTIAL FEATURE
                </div>

                <h2 style={{
                  margin: "8px 0",
                  color: "#00eaff",
                  fontSize: "25px"
                }}>
                  {topFeature.feature}
                </h2>

              </div>

            </div>

            <p style={{
              color: "#91a2b7",
              fontSize: "13px",
              lineHeight: 1.8
            }}>
              {getFeatureInfo(topFeature.originalFeature).description}
            </p>

            <div style={{
              marginTop: "18px",
              background: "#1c2c40",
              height: "9px",
              borderRadius: "20px",
              overflow: "hidden"
            }}>

              <div style={{
                width: `${Math.min(topFeature.importance, 100)}%`,
                height: "100%",
                background: "#00eaff",
                borderRadius: "20px"
              }} />

            </div>

            <p style={{
              color: "#00eaff",
              fontWeight: 900,
              fontSize: "13px",
              marginTop: "10px"
            }}>
              {topFeature.importance}% Relative Importance
            </p>

          </section>

        )}

        {/* FEATURE IMPORTANCE CHART */}

        <section style={styles.panel}>

          <h2 style={{ fontSize: "18px" }}>
            FEATURE IMPORTANCE RANKING
          </h2>

          <p style={{
            color: "#8497ad",
            fontSize: "12px",
            marginBottom: "25px",
            lineHeight: 1.7
          }}>
            Relative feature importance calculated from
            the trained Random Forest model.
          </p>

          <ResponsiveContainer
            width="100%"
            height={Math.max(320, chartData.length * 65)}
          >

            <BarChart
              data={chartData}
              layout="vertical"
              margin={{
                top: 10,
                right: 35,
                left: 15,
                bottom: 10
              }}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#26384b"
              />

              <XAxis
                type="number"
                stroke="#8497ad"
                domain={[0, "auto"]}
                tick={{ fontSize: 11 }}
              />

              <YAxis
                type="category"
                dataKey="feature"
                stroke="#a8b8ca"
                width={115}
                tick={{ fontSize: 10 }}
              />

              <Tooltip
                formatter={(value) => [
                  `${value}%`,
                  "Importance"
                ]}
                contentStyle={{
                  background: "#101d2c",
                  border: "1px solid #00eaff",
                  borderRadius: "8px",
                  color: "#fff"
                }}
              />

              <Bar
                dataKey="importance"
                radius={[0, 7, 7, 0]}
                barSize={28}
              >

                {chartData.map((item, index) => (

                  <Cell
                    key={item.feature}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Bar>

            </BarChart>

          </ResponsiveContainer>

        </section>

        {/* FEATURE BREAKDOWN */}

        <section style={styles.panel}>

          <h2 style={{ fontSize: "18px" }}>
            FEATURE BREAKDOWN
          </h2>

          <p style={styles.featureDescription}>
            Individual feature contributions and their
            descriptions based on the trained model.
          </p>

          <div style={{
            display: "grid",
            gap: "19px",
            marginTop: "25px"
          }}>

            {chartData.map((item, index) => {

              const info = getFeatureInfo(
                item.originalFeature
              );

              return (

                <div key={item.feature}>

                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    marginBottom: "8px",
                    fontSize: "12px",
                    flexWrap: "wrap"
                  }}>

                    <span style={{
                      fontWeight: 700
                    }}>
                      {index + 1}. {item.feature}
                    </span>

                    <span style={{
                      color: "#00eaff",
                      fontWeight: 800
                    }}>
                      {item.importance}%
                    </span>

                  </div>

                  <div style={{
                    height: "7px",
                    background: "#1c2c40",
                    borderRadius: "20px",
                    overflow: "hidden"
                  }}>

                    <div style={{
                      width: `${Math.min(item.importance, 100)}%`,
                      height: "100%",
                      background: item.color,
                      borderRadius: "20px"
                    }} />

                  </div>

                  <p style={styles.featureDescription}>
                    {info.description}
                  </p>

                </div>

              );

            })}

          </div>

        </section>

        {/* MODEL INSIGHTS */}

        <section style={styles.panel}>

          <h2 style={{
            fontSize: "18px",
            marginBottom: "20px"
          }}>
            <Activity
              size={19}
              color="#00eaff"
              style={{
                verticalAlign: "middle",
                marginRight: "8px"
              }}
            />

            MODEL INSIGHTS
          </h2>

          <div style={styles.featureGrid}>

            <div style={styles.featureCard}>

              <Gauge
                color="#00eaff"
                size={23}
              />

              <h3 style={{
                fontSize: "14px",
                marginTop: "14px"
              }}>
                Starting Grid Influence
              </h3>

              <p style={styles.featureDescription}>
                Grid position is the highest-ranked input
                feature in the current trained model.
              </p>

            </div>

            <div style={styles.featureCard}>

              <BrainCircuit
                color="#00eaff"
                size={23}
              />

              <h3 style={{
                fontSize: "14px",
                marginTop: "14px"
              }}>
                Team and Driver Context
              </h3>

              <p style={styles.featureDescription}>
                Constructor and driver identity contribute
                additional historical information.
              </p>

            </div>

            <div style={styles.featureCard}>

              <ShieldCheck
                color="#00eaff"
                size={23}
              />

              <h3 style={{
                fontSize: "14px",
                marginTop: "14px"
              }}>
                Model Explainability
              </h3>

              <p style={styles.featureDescription}>
                Feature importance helps interpret which
                inputs the Random Forest model relies on.
              </p>

            </div>

          </div>

        </section>

        {/* FOOTER */}

        <p style={{
          textAlign: "center",
          color: "#718398",
          fontSize: "11px",
          lineHeight: 1.8,
          marginTop: "30px"
        }}>

          FORMULA X MACHINE LEARNING ENGINE

          <br />

          Feature importance represents relative contribution
          within this trained model. It does not establish
          causation or guarantee prediction accuracy.

        </p>

      </div>

    </main>

  );

}
