import sys
import json
import joblib
import pandas as pd

from pathlib import Path

# Project root directory
BASE_DIR = Path(__file__).resolve().parents[2]

# Model path
MODEL_PATH = BASE_DIR / "ml-engine" / "models" / "finish_position_model.joblib"


def validate_input(data):

    required_fields = [
        "season",
        "round",
        "grid_position",
        "driver_id",
        "constructor",
        "circuit",
        "country"
    ]

    # Check missing fields
    for field in required_fields:
        if field not in data:
            raise ValueError(f"Missing required field: {field}")

    # Validate numeric fields
    try:
        season = int(data["season"])
        round_number = int(data["round"])
        grid_position = int(data["grid_position"])
    except (ValueError, TypeError):
        raise ValueError("Season, round and grid position must be valid numbers.")

    if season < 1950:
        raise ValueError("Invalid season.")

    if round_number < 1:
        raise ValueError("Round must be greater than zero.")

    if grid_position < 1:
        raise ValueError("Grid position must be greater than zero.")

    # Validate text fields
    text_fields = [
        "driver_id",
        "constructor",
        "circuit",
        "country"
    ]

    for field in text_fields:
        if not isinstance(data[field], str) or not data[field].strip():
            raise ValueError(f"{field} cannot be empty.")

    return {
        "season": season,
        "round": round_number,
        "grid_position": grid_position,
        "driver_id": data["driver_id"].strip(),
        "constructor": data["constructor"].strip(),
        "circuit": data["circuit"].strip(),
        "country": data["country"].strip()
    }


def generate_prediction(input_data):

    # Check model availability
    if not MODEL_PATH.exists():
        raise FileNotFoundError("Trained ML model not found. Train the model first.")

    # Load trained model
    model = joblib.load(MODEL_PATH)

    # Validate input
    validated_data = validate_input(input_data)

    # Convert input into DataFrame
    df = pd.DataFrame([validated_data])

    # Generate prediction
    prediction = float(model.predict(df)[0])

    if not pd.notna(prediction):
        raise ValueError("Model generated an invalid prediction.")

    # Return result
    return {
        "success": True,
        "predicted_position": round(prediction, 2),
        "predicted_position_raw": prediction,
        "model": "Random Forest Regressor"
    }


if __name__ == "__main__":

    try:
        input_data = json.loads(sys.stdin.read())

        result = generate_prediction(input_data)

        print(json.dumps(result))

    except Exception as error:

        print(json.dumps({
            "success": False,
            "error": str(error)
        }))

        sys.exit(1)