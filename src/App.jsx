import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import mapImage from "./assets/map.png";

const points = [
  { id: 1, music: "/music/1.mp3", title: "Notice", message: "Reaching Festival", x: "8%", y: "22%" },
  { id: 2, music: "/music/2.mp3", title: "Distance", message: "Reaching Distance", x: "30%", y: "65%" },
  { id: 3, music: "/music/3.mp3", title: "First Glance", message: "Reaching First Date", x: "54%", y: "12%" },
  { id: 4, music: "/music/4.mp3", title: "Confession", message: "Reaching Confession", x: "58%", y: "55%" },
  { id: 5, music: "/music/5.mp3", title: "Daylight", message: "Reaching Relationship", x: "78%", y: "60%" },
];

export default function App() {
  const [active, setActive] = useState(null);
  const [opened, setOpened] = useState(false);

  const [weather, setWeather] = useState(0);
  const [rainbow, setRainbow] = useState(0);

  // 🌟 NEW: intro animation state
  const [intro, setIntro] = useState(true);
  const [openAnim, setOpenAnim] = useState(false);

  const audioRef = useRef(null);

  const playMusic = (p) => {
    if (!audioRef.current) return;

    if (active?.id === p.id) {
      audioRef.current.pause();
      setActive(null);
      setWeather(0);
      setRainbow(0);
      return;
    }

    setActive(p);

    audioRef.current.pause();
    audioRef.current.src = p.music;
    audioRef.current.load();
    audioRef.current.play();

    if (p.id !== 5) {
      setWeather(0);
      setRainbow(0);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const update = () => {
      if (!active || active.id !== 5) return;

      const progress = audio.currentTime / (audio.duration || 1);

      setWeather(progress);

      if (progress > 0.85) {
        setRainbow((progress - 0.85) / 0.15);
      } else {
        setRainbow(0);
      }
    };

    audio.addEventListener("timeupdate", update);
    return () => audio.removeEventListener("timeupdate", update);
  }, [active]);

  const rainStrength = active?.id === 5 ? 1 - weather : 0;
  const sunStrength = active?.id === 5 ? weather : 0;

  // 🌟 OPEN ENVELOPE → TIMELINE TRANSITION
  const openEnvelope = () => {
    setOpenAnim(true);

    setTimeout(() => {
      setIntro(false);
      setOpenAnim(false);
      setOpened(true);
    }, 900);
  };

  return (
    <div className="w-screen min-h-screen overflow-hidden relative text-white">

      <audio ref={audioRef} />

      {/* 💌 ENVELOPE INTRO (NEW CINEMATIC LAYER) */}
      <AnimatePresence>
        {intro && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50"
            exit={{ opacity: 0 }}
          >
            {/* leather background */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(circle at 20% 30%, #6b4423 0%, transparent 60%),
                  radial-gradient(circle at 80% 70%, #3a2416 0%, transparent 55%),
                  linear-gradient(135deg, #2a1a10, #3a2416, #1b0f08)
                `,
              }}
            />

            <motion.div
              onClick={openEnvelope}
              className="cursor-pointer flex flex-col items-center z-10"
              initial={{ scale: 0.6, rotateX: 40, opacity: 0 }}
              animate={
                openAnim
                  ? { scale: 0.7, rotateX: 90, opacity: 0 }
                  : { scale: 1, rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.8 }}
            >
              {/* envelope */}
              <div className="relative w-72 h-44 rounded-md shadow-2xl overflow-hidden">

                <div className="absolute inset-0 bg-[#e6d3b3]" />

                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: "polygon(0 0, 50% 55%, 100% 0)",
                    background: "#d8c09a",
                    transformOrigin: "top",
                    transition: "0.8s",
                  }}
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-900 rounded-full flex items-center justify-center">
                    ❤
                  </div>
                </div>
              </div>

              <h1 className="mt-6 text-xl tracking-widest">
                OPEN LOVE MAP
              </h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌍 MAP + WEATHER SYSTEM (UNCHANGED) */}
      {opened && (
        <div className="absolute inset-0 flex items-center justify-center p-4">

          {/* background */}
          <div
            className="absolute inset-0 transition-all duration-1000"
            style={{
              background: active?.id === 5
                ? `
                  radial-gradient(circle at 20% 30%, rgba(20,25,35,${rainStrength}) 0%, transparent 60%),
                  radial-gradient(circle at 80% 70%, rgba(255,230,150,${sunStrength}) 0%, transparent 60%),
                  linear-gradient(135deg, #0b0f14, #1a1f2a, #0a0d12)
                `
                : `
                  radial-gradient(circle at 20% 30%, #6b4423 0%, transparent 60%),
                  radial-gradient(circle at 80% 70%, #3a2416 0%, transparent 55%),
                  linear-gradient(135deg, #2a1a10, #3a2416, #1b0f08)
                `,
            }}
          />

          {/* 🌧 rain */}
          {active?.id === 5 && rainStrength > 0.05 && (
            <>
              <div className="absolute left-0 top-0 w-1/4 h-full pointer-events-none">
                <Rain opacity={rainStrength} />
              </div>

              <div className="absolute right-0 top-0 w-1/4 h-full pointer-events-none">
                <Rain opacity={rainStrength} />
              </div>
            </>
          )}

          {/* 🌈 rainbow */}
          {active?.id === 5 && rainbow > 0 && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center"
              style={{ opacity: rainbow }}
            >
              <div
                className="w-[120%] h-[120%] blur-3xl"
                style={{
                  background: `
                    conic-gradient(
                      rgba(255,0,0,0.0),
                      rgba(255,0,0,0.4),
                      rgba(255,165,0,0.4),
                      rgba(255,255,0,0.4),
                      rgba(0,255,0,0.4),
                      rgba(0,0,255,0.4),
                      rgba(238,130,238,0.4),
                      rgba(255,0,0,0.0)
                    )
                  `,
                }}
              />
            </div>
          )}

          {/* MAP */}
          <div className="relative w-full max-w-5xl z-10">

            <motion.img
              src={mapImage}
              className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />

            {points.map((p) => (
              <button
                key={p.id}
                onClick={() => playMusic(p)}
                className="absolute w-10 h-10 bg-red-900 rounded-full text-white font-bold"
                style={{
                  top: p.y,
                  left: p.x,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {p.id}
              </button>
            ))}

            {active && (
              <div
                className="absolute px-3 py-1 bg-black/60 text-white rounded-full text-sm"
                style={{
                  top: active.y,
                  left: active.x,
                  transform: "translate(-50%, -140%)",
                }}
              >
                📍 {active.message}
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

/* 🌧 RAIN */
function Rain({ opacity }) {
  return (
    <div className="w-full h-full relative">
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-[1.5px] h-6 bg-blue-300"
          style={{
            left: `${Math.random() * 100}%`,
            opacity,
            animation: `fall ${0.7 + Math.random()}s linear infinite`,
          }}
        />
      ))}

      <style>
        {`
          @keyframes fall {
            0% { transform: translateY(-20%); }
            100% { transform: translateY(120vh); }
          }
        `}
      </style>
    </div>
  );
}