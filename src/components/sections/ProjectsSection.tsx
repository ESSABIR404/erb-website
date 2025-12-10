export default function ProjectsSection() {
  const projects = [
    {
      name: "Al Boraq – LGV Tanger–Kenitra",
      category: "Ponts et Viaducs",
    },
    {
      name: "Grand Théâtre de Rabat",
      category: "Culture",
    },
    {
      name: "Hôtel Hyatt Casablanca",
      category: "Hôtels",
    },
    {
      name: "Parc Eolien Boujdour",
      category: "Energie",
    },
    {
      name: "Port de Nador West Med",
      category: "Port",
    },
    {
      name: "Station Touristique Kenz Mehdia",
      category: "Hôtels",
    },
    {
      name: "Viaduc Loukkous",
      category: "Ponts et Viaducs",
    },
  ];

  return (
    <section id="realisations" className="bg-white py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
          Réalisations
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                <div className="text-white text-center p-4">
                  <h3 className="text-xl font-semibold mb-2">
                    {project.name}
                  </h3>
                  <p className="text-blue-200 text-sm">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-4 rounded hover:bg-blue-700 transition-colors text-lg font-semibold">
            Toutes nos références
          </button>
        </div>
      </div>
    </section>
  );
}

