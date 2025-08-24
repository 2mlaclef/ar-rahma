import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MusicalNoteIcon, HeartIcon, PlayIcon } from '@heroicons/react/24/outline';
import AudioPlayer from './AudioPlayer';

const Khassaides: React.FC = () => {
  const [selectedKhassaide, setSelectedKhassaide] = useState<number | null>(null);

  const khassaides = [
    {
      id: 1,
      title: 'Mawlūd Khadīmī',
      titleAr: 'مولود خديمي',
      artist: 'Cheikh Abdou Khadre Mbacké',
      duration: '25:30',
      audioUrl: '/audio/mawlud-khadimi.mp3', // This would be a real audio file
      description: 'Éloge du Prophète Muhammad composé par Serigne Touba',
      descriptionAr: 'مدح النبي محمد صلى الله عليه وسلم من تأليف سرين طوبى',
      category: 'Mawlūd',
      views: '2.5M',
      featured: true,
      image: 'https://images.pexels.com/photos/6231945/pexels-photo-6231945.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      id: 2,
      title: 'Jadhb al-Qulūb',
      titleAr: 'جذب القلوب',
      artist: 'Serigne Moustapha Mbacké',
      duration: '18:45',
      audioUrl: '/audio/jadhb-quloub.mp3',
      description: 'Poème mystique sur l\'attraction des cœurs vers Allah',
      descriptionAr: 'قصيدة صوفية عن جذب القلوب إلى الله',
      category: 'Spiritualité',
      views: '1.8M',
      featured: false,
      image: 'https://images.pexels.com/photos/8844159/pexels-photo-8844159.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      id: 3,
      title: 'Nahj Rijāl Allah',
      titleAr: 'نهج رجال الله',
      artist: 'Serigne Saliou Mbacké', 
      duration: '22:15',
      audioUrl: '/audio/nahj-rijal.mp3',
      description: 'La voie des hommes de Dieu selon la tradition mouride',
      descriptionAr: 'طريق رجال الله حسب التقليد المريدي',
      category: 'Enseignement',
      views: '1.2M',
      featured: false,
      image: 'https://images.pexels.com/photos/8844288/pexels-photo-8844288.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      id: 4,
      title: 'Tawassul bi Khadīm',
      titleAr: 'توسل بالخديم',
      artist: 'Serigne Bara Mbacké',
      duration: '15:20',
      audioUrl: '/audio/tawassul.mp3',
      description: 'Invocation par l\'intercession de Serigne Touba',
      descriptionAr: 'دعاء بتوسط سرين طوبى',
      category: 'Invocation',
      views: '900K',
      featured: true,
      image: 'https://images.pexels.com/photos/6231945/pexels-photo-6231945.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
    {
      id: 5,
      title: 'Wird Khadīmī',
      titleAr: 'ورد خديمي',
      artist: 'Collectif des Talibés',
      duration: '35:45',
      audioUrl: '/audio/wird-khadimi.mp3',
      description: 'Récitation collective du wird quotidien des mourides',
      descriptionAr: 'تلاوة جماعية للورد اليومي للمريدين',
      category: 'Wird',
      views: '3.1M',
      featured: true,
      image: 'https://images.pexels.com/photos/8844159/pexels-photo-8844159.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
        {
      id: 5,
      title: 'Wird Khadīmī',
      titleAr: 'ورد خديمي',
      artist: 'Collectif des Talibés',
      duration: '35:45',
      audioUrl: '/audio/wird-khadimi.mp3',
      description: 'Récitation collective du wird quotidien des mourides',
      descriptionAr: 'تلاوة جماعية للورد اليومي للمريدين',
      category: 'Wird',
      views: '3.1M',
      featured: true,
      image: 'https://images.pexels.com/photos/8844159/pexels-photo-8844159.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    },
  ];

  const categories = ['Tous', 'Mawlūd', 'Spiritualité', 'Enseignement', 'Invocation', 'Wird'];

  return (
    <section id="khassaides" className="py-16 lg:py-24 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Khassaïdes et Récitations
          </h2>
          <p className="text-xl font-arabic text-gold-400 mb-6">
            القصائد والتلاوات
          </p>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Écoutez les plus belles récitations de l'œuvre poétique de Serigne Touba
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full text-sm font-medium bg-blue-700/50 text-blue-200 border border-blue-600 hover:border-gold-400 hover:text-gold-400 transition-all duration-200"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Audio Player */}
        {selectedKhassaide && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AudioPlayer
              title={khassaides.find(k => k.id === selectedKhassaide)?.title || ''}
              titleAr={khassaides.find(k => k.id === selectedKhassaide)?.titleAr || ''}
              artist={khassaides.find(k => k.id === selectedKhassaide)?.artist || ''}
              audioUrl={khassaides.find(k => k.id === selectedKhassaide)?.audioUrl || ''}
              duration={khassaides.find(k => k.id === selectedKhassaide)?.duration || ''}
            />
          </motion.div>
        )}

        {/* Khassaides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {khassaides.map((khassaide, index) => (
            <motion.div
              key={khassaide.id}
              className={`bg-blue-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-blue-700/50 transition-all duration-300 transform hover:-translate-y-2 border border-blue-700 hover:border-gold-400/50 ${
                khassaide.featured ? 'ring-2 ring-gold-400/30' : ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <img
                  src={khassaide.image}
                  alt={khassaide.title}
                  className="w-full h-48 object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                
                <div className="absolute top-4 right-4 flex space-x-2">
                  {khassaide.featured && (
                    <div className="bg-gold-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                      <HeartIcon className="w-3 h-3 mr-1" />
                      Popular
                    </div>
                  )}
                  <div className="bg-blue-600/80 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {khassaide.views}
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <button
                    onClick={() => setSelectedKhassaide(khassaide.id)}
                    className="w-12 h-12 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full flex items-center justify-center hover:from-gold-600 hover:to-gold-700 transition-all duration-200 shadow-lg mb-2"
                  >
                    <PlayIcon className="w-6 h-6 text-white ml-1" />
                  </button>
                  <div className="text-white">
                    <div className="text-xs bg-islamic-800/60 backdrop-blur-sm px-2 py-1 rounded text-gold-300">
                      {khassaide.duration}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gold-400 text-sm mb-3">
                  <MusicalNoteIcon className="w-4 h-4 mr-2" />
                  <span>{khassaide.category}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">
                  {khassaide.title}
                </h3>
                <p className="text-lg font-arabic text-gold-400 mb-3">
                  {khassaide.titleAr}
                </p>
                
                <p className="text-blue-300 text-sm mb-2">
                  Par {khassaide.artist}
                </p>
                
                <p className="text-blue-200 text-sm mb-4">
                  {khassaide.description}
                </p>
                <p className="text-sm font-arabic text-gold-300 leading-relaxed mb-4">
                  {khassaide.descriptionAr}
                </p>
                
                <button
                  onClick={() => setSelectedKhassaide(khassaide.id)}
                  className="w-full bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 text-white py-2 px-4 rounded-lg transition-all duration-300 font-semibold text-sm border border-blue-600 hover:border-gold-400"
                >
                  Écouter
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Fixed Player */}
        {selectedKhassaide && (
          <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
            <AudioPlayer
              title={khassaides.find(k => k.id === selectedKhassaide)?.title || ''}
              titleAr={khassaides.find(k => k.id === selectedKhassaide)?.titleAr || ''}
              artist={khassaides.find(k => k.id === selectedKhassaide)?.artist || ''}
              audioUrl={khassaides.find(k => k.id === selectedKhassaide)?.audioUrl || ''}
              duration={khassaides.find(k => k.id === selectedKhassaide)?.duration || ''}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Khassaides;