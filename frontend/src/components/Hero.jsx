const Hero = ({ onGetStarted }) => {
  return (
    <section
      id="home"
      className="relative pt-24 pb-20 px-6 sm:px-10 lg:px-16 overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-pink-50"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 rounded-full blur-[120px] opacity-30 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div className="text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 text-sm font-medium mb-6 shadow-lg backdrop-blur-md">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
              Advanced AI-Powered Prediction
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-md">
                Early Detection
              </span>
              <span className="block bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 bg-clip-text text-transparent drop-shadow-md">
                Saves Lives
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-xl">
              Our advanced machine learning system analyzes your health data to
              provide accurate heart disease risk assessments, helping you make
              informed decisions for a healthier future.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 ">
              <button
                onClick={onGetStarted}
                className="group relative inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white font-semibold rounded-full hover:from-pink-600 hover:via-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-xl border border-black/60"
              >
                <svg
                  className="w-5 h-5 mr-2 animate-beat"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                Start Assessment
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 rounded-full blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
              </button>

              <button
  onClick={() =>
    document
      .getElementById("features")
      ?.scrollIntoView({ behavior: "smooth" })
  }
  className="relative overflow-hidden px-10 py-4 rounded-full font-semibold text-gray-800 bg-white border-2 border-transparent shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-white group"
  
>
  <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></span>
  <span className="relative z-10">Learn More</span>
</button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12">
              <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-indigo-100 hover:border-indigo-300 transition-all">
                <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-1">
                  95%
                </div>
                <div className="text-sm text-gray-600">Accuracy Rate</div>
              </div>
              <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-100 hover:border-blue-300 transition-all">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-1">
                  10k+
                </div>
                <div className="text-sm text-gray-600">Patients Helped</div>
              </div>
              <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-pink-100 hover:border-pink-300 transition-all">
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent mb-1">
                  24/7
                </div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
            </div>
          </div>

          {/* Right Content - Heart Illustration */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Animated Glow Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 opacity-40 blur-2xl animate-pulse"></div>

              {/* Main Card */}
              <div className="relative w-80 h-80 bg-gradient-to-br from-pink-100 to-red-100 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-transparent bg-clip-padding backdrop-blur-lg">
                <svg
                  className="w-44 h-44 text-pink-500 animate-beat"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
