# 🩺 Diabetes Predictor

A full-stack ML web app that predicts diabetes risk using a Gradient Boosting classifier trained on the Pima Indians Diabetes dataset.

**Stack:** FastAPI · scikit-learn · React · Vite · Deployed on Railway (API) + Vercel (Frontend)

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Python 3.10+
- Node.js 18+
- VS Code (recommended)

---

### Step 1 — Clone & open in VS Code

```bash
cd diabetes-predictor
code .
```

---

### Step 2 — Backend Setup

Open a terminal in VS Code (`Ctrl+`` ` or Terminal → New Terminal):

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

---

### Step 3 — Train the Model

```bash
# Still inside backend/ with venv active
python app/train.py
```

You should see the classification report and:
```
Model saved to .../backend/models/model.pkl
```

---

### Step 4 — Run the API

```bash
uvicorn app.main:app --reload --port 8000
```

Visit http://localhost:8000/docs to see the interactive Swagger UI.

Test the endpoint:
```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"pregnancies":3,"glucose":120,"blood_pressure":70,"skin_thickness":20,"insulin":85,"bmi":28.5,"diabetes_pedigree_function":0.45,"age":33}'
```

---

### Step 5 — Frontend Setup

Open a **second terminal** in VS Code:

```bash
cd frontend

# Copy env file
cp .env.example .env
# .env already points to http://localhost:8000 — no changes needed

# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit http://localhost:5174 — the app is live!

---

## 📁 Project Structure

```
diabetes-predictor/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py        # FastAPI routes
│   │   ├── model.py       # Model loading + inference
│   │   ├── schemas.py     # Pydantic I/O schemas
│   │   └── train.py       # Training script (with zero-imputation)
│   ├── data/
│   │   └── diabetes.csv   # Dataset (768 rows, 8 features)
│   ├── models/
│   │   └── model.pkl      # Saved after training
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── api/predict.js
│   │   └── components/
│   │       ├── PredictionForm.jsx
│   │       └── ResultCard.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
└── .gitignore
```

---

## ☁️ Deployment

### Backend → Railway

1. Push the `backend/` folder to a GitHub repo
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Set the **Start Command**:
   ```
   uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```
4. Before deploying, run training locally to generate `model.pkl`, then commit it
5. Copy the Railway public URL (e.g. `https://your-app.up.railway.app`)

### Frontend → Vercel

1. Push the `frontend/` folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Framework Preset: **Vite**
4. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: `https://your-app.up.railway.app`
5. Deploy ✅

---

## 🤖 Model Details

| Property | Value |
|---|---|
| Algorithm | Gradient Boosting Classifier |
| Features | 8 (Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age) |
| Dataset | Pima Indians Diabetes (768 samples) |
| Preprocessing | Zero-value imputation with median + StandardScaler |
| Train/Test Split | 80/20 stratified |
| Output | Binary (0=no diabetes, 1=diabetes) + probability |

---

## ⚠️ Disclaimer

This project is for educational/portfolio purposes only. It is **not** a medical diagnostic tool and should not be used for clinical decision-making.
