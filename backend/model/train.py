import json
import os
import joblib
import pandas as pd
import numpy as np
import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, f1_score
from sklearn.pipeline import Pipeline

def extract_features(text):
    """Extract custom features for training beyond TF-IDF."""
    text = str(text).lower()
    words = text.split()
    total_words = len(words) if len(words) > 0 else 1
    total_chars = len(text) if len(text) > 0 else 1
    
    # Urgency keywords
    urgency_keywords = ['urgent', 'immediately', 'now', 'today', 'expire', 'suspended', 'block', 'delay']
    urgency_count = sum(1 for w in words if any(k in w for k in urgency_keywords))
    
    # Features
    features = {
        'urgency_score': urgency_count / total_words,
        'url_count': len(re.findall(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\(\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', text)),
        'digit_ratio': sum(c.isdigit() for c in text) / total_chars,
        'caps_ratio': sum(c.isupper() for c in text) / total_chars,
        'has_suspicious_tld': 1 if re.search(r'\.(xyz|tk|ml|online|link|club)', text) else 0
    }
    return features

def train_model():
    data_path = os.path.join(os.path.dirname(__file__), '../data/training_data.json')
    with open(data_path, 'r') as f:
        data = json.load(f)
    
    df = pd.DataFrame(data)
    
    # Split data
    X_train_text, X_test_text, y_train, y_test = train_test_split(
        df['text'], df['label'], test_size=0.2, random_state=42, stratify=df['label']
    )
    
    print("Training Logistic Regression Model...")
    
    # We use a pipeline for simplicity, focusing on text for TF-IDF
    # In predict.py, we'll combine this with manual signal logic
    text_clf = Pipeline([
        ('tfidf', TfidfVectorizer(ngram_range=(1, 2), max_features=5000)),
        ('clf', LogisticRegression(C=1.0, random_state=42))
    ])
    
    text_clf.fit(X_train_text, y_train)
    
    # Evaluate
    y_pred = text_clf.predict(X_test_text)
    f1 = f1_score(y_test, y_pred)
    
    print("\nClassification Report (Logistic Regression):")
    print(classification_report(y_test, y_pred))
    print(f"F1 Score: {f1:.4f}")
    
    # Multinomial NB for comparison
    nb_clf = Pipeline([
        ('tfidf', TfidfVectorizer(ngram_range=(1, 2), max_features=5000)),
        ('clf', MultinomialNB())
    ])
    nb_clf.fit(X_train_text, y_train)
    nb_pred = nb_clf.predict(X_test_text)
    print("\nF1 Score (Naive Bayes):", f1_score(y_test, nb_pred))
    
    # Save the best model (Logistic Regression)
    model_dir = os.path.dirname(__file__)
    joblib.dump(text_clf, os.path.join(model_dir, 'scam_model.pkl'))
    
    # Also save just the vectorizer and clf separately for more control if needed
    joblib.dump(text_clf.named_steps['tfidf'], os.path.join(model_dir, 'tfidf_vectorizer.pkl'))
    
    print(f"\nModel saved to {os.path.join(model_dir, 'scam_model.pkl')}")

if __name__ == "__main__":
    train_model()
