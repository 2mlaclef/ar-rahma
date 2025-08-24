import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Accueil", href: "#accueil", nameAr: "الرئيسية" },
    { name: "Vie du Cheikh", href: "#vie-cheikh", nameAr: "حياة الشيخ" },
    { name: "Écrits", href: "#ecrits", nameAr: "الكتابات" },
    { name: "Sermons", href: "#sermons", nameAr: "الخطب" },
    { name: "Khassaïdes", href: "#khassaides", nameAr: "القصائد" },
    { name: "Direct", href: "#direct", nameAr: "البث المباشر" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-blue-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="/images/13.png"
              alt="Logo"
              className="w-10 h-10 rounded-full object-cover"
            />

            <div className="ml-3">
              <h1 className="text-xl font-bold text-blue-900">AR-RAHMA</h1>
              <p className="text-xs text-gold-500 font-arabic">الرَّحْمَةُ</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="group relative px-3 py-2 text-sm font-medium text-blue-950 hover:text-gold-500
transition-colors duration-200"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <span className="block">{link.name}</span>
                <span
                  className="block text-xs font-arabic text-gold-500 
"
                >
                  {link.nameAr}
                </span>
                <span
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500
 to-gold-500 group-hover:w-full transition-all duration-300"
                ></span>
              </motion.a>
            ))}
          </div>

          {/* Language Selector */}
          <div className="hidden md:flex items-center space-x-2">
            <select className="text-sm border border-blue-200 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
              <option value="wo">Wolof</option>
            </select>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-islamic-700 hover:text-islamic-900 hover:bg-islamic-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-islamic-500"
              aria-expanded="false"
            >
              <span className="sr-only">Ouvrir le menu principal</span>
              {isMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-islamic-100">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-3 py-2 text-base font-medium text-islamic-700 hover:text-islamic-900 hover:bg-islamic-50 rounded-md transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="block">{link.name}</span>
                    <span className="block text-sm font-arabic text-blue-500">
                      {link.nameAr}
                    </span>
                  </a>
                ))}
                <div className="px-3 py-2">
                  <select className="w-full text-sm border border-islamic-200 rounded-md px-2 py-1 focus:ring-2 focus:ring-islamic-500 focus:border-transparent">
                    <option value="fr">Français</option>
                    <option value="ar">العربية</option>
                    <option value="wo">Wolof</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
