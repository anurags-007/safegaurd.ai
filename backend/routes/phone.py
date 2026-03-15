from flask import Blueprint, request, jsonify
import re
from db.mongo import db_manager

phone_bp = Blueprint('phone', __name__)

def validate_indian_phone(phone):
    # Regex for Indian phone numbers (+91XXXXXXXXXX or 91XXXXXXXXXX or XXXXXXXXXX)
    # But as per requirements, we should ideally expect +91 format or at least validate it.
    pattern = re.compile(r'^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$')
    return bool(pattern.match(phone))

def calculate_risk_score(reports, scam_type):
    if reports == 0:
        return 0, "LOW"
    
    # Base score from reports
    score = min(reports * 10, 100)
    
    # Bonus for high-risk scam types
    high_risk_types = ["OTP Fraud", "Bank Impersonation", "UPI Scam"]
    if any(rt.lower() in scam_type.lower() for rt in high_risk_types):
        score = min(score + 20, 100)
        
    verdict = "LOW"
    if score >= 80:
        verdict = "HIGH"
    elif score >= 40:
        verdict = "MEDIUM"
        
    return score, verdict

@phone_bp.route('/api/phone/check', methods=['POST'])
def check_phone():
    data = request.get_json()
    if not data or 'phone_number' not in data:
        return jsonify({"error": "Phone number is required"}), 400
    
    phone_number = data['phone_number'].strip()
    
    if not validate_indian_phone(phone_number):
        return jsonify({"error": "Invalid Indian phone number format"}), 400
        
    try:
        report = db_manager.get_phone_report(phone_number)
        
        if not report:
            return jsonify({
                "phone_number": phone_number,
                "risk_score": 0,
                "risk_level": "LOW",
                "reports": 0,
                "scam_type": None,
                "description": None,
                "status": "safe"
            })
            
        risk_score, risk_level = calculate_risk_score(report['report_count'], report['scam_type'])
        
        return jsonify({
            "phone_number": phone_number,
            "risk_score": risk_score,
            "risk_level": risk_level,
            "reports": report['report_count'],
            "scam_type": report['scam_type'],
            "description": report.get('description'),
            "last_reported": report['last_reported'].isoformat() if 'last_reported' in report else None,
            "status": "suspicious" if risk_level != "LOW" else "safe"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@phone_bp.route('/api/phone/report', methods=['POST'])
def report_phone():
    data = request.get_json()
    if not data or 'phone_number' not in data or 'scam_type' not in data:
        return jsonify({"error": "Phone number and scam type are required"}), 400
        
    phone_number = data['phone_number'].strip()
    if not validate_indian_phone(phone_number):
        return jsonify({"error": "Invalid Indian phone number format"}), 400
        
    try:
        success = db_manager.report_phone(data)
        if success:
            return jsonify({"success": True}), 201
        return jsonify({"error": "Failed to report"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500
