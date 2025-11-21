import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin } from "lucide-react";

// Section Destinations pour VoyagePlus
export default function Destinations() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  // Liste de destinations (exemple)
  const destinations = [
    {
      title: "Maldives",
      description: "Séjours luxueux en bord de mer avec villas sur pilotis.",
      image: "src/assets/Gallery3.jpeg",
    },
    {
      title: "Bali",
      description: "Nature tropicale, temples et plages paradisiaques.",
      image: "src/assets/Gallery1.jpeg",
    },
    {
      title: "Suisse",
      description: "Stations de ski, lacs cristallins et paysages alpins.",
      image: "src/assets/Gallery2.jpeg",
    },
    {
      title: "Dubai",
      description: "Hôtels 7 étoiles, shopping et expériences futuristes.",
      image: "src/assets/Gallery4.jpeg",
    },
    {
      title: "Japon",
      description: "Culture unique, villes modernes et traditions fascinantes.",
      image: "src/assets/Gallery5.jpeg",
    },
    {
      title: "Seychelles",
      description: "Archipel paradisiaque idéal pour la détente et le luxe.",
      image: "src/assets/Gallery6.jpeg",
    },
  ];

  return (
    <section id="destinations" ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titre animé */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4 flex justify-center gap-2">
            <MapPin className="w-8 h-8 text-blue-600" /> Destinations Populaires
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez nos destinations les plus prisées pour vos voyages de rêve.
          </p>
        </motion.div>

        {/* Grille de cartes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-56 w-full overflow-hidden">
                <img src={dest.image} alt={dest.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{dest.title}</h3>
                <p className="text-gray-600 text-sm">{dest.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
