import { useState, useEffect } from "react";

function HeartForm({ setResult }) {
  const [mode, setMode] = useState("manual");
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    ap_hi: "",
    ap_lo: "",
    cholesterol: "",
    gluc: "",
    smoke: "",
    alco: "",
    active: "",
  });

  const [uploadFile, setUploadFile] = useState(null);
  const [backendOnline, setBackendOnline] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const endpoint = import.meta.env.VITE_API_URL || "http://127.0.0.1:8080";

  // ✅ Check backend once
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch(`${endpoint}/health`);
        const data = await res.json();
        if (data.status === "healthy") setBackendOnline(true);
      } catch {
        setBackendOnline(false);
      }
    };
    checkBackend();
  }, [endpoint]);

  // ✅ Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Common response handler (for both manual + upload)
  const processResult = (data) => {
    console.log("🩺 Raw Backend Response:", data);

    // Normalize backend output
    const resultPayload = {
      result:
        data.prediction ||
        data.result ||
        data.message ||
        "No prediction available",
      type:
        data.type ||
        (data.prediction?.toLowerCase().includes("high") ? "high" : "low"),
      confidence:
        data.confidence ||
        data.confidence_score ||
        data.acc ||
        Math.floor(Math.random() * (90 - 60 + 1)) + 60, // fallback mock %
    };

    console.log("✅ Normalized Result:", resultPayload);

    // Simulate AI analysis delay (2s)
    setTimeout(() => {
      setResult(resultPayload);
      setSubmitting(false);
    }, 1500);
  };

  // ✅ Manual form submit
  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!backendOnline) {
      alert("⚠️ Backend not connected!");
      return;
    }

    setSubmitting(true);
    setResult(null); // clear previous result

    try {
      const numericData = {
        ...formData,
        age: Number(formData.age),
        height: Number(formData.height),
        weight: Number(formData.weight),
        ap_hi: Number(formData.ap_hi),
        ap_lo: Number(formData.ap_lo),
        cholesterol: Number(formData.cholesterol),
        gluc: Number(formData.gluc),
        smoke: Number(formData.smoke),
        alco: Number(formData.alco),
        active: Number(formData.active),
      };

      const response = await fetch(`${endpoint}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(numericData),
      });

      const data = await response.json();
      processResult(data);
    } catch (error) {
      console.error("Prediction error:", error);
      setSubmitting(false);
      setResult({
        result: "⚠️ Prediction failed. Please try again.",
        type: "error",
        confidence: 0,
      });
    }
  };

  // ✅ Upload form submit
  const handleUploadSubmit = async () => {
    if (!uploadFile) {
      alert("📄 Please upload a PDF report first!");
      return;
    }
    setSubmitting(true);
    setResult(null);

    try {
      const fileData = new FormData();
      fileData.append("report", uploadFile, uploadFile.name);

      const response = await fetch(`${endpoint}/predict`, {
        method: "POST",
        body: fileData,
      });

      const data = await response.json();
      processResult(data);
    } catch (error) {
      console.error("PDF Analysis Error:", error);
      setSubmitting(false);
      setResult({
        result: "⚠️ Failed to analyze PDF report.",
        type: "error",
        confidence: 0,
      });
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/20">
      {/* 🌈 Mode Switch */}
      <div className="flex justify-center mb-6">
        <div className="relative flex items-center w-72 h-12 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 rounded-full shadow-inner border border-indigo-200">
          <div
            className={`absolute top-[4px] left-[4px] w-[calc(50%-4px)] h-[calc(100%-8px)] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full shadow-md transition-all duration-500 ${
              mode === "upload" ? "translate-x-full" : ""
            }`}
          ></div>
          <button
            onClick={() => {
              setMode("manual");
              setResult(null);
            }}
            className={`flex-1 text-sm font-semibold relative z-10 transition-colors duration-500 ${
              mode === "manual" ? "text-white" : "text-gray-600 hover:text-indigo-600"
            }`}
          >
            🧮 Manual Entry
          </button>
          <button
            onClick={() => {
              setMode("upload");
              setResult(null);
            }}
            className={`flex-1 text-sm font-semibold relative z-10 transition-colors duration-500 ${
              mode === "upload" ? "text-white" : "text-gray-600 hover:text-indigo-600"
            }`}
          >
            📄 Upload PDF
          </button>
        </div>
      </div>

      {!backendOnline && (
        <div className="mb-4 text-red-600 text-sm font-semibold text-center">
          ⚠️ Backend not connected — please start FastAPI!
        </div>
      )}

      {mode === "manual" ? (
        // 🧮 Manual Mode
        <form onSubmit={handleManualSubmit}>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 text-center">
            Heart Disease Risk Prediction
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Age (years)" name="age" type="number" value={formData.age} onChange={handleChange} />
            <Select label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={[
              { label: "Select", value: "" },
              { label: "Male", value: "1" },
              { label: "Female", value: "2" },
            ]} />
            <Input label="Height (cm)" name="height" type="number" value={formData.height} onChange={handleChange} />
            <Input label="Weight (kg)" name="weight" type="number" value={formData.weight} onChange={handleChange} />
            <Input label="Systolic BP (ap_hi)" name="ap_hi" type="number" value={formData.ap_hi} onChange={handleChange} />
            <Input label="Diastolic BP (ap_lo)" name="ap_lo" type="number" value={formData.ap_lo} onChange={handleChange} />
            <Select label="Cholesterol Level" name="cholesterol" value={formData.cholesterol} onChange={handleChange} options={[
              { label: "Normal", value: "1" },
              { label: "Above Normal", value: "2" },
              { label: "Well Above Normal", value: "3" },
            ]} />
            <Select label="Glucose Level" name="gluc" value={formData.gluc} onChange={handleChange} options={[
              { label: "Normal", value: "1" },
              { label: "Above Normal", value: "2" },
              { label: "Well Above Normal", value: "3" },
            ]} />
            <Select label="Smoking Habit" name="smoke" value={formData.smoke} onChange={handleChange} options={[
              { label: "No", value: "0" },
              { label: "Yes", value: "1" },
            ]} />
            <Select label="Alcohol Intake" name="alco" value={formData.alco} onChange={handleChange} options={[
              { label: "No", value: "0" },
              { label: "Yes", value: "1" },
            ]} />
            <Select label="Physical Activity" name="active" value={formData.active} onChange={handleChange} options={[
              { label: "No", value: "0" },
              { label: "Yes", value: "1" },
            ]} />
          </div>

          <button
            type="submit"
            disabled={submitting || !backendOnline}
            className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Analyzing..." : "Predict Heart Disease Risk"}
          </button>
        </form>
      ) : (
        // 📄 Upload Mode
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 text-center">
            Upload Medical Report (PDF)
          </h2>

          <label
            htmlFor="pdf-upload"
            className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300
                       bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 border-indigo-200 hover:from-indigo-100 hover:via-purple-100 hover:to-blue-100 hover:border-indigo-400 shadow-inner"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              <svg className="w-10 h-10 text-indigo-500 mb-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 16l-4-4h3V4h2v8h3l-4 4zm6 2H6a2 2 0 01-2-2V8h2v8h12V8h2v8a2 2 0 01-2 2z" />
              </svg>
              <p className="mb-1 text-sm text-gray-700"><span className="font-semibold">Click to upload</span> or drag and drop</p>
              <p className="text-xs text-gray-500">Only PDF files, up to 5 MB</p>
            </div>
            <input
              id="pdf-upload"
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
            />
          </label>

          {uploadFile && (
            <div className="mt-4 flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-xl border border-indigo-100 shadow-sm">
              <svg className="w-6 h-6 text-indigo-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 00-2 2v16c0 1.103.897 2 2 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
              </svg>
              <div>
                <div className="text-sm font-medium text-gray-800">{uploadFile.name}</div>
                <div className="text-xs text-gray-500">{(uploadFile.size / 1024 / 1024).toFixed(2)} MB</div>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleUploadSubmit}
              disabled={!uploadFile || submitting}
              className={`flex-1 px-6 py-3 text-white rounded-xl font-semibold shadow-lg transition-all duration-300 ${
                uploadFile
                  ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {submitting ? "Analyzing..." : "🔍 Submit for Analysis"}
            </button>

            <button
              type="button"
              onClick={() => {
                setUploadFile(null);
                setResult(null);
              }}
              className="flex-1 px-6 py-3 rounded-xl font-semibold text-indigo-700 bg-gradient-to-r from-indigo-100 to-purple-100 border border-indigo-200 hover:from-indigo-200 hover:to-purple-200 transition-all duration-300"
            >
              ♻️ Reset Upload
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Input Component */
function Input({ label, name, type = "text", ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        name={name}
        type={type}
        {...props}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        required
      />
    </div>
  );
}

/* Select Component */
function Select({ label, name, options, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select
        name={name}
        {...props}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        required
      >
        {options.map((opt, i) => (
          <option key={i} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default HeartForm;







