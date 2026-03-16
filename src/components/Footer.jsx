export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p
              className="text-xl font-bold text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              ZK Design
            </p>
            <p className="text-gray-400 text-sm mt-1">Grafická dizajnérka z Bratislavy</p>
          </div>
          <nav aria-label="Pätičková navigácia">
            <ul className="flex flex-wrap gap-6 justify-center">
              {[
                { label: 'O mne', href: '#omne' },
                { label: 'Portfólio', href: '#portfolio' },
                { label: 'Služby', href: '#sluzby' },
                { label: 'Kontakt', href: '#kontakt' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-gray-500 text-sm text-center">
            © 2024 Zuzana Kováčová. Všetky práva vyhradené.
          </p>
        </div>
      </div>
    </footer>
  );
}
