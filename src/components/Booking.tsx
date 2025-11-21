import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer' 
import { Plane } from 'lucide-react'
import { isDateValid, isDaterangeValid, errorMessage } from '../Utils/ValidationUtils'

interface FormErrors {
    destination?: string,
    startDate?: string,
    returnDate?: string,
    travelers?: string,
    roomType?: string,
    specialRequests?: string,
}

const Booking = () => {

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2
    });

const[bookingData, setBookingData]=useState({
        destination: '',
        startDate: '',
        returnDate: '',
        travelers: '',
        roomType: 'standard',
        specialRequests: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

    const validateField=(name: string,value:string) =>{

        const newErrors: FormErrors = { ...errors };

        switch (name) {

            case 'destination':
                if (!value) {
                    newErrors.destination = errorMessage.destination;
                } else {
                    delete newErrors.destination;
                }
                break;

            case 'startDate':
                if (!value) {
                    newErrors.startDate = errorMessage.required;

                } else {

                    if (!isDateValid(value)) {
                        newErrors.startDate = errorMessage.invalidDate;
                    } else {

                        delete newErrors.startDate;

                        if (bookingData.returnDate) {
                            if (!isDaterangeValid(value, bookingData.returnDate)) {
                                newErrors.returnDate = errorMessage.invalidDateRange;
                            } else {
                                delete newErrors.returnDate;
                            }
                        }
                    }
                }
                break;

            case 'returnDate':
                if (!value) {
                    newErrors.returnDate = errorMessage.required;
                } else if (!isDaterangeValid(bookingData.startDate, value)) {
                    newErrors.returnDate = errorMessage.invalidDateRange;
                } else {
                    delete newErrors.returnDate;
                }
                break;

            default:
                if (!value) {
                    newErrors.returnDate = errorMessage.invalidDateRange;
                } else {
                    delete newErrors.returnDate;
                }
                break;
        }

        setErrors(newErrors);
    };

    return (
        <section ref={ref} className='py-20 bg-white' id='booking'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className='max-w-3xl mx-auto text-center mb-8'
                >
                    <h2 className='text-4xl font-bold mb-4 text-gray-900'>Réservez Votre Voyage</h2>
                    <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
                        Planifiez et réservez facilement votre prochaine aventure avec notre service de
                        réservation en ligne sécurisé et convivial.
                    </p>
                </motion.div>

                <form className='bg-white rounded-lg p-6 shadow-md grid gap-4 sm:grid-cols-2'>

                    {/* Bloc destination */}
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        <Plane className='w-5 h-5 text-blue-600' />
                        <label className='block text-sm font-medium text-gray-700'>Destination</label>
                        <input className='mt-1 block w-full rounded-md border-gray-300 shadow-sm' placeholder='Ex: Paris' />
                    </div>

                    <select
                        name="destination"
                        required
                        value={bookingData.destination}
                        className={'w-full px-4 py-2 border rounded-lg focus:ring-blue-500'}
                    >
                        <option value="">Sélectionnez une destination</option>
                        <option value="Maldives">Maldives</option>
                        <option value="Santorini">Santorini</option>
                        <option value="Bali">Bali</option>
                        <option value="Dubai">Dubai</option>
                        <option value="Seychelles">Seychelles</option>
                    </select>

                    <div>
                        <label className='block text-sm font-medium text-gray-700'>Date</label>
                        <input type='date' className='mt-1 block w-full rounded-md border-gray-300 shadow-sm' />
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700'>Personnes</label>
                        <input type='number' min={1} defaultValue={2} className='mt-1 block w-full rounded-md border-gray-300 shadow-sm' />
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700'>Budget (approx.)</label>
                        <input className='mt-1 block w-full rounded-md border-gray-300 shadow-sm' placeholder='Ex: 2000€' />
                    </div>

                    <div className='sm:col-span-2'>
                        <label className='block text-sm font-medium text-gray-700'>Message (optionnel)</label>
                        <textarea className='mt-1 block w-full rounded-md border-gray-300 shadow-sm' rows={3} />
                    </div>

                    <div className='sm:col-span-2 text-right'>
                        <button type='submit' className='inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700'>
                            Réserver
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Booking
