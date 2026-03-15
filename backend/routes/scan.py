from flask import Blueprint, request, jsonify
from model.predict import predict_scam
from db.mongo import db_manager

scan_bp = Blueprint('scan', __name__)

@scan_bp.route('/api/scan', methods=['POST'])
def scan_content():
    data = request.get_json()
    if not data or 'content' not in data or 'type' not in data:
        return jsonify({"error": "Content and type are required"}), 400
    
    content = data['content']
    input_type = data['type']
    
    # Validation
    if not content.strip():
        return jsonify({"error": "Input cannot be empty"}), 400
    
    if len(content) > 5000:
        return jsonify({"error": "Input too long. Max 5000 characters."}), 400
    
    if input_type not in ['message', 'email', 'url', 'call']:
        return jsonify({"error": "type must be message|email|url|call"}), 400
    
    try:
        # Run analysis
        result = predict_scam(content, input_type)
        
        # Save to DB
        scan_id = db_manager.save_scan({
            "scan_id": result['scan_id'],
            "content_hash": result['content_hash'],
            "input_type": input_type,
            "risk_pct": result['risk_pct'],
            "verdict": result['verdict'],
            "signals": result['signals'],
            "recommendation": result['recommendation']
        })
        
        return jsonify(result)
    
    except Exception as e:
        if "Model not loaded" in str(e):
            return jsonify({"error": "Model not loaded. Run train.py first."}), 503
        return jsonify({"error": str(e)}), 500
