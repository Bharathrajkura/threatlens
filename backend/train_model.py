import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import joblib

# ------------------------------
# 1. Create Extended Dataset
# ------------------------------

data = {
    "url_length": [20, 75, 60, 15, 90, 25, 110, 30, 95, 40, 85, 22],
    "dots": [1, 3, 2, 1, 4, 1, 5, 1, 4, 2, 3, 1],
    "has_at": [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    "https": [1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    "suspicious_words": [0, 3, 2, 0, 4, 0, 5, 0, 3, 1, 4, 0],
    "hyphen_count": [0, 2, 1, 0, 3, 0, 4, 0, 2, 1, 3, 0],
    "digit_count": [0, 4, 2, 0, 5, 0, 6, 0, 3, 1, 4, 0],
    "label": [0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0]
}

df = pd.DataFrame(data)

X = df.drop("label", axis=1)
y = df["label"]

# ------------------------------
# 2. Train-Test Split
# ------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# ------------------------------
# 3. Train Model
# ------------------------------

model = LogisticRegression()
model.fit(X_train, y_train)

# ------------------------------
# 4. Evaluate Model
# ------------------------------

y_pred = model.predict(X_test)

print("Model Evaluation Metrics")
print("-------------------------")
print("Accuracy:", accuracy_score(y_test, y_pred))
print("\nClassification Report:")
print(classification_report(y_test, y_pred))
print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

# ------------------------------
# 5. Save Model
# ------------------------------

joblib.dump(model, "model.pkl")
print("\nModel trained and saved as model.pkl")
