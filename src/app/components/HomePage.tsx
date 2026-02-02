import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface HomePageProps {
  onStart: () => void;
}

export function HomePage({ onStart }: HomePageProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${month}.${day}.${year} ${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className="size-full flex items-center justify-center relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="size-full" style={{
          backgroundImage: 'linear-gradient(#ff0000 1px, transparent 1px), linear-gradient(90deg, #ff0000 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Red glow background */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
        style={{
          backgroundColor: '#ff0000'
        }}
      />

      <div className="relative z-10 text-center px-8">
        {/* Title with glitch effect */}
        <motion.div
          className="mb-16"
          animate={{
            textShadow: [
              '0 0 10px #ff0000, 0 0 20px #ff0000',
              '2px 2px 0px #ff0000, -2px -2px 0px #ff0000',
              '0 0 10px #ff0000, 0 0 20px #ff0000',
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        >
        </motion.div>

        {/* Pulsing scanlines */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,0,0,0.1) 0px, transparent 2px, transparent 4px)',
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        />

        {/* Start button */}
        <motion.button
          onClick={onStart}
          className="relative px-11 py-4 border-[1.5px] overflow-hidden group text-center"
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontWeight: 700,
            fontSize: '1.33rem',
            color: '#000',
            borderColor: '#ff0000',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            boxShadow: '0 0 20px #ff0000, inset 0 0 20px rgba(255,0,0,0.5)'
          }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 40px #ff0000, inset 0 0 40px rgba(255,0,0,0.8)'
          }}
          whileTap={{ scale: 0.95 }}
          animate={{
            scale: [1, 1.015, 1, 1.025, 1],
            boxShadow: [
              '0 0 20px #ff0000, inset 0 0 20px rgba(255,0,0,0.5)',
              '0 0 28px #ff0000, inset 0 0 25px rgba(255,0,0,0.6)',
              '0 0 20px #ff0000, inset 0 0 20px rgba(255,0,0,0.5)',
              '0 0 32px #ff0000, inset 0 0 28px rgba(255,0,0,0.7)',
              '0 0 20px #ff0000, inset 0 0 20px rgba(255,0,0,0.5)',
            ]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            times: [0, 0.15, 0.3, 0.45, 1],
            ease: "easeInOut"
          }}
        >
          <span className="relative z-10 font-[Jacquarda_Bastarda_9] font-[Jacquard_12] font-[Jersey_15] text-[18px] text-[rgb(255,0,0)] font-[Orbitron]">ask the pangool</span>
        </motion.button>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'~/roog/A LEEP À JOON MAAGA'}
      </div>
      <div className="absolute top-4 right-4 text-xs flex flex-col items-start" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        <div>{formatDateTime(currentTime).split(' ')[1]}</div>
        <div>{formatDateTime(currentTime).split(' ')[0]}</div>
      </div>
      <div className="absolute bottom-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'STATUS: PAMGOOL IS READY'}
      </div>
      <div className="absolute bottom-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'VER 1.0'}
      </div>
    </div>
  );
}