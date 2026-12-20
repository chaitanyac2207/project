from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
import datetime
from bson import ObjectId
import joblib
import pandas as pd
import numpy as np
import os
from db import mongo

orders_bp = Blueprint('orders', __name__)

# Load model globally if possible, or lazy load
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'ml_model', 'fraud_model.pkl')
try:
    fraud_model = joblib.load(MODEL_PATH)
except:
    fraud_model = None

@orders_bp.route('', methods=['POST'], strict_slashes=False)
@jwt_required()
def create_order():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    items = data.get('items', [])
    amount = sum(item.get('price', 0) * item.get('quantity', 1) for item in items)
    payment_method = data.get('payment_method')
    shipping_address = data.get('shipping_address')
    billing_address = data.get('billing_address')
    device_info = data.get('device_info', 'desktop')
    ip_address = data.get('ip_address', '127.0.0.1')
    
    # 1. Feature Engineering for the Model
    # amount_zscore, transaction_velocity, time_of_day, address_mismatch, new_device
    
    # Address mismatch
    address_mismatch = 1 if shipping_address != billing_address else 0
    
    # Transaction velocity (last 24h)
    yesterday = datetime.datetime.utcnow() - datetime.timedelta(hours=24)
    tx_count = mongo.db.orders.count_documents({"user_id": user_id, "created_at": {"$gte": yesterday}})
    transaction_velocity = tx_count + 1
    
    # Amount z-score (using simple mock for this demo if not enough history)
    user_orders = list(mongo.db.orders.find({"user_id": user_id}))
    if len(user_orders) > 1:
        amounts = [o['amount'] for o in user_orders]
        mean_amt = np.mean(amounts)
        std_amt = np.std(amounts) if np.std(amounts) > 0 else 1
        amount_zscore = (amount - mean_amt) / std_amt
    else:
        amount_zscore = 0.0
        
    # Time of day
    time_of_day = datetime.datetime.utcnow().hour
    
    # New device (mocked logic: if device changed from last order)
    new_device = 0
    if user_orders:
        if user_orders[-1].get('device_info') != device_info:
            new_device = 1
    else:
        new_device = 1 # First order is a new device
        
    # Build feature vector
    features = pd.DataFrame([{
        'amount': amount,
        'transaction_velocity': transaction_velocity,
        'amount_zscore': amount_zscore,
        'address_mismatch': address_mismatch,
        'new_device': new_device,
        'time_of_day': time_of_day
    }])
    
    # 2. Score with Model
    fraud_prob = 0.0
    risk_level = "Low"
    status = "placed"
    
    global fraud_model
    if not fraud_model:
        try:
            fraud_model = joblib.load(MODEL_PATH)
        except Exception as e:
            print(f"Warning: Model not loaded, default scoring applied. {e}")
            
    if fraud_model:
        fraud_prob = float(fraud_model.predict_proba(features)[:, 1][0])
        
        if fraud_prob > 0.8:
            risk_level = "High"
            status = "blocked"
        elif fraud_prob > 0.5:
            risk_level = "Medium"
            status = "under_review"
    
    import uuid
    transaction_id = "TXN-" + str(uuid.uuid4().hex[:8]).upper()

    # 3. Create Order
    order = {
        "user_id": user_id,
        "transaction_id": transaction_id,
        "items": items,
        "amount": amount,
        "payment_method": payment_method,
        "shipping_address": shipping_address,
        "billing_address": billing_address,
        "device_info": device_info,
        "ip_address": ip_address,
        "status": status,
        "created_at": datetime.datetime.utcnow()
    }
    
    order_id = mongo.db.orders.insert_one(order).inserted_id
    
    # 4. Save Fraud Score
    fraud_score = {
        "order_id": str(order_id),
        "transaction_id": transaction_id,
        "user_id": user_id,
        "amount": amount,
        "fraud_probability": fraud_prob,
        "risk_level": risk_level,
        "model_used": "XGBoost_Mock",
        "flagged": risk_level in ["Medium", "High"],
        "reviewed_by_admin": False,
        "admin_decision": None,
        "created_at": datetime.datetime.utcnow()
    }
    mongo.db.fraud_scores.insert_one(fraud_score)
    
    order['_id'] = str(order_id)
    return jsonify({"msg": "Order processed", "order": order, "risk_level": risk_level}), 201

@orders_bp.route('/history', methods=['GET'])
@jwt_required()
def get_order_history():
    user_id = get_jwt_identity()
    
    orders = list(mongo.db.orders.find({"user_id": user_id}).sort("created_at", -1))
    return jsonify(orders), 200
