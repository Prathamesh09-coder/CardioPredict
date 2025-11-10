# Frontend-Backend Connection Guide

## ✅ Connection Status

The frontend and backend are now fully connected and working together!

## 🚀 How to Run Both

### Step 1: Start the Backend

Open a terminal and run:

```powershell
cd backend
.\venv\Scripts\python.exe main.py
```

Or use the run script:
```powershell
cd backend
.\run.ps1
```

**Expected output:**
```
[OK] Models loaded successfully with joblib!
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 2: Start the Frontend

Open a **new terminal** and run:

```powershell
cd frontend
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 3: Test the Connection

1. Open your browser to `http://localhost:5173`
2. Click "Start Prediction" or navigate to the assessment form
3. Fill out the form with test data:
   - Age: 63
   - Sex: Male
   - Chest Pain Type: Typical Angina
   - Resting BP: 145
   - Cholesterol: 233
   - Fasting Blood Sugar: True
   - Resting ECG: Normal
   - Max Heart Rate: 150
   - Exercise-induced Angina: Yes
   - ST Depression: 2.3
   - Slope: Flat
4. Click "Get Prediction"
5. You should see a result with prediction and confidence score

## 🔍 Connection Details

### Backend API Endpoints

- **Health Check**: `http://127.0.0.1:8000/health`
- **Prediction**: `http://127.0.0.1:8000/predict` (POST)
- **API Docs**: `http://127.0.0.1:8000/docs` (Swagger UI)

### Frontend Configuration

The frontend is configured to connect to:
- Default: `http://127.0.0.1:8000`
- Can be overridden with `VITE_API_URL` environment variable

### Data Flow

1. **User fills form** → Frontend collects all form data
2. **Form submission** → Frontend sends POST request to `/predict` with FormData
3. **Backend processing**:
   - Receives form data
   - Encodes features to match model format
   - Scales features using the scaler
   - Makes prediction using the model
   - Returns JSON response
4. **Frontend display** → Shows result with prediction, type, and confidence

## 🐛 Troubleshooting

### Backend Not Connecting

**Symptoms:**
- Frontend shows "Connection Error" message
- Backend status indicator shows red

**Solutions:**
1. Check if backend is running:
   ```powershell
   curl http://127.0.0.1:8000/health
   ```
2. Make sure port 8000 is not in use:
   ```powershell
   netstat -ano | findstr :8000
   ```
3. Restart the backend server

### CORS Errors

If you see CORS errors in the browser console:
- The backend has CORS enabled for all origins
- If issues persist, check the backend `main.py` CORS configuration

### Models Not Loading

**Symptoms:**
- Backend starts but health check shows `model_loaded: false`

**Solutions:**
1. Verify pkl files exist in `backend/` directory:
   - `heart_disease_model.pkl`
   - `scaler.pkl`
2. Check backend logs for loading errors
3. Ensure you're using the venv Python (not system Python)

### Form Submission Errors

**Symptoms:**
- Form submits but shows error message

**Solutions:**
1. Check browser console for detailed error messages
2. Verify all form fields are filled (all are required)
3. Check backend logs for processing errors
4. Test backend directly:
   ```powershell
   cd backend
   .\venv\Scripts\python.exe test_predict.py
   ```

## 📊 Testing the Connection

### Test Backend Directly

```powershell
cd backend
.\venv\Scripts\python.exe test_predict.py
```

### Test from Frontend

1. Open browser DevTools (F12)
2. Go to Network tab
3. Submit the form
4. Look for the `/predict` request
5. Check the response in the Network tab

## ✨ Features

- ✅ Real-time backend status indicator (bottom-right corner)
- ✅ Error handling with user-friendly messages
- ✅ Automatic fallback error messages
- ✅ Form validation
- ✅ Loading states during submission
- ✅ Beautiful result display with confidence scores

## 🔗 API Response Format

```json
{
  "prediction": "High risk of heart disease" | "Low risk of heart disease",
  "type": "negative" | "positive",
  "confidence": 0.6342
}
```

## 📝 Notes

- The backend must be running before the frontend can make predictions
- The backend status indicator updates every 30 seconds
- All form fields are required for submission
- CT scan upload is optional and currently not processed by the model

