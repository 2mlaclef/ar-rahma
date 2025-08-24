import React from 'react';
import { CalendarIcon, MapPinIcon, UsersIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Events: React.FC = () => {
  const events = [
    {
      id: 1,
      title: 'Grand Magal de Touba',
      titleAr: 'المولد الكبير في طوبى',
      date: '2024-09-03',
      location: 'Touba, Sénégal',
      locationAr: 'طوبى، السنغال',
      attendees: '5M+',
      image: '/images/4.jpg',
      description: 'Pèlerinage annuel commémorant le départ en exil de Serigne Touba',
      featured: true,
    },
    {
      id: 2,
      title: 'Conférence Islamique',
      titleAr: 'المؤتمر الإسلامي',
      date: '2024-07-15',
      location: 'Dakar, Sénégal',
      locationAr: 'داكار، السنغال',
      attendees: '10K+',
      image: 'https://images.pexels.com/photos/6231945/pexels-photo-6231945.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      description: 'Enseignements et réflexions sur la spiritualité mouride',
      featured: false,
    },
    {
      id: 3,
      title: 'Ziarra de Porokhane',
      titleAr: 'زيارة بوروخان',
      date: '2024-08-20',
      location: 'Porokhane, Sénégal',
      locationAr: 'بوروخان، السنغال',
      attendees: '50K+',
      image: 'https://images.pexels.com/photos/8844159/pexels-photo-8844159.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      description: 'Pèlerinage vers la ville natale de Serigne Touba',
      featured: false,
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            Événements Religieux
          </h2>
          <p className="text-xl font-arabic text-gold-600 mb-6">
            المناسبات الدينية
          </p>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            Découvrez les grands rassemblements spirituels de la communauté mouride
          </p>
        </motion.div>

        {/* Desktop View */}
        <div className="hidden md:block">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                  event.featured ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className={`w-full object-cover ${
                      event.featured ? 'h-64 lg:h-80' : 'h-48'
                    }`}
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {event.attendees}
                  </div>
                  {event.featured && (
                    <div className="absolute top-4 left-4 bg-gold-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Événement Principal
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-blue-600 text-sm mb-3">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    <span>{new Date(event.date).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-blue-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-md font-arabic text-gold-600 mb-3">
                    {event.titleAr}
                  </p>
                  
                  <div className="flex items-center text-blue-600 text-sm mb-3">
                    <MapPinIcon className="w-4 h-4 mr-2" />
                    <span>{event.location}</span>
                  </div>
                  
                  <p className="text-blue-700 mb-4">
                    {event.description}
                  </p>
                  
                  <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 px-4 rounded-lg transition-all duration-300 font-semibold">
                    En savoir plus
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            className="events-swiper"
          >
            {events.map((event) => (
              <SwiperSlide key={event.id}>
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {event.attendees}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-blue-600 text-sm mb-3">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      <span>{new Date(event.date).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-blue-900 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-md font-arabic text-gold-600 mb-3">
                      {event.titleAr}
                    </p>
                    
                    <div className="flex items-center text-blue-600 text-sm mb-3">
                      <MapPinIcon className="w-4 h-4 mr-2" />
                      <span>{event.location}</span>
                    </div>
                    
                    <p className="text-blue-700 mb-4">
                      {event.description}
                    </p>
                    
                    <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 px-4 rounded-lg transition-all duration-300 font-semibold">
                      En savoir plus
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Events;