import React, { useState, useRef, useEffect } from 'react';
import { PlayIcon, PauseIcon, SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

interface AudioPlayerProps {
  title: string;
  titleAr: string;
  artist: string;
  audioUrl: string;
  duration: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  title,
  titleAr,
  artist,
  audioUrl,
  duration,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setTotalDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const clickRatio = clickX / width;
    
    audio.currentTime = clickRatio * totalDuration;
    setCurrentTime(audio.currentTime);
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      className="bg-gradient-to-r from-islamic-800 to-islamic-900 text-white p-4 rounded-lg shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <audio ref={audioRef} src={audioUrl} />
      
      <div className="flex items-center space-x-4">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="w-12 h-12 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full flex items-center justify-center hover:from-gold-600 hover:to-gold-700 transition-all duration-200 shadow-lg"
        >
          {isPlaying ? (
            <PauseIcon className="w-6 h-6 text-white" />
          ) : (
            <PlayIcon className="w-6 h-6 text-white ml-1" />
          )}
        </button>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <h4 className="text-lg font-semibold text-white truncate">{title}</h4>
          <p className="text-sm font-arabic text-gold-300 truncate">{titleAr}</p>
          <p className="text-sm text-islamic-300 truncate">{artist}</p>
        </div>

        {/* Mute Button */}
        <button
          onClick={toggleMute}
          className="p-2 text-islamic-300 hover:text-white transition-colors duration-200"
        >
          {isMuted ? (
            <SpeakerXMarkIcon className="w-5 h-5" />
          ) : (
            <SpeakerWaveIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div
          className="w-full bg-islamic-700 rounded-full h-2 cursor-pointer"
          onClick={handleProgressClick}
        >
          <div
            className="bg-gradient-to-r from-gold-500 to-gold-600 h-2 rounded-full relative"
            style={{ width: `${totalDuration ? (currentTime / totalDuration) * 100 : 0}%` }}
          >
            <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gold-400 rounded-full shadow-lg"></div>
          </div>
        </div>
        
        <div className="flex justify-between text-xs text-islamic-300 mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(totalDuration) || duration}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default AudioPlayer;