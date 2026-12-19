import pandas as pd
import joblib
import json

from pathlib import Path
from datetime import datetime

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor

from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

from sklearn.model_selection import GroupKFold, cross_val_score


# ========================================
# PROJECT PATHS
# ========================================

ML_DIR = Path(__file__).resolve().parent

DATA_PATH = ML_DIR / "data" / "f1_race_results.csv"
MODEL_DIR = ML_DIR / "models"

MODEL_PATH = MODEL_DIR / "finish_position_model.joblib"
METRICS_PATH = MODEL_DIR / "model_metrics.json"
IMPORTANCE_PATH = MODEL_DIR / "feature_importance.json"


print("========================================")
print("       FORMULA X ML ENGINE")
print("       MODEL TRAINING SYSTEM")
print("========================================")


# ========================================
# LOAD DATASET
# ========================================

df = pd.read_csv(DATA_PATH)

print("\nOriginal records:", len(df))

# Convert numeric columns
for column in [
    "season",
    "round",
    "finish_position",
    "grid_position"
]:
    df[column] = pd.to_numeric(
        df[column],
        errors="coerce"
    )

# Clean dataset
df = df.dropna(
    subset=[
        "season",
        "round",
        "finish_position",
        "grid_position"
    ]
)

df = df[
    (df["finish_position"] > 0) &
    (df["grid_position"] > 0)
]

df["season"] = df["season"].astype(int)

print("Clean records:", len(df))


# ========================================
# FEATURES AND TARGET
# ========================================

features = [
    "season",
    "round",
    "grid_position",
    "driver_id",
    "constructor",
    "circuit",
    "country"
]

target = "finish_position"

numeric_features = [
    "season",
    "round",
    "grid_position"
]

categorical_features = [
    "driver_id",
    "constructor",
    "circuit",
    "country"
]


# ========================================
# TRAIN-TEST SPLIT
# ========================================

train_data = df[df["season"] < 2025].copy()
test_data = df[df["season"] == 2025].copy()

if train_data.empty or test_data.empty:
    raise ValueError(
        "Training or testing dataset is empty."
    )

X_train = train_data[features]
y_train = train_data[target]

X_test = test_data[features]
y_test = test_data[target]

print("\nTraining records:", len(X_train))
print("Testing records:", len(X_test))

print(
    "Training seasons:",
    sorted(train_data["season"].unique().tolist())
)

print(
    "Testing seasons:",
    sorted(test_data["season"].unique().tolist())
)


# ========================================
# PREPROCESSING
# ========================================

numeric_transformer = Pipeline(steps=[
    (
        "imputer",
        SimpleImputer(strategy="median")
    )
])

categorical_transformer = Pipeline(steps=[
    (
        "imputer",
        SimpleImputer(strategy="most_frequent")
    ),
    (
        "encoder",
        OneHotEncoder(handle_unknown="ignore")
    )
])

preprocessor = ColumnTransformer(
    transformers=[
        (
            "num",
            numeric_transformer,
            numeric_features
        ),
        (
            "cat",
            categorical_transformer,
            categorical_features
        )
    ]
)


# ========================================
# RANDOM FOREST MODEL
# ========================================

model = Pipeline(steps=[
    ("preprocessor", preprocessor),

    (
        "regressor",
        RandomForestRegressor(
            n_estimators=300,
            random_state=42,
            min_samples_leaf=2,
            n_jobs=-1
        )
    )
])


# ========================================
# CROSS VALIDATION
# ========================================

print("\n========================================")
print("       5-FOLD CROSS VALIDATION")
print("========================================")

unique_seasons = train_data["season"].nunique()

if unique_seasons < 2:
    raise ValueError(
        "At least two training seasons are required."
    )

n_splits = min(5, unique_seasons)

cv = GroupKFold(n_splits=n_splits)

cv_scores = cross_val_score(
    model,
    X_train,
    y_train,
    groups=train_data["season"],
    cv=cv,
    scoring="neg_mean_absolute_error",
    n_jobs=1
)

cv_mae_scores = -cv_scores

cv_mae_mean = float(cv_mae_scores.mean())
cv_mae_std = float(cv_mae_scores.std())

print("Cross-validation folds:", n_splits)
print("Fold MAE scores:", cv_mae_scores.round(3))
print("Average CV MAE:", round(cv_mae_mean, 3))
print("CV MAE Standard Deviation:", round(cv_mae_std, 3))


