import os
import uuid
from datetime import datetime, timedelta
from pymongo import MongoClient, ASCENDING, DESCENDING
from dotenv import load_dotenv

load_dotenv()

class MongoManager:
    def __init__(self):
        self.uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/scamguard_db")
        try:
            self.client = MongoClient(self.uri, serverSelectionTimeoutMS=2000)
            # Force a call to check if connection is actually possible
            self.client.server_info()
            self.db = self.client.get_database()
            self._setup_indexes()
            print("Connected to MongoDB successfully")
        except Exception as e:
            print(f"MongoDB Connection Error: {e}")
            self.db = None


    def _setup_indexes(self):
        if self.db is None: return
        
        # Scans collection
        self.db.scans.create_index([("scan_id", ASCENDING)], unique=True)
        self.db.scans.create_index([("created_at", DESCENDING)])
        self.db.scans.create_index([("content_hash", ASCENDING)])
        # TTL Index: expire after 90 days
        self.db.scans.create_index([("created_at", ASCENDING)], expireAfterSeconds=90*24*60*60)
        
        # Reports collection
        self.db.reports.create_index([("content_normalized", ASCENDING)], unique=True)
        self.db.reports.create_index([("type", ASCENDING)])
        self.db.reports.create_index([("report_count", DESCENDING)])

        # Phone numbers collection
        self.db.phone_numbers.create_index([("phone_number", ASCENDING)], unique=True)
        self.db.phone_numbers.create_index([("report_count", DESCENDING)])

    def save_scan(self, scan_data):
        if self.db is None: return None
        scan_data['created_at'] = datetime.utcnow()
        self.db.scans.insert_one(scan_data)
        
        # Update global stats
        verdict_key = f"scans_by_verdict.{scan_data['verdict'].lower().replace(' ', '_')}"
        self.db.stats.update_one(
            {"_id": "global"},
            {"$inc": {"total_scans": 1, verdict_key: 1}},
            upsert=True
        )
        return scan_data['scan_id']

    def report_scam(self, report_data):
        if self.db is None: return None
        
        content_norm = report_data['content'].lower().strip()
        now = datetime.utcnow()
        
        result = self.db.reports.update_one(
            {"content_normalized": content_norm},
            {
                "$set": {
                    "type": report_data['type'],
                    "content": report_data['content'],
                    "category": report_data['category'],
                    "description": report_data.get('description', ''),
                    "last_reported": now
                },
                "$inc": {"report_count": 1},
                "$setOnInsert": {
                    "report_id": str(uuid.uuid4()),
                    "first_reported": now
                }
            },
            upsert=True
        )
        
        # Update global stats
        self.db.stats.update_one(
            {"_id": "global"},
            {"$inc": {"total_reports": 1}},
            upsert=True
        )
        
        return True

    def report_phone(self, phone_data):
        if self.db is None: return None
        
        phone_number = phone_data['phone_number'].strip()
        now = datetime.utcnow()
        
        self.db.phone_numbers.update_one(
            {"phone_number": phone_number},
            {
                "$set": {
                    "scam_type": phone_data['scam_type'],
                    "description": phone_data.get('description', ''),
                    "last_reported": now
                },
                "$inc": {"report_count": 1}
            },
            upsert=True
        )
        
        # Update global stats
        self.db.stats.update_one(
            {"_id": "global"},
            {"$inc": {"total_reports": 1}},
            upsert=True
        )
        return True

    def get_phone_report(self, phone_number):
        if self.db is None: return None
        return self.db.phone_numbers.find_one({"phone_number": phone_number})

    def get_stats(self):
        if self.db is None: return {}
        stats = self.db.stats.find_one({"_id": "global"})
        if not stats:
            return {"total_scans": 0, "total_reports": 0, "top_scam_types": []}
        
        # Get top scan types from reports
        top_reports = list(self.db.reports.find().sort("report_count", -1).limit(10))
        stats['top_reports'] = [
            {"content": r['content'], "count": r['report_count'], "type": r['type']} 
            for r in top_reports
        ]
        return stats

db_manager = MongoManager()
