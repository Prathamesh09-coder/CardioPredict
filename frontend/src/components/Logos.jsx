const Logos = () => {
  const logos = [
    { name: "HeartCare", color: "from-pink-400 via-pink-500 to-rose-500" },
    { name: "MediAI", color: "from-blue-400 via-blue-500 to-cyan-500" },
    { name: "CardioLab", color: "from-purple-400 via-purple-500 to-indigo-500" },
    { name: "HealthPlus", color: "from-emerald-400 via-emerald-500 to-teal-500" },
    { name: "WellnessX", color: "from-orange-400 via-orange-500 to-amber-500" },
  ];

  return (
    <section
      id="logos"
      className="py-20 px-6 sm:px-8 lg:px-12 bg-gradient-to-b from-gray-50 via-white to-gray-100"
    >
      <div className="max-w-7xl mx-auto text-center mb-14">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
          Trusted by Health Innovators
        </h2>
        <p className="text-gray-500 text-base sm:text-lg">
          Our AI-powered healthcare collaborators
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center">
        {logos.map((logo, idx) => (
          <div
            key={idx}
            className={`w-48 h-24 rounded-2xl bg-gradient-to-br ${logo.color} p-[2px] shadow-lg transition-transform duration-300 hover:scale-105`}
          >
            <div className="h-full w-full bg-white/80 rounded-2xl backdrop-blur-md flex flex-col items-center justify-center transition-all duration-300 hover:bg-white/60">
              <div className="flex flex-col items-center justify-center gap-2">
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="text-gray-800 font-semibold text-sm tracking-wide">
                  {logo.name}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Logos;




