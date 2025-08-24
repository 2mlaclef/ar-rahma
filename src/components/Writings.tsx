import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MagnifyingGlassIcon, DocumentTextIcon, BookOpenIcon, HeartIcon } from '@heroicons/react/24/outline';

const Writings: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'Tous', nameAr: 'الكل' },
    { id: 'poetry', name: 'Poésie', nameAr: 'الشعر' },
    { id: 'theology', name: 'Théologie', nameAr: 'علم الكلام' },
    { id: 'jurisprudence', name: 'Jurisprudence', nameAr: 'الفقه' },
    { id: 'spirituality', name: 'Spiritualité', nameAr: 'الروحانية' },
  ];

  const writings = [
    {
      id: 1,
      title: 'Mawāhib al-Quddūs',
      titleAr: 'مواهب القدوس',
      category: 'poetry',
      excerpt: 'Un recueil de poèmes spirituels dédiés au Prophète Muhammad (PSL)...',
      excerptAr: 'مجموعة من القصائد الروحية المكرسة للنبي محمد صلى الله عليه وسلم...',
      pages: 156,
      language: 'Arabe',
      year: '1895',
      image: 'https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      featured: true,
    },
    {
      id: 2,
      title: 'Masālik al-Jinān',
      titleAr: 'مسالك الجنان',
      category: 'theology',
      excerpt: 'Traité théologique sur les voies spirituelles menant au paradis...',
      excerptAr: 'رسالة في اللاهوت حول الطرق الروحية المؤدية إلى الجنة...',
      pages: 89,
      language: 'Arabe',
      year: '1902',
      image: 'https://images.pexels.com/photos/4207891/pexels-photo-4207891.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      featured: false,
    },
    {
      id: 3,
      title: 'Muqaddimah',
      titleAr: 'المقدمة',
      category: 'jurisprudence',
      excerpt: 'Introduction aux principes fondamentaux du droit islamique...',
      excerptAr: 'مقدمة في المبادئ الأساسية للفقه الإسلامي...',
      pages: 67,
      language: 'Arabe',
      year: '1898',
      image: 'https://images.pexels.com/photos/4207894/pexels-photo-4207894.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      featured: false,
    },
    {
      id: 4,
      title: 'Nahj al-Qudāh',
      titleAr: 'نهج القضاة',
      category: 'jurisprudence',
      excerpt: 'Guide pour les juges et les arbitres selon la jurisprudence islamique...',
      excerptAr: 'دليل للقضاة والحكام وفقاً للفقه الإسلامي...',
      pages: 134,
      language: 'Arabe',
      year: '1910',
      image: 'https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      featured: false,
    },
    {
      id: 5,
      title: 'Jazā al-Shākir',
      titleAr: 'جزاء الشاكر',
      category: 'spirituality',
      excerpt: 'Réflexions sur la gratitude et la reconnaissance envers Allah...',
      excerptAr: 'تأملات في الشكر والامتنان لله تعالى...',
      pages: 78,
      language: 'Arabe',
      year: '1906',
      image: 'https://images.pexels.com/photos/4207891/pexels-photo-4207891.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      featured: false,
    },
    {
      id: 6,
      title: 'Tuhfat al-Atqiyā',
      titleAr: 'تحفة الأتقياء',
      category: 'spirituality',
      excerpt: 'Guide spirituel pour les âmes pieuses en quête de purification...',
      excerptAr: 'دليل روحي للنفوس التقية الباحثة عن التطهير...',
      pages: 112,
      language: 'Arabe',
      year: '1912',
      image: 'https://images.pexels.com/photos/4207894/pexels-photo-4207894.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      featured: true,
    },
  ];

  const filteredWritings = writings.filter(writing => {
    const matchesCategory = selectedCategory === 'all' || writing.category === selectedCategory;
    const matchesSearch = writing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         writing.titleAr.includes(searchTerm) ||
                         writing.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="ecrits" className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
            Écrits de Serigne Touba
          </h2>
          <p className="text-xl font-arabic text-gold-600 mb-6">
            كتابات سرين طوبى
          </p>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            Découvrez l'œuvre littéraire et spirituelle du fondateur de la confrérie mouride
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-blue-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher dans les écrits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-blue-200 rounded-full leading-5 bg-white placeholder-blue-400 focus:outline-none focus:placeholder-blue-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-blue-900"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-white text-blue-700 border border-blue-200 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <span className="block">{category.name}</span>
                <span className="block text-xs font-arabic opacity-75">{category.nameAr}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Writings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWritings.map((writing, index) => (
            <motion.div
              key={writing.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                writing.featured ? 'ring-2 ring-gold-400 ring-opacity-50' : ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <img
                  src={writing.image}
                  alt={writing.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  {writing.featured && (
                    <div className="bg-gold-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                      <HeartIcon className="w-3 h-3 mr-1" />
                      Featured
                    </div>
                  )}
                  <div className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {writing.pages} pages
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-blue-700">
                  {writing.year}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-blue-600 text-sm mb-3">
                  <BookOpenIcon className="w-4 h-4 mr-2" />
                  <span>{writing.language}</span>
                  <span className="mx-2">·</span>
                  <span className="capitalize">{categories.find(c => c.id === writing.category)?.name}</span>
                </div>
                
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {writing.title}
                </h3>
                <p className="text-lg font-arabic text-gold-600 mb-3">
                  {writing.titleAr}
                </p>
                
                <p className="text-blue-700 mb-4">
                  {writing.excerpt}
                </p>
                
                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 px-4 rounded-lg transition-all duration-300 font-semibold text-sm">
                    Lire
                  </button>
                  <button className="px-4 py-2 border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                    <DocumentTextIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredWritings.length === 0 && (
          <div className="text-center py-12">
            <BookOpenIcon className="w-16 h-16 text-blue-300 mx-auto mb-4" />
            <p className="text-lg text-blue-600">Aucun écrit trouvé pour cette recherche.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Writings;