# ========================================
# FINAL MODEL TRAINING
# ========================================

print("\n========================================")
print("       FINAL MODEL TRAINING")
print("========================================")

model.fit(X_train, y_train)

print("Training completed successfully!")


# ========================================
# TEST SET PREDICTIONS
# ========================================

predictions = model.predict(X_test)


# ========================================
# MODEL EVALUATION
# ========================================

mae = mean_absolute_error(
    y_test,
    predictions
)

mse = mean_squared_error(
    y_test,
    predictions
)

rmse = mse ** 0.5

r2 = r2_score(
    y_test,
    predictions
)

print("\n========================================")
print("          MODEL EVALUATION")
print("========================================")

print("MAE:", round(mae, 3))
print("RMSE:", round(rmse, 3))
print("R2 Score:", round(r2, 3))


# ========================================
# FEATURE IMPORTANCE
# ========================================

print("\nCalculating Feature Importance...")

regressor = model.named_steps["regressor"]

importance_values = regressor.feature_importances_

feature_names = (
    model.named_steps["preprocessor"]
    .get_feature_names_out()
)

importance_df = pd.DataFrame({
    "transformed_feature": feature_names,
    "importance": importance_values
})


def get_original_feature(name):

    clean_name = name.split("__", 1)[-1]

    for feature in numeric_features + categorical_features:

        if (
            clean_name == feature or
            clean_name.startswith(feature + "_")
        ):
            return feature

    return clean_name


importance_df["feature"] = (
    importance_df["transformed_feature"]
    .apply(get_original_feature)
)

feature_importance = (
    importance_df
    .groupby("feature", as_index=False)["importance"]
    .sum()
    .sort_values(
        "importance",
        ascending=False
    )
)

feature_importance["importance"] = (
    feature_importance["importance"].round(6)
)


# ========================================
# SAVE MODEL AND RESULTS
# ========================================

MODEL_DIR.mkdir(
    parents=True,
    exist_ok=True
)

joblib.dump(
    model,
    MODEL_PATH
)

feature_importance.to_json(
    IMPORTANCE_PATH,
    orient="records",
    indent=4
)


# ========================================
# PERFORMANCE METRICS JSON
# ========================================

metrics = {

    "model_name": "Random Forest Regressor",

    "project": "FORMULA X",

    "total_records": int(len(df)),

    "training_records": int(len(X_train)),

    "testing_records": int(len(X_test)),

    "training_seasons": (
        f"{train_data['season'].min()}-"
        f"{train_data['season'].max()}"
    ),

    "testing_season": int(test_data["season"].iloc[0]),

    "mean_absolute_error": round(float(mae), 3),

    "root_mean_squared_error": round(float(rmse), 3),

    "r2_score": round(float(r2), 3),

    "cross_validation": {

        "method": "GroupKFold",

        "group": "season",

        "folds": int(n_splits),

        "fold_mae_scores": [
            round(float(score), 3)
            for score in cv_mae_scores
        ],

        "mean_mae": round(cv_mae_mean, 3),

        "std_mae": round(cv_mae_std, 3)
    },

    "n_estimators": 300,

    "status": "Trained Successfully",

    "last_trained": datetime.now().isoformat(
        timespec="seconds"
    )
}


with open(
    METRICS_PATH,
    "w"
) as file:

    json.dump(
        metrics,
        file,
        indent=4
    )


# ========================================
# FINAL OUTPUT
# ========================================

print("\n========================================")
print("          TRAINING SUMMARY")
print("========================================")

print("MAE:", round(mae, 3))
print("RMSE:", round(rmse, 3))
print("R2 Score:", round(r2, 3))

print("\nCROSS VALIDATION")
print("----------------------------------------")

print("Folds:", n_splits)
print("Average CV MAE:", round(cv_mae_mean, 3))
print("CV Standard Deviation:", round(cv_mae_std, 3))

print("\nFEATURE IMPORTANCE")
print("----------------------------------------")

print(
    feature_importance.to_string(index=False)
)

print("\nMODEL FILES SAVED")
print("----------------------------------------")

print("Model:", MODEL_PATH)
print("Metrics:", METRICS_PATH)
print("Feature Importance:", IMPORTANCE_PATH)

print("\nMODEL TRAINED SUCCESSFULLY!")

print("========================================")
