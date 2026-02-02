import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface AnswerPageProps {
  answer: string;
  onNext: () => void;
}

export function AnswerPage({ answer, onNext }: AnswerPageProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index < answer.length) {
        setDisplayedText(answer.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [answer]);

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

        {/* Answer text centered on the page */}
        <motion.div
          className="px-8 py-4"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: '1.5rem',
            color: '#ff0000',
            letterSpacing: '0.05em',
            lineHeight: '1.6',
            textShadow: '0 0 10px rgba(255,0,0,0.5)'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {displayedText}
          {displayedText.length < answer.length && (
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              _
            </motion.span>
          )}
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'>> PANGOOL IN SESSION'}
      </div>
      <div className="absolute top-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {formatDateTime(currentTime)}
      </div>
      <div className="absolute bottom-4 left-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'STATUS: COMPLETE'}
      </div>
      <div className="absolute bottom-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'VER 1.0'}
      </div>
    </div>
  );
}
