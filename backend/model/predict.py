import os
import joblib
import re
import hashlib
import uuid
import numpy as np

# Load model and vectorizer
model_path = os.path.join(os.path.dirname(__file__), 'scam_model.pkl')
tfidf_path = os.path.join(os.path.dirname(__file__), 'tfidf_vectorizer.pkl')

try:
    model = joblib.load(model_path)
    tfidf = joblib.load(tfidf_path)
except Exception as e:
    print(f"Error loading model: {e}")
    model = None
    tfidf = None

def get_content_hash(text):
    return hashlib.sha256(text.encode()).hexdigest()

def score_signal(name, keywords, text, weight, description):
    """Generic signal scorer based on keyword presence."""
    text_lower = text.lower()
    matches = sum(1 for k in keywords if k.lower() in text_lower)
    # Score 0-100 based on density/presence
    score = min(100, matches * 25) if matches > 0 else 0
    return {
        "name": name,
        "score": score,
        "weight": weight,
        "description": description
    }

def analyze_signals(text):
    signals = []
    
    # Signal 1 — Urgency Pressure (20%)
    signals.append(score_signal(
        "Urgency Pressure",
        ['urgent', 'immediately', 'within 24 hours', 'expire', 'suspended', 'block', 'now', 'limited', 'today only', 'do not delay'],
        text, 0.20, "Uses high-pressure language to force quick action."
    ))
    
    # Signal 2 — Authority Impersonation (18%)
    signals.append(score_signal(
        "Authority Impersonation",
        ['CBI', 'RBI', 'SBI', 'HDFC', 'ICICI', 'police', 'court', 'government', 'official', 'department', 'ministry', 'aadhaar', 'income tax'],
        text, 0.18, "Claims to be from a trusted official or financial institution."
    ))
    
    # Signal 3 — Unrealistic Reward (16%)
    signals.append(score_signal(
        "Unrealistic Reward",
        ['won', 'winner', 'prize', 'lottery', 'selected', 'lucky draw', 'congratulations', 'lakh', 'crore', 'bonus', 'cashback', 'earn daily'],
        text, 0.16, "Promises money or prizes that are too good to be true."
    ))
    
    # Signal 4 — Fear / Threat Tactic (16%)
    signals.append(score_signal(
        "Fear / Threat Tactic",
        ['arrest', 'legal action', 'case filed', 'blocked', 'closed', 'penalty', 'criminal', 'permanent', 'banned', 'seized', 'jail'],
        text, 0.16, "Uses threats of legal action or account closure."
    ))
    
    # Signal 5 — Suspicious Payment Request (14%)
    signals.append(score_signal(
        "Suspicious Payment Request",
        ['UPI', 'paytm', 'processing fee', 'pay now', 'transfer', 'deposit', 'gift card', 'bank details', 'IFSC', 'account number'],
        text, 0.14, "Asks for payment via unconventional or direct methods."
    ))
    
    # Signal 6 — Suspicious Domain / URL (14%)
    url_patterns = ['.xyz', '.tk', '-secure-', '-verify-', '-login-', '-bank-', 'bit.ly', 'tinyurl', 'sbi-secure', 'amaz0n']
    url_score = 0
    if re.search(r'http[s]?://', text):
        matches = sum(1 for p in url_patterns if p in text.lower())
        url_score = min(100, matches * 35)
    signals.append({
        "name": "Suspicious Domain / URL",
        "score": url_score,
        "weight": 0.14,
        "description": "Links to untrusted or deceptive web addresses."
    })
    
    # Signal 7 — Isolation Tactic (10%)
    signals.append(score_signal(
        "Isolation Tactic",
        ['do not tell', 'do not share', 'confidential', 'secret', 'do not discuss', 'keep private', 'do not disconnect'],
        text, 0.10, "Attempts to keep the victim from consulting others."
    ))
    
    # Signal 8 — Grammar Anomaly (8%)
    signals.append(score_signal(
        "Grammar Anomaly",
        ['dear customer', 'kindly do the needful', 'revert back', 'valued customer', 'your account has been'],
        text, 0.08, "Uses common scam templates or awkward phrasing."
    ))
    
    return signals

def predict_scam(content, input_type):
    if model is None or tfidf is None:
        raise Exception("Model not loaded. Run train.py first.")
    
    # ML Prediction
    ml_prob = model.predict_proba([content])[0][1] * 100
    
    # Rule-based signals
    signals = analyze_signals(content)
    
    # Weighted Signal Score
    signal_score = sum(s['score'] * s['weight'] for s in signals)
    
    # Final Risk (Blended ML and Rule-based)
    # We give 40% weight to ML and 60% to specific fraud signals for better explainability
    final_risk = (0.4 * ml_prob) + (0.6 * signal_score)
    final_risk = min(100, round(final_risk, 2))
    
    if final_risk >= 65:
        verdict = "HIGH RISK"
    elif final_risk >= 35:
        verdict = "SUSPICIOUS"
    else:
        verdict = "SAFE"
        
    recommendation = "Safe to proceed. Still, be cautious with unknown links."
    if verdict == "HIGH RISK":
        recommendation = "Do NOT click any links or share OTP. Report to 1930 immediately."
    elif verdict == "SUSPICIOUS":
        recommendation = "Exercise caution. Verify the sender through official channels before acting."
        
    return {
        "verdict": verdict,
        "risk_pct": final_risk,
        "signals": signals,
        "recommendation": recommendation,
        "scan_id": str(uuid.uuid4()),
        "content_hash": get_content_hash(content)
    }
