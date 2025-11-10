import HeartForm from "./components/HeartForm";
import { useState } from "react";
import ResultCard from "./components/ResultCard";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Logos from "./components/Logos";
import Footer from "./components/Footer";
import Disclaimer from "./components/Disclaimer";

function App() {
  const [result, setResult] = useState(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-300 to-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>

      <Navigation onGoToAssessment={() => setShowForm(true)} onGoHome={() => setShowForm(false)} />
      
      {!showForm ? (
        <>
          <Hero onGetStarted={() => setShowForm(true)} />
          <Logos />
          <Features />
          <Disclaimer />
        </>
      ) : (
        <div id="assessment" className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 text-sm font-medium mb-4 shadow-md">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                Medical Assessment
              </div>
              
              <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                Heart Disease Risk Assessment
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Please provide accurate information for the most reliable prediction results.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left: Basic info form only */}
                 <HeartForm setResult={setResult} showUploads={true} />

              {/* Right: Upload panel and results */}
              <div className="space-y-6">
                

                {result && <ResultCard result={result.result} type={result.type} confidence={result.confidence} />}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* About Section - two columns */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">About CardioPredict</h2>
            <p className="text-gray-600 leading-relaxed">
              CardioPredict is a demonstration application for educational purposes, showcasing how health metrics and optional imaging can be combined for an AI-assisted risk assessment. It is not a medical device and does not provide a diagnosis.
            </p>
            <ul className="mt-6 space-y-2 text-gray-700">
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-400"></span> AI-assisted guidance</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-400"></span> Privacy-focused design</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-pink-400"></span> Quick, user-friendly results</li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-gray-100 shadow-lg">
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-2xl shadow border border-gray-200">
                <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">95%</div>
                <div className="text-xs text-gray-600">Accuracy</div>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl shadow border border-gray-100">
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">10k+</div>
                <div className="text-xs text-gray-600">Users</div>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl shadow border border-gray-100">
                <div className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">24/7</div>
                <div className="text-xs text-gray-600">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
    </div>
  );
}

export default App;



