export default function Footer() {
  const navLinks = [
    { label: "Groupe", href: "#groupe" },
    { label: "Métiers", href: "#metiers" },
    { label: "Réalisations", href: "#realisations" },
    { label: "Médias", href: "#medias" },
    { label: "Carrière", href: "#carriere" },
    { label: "Documents d'information", href: "#documents" },
    { label: "Contactez-nous", href: "#contact" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Coordonnées */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Coordonnées
            </h3>
            <div className="space-y-2 text-sm">
              <p>
                2ème étage, Horizon Business Center,
                <br />
                Lot Mandarona lot num. 300/d,
                <br />
                La Colline, Casablanca 20190
              </p>
              <p className="mt-3">
                <strong>2. Bd. Zerktouni Casablanca</strong>
              </p>
              <p className="mt-3">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 underline"
                >
                  Voir sur le plan
                </a>
              </p>
              <p className="mt-3">
                <strong>Téléphones :</strong>
                <br />
                05 22 888 000 / 001 /002
              </p>
              <p className="mt-2">
                <strong>Fax :</strong>
                <br />
                05 22 320 569 / 05 22 334 280
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Espace carrières */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Espace carrières
            </h3>
            <div className="space-y-4 text-sm">
              <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors">
                Postuler
              </button>
              <div className="mt-4">
                <h4 className="text-white font-medium mb-2">Brochure ERB</h4>
                <button className="text-blue-400 hover:text-blue-300 underline">
                  Télécharger
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>2025 @ ERB. Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
}

