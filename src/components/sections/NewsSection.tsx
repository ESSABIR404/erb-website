export default function NewsSection() {
  const news = [
    {
      title: "Port de Dakhla, tramway de Casablanca… Les nouveaux projets",
      date: "18 Mai 2023",
      category: "News",
      excerpt:
        "Port de pêche devant débarquer chaque année 950 000 tonnes de poissons et terminal commercial par lequel transiteraient quelque 2,2 millions de ton...",
    },
    {
      title: "Une famille solide et une santé en béton",
      date: "18 Mai 2023",
      category: "News",
      excerpt:
        "La crise du Covid-19 n'a nullement miné les équilibres financiers. Tant s'en faut, comme l'illus...",
    },
    {
      title: "Diversification et accélération de l'internationalisation",
      date: "16 Nov 2019",
      category: "News",
      excerpt:
        "À la mi-septembre, nouvelle étape pour le démarrage des travaux de carrefour de l'indenié...",
    },
  ];

  return (
    <section id="medias" className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
          Actualités
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {news.map((item, index) => (
            <article
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="text-sm text-gray-500 mb-2">
                {item.date} • {item.category}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {item.excerpt}
              </p>
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                LIRE LA SUITE →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

