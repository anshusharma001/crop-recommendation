import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, classification_report

df = pd.read_csv("data/Crop_recommendation.csv")
print("Shape:", df.shape)
print("Null values:", df.isnull().sum().sum())
print("Crops:", df["label"].nunique())

FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
X = df[FEATURES]
y = df["label"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

models = {
    "RandomForest": RandomForestClassifier(n_estimators=200, random_state=42),
    "DecisionTree": DecisionTreeClassifier(random_state=42),
    "NaiveBayes": GaussianNB(),
    "KNN": KNeighborsClassifier(),
}

best_name, best_model, best_acc = None, None, 0
for name, model in models.items():
    model.fit(X_train, y_train)
    acc = accuracy_score(y_test, model.predict(X_test))
    print(f"{name}: {acc * 100:.2f}%")
    if acc > best_acc:
        best_name, best_model, best_acc = name, model, acc

print(f"\nBest model: {best_name} ({best_acc * 100:.2f}%)")
print(classification_report(y_test, best_model.predict(X_test)))

joblib.dump(best_model, "models/crop_model.pkl")
print("Model saved: models/crop_model.pkl")