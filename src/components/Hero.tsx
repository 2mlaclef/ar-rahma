import React, { useState, useEffect } from "react";
import { PlayIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { motion, AnimatePresence } from "framer-motion";

const Hero: React.FC = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const toggleVideo = () => {
    setShowVideo(true);
  };

  const closeVideo = () => {
    setShowVideo(false);
    setVideoLoaded(false);
  };

  // Empêcher le défilement quand la vidéo est ouverte
  useEffect(() => {
    if (showVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showVideo]);

  return (
    <div className="relative">
      {/* Barre de navigation simulée */}
      <nav className="fixed top-0 left-0 w-full bg-blue-900 text-white p-4 z-40 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-xl font-bold">AR-RAHMA</div>
          <div className="flex space-x-6">
            <a href="#accueil" className="hover:text-yellow-400">
              Accueil
            </a>
            <a href="#about" className="hover:text-yellow-400">
              À propos
            </a>
            <a href="#services" className="hover:text-yellow-400">
              Services
            </a>
            <a href="#contact" className="hover:text-yellow-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Video Overlay - Mode Cinéma */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            className="fixed inset-0 z-50 bg-black bg-opacity-50 flex flex-col items-center justify-start pt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Bouton de fermeture */}
            <button
              onClick={closeVideo}
              className="absolute top-20 right-6 z-50 text-white bg-red-600 rounded-full p-2 hover:bg-red-700 transition-colors"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>

            {/* Titre de la vidéo */}
            <div className="text-center mb-4 mt-4">
              <h2 className="text-2xl font-bold text-white">
                Direct Live - AR-RAHMA
              </h2>
              <p className="text-gray-300">Événement en direct</p>
            </div>

            {/* Conteneur vidéo */}
            <div className="relative w-full max-w-4xl xl:max-w-6xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/Lo1IYFT1Kjk?autoplay=1&mute=0&controls=1&rel=0"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                title="YouTube video player"
                onLoad={() => setVideoLoaded(true)}
              ></iframe>

              {/* Loader pendant le chargement */}
              {!videoLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-400"></div>
                </div>
              )}
            </div>

            {/* Description sous la vidéo */}
            <div className="max-w-4xl mt-6 text-gray-300 text-center px-4">
              <p>
                Rejoignez-nous pour ce direct exceptionnel. N'oubliez pas de
                vous abonner à notre chaîne et d'activer les notifications.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Hero principale */}
      <section
        id="accueil"
        className="relative h-screen flex overflow-hidden bg-gradient-to-br from-blue-900 to-blue-700 pt-16"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat opacity-20"
            style={{ backgroundImage: `url('/images/2p.jpg')` }}
          />
          <div className="absolute inset-0 bg-black/15" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between h-full px-4 sm:px-6 lg:px-8">
          {/* Left Side - Serigne Touba Image */}
          <div className="w-full md:w-2/5 h-1/2 md:h-full flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-4 border-yellow-400 shadow-2xl"
            >
              <img
                src="/images/14.png"
                alt="Serigne Touba"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full md:w-3/5 h-1/2 md:h-full flex flex-col items-center justify-center text-white text-center md:text-left md:items-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                <span
                  className="block text-yellow-400 mb-2"
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  بسم الله الرحمن الرحيم
                </span>
                <span className="block mt-2">AR-RAHMA</span>
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl mb-6 font-light">
                WAKEUR SERIGNE MBACKE ABDOULAHI
              </p>
              <p
                className="text-lg sm:text-xl mb-8 font-light"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                الشيخ أحمدو بمبا "خادم الرسول" مؤسس المريدية
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <button
                onClick={toggleVideo}
                className="group flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <PlayIcon className="w-6 h-6" />
                <span>Direct Live</span>
                <span style={{ fontFamily: "Arial, sans-serif" }}>
                  البث المباشر
                </span>
              </button>

              <button className="group flex items-center space-x-3 border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
                <span>Découvrir</span>
                <span style={{ fontFamily: "Arial, sans-serif" }}>اكتشف</span>
              </button>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
