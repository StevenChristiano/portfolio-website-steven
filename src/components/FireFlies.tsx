"use client";
import { useEffect, useRef, useState } from "react";

type FirefliesProps = { count?: number; color?: string; maxSize?: number };

export default function Fireflies({
  count = 24,
  color = "0, 101, 248",
  maxSize = 18,
}: FirefliesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const partsRef = useRef<
    {
      left: number;
      size: number;
      delay: number;
      duration: number;
      blur: number;
      opacity: number;
      horizontalOffset: number;
      rtl?: boolean;
    }[]
  >([]);
  const [ready, setReady] = useState(false);


  // client-hydration marker
  useEffect(() => {
    setReady(true);
  }, []);

  // generate particles once (safe: selalu dipanggil, tapi logic di dalamnya cek length)
  useEffect(() => {
    if (partsRef.current.length) return;
    partsRef.current = Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      size: Math.round(6 + Math.random() * (maxSize - 6)),
      delay: Math.random() * 6,
      duration: 6 + Math.random() * 10,
      blur: Math.round(Math.random() * 6),
      opacity: 0.5 + Math.random() * 0.7,
      horizontalOffset: (Math.random() - 0.5) * 20,
      rtl: Math.random() > 0.5,
    }));
  }, [count, maxSize]);

  // responsive effect
  useEffect(() => {
    const onResize = () => {
      if (!containerRef.current) return;
      containerRef.current.style.opacity = window.innerWidth < 640 ? "0.65" : "1";
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ---- sekarang aman melakukan early return karena semua hooks sudah dipanggil ----
  if (!ready) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="fixed inset-0 pointer-events-none overflow-hidden z-10"
      style={{ mixBlendMode: "screen" }}
    >
      {partsRef.current.map((p, i) => (
        <div
          key={i}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: `100%`,
            filter: `blur(${p.blur}px)`,
            opacity: p.opacity,
            transform: `translateX(${p.horizontalOffset}%)`,
            transition: "transform 0.3s linear",
            animation: `fall ${p.duration}s linear ${p.delay}s infinite, flicker ${1.6 +
              Math.random()}s ease-in-out ${Math.random()}s infinite`,
            background: `radial-gradient(circle at 30% 30%, rgba(${color},1) 0%, rgba(${color},0.6) 30%, rgba(${color},0.15) 55%, transparent 70%)`,
            borderRadius: "9999px",
            boxShadow: `0 0 ${Math.max(8, p.size)}px rgba(${color},0.7)`,
            position: "absolute",
            zIndex: 100,
          }}
        />
      ))}
    </div>
  );
}
