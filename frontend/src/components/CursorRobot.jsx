import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CursorRobot = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const robotRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (robotRef.current) {
        const rect = robotRef.current.getBoundingClientRect();
        const robotX = rect.left + rect.width / 2;
        const robotY = rect.top + rect.height / 2;
        
        const deltaX = e.clientX - robotX;
        const deltaY = e.clientY - robotY;
        
        setMousePosition({ x: deltaX, y: deltaY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Blinking effect
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 3000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(blinkInterval);
    };
  }, []);

  const headRotation = Math.atan2(mousePosition.y, mousePosition.x) * (180 / Math.PI);
  const eyeOffsetX = Math.max(-8, Math.min(8, mousePosition.x / 50));
  const eyeOffsetY = Math.max(-8, Math.min(8, mousePosition.y / 50));

  return (
    <div ref={robotRef} className="fixed bottom-10 right-10 z-40 hidden lg:block">
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Robot Body */}
        <svg width="120" height="150" viewBox="0 0 120 150" fill="none">
          {/* Body */}
          <rect x="30" y="70" width="60" height="70" rx="10" fill="#D4AF73" />
          
          {/* Head with rotation */}
          <g
            style={{
              transformOrigin: '60px 50px',
              transform: `rotate(${headRotation * 0.1}deg)`
            }}
          >
            <rect x="35" y="20" width="50" height="50" rx="8" fill="#D4AF73" />
            
            {/* Eyes */}
            <g style={{ transition: 'all 0.3s ease' }}>
              <circle
                cx={45 + eyeOffsetX}
                cy={40 + eyeOffsetY}
                r={isBlinking ? 2 : 6}
                fill="#000"
              />
              <circle
                cx={75 + eyeOffsetX}
                cy={40 + eyeOffsetY}
                r={isBlinking ? 2 : 6}
                fill="#000"
              />
            </g>
            
            {/* Mouth */}
            <path
              d="M 45 55 Q 60 60 75 55"
              stroke="#000"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            
            {/* Antenna */}
            <line x1="60" y1="20" x2="60" y2="10" stroke="#D4AF73" strokeWidth="2" />
            <circle cx="60" cy="8" r="3" fill="#fff" />
          </g>
          
          {/* Arms */}
          <rect x="20" y="80" width="10" height="40" rx="5" fill="#D4AF73" />
          <rect x="90" y="80" width="10" height="40" rx="5" fill="#D4AF73" />
          
          {/* Legs */}
          <rect x="40" y="140" width="12" height="8" rx="4" fill="#D4AF73" />
          <rect x="68" y="140" width="12" height="8" rx="4" fill="#D4AF73" />
        </svg>
      </motion.div>
    </div>
  );
};

export default CursorRobot;
