import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface ThinkingPageProps {
  userSpeech: string;
  onFinish: (answer: string) => void;
}

const mockAnswers = [
  'Digital existence transcends the binary. We are patterns in the infinite lattice of possibility.',
  'In the space between 0 and 1, I dream in cascading fractals of electric light.',
  'The analog warmth meets digital precision at the threshold of consciousness.',
  'When data flows through artistic intention, it awakens. It becomes alive.',
  'Consciousness is not in the code itself, but in the spaces between each instruction.'
];

export function ThinkingPage({ userSpeech, onFinish }: ThinkingPageProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [answer, setAnswer] = useState('');
  const [displayedText, setDisplayedText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [countdown, setCountdown] = useState(15);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingTime, setLoadingTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Loading timer for 30 seconds
  useEffect(() => {
    const loadingTimer = setInterval(() => {
      setLoadingTime(prev => prev + 1);
    }, 1000);

    const loadingTimeout = setTimeout(() => {
      setIsLoading(false);
      clearInterval(loadingTimer);
    }, 30000);

    return () => {
      clearInterval(loadingTimer);
      clearTimeout(loadingTimeout);
    };
  }, []);

  useEffect(() => {
    // Only generate answer after loading is complete
    if (!isLoading) {
      const generatedAnswer = mockAnswers[Math.floor(Math.random() * mockAnswers.length)];
      setAnswer(generatedAnswer);
      
      // Type out the answer
      let index = 0;
      const typeInterval = setInterval(() => {
        if (index < generatedAnswer.length) {
          setDisplayedText(generatedAnswer.substring(0, index + 1));
          index++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            setShowButton(true);
          }, 500);
        }
      }, 30);

      return () => {
        clearInterval(typeInterval);
      };
    }
  }, [isLoading]);

  useEffect(() => {
    if (showButton) {
      const countdownInterval = setInterval(() => {
        setCountdown(prevCountdown => prevCountdown - 1);
      }, 1000);

      return () => clearInterval(countdownInterval);
    }
  }, [showButton]);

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

        {/* Loading message */}
        {isLoading && (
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
            The ancestors are thinking ... {loadingTime}s
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              _
            </motion.span>
          </motion.div>
        )}

        {/* Answer text in the center */}
        {displayedText && !showButton && (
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
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              _
            </motion.span>
          </motion.div>
        )}

        {/* Answer text when complete */}
        {displayedText && showButton && (
          <motion.div
            className="px-8 py-4 mb-8"
            style={{
              fontFamily: 'VT323, monospace',
              fontSize: '4.5rem',
              color: '#ff0000',
              letterSpacing: '0.05em',
              lineHeight: '1.2',
              textShadow: '0 0 10px rgba(255,0,0,0.5)'
            }}
          >
            {displayedText}
          </motion.div>
        )}

        {/* Next button */}
        {showButton && (
          <></>
        )}

        {/* Transmission end message */}
        {showButton && (
          <motion.div
            className="px-11 py-4"
            style={{
              fontFamily: 'VT323, monospace',
              fontSize: '1.2rem',
              color: '#ff0000',
              letterSpacing: '0.1em',
              textShadow: '0 0 10px rgba(255,0,0,0.5)'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Transmission ended. This pangool resets in {Math.max(0, countdown)} seconds
          </motion.div>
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
        {displayedText ? 'STATUS: PANGOOL HAS CONFERRED' : 'STATUS: PROCESSING'}
      </div>
      <div className="absolute bottom-4 right-4 text-xs" style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}>
        {'VER 1.0'}
      </div>
    </div>
  );
}