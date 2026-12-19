import pandas as pd

df = pd.read_csv("ml-engine/data/f1_race_results.csv")

print("\nFORMULA X DATASET REPORT")
print("------------------------")

print("Total Records:", len(df))

print("\nRecords per season:")
print(df.groupby("season").size())

print("\nDataset columns:")
print(df.columns.tolist())

print("\nMissing values:")
print(df.isnull().sum())

print("\nFirst 5 records:")
print(df.head())