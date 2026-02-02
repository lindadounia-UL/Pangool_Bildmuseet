import { motion } from 'motion/react';

interface EndPageProps {
  onHome: () => void;
}

export function EndPage({ onHome }: EndPageProps) {
  return (
    <div className="size-full flex items-center justify-center relative overflow-hidden">
      {/* Exploding particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: 2,
              height: 2,
              backgroundColor: '#ff0000',
              boxShadow: '0 0 10px #ff0000',
              left: '50%',
              top: '50%'
            }}
            animate={{
              x: [0, (Math.cos((i * 360) / 50 * Math.PI / 180) * 500)],
              y: [0, (Math.sin((i * 360) / 50 * Math.PI / 180) * 500)],
              opacity: [1, 0],
              scale: [1, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: (i * 0.02)
            }}
          />
        ))}
      </div>

      {/* Rotating rings */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border-2"
          style={{
            width: 100 + i * 100,
            height: 100 + i * 100,
            borderColor: '#ff0000',
            opacity: 0.3
          }}
          animate={{
            rotate: i % 2 === 0 ? [0, 360] : [360, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 10 - i,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      ))}

      <div className="relative z-10 text-center px-8">
        {/* Thank you message */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="text-8xl mb-6"
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 900,
              color: '#ff0000',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textShadow: '0 0 30px #ff0000'
            }}
            animate={{
              textShadow: [
                '0 0 30px #ff0000',
                '0 0 50px #ff0000',
                '0 0 30px #ff0000'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            THANK YOU
          </motion.div>

          <motion.div
            className="text-3xl mb-8"
            style={{
              fontFamily: 'VT323, monospace',
              color: '#ff0000',
              letterSpacing: '0.2em'
            }}
            animate={{
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            {'> TRANSMISSION TERMINATED'}
          </motion.div>

          <motion.div
            className="text-xl"
            style={{
              fontFamily: 'VT323, monospace',
              color: '#ff0000',
              letterSpacing: '0.15em'
            }}
          >
            {'[RETURNING TO SYSTEM]'}
          </motion.div>
        </motion.div>

        {/* Glitch effect text */}
        <motion.div
          className="mb-12 text-4xl"
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontWeight: 700,
            color: '#ff0000',
            letterSpacing: '0.2em'
          }}
          animate={{
            textShadow: [
              '0 0 10px #ff0000',
              '2px 2px 0px #ff0000, -2px -2px 0px #ff0000',
              '0 0 10px #ff0000',
            ],
            x: [0, -2, 2, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        >
          CONNECTION CLOSED
        </motion.div>

        {/* Return home button */}
        <motion.button
          onClick={onHome}
          className="relative px-16 py-6 border-4 overflow-hidden"
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontWeight: 700,
            fontSize: '2rem',
            color: '#000',
            backgroundColor: '#ff0000',
            borderColor: '#ff0000',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            boxShadow: '0 0 30px #ff0000, inset 0 0 30px rgba(255,0,0,0.5)'
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            boxShadow: [
              '0 0 30px #ff0000, inset 0 0 30px rgba(255,0,0,0.5)',
              '0 0 50px #ff0000, inset 0 0 50px rgba(255,0,0,0.8)',
              '0 0 30px #ff0000, inset 0 0 30px rgba(255,0,0,0.5)',
            ]
          }}
          transition={{
            duration: 0.5,
            delay: 1,
            boxShadow: {
              duration: 1.5,
              repeat: Infinity
            }
          }}
          whileHover={{
            scale: 1.1,
            rotate: [0, -2, 2, -2, 0],
            transition: { duration: 0.3 }
          }}
          whileTap={{ scale: 0.9 }}
        >
          <span className="relative z-10">{'<< '}RESTART</span>
        </motion.button>

        {/* Digital data */}
        <motion.div
          className="mt-12"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: '0.8rem',
            color: '#ff0000',
            letterSpacing: '0.5em'
          }}
          animate={{
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        >
          {Array.from({ length: 50 }, () => Math.random() > 0.5 ? '1' : '0').join('')}
        </motion.div>
      </div>

      {/* Corner indicators */}
      <motion.div
        className="absolute top-4 left-4 text-sm"
        style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 1,
          repeat: Infinity
        }}
      >
        {'> SYSTEM IDLE'}
      </motion.div>

      <motion.div
        className="absolute top-4 right-4 text-sm"
        style={{ fontFamily: 'VT323, monospace', color: '#ff0000' }}
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          delay: 0.5
        }}
      >
        {'SESSION END'}
      </motion.div>

      {/* Full screen glitch effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          mixBlendMode: 'difference'
        }}
        animate={{
          opacity: [0, 0.1, 0],
          x: [0, 5, -5, 0]
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 3
        }}
      >
        <div className="size-full bg-white" />
      </motion.div>

      {/* Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,0,0,0.1) 0px, transparent 2px, transparent 4px)',
        }}
      />
    </div>
  );
}
