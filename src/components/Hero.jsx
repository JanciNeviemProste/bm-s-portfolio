import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) {
      el.querySelectorAll('.hero-animate').forEach((child, i) => {
        child.style.animationDelay = `${i * 0.15}s`;
        child.classList.add('animate-fade-in-up');
      });
    }
  }, []);

  return (
    <section
      id="omne"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-gray-950 to-gray-900 pointer-events-none" />
      {/* Decorative blob */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left">
            <p className="hero-animate opacity-0 text-blue-400 font-semibold text-sm uppercase tracking-widest mb-4">
              Grafická Dizajnérka
            </p>
            <h1
              className="hero-animate opacity-0 text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Zuzana
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Kováčová
              </span>
            </h1>
            <p className="hero-animate opacity-0 text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Tvorím vizuálne príbehy, ktoré zanechávajú dojem. Špecializujem sa na brandingový dizajn, typografiu a digitálnu ilustráciu.
            </p>
            <div className="hero-animate opacity-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#portfolio"
                className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 text-center"
              >
                Pozrieť portfólio
              </a>
              <a
                href="#kontakt"
                className="border border-gray-600 hover:border-blue-400 text-gray-300 hover:text-white font-semibold px-8 py-4 rounded-lg hover:scale-[1.02] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 text-center"
              >
                Kontaktovať ma
              </a>
            </div>
            {/* Stats */}
            <div className="hero-animate opacity-0 flex gap-8 mt-12 justify-center lg:justify-start">
              <div>
                <p className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>5+</p>
                <p className="text-sm text-gray-400 mt-1">Rokov skúseností</p>
              </div>
              <div className="w-px bg-gray-700" />
              <div>
                <p className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>80+</p>
                <p className="text-sm text-gray-400 mt-1">Dokončených projektov</p>
              </div>
              <div className="w-px bg-gray-700" />
              <div>
                <p className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>40+</p>
                <p className="text-sm text-gray-400 mt-1">Spokojných klientov</p>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="hero-animate opacity-0 flex justify-center lg:justify-end">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-2xl blur-xl" />
              <img
                src="https://loremflickr.com/400/400/graphic,design,portfolio?random=10"
                alt="Zuzana Kováčová — grafická dizajnérka"
                className="relative z-10 w-full h-full object-cover rounded-2xl border border-gray-700/50 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scrollovať</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
