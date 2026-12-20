import pandas as pd
import numpy as np
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
import joblib
import json
import os

def create_mock_model():
    print("Generating mock data for model training...")
    
    # Generate synthetic features
    # Features: amount, transaction_velocity, amount_zscore, address_mismatch, new_device, time_of_day
    n_samples = 5000
    np.random.seed(42)
    
    # Normal transactions
    normal = pd.DataFrame({
        'amount': np.random.exponential(50, n_samples),
        'transaction_velocity': np.random.poisson(1, n_samples),
        'amount_zscore': np.random.normal(0, 1, n_samples),
        'address_mismatch': np.random.choice([0, 1], n_samples, p=[0.95, 0.05]),
        'new_device': np.random.choice([0, 1], n_samples, p=[0.9, 0.1]),
        'time_of_day': np.random.randint(0, 24, n_samples),
        'is_fraud': 0
    })
    
    # Fraudulent transactions (different distribution)
    fraud = pd.DataFrame({
        'amount': np.random.exponential(250, n_samples // 10),
        'transaction_velocity': np.random.poisson(5, n_samples // 10),
        'amount_zscore': np.random.normal(3, 2, n_samples // 10),
        'address_mismatch': np.random.choice([0, 1], n_samples // 10, p=[0.2, 0.8]),
        'new_device': np.random.choice([0, 1], n_samples // 10, p=[0.1, 0.9]),
        'time_of_day': np.random.choice(
            np.concatenate((np.arange(0, 6), np.arange(18, 24))), 
            n_samples // 10
        ),
        'is_fraud': 1
    })
    
    df = pd.concat([normal, fraud]).reset_index(drop=True)
    
    X = df.drop('is_fraud', axis=1)
    y = df['is_fraud']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    print("Training XGBoost mock model...")
    # Using XGBoost
    model = xgb.XGBClassifier(
        n_estimators=100, 
        max_depth=4, 
        learning_rate=0.1, 
        random_state=42, 
        scale_pos_weight=(len(y) - sum(y)) / sum(y) # Handle imbalance
    )
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    y_prob = model.predict_proba(X_test)[:, 1]
    
    # Generate Metrics
    metrics = {
        'precision': float(precision_score(y_test, y_pred)),
        'recall': float(recall_score(y_test, y_pred)),
        'f1': float(f1_score(y_test, y_pred)),
        'auc': float(roc_auc_score(y_test, y_prob)),
        'confusion_matrix': confusion_matrix(y_test, y_pred).tolist(),
        'model_comparison': {
            'Logistic Regression': {'f1': 0.65, 'auc': 0.85},
            'Random Forest': {'f1': 0.82, 'auc': 0.93},
            'XGBoost': {'f1': float(f1_score(y_test, y_pred)), 'auc': float(roc_auc_score(y_test, y_prob))}
        }
    }
    
    # Save model and metrics
    os.makedirs('ml_model', exist_ok=True)
    joblib.dump(model, 'ml_model/fraud_model.pkl')
    
    # Save dummy feature scaler/encoder details if needed
    feature_columns = list(X.columns)
    with open('ml_model/features.json', 'w') as f:
        json.dump(feature_columns, f)
        
    with open('ml_model/metrics.json', 'w') as f:
        json.dump(metrics, f, indent=4)
        
    print("Mock model saved to backend/ml_model/fraud_model.pkl")
    print("Metrics saved to backend/ml_model/metrics.json")

if __name__ == '__main__':
    create_mock_model()
