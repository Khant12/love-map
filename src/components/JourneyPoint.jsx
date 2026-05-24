import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function JourneyPoint({ loc, index }) {
  return (
    <motion.div
      className="absolute z-20 group"
      style={{
        left: loc.x,
        top: loc.y,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        delay: index * 0.4,
        type: "spring",
      }}
    >

      {/* PIN */}
      <motion.div
        whileHover={{ scale: 1.2 }}
        className="
          w-14 h-14
          bg-pink-500
          rounded-full
          flex items-center justify-center
          shadow-2xl
          cursor-pointer
          animate-pulse
        "
      >
        <MapPin className="text-white" size={28} />
      </motion.div>

      {/* STORY CARD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="
          absolute top-16 left-1/2 -translate-x-1/2
          w-72
          bg-[#fff8e7]
          text-[#3b2a20]
          rounded-3xl
          shadow-2xl
          p-5
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-300
          border-4 border-pink-200
        "
      >

        <p className="text-sm text-pink-500 font-bold">
          {loc.year}
        </p>

        <h2 className="text-2xl font-bold mt-1">
          {loc.title}
        </h2>

        <p className="text-sm text-gray-500">
          {loc.subtitle}
        </p>

        <p className="mt-3 leading-relaxed">
          {loc.message}
        </p>

      </motion.div>

    </motion.div>
  );
}