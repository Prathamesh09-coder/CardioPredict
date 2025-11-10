import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function ResultCard({ result, type, confidence }) {
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Detect prediction status
  useEffect(() => {
  if (!result) {
    setLoading(false);
    setShowResult(false);
    return;
  }

  if (result === "Analyzing...") {
    setLoading(true);
    setShowResult(false);
  } else {
    setLoading(false);
    setShowResult(true);
  }
}, [result]);

  // ❤️ Heartbeat Loading Animation
  if (loading) {
    return (
      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-10 shadow-xl border border-white/30 flex flex-col items-center justify-center transition-all duration-500">
        <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
          <svg
            className="w-12 h-12 text-pink-500 animate-beat"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6.5 3.5 5 5.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5 18.5 5 20 6.5 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 opacity-30 animate-pulse-scale"></div>
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Analyzing your health data...
        </h3>
        <p className="text-sm text-gray-500 text-center">
          Our AI model is processing your inputs to assess your heart health.
        </p>
      </div>
    );
  }

  // 💬 Default placeholder before results
  if (!showResult) {
    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-inner border border-gray-200 flex flex-col items-center justify-center text-center transition-all duration-500">
        <svg
          className="w-16 h-16 text-indigo-400 mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-700">
          Your result will appear here 💖
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Submit your data or upload a report to see your AI-based analysis.
        </p>
      </div>
    );
  }

  // ✅ Final Results
  const isPositive = result === 1 || result === "1" || type === "High";
  const confidencePercent = Math.round(confidence * 100 || 60);

  const advice = isPositive
    ? [
        "Schedule a full medical checkup with a cardiologist.",
        "Monitor your blood pressure and cholesterol regularly.",
        "Adopt a heart-healthy diet (low salt, more fruits & vegetables).",
        "Exercise moderately — around 30 minutes, 5 times a week.",
        "Avoid smoking and limit alcohol intake.",
      ]
    : [
        "Excellent! Your heart health risk appears low.",
        "Maintain a balanced diet and regular physical activity.",
        "Get periodic health checkups every 6–12 months.",
        "Continue managing stress and sleep well for prevention.",
      ];

  // 📄 PDF Report
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Heart Disease Prediction Report", 20, 20);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleString()}`, 20, 35);
    doc.text(`Prediction: ${isPositive ? "High Risk" : "Low Risk"}`, 20, 45);
    doc.text(`AI Confidence: ${confidencePercent}%`, 20, 55);

    autoTable(doc, {
      startY: 65,
      head: [["Health Recommendations"]],
      body: advice.map((a) => [a]),
      theme: "grid",
      headStyles: { fillColor: [79, 70, 229] },
    });

    doc.save("Heart_Prediction_Report.pdf");
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/30 transition-all duration-300 hover:shadow-2xl animate-fadeIn">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">
          {isPositive ? "⚠️ High Risk of Heart Disease" : "💖 Low Risk Detected"}
        </h3>
        <div
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isPositive
              ? "bg-red-100 text-red-600 border border-red-200"
              : "bg-green-100 text-green-700 border border-green-200"
          }`}
        >
          {isPositive ? "Attention Needed" : "Healthy"}
        </div>
      </div>

      <p className="text-sm text-gray-700 mb-3">
        {isPositive
          ? "Our AI model indicates potential heart disease risk. Please take this result seriously and seek a medical consultation."
          : "You currently show low risk indicators. Keep up your healthy habits and continue regular checkups."}
      </p>

      <div className="mt-4">
        <p className="text-sm font-medium text-gray-800 mb-1">
          AI Confidence Score
        </p>
        <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
          <div
            className={`h-full ${
              isPositive
                ? "bg-gradient-to-r from-red-400 to-pink-500"
                : "bg-gradient-to-r from-green-400 to-emerald-500"
            }`}
            style={{ width: `${confidencePercent}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-600 mt-1">{confidencePercent}%</p>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold text-gray-800 mb-2">
          Recommended Actions:
        </h4>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          {advice.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={handleDownloadPDF}
          className="px-8 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all"
        >
          📄 Download Report (PDF)
        </button>
      </div>
    </div>
  );
}

export default ResultCard;







