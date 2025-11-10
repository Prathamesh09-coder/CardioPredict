# Quick Start Guide

## 🚀 Start Both Frontend and Backend

### Option 1: Manual Start (Recommended for Development)

**Terminal 1 - Backend:**
```powershell
cd backend
.\venv\Scripts\python.exe main.py
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

### Option 2: Using Scripts

**Backend:**
```powershell
cd backend
.\run.ps1
```

**Frontend:**
```powershell
cd frontend
npm run dev
```

## ✅ Verify Connection

1. Open browser to `http://localhost:5173`
2. Look for the backend status indicator in the bottom-right corner
3. It should show "Backend connected ✓" in green

## 🧪 Test the Form

1. Click "Start Prediction"
2. Fill out the assessment form
3. Click "Get Prediction"
4. You should see results with confidence score

## 📍 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://127.0.0.1:8000
- **API Docs**: http://127.0.0.1:8000/docs
- **Health Check**: http://127.0.0.1:8000/health

## ⚠️ Important Notes

- Backend must be started BEFORE frontend can make predictions
- Use the venv Python for backend (not system Python)
- Port 8000 must be free for backend
- Port 5173 is used by Vite for frontend

