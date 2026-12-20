from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt
from bson import ObjectId
import json
import os
from db import mongo

admin_bp = Blueprint('admin', __name__)

def admin_required():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return False
    return True

@admin_bp.route('/dashboard/summary', methods=['GET'])
@jwt_required()
def dashboard_summary():
    if not admin_required():
        return jsonify({"msg": "Admin privileges required"}), 403
        
    # Using MongoDB Aggregation Pipeline
    total_tx = mongo.db.orders.count_documents({})
    flagged_tx = mongo.db.fraud_scores.count_documents({"flagged": True})
    
    fraud_rate = (flagged_tx / total_tx * 100) if total_tx > 0 else 0
    
    amount_pipeline = [
        {"$match": {"flagged": True}},
        {"$group": {"_id": None, "total_amount": {"$sum": "$amount"}}}
    ]
    amount_res = list(mongo.db.fraud_scores.aggregate(amount_pipeline))
    amount_at_risk = amount_res[0]['total_amount'] if amount_res else 0
    
    return jsonify({
        "total_transactions": total_tx,
        "flagged_transactions": flagged_tx,
        "fraud_rate": round(fraud_rate, 2),
        "amount_at_risk": round(amount_at_risk, 2)
    }), 200

@admin_bp.route('/transactions', methods=['GET'])
@jwt_required()
def get_transactions():
    if not admin_required():
        return jsonify({"msg": "Admin privileges required"}), 403
        
    # Aggregation to join orders and fraud_scores
    pipeline = [
        {
            "$lookup": {
                "from": "orders",
                "let": {"order_id": {"$toObjectId": "$order_id"}},
                "pipeline": [
                    {"$match": {"$expr": {"$eq": ["$_id", "$$order_id"]}}}
                ],
                "as": "order_details"
            }
        },
        {"$unwind": {"path": "$order_details", "preserveNullAndEmptyArrays": True}},
        {"$sort": {"created_at": -1}},
        {"$limit": 50} # Recent 50
    ]
    
    results = list(mongo.db.fraud_scores.aggregate(pipeline))
    return jsonify(results), 200

@admin_bp.route('/history', methods=['GET'])
@jwt_required()
def get_history():
    if not admin_required():
        return jsonify({"msg": "Admin privileges required"}), 403
        
    page = int(request.args.get('page', 1))
    limit = int(request.args.get('limit', 10))
    skip = (page - 1) * limit
    
    pipeline = [
        {
            "$lookup": {
                "from": "fraud_scores",
                "let": {"order_id": {"$toString": "$_id"}},
                "pipeline": [
                    {"$match": {"$expr": {"$eq": ["$order_id", "$$order_id"]}}}
                ],
                "as": "fraud_info"
            }
        },
        {"$unwind": {"path": "$fraud_info", "preserveNullAndEmptyArrays": True}},
        {"$sort": {"created_at": -1}},
        {"$skip": skip},
        {"$limit": limit}
    ]
    
    total = mongo.db.orders.count_documents({})
    results = list(mongo.db.orders.aggregate(pipeline))
    
    return jsonify({
        "data": results,
        "total": total,
        "page": page,
        "pages": (total // limit) + (1 if total % limit > 0 else 0)
    }), 200

@admin_bp.route('/analytics', methods=['GET'])
@jwt_required()
def get_analytics():
    if not admin_required():
        return jsonify({"msg": "Admin privileges required"}), 403
        
    # Breakdown by risk level
    risk_pipeline = [
        {"$group": {"_id": "$risk_level", "count": {"$sum": 1}}}
    ]
    risk_breakdown = list(mongo.db.fraud_scores.aggregate(risk_pipeline))
    
    # Breakdown by device (from orders)
    device_pipeline = [
        {"$group": {"_id": "$device_info", "count": {"$sum": 1}}}
    ]
    device_breakdown = list(mongo.db.orders.aggregate(device_pipeline))
    
    return jsonify({
        "risk_breakdown": risk_breakdown,
        "device_breakdown": device_breakdown
    }), 200

@admin_bp.route('/model-performance', methods=['GET'])
@jwt_required()
def get_model_performance():
    if not admin_required():
        return jsonify({"msg": "Admin privileges required"}), 403
        
    try:
        metrics_path = os.path.join(os.path.dirname(__file__), '..', 'ml_model', 'metrics.json')
        with open(metrics_path, 'r') as f:
            metrics = json.load(f)
        return jsonify(metrics), 200
    except Exception as e:
        return jsonify({"msg": "Metrics not available", "error": str(e)}), 500

@admin_bp.route('/transactions/<score_id>/review', methods=['PATCH'])
@jwt_required()
def review_transaction(score_id):
    if not admin_required():
        return jsonify({"msg": "Admin privileges required"}), 403
        
    data = request.get_json()
    decision = data.get('decision') # 'confirmed_fraud' or 'false_positive'
    
    if decision not in ['confirmed_fraud', 'false_positive']:
        return jsonify({"msg": "Invalid decision"}), 400
        
    mongo.db.fraud_scores.update_one(
        {"_id": ObjectId(score_id)},
        {"$set": {
            "reviewed_by_admin": True,
            "admin_decision": decision
        }}
    )
    
    return jsonify({"msg": "Review saved successfully"}), 200
