import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const Timeline: React.FC = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);

  const timelineEvents = [
    {
      year: '1853',
      yearHijri: '1270 هـ',
      title: 'Naissance à Mbacké',
      titleAr: 'الولادة في مباكي',
      description: 'Naissance d\'Ahmad Bamba à Mbacké Baol, dans une famille de lettrés et de juristes islamiques.',
      descriptionAr: 'ولادة أحمد بمبا في مباكي بول، في عائلة من العلماء والفقهاء الإسلاميين.',
      image: 'https://images.pexels.com/photos/8844159/pexels-photo-8844159.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      year: '1895',
      yearHijri: '1313 هـ',
      title: 'Fondation de Touba',
      titleAr: 'تأسيس طوبى',
      description: 'Fondation de la ville sainte de Touba et début de la construction de la Grande Mosquée.',
      descriptionAr: 'تأسيس مدينة طوبى المقدسة وبداية بناء المسجد الكبير.',
      image: 'https://images.pexels.com/photos/8844288/pexels-photo-8844288.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      year: '1895-1902',
      yearHijri: '1313-1320 هـ',
      title: 'Premier Exil au Gabon',
      titleAr: 'النفي الأول إلى الغابون',
      description: 'Exil imposé par l\'administration coloniale française. Période de méditation et d\'écriture intensive.',
      descriptionAr: 'النفي المفروض من قبل الإدارة الاستعمارية الفرنسية. فترة تأمل وكتابة مكثفة.',
      image: 'https://images.pexels.com/photos/6231945/pexels-photo-6231945.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      year: '1907-1912',
      yearHijri: '1325-1330 هـ',
      title: 'Second Exil en Mauritanie',
      titleAr: 'النفي الثاني إلى موريتانيا',
      description: 'Deuxième exil à Boutilimit en Mauritanie. Composition de nombreuses œuvres spirituelles.',
      descriptionAr: 'النفي الثاني إلى بوتيليميت في موريتانيا. تأليف العديد من الأعمال الروحية.',
      image: 'https://images.pexels.com/photos/8844159/pexels-photo-8844159.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      year: '1927',
      yearHijri: '1346 هـ',
      title: 'Retour à Dieu',
      titleAr: 'العودة إلى الله',
      description: 'Décès de Serigne Touba à Diourbel. Son œuvre spirituelle perdure à travers ses disciples.',
      descriptionAr: 'وفاة سرين طوبى في جوربل. أعماله الروحية تستمر من خلال تلاميذه.',
      image: 'https://images.pexels.com/photos/8844288/pexels-photo-8844288.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
  ];

  return (
    <section id="vie-cheikh" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            Vie de Serigne Touba
          </h2>
          <p className="text-xl font-arabic text-gold-600 mb-6">
            حياة سرين طوبى أحمد بمبا
          </p>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            Découvrez les moments clés de la vie du fondateur de la confrérie mouride
          </p>
        </motion.div>

        {/* Desktop Timeline - Horizontal */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-gold-500 to-blue-500 transform -translate-y-1/2"></div>
            
            <div className="flex justify-between items-center relative">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center cursor-pointer group"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Timeline Dot */}
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full border-4 border-white shadow-lg z-10 mb-8 group-hover:scale-125 transition-transform duration-300"></div>
                  
                  {/* Content Card */}
                  <div className="bg-white rounded-2xl shadow-lg p-6 max-w-xs group-hover:shadow-xl transition-all duration-300 border border-islamic-100">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-800 mb-1">{event.year}</div>
                      <div className="text-sm font-arabic text-gold-600 mb-3">{event.yearHijri}</div>
                      <h3 className="text-lg font-bold text-blue-900 mb-2">{event.title}</h3>
                      <p className="text-sm font-arabic text-gold-600 mb-2">{event.titleAr}</p>
                      <p className="text-sm text-blue-700">{event.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline - Vertical with Accordion */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-gold-500 to-blue-500"></div>
            
            <div className="space-y-6">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-3 w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full border-4 border-white shadow-lg z-10 transform -translate-x-1/2"></div>
                  
                  {/* Content */}
                  <div className="ml-16">
                    <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
                      <button
                        onClick={() => setActiveItem(activeItem === index ? null : index)}
                        className="w-full p-6 text-left hover:bg-blue-50 transition-colors duration-200"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="text-xl font-bold text-blue-800 mb-1">{event.year}</div>
                            <div className="text-sm font-arabic text-gold-600 mb-2">{event.yearHijri}</div>
                            <h3 className="text-lg font-bold text-blue-900 mb-1">{event.title}</h3>
                            <p className="text-sm font-arabic text-gold-600">{event.titleAr}</p>
                          </div>
                          <div className="ml-4">
                            {activeItem === index ? (
                              <ChevronUpIcon className="w-5 h-5 text-blue-600" />
                            ) : (
                              <ChevronDownIcon className="w-5 h-5 text-blue-600" />
                            )}
                          </div>
                        </div>
                      </button>
                      
                      {activeItem === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="px-6 pb-6"
                        >
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-40 object-cover rounded-lg mb-4"
                          />
                          <p className="text-blue-700 mb-3">{event.description}</p>
                          <p className="text-sm font-arabic text-gold-600 leading-relaxed">{event.descriptionAr}</p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;