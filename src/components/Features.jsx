import { useEffect, useRef } from 'react';

const services = [
  {
    icon: '🎨',
    title: 'Brandingový Dizajn',
    description:
      'Vytváram komplexnú vizuálnu identitu pre vaše podnikanie — od loga a farebnej palety až po kompletný brand manual. Každý brand je jedinečný príbeh, ktorý rozprávame spoločne. Dbám na konzistenciu a originalitu, aby vaša značka vynikla na trhu.',
  },
  {
    icon: '✏️',
    title: 'Typografia & Tlač',
    description:
      'Navrhujem materiály pre tlač — katalógy, plagáty, vizitky, obaly produktov a reklamné predmety. Dbám na každý detail, aby výsledok bol nielen krásny, ale aj funkčný a pútavý. Pracujem s presnými tlačovými podkladmi pre najvyššiu kvalitu reprodukcie.',
  },
  {
    icon: '💻',
    title: 'Digitálny Dizajn',
    description:
      'UI/UX dizajn pre webové stránky a mobilné aplikácie. Kombinujem estetiku s použiteľnosťou, aby digitálne produkty fungovali intuitívne a pritom pôsobili profesionálne. Od wireframov až po interaktívne prototypy v nástroji Figma.',
  },
];

const portfolioItems = [
  {
    title: 'Brand identita — Café Modrý Kameň',
    category: 'Branding',
    image: 'https://loremflickr.com/800/600/branding,logo,design?random=1',
  },
  {
    title: 'Plagát — Festival Pohoda 2024',
    category: 'Tlač',
    image: 'https://loremflickr.com/800/600/poster,typography,design?random=2',
  },
  {
    title: 'Mobilná aplikácia — FitSK',
    category: 'UI/UX',
    image: 'https://loremflickr.com/800/600/mobile,app,design?random=3',
  },
  {
    title: 'Obal knihy — Slovenská literatúra',
    category: 'Tlač',
    image: 'https://loremflickr.com/800/600/book,cover,design?random=4',
  },
  {
    title: 'Vizuálna identita — EkoFarma Záhorie',
    category: 'Branding',
    image: 'https://loremflickr.com/800/600/organic,eco,branding?random=5',
  },
  {
    title: 'Webová stránka — Ateliér Maliarstva',
    category: 'UI/UX',
    image: 'https://loremflickr.com/800/600/website,art,design?random=6',
  },
];

export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Services Section */}
      <section id="sluzby" ref={sectionRef} className="py-16 lg:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Čo ponúkam</p>
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Moje Služby
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Ponúkam komplexné riešenia v oblasti grafického dizajnu pre firmy aj jednotlivcov.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="reveal-item bg-gray-800/50 border border-gray-700/50 rounded-xl p-8 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.02] transition-all duration-300"
                style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s, scale 0.3s' }}
              >
                <div className="text-4xl mb-6">{service.icon}</div>
                <h3
                  className="text-xl font-semibold text-white mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 lg:py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Moje práce</p>
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Portfólio
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Výber projektov, na ktorých som pracovala pre klientov zo Slovenska aj zo zahraničia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs text-blue-400 font-semibold uppercase tracking-widest">{item.category}</span>
                  <h3 className="text-white font-semibold mt-2">{item.title}</h3>
                </div>
                <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition-colors duration-300 pointer-events-none rounded-xl" />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#kontakt"
              className="inline-block border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950"
            >
              Mám záujem o spoluprácu
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
