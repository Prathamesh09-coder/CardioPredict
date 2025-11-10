import { useEffect, useState } from "react";

const Navigation = ({ onGoToAssessment, onGoHome }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  // Observe visible sections to auto-highlight
  useEffect(() => {
    const sections = ["home", "assessment", "about"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.4 } // triggers when ~40% of a section is visible
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth scroll + manual highlight sync
  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActiveId(id); // immediate visual feedback
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-md sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div
            onClick={() => {
              onGoHome?.();
              handleScrollTo("home");
            }}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              CardioPredict
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { id: "home", label: "Home" },
              { id: "assessment", label: "Assessment" },
              { id: "about", label: "About" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === "home") onGoHome?.();
                  else if (tab.id === "assessment") onGoToAssessment?.();
                  handleScrollTo(tab.id);
                }}
                className={`relative text-[15px] font-medium transition-all duration-300 ${
                  activeId === tab.id
                    ? "text-pink-600"
                    : "text-black hover:text-pink-600"
                }`}
              >
                {tab.label}
                {/* Underline */}
                <span
                  className={`absolute -bottom-[4px] left-0 w-full h-[2px] bg-pink-600 rounded-full transform origin-left transition-transform duration-300 ${
                    activeId === tab.id ? "scale-x-100" : "scale-x-0"
                  }`}
                ></span>
              </button>
            ))}

            {/* Login Button */}
            <button className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <span>Login</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-pink-600 transition-colors duration-200"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white shadow-lg">
            <div className="flex flex-col space-y-4">
              {["home", "assessment", "about"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (tab === "home") onGoHome?.();
                    else if (tab === "assessment") onGoToAssessment?.();
                    handleScrollTo(tab);
                  }}
                  className={`relative text-left px-4 py-2 text-[15px] font-medium transition-all duration-300 ${
                    activeId === tab
                      ? "text-pink-600"
                      : "text-black hover:text-pink-600"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  <span
                    className={`absolute bottom-0 left-4 w-[30%] h-[2px] bg-pink-600 rounded-full transform origin-left transition-transform duration-300 ${
                      activeId === tab ? "scale-x-100" : "scale-x-0"
                    }`}
                  ></span>
                </button>
              ))}

              {/* Mobile Login */}
              <button className="flex items-center space-x-2 px-5 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-medium shadow-md hover:from-pink-600 hover:to-purple-600 transition-all duration-300">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                <span>Login</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;


