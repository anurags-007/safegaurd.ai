# ScamGuard AI

Production-ready prototype for detecting scam messages, phishing links, and fraud phone numbers.

## Prerequisites
- Python 3.10+
- Node 18+
- MongoDB

## Setup

### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. `cp .env.example .env` (Update MONGO_URI if needed)
4. Train model: `python model/train.py`
5. Start server: `python app.py`

### Frontend
1. `cd frontend`
2. `npm install`
3. Start dev server: `npm start`

## API Test
```bash
curl -X POST http://localhost:5000/api/scan \
     -H "Content-Type: application/json" \
     -d '{"content":"Your account is blocked","type":"message"}'
```
# safegaurd.ai
