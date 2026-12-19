import requests
import pandas as pd
import time

BASE_URL = "https://api.jolpi.ca/ergast/f1"
SEASONS = range(2018, 2026)
LIMIT = 100

all_results = []

def get_data(url, params):
    for attempt in range(6):
        try:
            response = requests.get(
                url,
                params=params,
                headers={"User-Agent": "FORMULA-X/1.0"},
                timeout=45
            )

            if response.status_code == 429:
                wait_time = 30 * (attempt + 1)
                print(f"Rate limit reached. Waiting {wait_time} seconds...")
                time.sleep(wait_time)
                continue

            response.raise_for_status()
            return response.json()

        except requests.RequestException as error:
            wait_time = 10 * (attempt + 1)
            print(f"Request failed: {error}")
            print(f"Retrying in {wait_time} seconds...")
            time.sleep(wait_time)

    raise Exception("API failed after multiple retries.")

for year in SEASONS:
    print(f"\nDownloading {year} season...")

    offset = 0
    season_count = 0

    while True:
        url = f"{BASE_URL}/{year}/results.json"

        data = get_data(
            url,
            {"limit": LIMIT, "offset": offset}
        )["MRData"]

        races = data["RaceTable"]["Races"]
        total = int(data["total"])
        actual_limit = int(data["limit"])

        for race in races:
            for result in race.get("Results", []):
                all_results.append({
                    "season": int(race["season"]),
                    "round": int(race["round"]),
                    "race_name": race["raceName"],
                    "circuit": race["Circuit"]["circuitName"],
                    "country": race["Circuit"]["Location"]["country"],
                    "date": race["date"],
                    "driver_id": result["Driver"]["driverId"],
                    "driver_name": (
                        result["Driver"]["givenName"]
                        + " "
                        + result["Driver"]["familyName"]
                    ),
                    "constructor": result["Constructor"]["name"],
                    "grid_position": result["grid"],
                    "finish_position": result.get("position"),
                    "points": result["points"],
                    "laps": result["laps"],
                    "status": result["status"]
                })

                season_count += 1

        print(f"Progress: {min(offset + actual_limit, total)}/{total}")

        offset += actual_limit

        if offset >= total:
            break

        time.sleep(2)

    print(f"Completed {year}: {season_count} records")

    # Save progress after every completed season
    df = pd.DataFrame(all_results)
    df.to_csv("ml-engine/data/f1_race_results.csv", index=False)

    print("Progress saved successfully.")

print("\n========== FORMULA X DATA COLLECTION COMPLETE ==========")
print("Total records:", len(all_results))
print("Saved to: ml-engine/data/f1_race_results.csv")