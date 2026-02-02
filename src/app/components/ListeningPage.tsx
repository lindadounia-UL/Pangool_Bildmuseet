import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface ListeningPageProps {
  onFinish: (speech: string) => void;
}

const mockPhrases = [
  'What is the meaning of digital existence?',
  'Can machines dream in electric colors?',
  'Tell me about the space between analog and digital',
  'What happens when data becomes art?',
  'How do you define consciousness in code?'
];

export function ListeningPage({ onFinish }: ListeningPageProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [detectedText, setDetectedText] = useState('');
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Simulate listening and text detection
    const textTimeout = setTimeout(() => {
      const randomPhrase = mockPhrases[Math.floor(Math.random() * mockPhrases.length)];
      let currentText = '';
      let index = 0;

      const typeInterval = setInterval(() => {
        if (index < randomPhrase.length) {
          currentText += randomPhrase[index];
          setDetectedText(currentText);
          index++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            setShowButton(true);
          }, 500);
        }
      }, 50);
    }, 2000);

    return () => {
      clearTimeout(textTimeout);
    };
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

        {/* "listening" text pulsing like heartbeat */}
        {!showButton && (
          <motion.div
            className="px-11 py-4"
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 700,
              fontSize: '1.33rem',
              color: '#ff0000',
              letterSpacing: '0.2em',
              textTransform: 'lowercase',
              textShadow: '0 0 20px #ff0000'
            }}
            animate={{
              scale: [1, 1.015, 1, 1.025, 1],
              textShadow: [
                '0 0 20px #ff0000',
                '0 0 28px #ff0000',
                '0 0 20px #ff0000',
                '0 0 32px #ff0000',
                '0 0 20px #ff0000',
              ]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              times: [0, 0.15, 0.3, 0.45, 1],
              ease: "easeInOut"
            }}
          >
            listening
          </motion.div>
        )}

        {/* Next button */}
        {showButton && (
          <motion.button
            onClick={() => onFinish(detectedText)}
            className="px-11 py-4 border-[1.5px] overflow-hidden group"
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 700,
              fontSize: '1.33rem',
              color: '#ff0000',
              borderColor: '#ff0000',
              backgroundColor: 'transparent',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              boxShadow: '0 0 20px #ff0000, inset 0 0 20px rgba(255,0,0,0.5)'
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              type: 'spring',
              stiffness: 260,
              damping: 20
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px #ff0000, inset 0 0 40px rgba(255,0,0,0.8)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            {'> '}send
          </motion.button>
        )}
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'>> PANGOOL IN SESSION'}
      </div>
      <div className="absolute top-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {formatDateTime(currentTime)}
      </div>
      <div className="absolute bottom-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {detectedText ? `INPUT: ${detectedText}` : 'STATUS: LISTENING'}
      </div>
      <div className="absolute bottom-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'VER 1.0'}
      </div>
    </div>
  );
}
