import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, SprayCan, Droplets, Sparkles, Brush, CircleDollarSign, ListChecks } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const SERVICES = [
  {
    key: 'pickup',
    icon: <Car className="w-10 h-10 text-blue-600" />,
    title: 'Pickup Service',
    short: 'Car pickup and delivery service.',
    details: {
      features: ['Car pickup from your location', 'Car wash', 'Car delivery to your location'],
      description: 'A thorough exterior wash using high-quality shampoo and water, ensuring your car looks fresh and clean.'
    }
  },
  {
    key: 'exterior',
    icon: <Car className="w-10 h-10 text-blue-600" />,
    title: 'Exterior Car Wash',
    short: 'Complete exterior cleaning with water and shampoo.',
    details: {
      features: ['Water wash', 'Car shampoo cleaning', 'Body wipe', 'Basic drying'],
      description: 'A thorough exterior wash using high-quality shampoo and water, ensuring your car looks fresh and clean.'
    }
  },
  {
    key: 'interior',
    icon: <Brush className="w-10 h-10 text-blue-600" />,
    title: 'Interior Cleaning',
    short: 'Deep cleaning of seats, dashboard, and interior.',
    details: {
      features: ['Seat cleaning', 'Dashboard cleaning', 'Vacuum cleaning', 'Interior dust removal'],
      description: 'Comprehensive interior cleaning for a spotless and hygienic car cabin.'
    }
  },
  {
    key: 'foam',
    icon: <Droplets className="w-10 h-10 text-blue-600" />,
    title: 'Foam Wash',
    short: 'Thick foam wash for scratch-free cleaning.',
    details: {
      features: ['Thick foam wash', 'Dirt removal', 'Scratch-safe cleaning'],
      description: "Gentle foam wash that lifts dirt and protects your car's paint."
    }
  },
  {
    key: 'commercial',
    icon: <SprayCan className="w-10 h-10 text-blue-600" />,
    title: 'Commercial Vehicle Wash',
    short: 'Commercial All vehicals washing.',
    details: {
      features: ['Washing and Greasing Work', 'Commercial All vehicals washing'],
      description: 'Removes stubborn dirt and mud using high-pressure water jets.'
    }
  },
  {
    key: 'polishing',
    icon: <Sparkles className="w-10 h-10 text-blue-600" />,
    title: 'Car Polishing',
    short: 'Paint polishing and shine restoration.',
    details: {
      features: ['Paint polishing', 'Shine restoration', 'Minor scratch removal'],
      description: "Professional polishing to restore your car's shine and remove minor scratches."
    }
  },
  {
    key: 'shampoo',
    icon: <Brush className="w-10 h-10 text-blue-600" />,
    title: 'Interior Shampoo Cleaning',
    short: 'Shampoo wash for seats and carpets.',
    details: {
      features: ['Seat shampoo wash', 'Car carpet cleaning', 'Stain removal'],
      description: 'Deep cleaning with shampoo for a fresh and clean interior.'
    }
  },
  {
    key: 'tyre',
    icon: <CircleDollarSign className="w-10 h-10 text-blue-600" />,
    title: 'Tyre and Alloy Cleaning',
    short: 'Cleaning and polishing of tyres and alloys.',
    details: {
      features: ['Tyre cleaning', 'Alloy polishing', 'Tyre shine coating'],
      description: 'Ensures your tyres and alloys are spotless and shiny.'
    }
  },
  {
    key: 'underbody',
    icon: <ListChecks className="w-10 h-10 text-blue-600" />,
    title: 'Underbody Wash',
    short: "Thorough cleaning of the car's underbody.",
    details: {
      features: ['Underbody pressure wash', 'Mud removal', 'Rust prevention cleaning'],
      description: "Protects your car's underbody from rust and dirt."
    }
  },
  {
    key: 'twowheeler_shampoo',
    icon: <ListChecks className="w-10 h-10 text-blue-600" />,
    title: 'Shampoo Wash',
    short: 'Two wheeler shampoo wash.',
    details: {
      features: ['Water Presher', 'Mud removal', 'Shampoo wash', 'Tyre poslis', 'Basic Wash'],
      description: 'Protects your vehical from rust and dirt.'
    }
  },
  {
    key: 'twowheeler_diseal',
    icon: <ListChecks className="w-10 h-10 text-blue-600" />,
    title: 'Diseal Wash',
    short: 'Two wheeler Diseal wash.',
    details: {
      features: ['Water Presher', 'Mud removal', 'Diseal wash', 'Tyre poslis', 'Basic Wash'],
      description: 'Protects your vehical from rust and dirt.'
    }
  }
];

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleServiceClick = (service) => {
    setSelectedService(service);
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  const handleBookNow = (service) => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate(`/book-service?service=${encodeURIComponent(service.title)}`);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-extrabold text-slate-900 text-center mb-12 tracking-tight mt-10">Our Services</h1>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer flex flex-col h-full"
              onClick={() => handleServiceClick(service)}
            >
              <div className="flex items-center justify-center mb-6 bg-blue-50 w-20 h-20 rounded-full mx-auto">
                {service.icon}
              </div>
              <h2 className="text-2xl font-bold text-center mb-3 text-slate-800">{service.title}</h2>
              <p className="text-slate-600 text-center text-sm mb-6 flex-1 font-medium">{service.short}</p>
              <button
                onClick={(e) => { e.stopPropagation(); handleBookNow(service); }}
                className="mt-auto w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all"
              >
                Book Now →
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-8 rounded-[2rem] shadow-2xl max-w-lg w-full"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <div className="flex items-center justify-center mb-6 bg-blue-50 w-20 h-20 rounded-full mx-auto">
                {selectedService.icon}
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4 text-center">{selectedService.title}</h2>
              <p className="text-slate-600 mb-6 font-medium text-center leading-relaxed">{selectedService.details.description}</p>

              <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-100">
                <h3 className="font-bold text-sm uppercase tracking-widest text-slate-500 mb-4">What's Included:</h3>
                <ul className="space-y-3">
                  {selectedService.details.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-700 font-semibold text-sm">
                      <span className="text-blue-600 font-bold bg-blue-100 rounded-full p-0.5 text-[10px] mt-0.5">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4">
                <button
                  className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/20 transition-all"
                  onClick={() => { closeModal(); handleBookNow(selectedService); }}
                >
                  Book Now →
                </button>
                <button
                  className="px-8 py-4 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-colors"
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServicesPage;
