export default function ServicesSection() {
  const services = [
    {
      title: "Infrastructures de transport et ouvrages d'art",
      description: "Construction de routes, ponts, viaducs et infrastructures de transport modernes.",
    },
    {
      title: "Bâtiments publics, institutionnels et tertiaires",
      description: "Réalisation de bâtiments publics, institutions et espaces tertiaires de qualité.",
    },
    {
      title: "Barrages et aménagements hydrauliques",
      description: "Construction de barrages et infrastructures hydrauliques stratégiques.",
    },
    {
      title: "Travaux maritimes et fluviaux",
      description: "Aménagement de ports et infrastructures maritimes et fluviales.",
    },
    {
      title: "Mines, énergie et industrie",
      description: "Projets miniers, énergétiques et industriels de grande envergure.",
    },
  ];

  return (
    <section id="metiers" className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
          Métiers
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-4 rounded hover:bg-blue-700 transition-colors text-lg font-semibold">
            Découvrez nos métiers
          </button>
        </div>
      </div>
    </section>
  );
}

