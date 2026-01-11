import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Emotion } from '../types';

interface CharacterCanvasProps {
  emotion: Emotion;
  onClick: () => void;
}

export const CharacterCanvas: React.FC<CharacterCanvasProps> = ({ emotion, onClick }) => {
  const controls = useAnimation();
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  // Pencil texture filter
  const svgFilter = (
    <defs>
      <filter id="pencilTexture">
        <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
      </filter>
    </defs>
  );

  // Shape variants
  const circlePath = "M 50 10 C 20 10 10 30 10 50 C 10 80 20 90 50 90 C 80 90 90 80 90 50 C 90 20 80 10 50 10 Z";
  const distortedCirclePath = "M 52 12 C 18 8 8 32 12 52 C 8 82 22 92 48 88 C 78 92 92 78 88 48 C 92 18 78 8 52 12 Z";
  const trianglePath = "M 50 10 L 90 80 L 10 80 Z";

  useEffect(() => {
    // Idle animation loop
    const sequence = async () => {
      if (emotion === Emotion.STRESSED) {
         await controls.start({
          d: trianglePath,
          transition: { duration: 0.3, type: "spring", stiffness: 300 }
        });
        controls.start({
          x: [0, -2, 2, -2, 0],
          transition: { repeat: Infinity, duration: 0.2 }
        });
      } else {
        controls.stop();
        controls.start({
            x: 0,
            d: [circlePath, distortedCirclePath, circlePath],
            transition: {
                d: {
                    repeat: Infinity,
                    repeatType: "reverse",
                    duration: 1.5,
                    ease: "easeInOut"
                }
            }
        });
        
        // Float animation
        if (emotion === Emotion.HAPPY || emotion === Emotion.NEUTRAL) {
             controls.start({
                y: [0, -10, 0],
                rotate: emotion === Emotion.HAPPY ? [0, 5, -5, 0] : 0,
                transition: {
                    y: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                    rotate: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                }
            });
        }
      }
    };
    sequence();
  }, [emotion, controls]);

  // Handle click for particle effect
  const handleClick = (e: React.MouseEvent) => {
    onClick();
    // Add particles
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newParticles = Array.from({ length: 5 }).map((_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 40,
      y: y + (Math.random() - 0.5) * 40
    }));
    
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id < Date.now()));
    }, 1000);
  };

  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96 cursor-pointer select-none" onClick={handleClick}>
        {/* Particles */}
        {particles.map(p => (
            <motion.div
                key={p.id}
                initial={{ opacity: 1, scale: 1, x: p.x, y: p.y }}
                animate={{ opacity: 0, scale: 0, y: p.y - 50 }}
                transition={{ duration: 0.8 }}
                className="absolute w-2 h-2 bg-gray-600 rounded-full pointer-events-none"
                style={{ filter: 'blur(0.5px)' }}
            />
        ))}

      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        {svgFilter}
        
        {/* Body */}
        <motion.path
          animate={controls}
          fill="white"
          stroke="#2d2d2d"
          strokeWidth="1.5"
          filter="url(#pencilTexture)"
          className="drop-shadow-lg"
        />

        {/* Eyes */}
        <motion.g animate={emotion === Emotion.STRESSED ? { y: 15, scaleY: 0.5 } : { y: 0, scaleY: 1 }}>
            {emotion === Emotion.STRESSED ? (
                 <>
                  <circle cx="35" cy="40" r="2" fill="#2d2d2d" filter="url(#pencilTexture)" />
                  <circle cx="65" cy="40" r="2" fill="#2d2d2d" filter="url(#pencilTexture)" />
                  <line x1="30" y1="35" x2="40" y2="45" stroke="#2d2d2d" strokeWidth="1" />
                  <line x1="40" y1="35" x2="30" y2="45" stroke="#2d2d2d" strokeWidth="1" />
                  <line x1="60" y1="35" x2="70" y2="45" stroke="#2d2d2d" strokeWidth="1" />
                  <line x1="70" y1="35" x2="60" y2="45" stroke="#2d2d2d" strokeWidth="1" />
                 </>
            ) : (
                <>
                    <ellipse cx="35" cy="45" rx="3" ry="5" fill="#2d2d2d" filter="url(#pencilTexture)" />
                    <ellipse cx="65" cy="45" rx="3" ry="5" fill="#2d2d2d" filter="url(#pencilTexture)" />
                </>
            )}
        </motion.g>

        {/* Mouth */}
        <motion.path
            d={emotion === Emotion.STRESSED ? "M 40 65 L 50 60 L 60 65" : "M 45 60 L 50 55 L 55 60"} 
            stroke="#2d2d2d"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#pencilTexture)"
            animate={emotion === Emotion.HAPPY ? { scale: 1.2, y: -2 } : { scale: 1, y: 0 }}
        />

        {/* Blush (Only visible when Happy) */}
        {emotion === Emotion.HAPPY && (
            <g opacity="0.4">
                 <motion.circle cx="25" cy="55" r="4" fill="#ff9999" filter="url(#pencilTexture)" />
                 <motion.circle cx="75" cy="55" r="4" fill="#ff9999" filter="url(#pencilTexture)" />
                 <path d="M 22 52 L 28 58" stroke="#ff5555" strokeWidth="0.5" />
                 <path d="M 24 52 L 30 58" stroke="#ff5555" strokeWidth="0.5" />
                 <path d="M 72 52 L 78 58" stroke="#ff5555" strokeWidth="0.5" />
                 <path d="M 74 52 L 80 58" stroke="#ff5555" strokeWidth="0.5" />
            </g>
        )}

        {/* Limbs - Stick Figures */}
        <motion.path
             d="M 15 50 C 5 50 5 40 2 30"
             stroke="#2d2d2d"
             strokeWidth="1.5"
             fill="none"
             filter="url(#pencilTexture)"
             animate={emotion === Emotion.HAPPY ? { d: "M 15 50 C 5 40 0 20 10 10" } : { d: "M 15 50 C 5 50 5 40 2 30" }}
        />
        <motion.path
             d="M 85 50 C 95 50 95 40 98 30"
             stroke="#2d2d2d"
             strokeWidth="1.5"
             fill="none"
             filter="url(#pencilTexture)"
             animate={emotion === Emotion.HAPPY ? { d: "M 85 50 C 95 40 100 20 90 10" } : { d: "M 85 50 C 95 50 95 40 98 30" }}
        />
        
        {/* Legs */}
         <motion.path
             d="M 40 85 L 35 98"
             stroke="#2d2d2d"
             strokeWidth="1.5"
             fill="none"
             filter="url(#pencilTexture)"
             animate={emotion === Emotion.HAPPY ? { rotate: [0, 15, -15, 0], transition: { repeat: Infinity, duration: 0.5 } } : {}}
             style={{ originX: 0.5, originY: 0 }}
        />
         <motion.path
             d="M 60 85 L 65 98"
             stroke="#2d2d2d"
             strokeWidth="1.5"
             fill="none"
             filter="url(#pencilTexture)"
             animate={emotion === Emotion.HAPPY ? { rotate: [0, -15, 15, 0], transition: { repeat: Infinity, duration: 0.5, delay: 0.1 } } : {}}
             style={{ originX: 0.5, originY: 0 }}
        />
      </svg>
    </div>
  );
};