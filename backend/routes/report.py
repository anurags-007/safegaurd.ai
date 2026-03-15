from flask import Blueprint, request, jsonify
from db.mongo import db_manager

report_bp = Blueprint('report', __name__)

@report_bp.route('/api/report', methods=['POST'])
def report_scam():
    data = request.get_json()
    if not data or 'content' not in data or 'type' not in data or 'category' not in data:
        return jsonify({"error": "Content, type, and category are required"}), 400
    
    if not data['content'].strip():
        return jsonify({"error": "Content cannot be empty"}), 400
        
    try:
        success = db_manager.report_scam(data)
        if success:
            return jsonify({"success": True}), 201
        return jsonify({"error": "Failed to report"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@report_bp.route('/api/stats', methods=['GET'])
def get_stats():
    try:
        stats = db_manager.get_stats()
        return jsonify(stats)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
