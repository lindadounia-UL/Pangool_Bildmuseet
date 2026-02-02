import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface ThemeSelectionPageProps {
  onSelectTheme: (theme: string) => void;
}

const themes = ['work', 'love', 'health', 'fortune', 'growth', 'being'];

export function ThemeSelectionPage({ onSelectTheme }: ThemeSelectionPageProps) {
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

      <div className="relative z-10 text-center px-8 max-w-4xl">
        {/* Title */}
        <motion.div
          className="mb-12"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: '2rem',
            color: '#ff0000',
            letterSpacing: '0.1em',
            textShadow: '0 0 10px rgba(255,0,0,0.5)'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          What's on your mind, mortal?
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

        {/* Theme buttons grid */}
        <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
          {themes.map((theme, index) => (
            <motion.button
              key={theme}
              onClick={() => onSelectTheme(theme)}
              className="relative px-8 py-6 border-[1.5px] overflow-hidden group"
              style={{
                fontFamily: 'VT323, monospace',
                fontSize: '1.5rem',
                color: '#ff0000',
                borderColor: '#ff0000',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                boxShadow: '0 0 15px rgba(255,0,0,0.3), inset 0 0 15px rgba(255,0,0,0.2)'
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 30px rgba(255,0,0,0.8), inset 0 0 30px rgba(255,0,0,0.5)',
                backgroundColor: 'rgba(255,0,0,0.1)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Background effect on hover */}
              <motion.div
                className="absolute inset-0 bg-red-600 opacity-0 group-hover:opacity-10"
                transition={{ duration: 0.2 }}
              />
              <span className="relative z-10">{theme}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'>> THEME SELECTION'}
      </div>
      <div className="absolute top-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {formatDateTime(currentTime)}
      </div>
      <div className="absolute bottom-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'STATUS: AWAITING THEME'}
      </div>
      <div className="absolute bottom-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'VER 1.0'}
      </div>
    </div>
  );
}
