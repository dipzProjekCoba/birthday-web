import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Perbaikan Path: Mengarah langsung ke folder public/gallery/
// Vercel akan membaca "/" sebagai folder public.
const images = [
  "/gallery/1.jpg",
  "/gallery/2.jpg",
  "/gallery/3.jpg",
  "/gallery/4.jpg",
  "/gallery/5.jpg",
  "/gallery/6.jpg",
];

const radius = 280;

export default function GalleryCircular() {
  const [index, setIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const timer = useRef<number | null>(null);

  const mod = (n: number) => (n + images.length) % images.length;

  // 🌀 Auto rotate: Gallery akan berputar sendiri secara otomatis
  useEffect(() => {
    if (isInteracting) return;

    timer.current = window.setInterval(() => {
      setIndex((i) => mod(i + 1));
    }, 3800);

    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [isInteracting, images.length]);

  const handleDragEnd = (_: any, info: any) => {
    setIsInteracting(false);
    // Sensitivitas drag: jika geser lebih dari 80px, ganti foto
    if (info.offset.x < -80) setIndex(mod(index + 1));
    if (info.offset.x > 80) setIndex(mod(index - 1));
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-serif text-white mb-14 text-center drop-shadow-[0_0_15px_rgba(251,113,133,0.6)]"
      >
        Kenangan Kita 💞
      </motion.h2>

      {/* Container Galeri dengan Perspektif 3D */}
      <div className="relative w-full max-w-[760px] h-[460px] flex items-center justify-center" style={{ perspective: "1200px" }}>
        {images.map((src, i) => {
          const pos = mod(i - index);
          const angle = (pos / images.length) * Math.PI * 2;

          // Perhitungan Matematika untuk posisi melingkar 3D
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle); // Digunakan untuk skala dan opacity (efek jauh-dekat)
          const scale = 0.55 + z * 0.45;
          const opacity = 0.35 + z * 0.65;
          const rotateY = -Math.sin(angle) * 25;

          return (
            <motion.img
              key={i}
              src={src}
              draggable={false}
              className="absolute w-48 h-72 md:w-56 md:h-80 object-cover rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.45)] border border-white/20"
              style={{
                translateX: "-50%",
                translateY: "-50%",
                left: "50%",
                top: "50%",
              }}
              animate={{
                x,
                scale,
                opacity,
                rotateY,
                zIndex: Math.floor(z * 100), // Gambar di depan akan memiliki z-index lebih tinggi
              }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 20,
              }}
              // Drag hanya aktif pada gambar yang sedang berada di posisi depan (index aktif)
              drag={i === index ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragStart={() => setIsInteracting(true)}
              onDragEnd={handleDragEnd}
              whileHover={{ scale: i === index ? scale + 0.05 : scale }}
            />
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ delay: 0.4 }}
        className="mt-10 text-rose-200/70 font-light italic text-center tracking-wide"
      >
        Diam sebentar… biarkan kenangan bicara 💗
      </motion.p>
    </section>
  );
}