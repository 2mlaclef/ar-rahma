import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPinIcon, 
  EnvelopeIcon, 
  PhoneIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { name: 'Accueil', href: '#accueil', nameAr: 'الرئيسية' },
      { name: 'Vie du Cheikh', href: '#vie-cheikh', nameAr: 'حياة الشيخ' },
      { name: 'Écrits', href: '#ecrits', nameAr: 'الكتابات' },
      { name: 'Khassaïdes', href: '#khassaides', nameAr: 'القصائد' },
    ],
    resources: [
      { name: 'Bibliothèque', href: '#', nameAr: 'المكتبة' },
      { name: 'Audio', href: '#', nameAr: 'الصوتيات' },
      { name: 'Vidéos', href: '#', nameAr: 'الفيديوهات' },
      { name: 'Articles', href: '#', nameAr: 'المقالات' },
    ],
    community: [
      { name: 'Événements', href: '#', nameAr: 'الأحداث' },
      { name: 'Zawiya', href: '#', nameAr: 'الزاوية' },
      { name: 'Contact', href: '#', nameAr: 'اتصل بنا' },
      { name: 'Don', href: '#', nameAr: 'التبرع' },
    ],
  };

  return (
    <footer className="bg-gradient-to-br from-blue-50 to-white border-b border-blue-100 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & About */}
          <motion.div
            className="col-span-1 lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-6">
                 <img
              src="/images/13.png"
              alt="Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
              <div className="ml-3">
                <h3 className="text-xl font-bold text-blue-900">AR-RAHMA</h3>
                <p className="text-sm font-arabic text-gold-400">الرَّحْمَةُ</p>
              </div>
            </div>
            
            <p className="text-black mb-6 leading-relaxed">
              Site officiel dédié à la préservation et à la diffusion de l'héritage spirituel de Serigne Touba, fondateur de la confrérie mouride.
            </p>
            
            <p className="text-sm font-arabic text-gold-300 leading-relaxed">
              الموقع الرسمي المخصص للحفاظ على التراث الروحي لسرين طوبى ونشره، مؤسس الطريقة المريدية.
            </p>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold text-black mb-6">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group text-black hover:text-gold-400 transition-colors duration-200"
                  >
                    <span className="block">{link.name}</span>
                    <span className="block text-sm font-arabic text-blue-400 group-hover:text-gold-300">
                      {link.nameAr}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold text-black mb-6">Ressources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group text-black hover:text-gold-400 transition-colors duration-200"
                  >
                    <span className="block">{link.name}</span>
                    <span className="block text-sm font-arabic text-blue-400 group-hover:text-gold-300">
                      {link.nameAr}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold text-black mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-black">
                <MapPinIcon className="w-5 h-5 text-gold-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Touba, Diourbel</p>
                  <p className="text-sm font-arabic text-blue-400">طوبى، جوربل</p>
                  <p>Sénégal</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-black">
                <EnvelopeIcon className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <a href="mailto:contact@mouride.org" className="hover:text-gold-400 transition-colors duration-200">
                  contact@mouride.org
                </a>
              </div>
              
              <div className="flex items-center space-x-3 text-black">
                <PhoneIcon className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <a href="tel:+221771234567" className="hover:text-gold-400 transition-colors duration-200">
                  +221 77 123 45 67
                </a>
              </div>
              
              <div className="flex items-start space-x-3 text-black">
                <ClockIcon className="w-5 h-5 text-gold-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Ouvert 24h/24</p>
                  <p className="text-sm font-arabic text-blue-400">مفتوح 24 ساعة</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-blue-700 mt-12 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-black">
                © {currentYear} Site Mouride. Tous droits réservés.
              </p>
              <p className="text-sm font-arabic text-blue-400 mt-1">
                © {currentYear} الموقع المريدي. جميع الحقوق محفوظة.
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="#" className="text-black hover:text-gold-400 transition-colors duration-200 text-sm">
                Politique de confidentialité
              </a>
              <a href="#" className="text-black hover:text-gold-400 transition-colors duration-200 text-sm">
                Conditions d'utilisation
              </a>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-sm text-blue-400">
              Fait avec ❤️ pour la préservation du patrimoine spirituel mouride
            </p>
            <p className="text-sm font-arabic text-blue-400 mt-1">
              صُنع بـ ❤️ للحفاظ على التراث الروحي المريدي
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;