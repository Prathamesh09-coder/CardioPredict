const Disclaimer = () => {
  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-3xl p-8 text-center shadow-2xl overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-8 h-8 bg-white rounded-full"></div>
            <div className="absolute top-8 right-8 w-4 h-4 bg-white rounded-full"></div>
            <div className="absolute bottom-6 left-8 w-6 h-6 bg-white rounded-full"></div>
            <div className="absolute bottom-4 right-4 w-3 h-3 bg-white rounded-full"></div>
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              Medical Notice
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-6">
              Important Medical Disclaimer
            </h2>
            <p className="text-lg text-white leading-relaxed">
              This tool is for informational purposes only and should not replace professional medical advice. 
              Always consult with a qualified healthcare provider for proper diagnosis and treatment. 
              If you're experiencing chest pain or other cardiac symptoms, seek immediate medical attention.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Disclaimer;
