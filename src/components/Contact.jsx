import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    meno: '',
    email: '',
    predmet: '',
    sprava: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="py-16 lg:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Napíšte mi</p>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Spojte sa so mnou
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Máte projekt? Rada si vypočujem vaše nápady a pomôžem ich premeniť na realitu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="text-5xl mb-4">✉️</div>
                <h3 className="text-xl font-semibold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Správa odoslaná!
                </h3>
                <p className="text-gray-400">Ďakujem za váš záujem. Ozvem sa vám čo najskôr.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div>
                  <label htmlFor="meno" className="block text-sm font-medium text-gray-300 mb-2">
                    Meno <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="meno"
                    name="meno"
                    type="text"
                    required
                    value={formData.meno}
                    onChange={handleChange}
                    placeholder="Vaše meno"
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 placeholder-gray-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    E-mail <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vas@email.sk"
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 placeholder-gray-500"
                  />
                </div>
                <div>
                  <label htmlFor="predmet" className="block text-sm font-medium text-gray-300 mb-2">
                    Predmet
                  </label>
                  <input
                    id="predmet"
                    name="predmet"
                    type="text"
                    value={formData.predmet}
                    onChange={handleChange}
                    placeholder="Téma vašej správy"
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 placeholder-gray-500"
                  />
                </div>
                <div>
                  <label htmlFor="sprava" className="block text-sm font-medium text-gray-300 mb-2">
                    Správa <span className="text-blue-400">*</span>
                  </label>
                  <textarea
                    id="sprava"
                    name="sprava"
                    required
                    value={formData.sprava}
                    onChange={handleChange}
                    placeholder="Opíšte váš projekt alebo otázku..."
                    rows={5}
                    className="w-full bg-gray-800 border border-gray-700 text-gray-100 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 placeholder-gray-500 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800"
                >
                  Odoslať správu
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <div>
              <h3
                className="text-xl font-semibold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Kontaktné informácie
              </h3>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                    ✉️
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">E-mail</p>
                    <a
                      href="mailto:zuzana.kovacova@gmail.com"
                      className="text-gray-200 hover:text-blue-400 transition-colors duration-300"
                    >
                      zuzana.kovacova@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                    📞
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Telefón</p>
                    <a
                      href="tel:+421905123456"
                      className="text-gray-200 hover:text-blue-400 transition-colors duration-300"
                    >
                      +421 905 123 456
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                    📍
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Adresa</p>
                    <p className="text-gray-200">Hlavná 12, 811 01 Bratislava</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                    🕐
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Pracovné hodiny</p>
                    <p className="text-gray-200">Pondelok – Piatok: 9:00 – 18:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-widest mb-4">Sociálne siete</h3>
              <div className="flex gap-3">
                {[
                  { label: 'LinkedIn', href: '#', icon: '💼' },
                  { label: 'Instagram', href: '#', icon: '📷' },
                  { label: 'Behance', href: '#', icon: '🎭' },
                  { label: 'Dribbble', href: '#', icon: '🏀' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* CV download */}
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-6">
              <h3
                className="text-lg font-semibold text-white mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Stiahnuť životopis
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Pozrite si môj kompletný životopis a zoznam projektov.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <span>📄</span> Stiahnuť CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
