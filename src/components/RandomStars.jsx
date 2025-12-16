import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function RandomStars() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const temp = [];
    for (let i = 0; i < 45; i++) {
      temp.push({
        id: i,
        size: Math.random() * 2 + 1, 
        left: Math.random() * 100,
        top: Math.random() * 150,
        delay: Math.random() * 4,
        duration: Math.random() * 4 + 4
      });
    }
    setStars(temp);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full"
          style={{
            width: star.size + "px",
            height: star.size + "px",
            left: star.left + "%",
            top: star.top + "%",
            backgroundColor: "#2a2a2a",        // subtle grey (matches theme)
            boxShadow: "0 0 4px #1a1a1a",     // tiny dim glow
            opacity: 0.35                      // faint like client design
          }}
          animate={{
            opacity: [0.2, 0.4, 0.2]          // soft ambient blinking
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
