import { motion } from "framer-motion";

export default function FloatingHearts() {
  return (
    <>
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400 text-2xl"
          initial={{
            y: 100,
            opacity: 0,
          }}
          animate={{
            y: -1000,
            opacity: [0, 1, 0],
            x: [0, 20, -20, 0],
          }}
          transition={{
            duration: 10 + i,
            repeat: Infinity,
            delay: i,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            bottom: "-50px",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </>
  );
}