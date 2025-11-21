import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star } from 'lucide-react'

// Importation des images de profil des clients
import sophieProfil from '../assets/sophieProfil.jpeg'
import pierreProfil from '../assets/pierreProfil.jpeg'


// Définition du tableau de témoignages
// Contient les informations détaillées de chaque témoignage client
const testimonials = [
    {
        id:1,
        name:'Sophie Martin',
        role: 'CEO',
    image: sophieProfil,
        content : 'Un service exceptionnel ! Notre séjour aux Maldives était parfait dans les moindres détails.', 
        rating: 5
    },
    {
      id:2 ,
        name:'Pierre Dubois',
        role: 'Architecte',
    image: pierreProfil,
        content : 'La meilleure agence de voyage de luxe. Leur attention aux détails est remarquable', 
        rating: 5   
    },
    {
      id:3 ,
        name:'Marie Lambert',
        role: 'Designer',
    image:sophieProfil,
        content : 'Des expériences uniques et mémorables. Je recommande vivement leurs services.', 
        rating: 5   
    }
    
];
const Testimonials: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
  <section ref={ref} className='py-20 bg-gray-50' id='testimonials'>
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>

            {/* titre et sous titre animés */}
            <motion.div
            initial={{opacity:0, y:20  }}
            animate={inView ? {opacity:1, y:0} : {}}
            transition ={{duration:0.8}}
            className='text-center mb-16'
            >
                <h2 className='text-4xl font-bold mb-4 text-gray-900'>Témoignages Clients</h2>
                <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
                    What our clients say about our premium services 
                </p>
            </motion.div>
            {/* gride des témoignages */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className='bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow duration-300'
          >
            <div className='flex items-center mb-6'>
              <img src={testimonial.image} alt={testimonial.name} className='w-16 h-16 rounded-full mr-4 object-cover' />
              <div>
                <h3 className='text-lg font-bold text-gray-900'>{testimonial.name}</h3>
                <p className='text-gray-600'>{testimonial.role}</p>
              </div>
            </div>

            <div className='flex mb-4'>
              {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                <Star key={`${testimonial.id}-${starIndex}`} className='w-5 h-5 text-yellow-400' />
              ))}
            </div>

            <p className='text-gray-600 italic'>"{testimonial.content}"</p>
          </motion.div>
        ))}
      </div>

        </div>

    </section>
  )
} 
export default Testimonials