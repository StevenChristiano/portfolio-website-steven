"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Home({ isActive }: { isActive: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [key, setKey] = useState(0);

  // Setiap kali Home menjadi aktif → reset animasi
  useEffect(() => {
    if (isActive) {
      setKey((prev) => prev + 1);
    }
  }, [isActive]);

  // Generic navigator
  const goTo = (section: string) => {
    router.push(`/?scroll=${section}`, { scroll: false });
  };

  useEffect(() => {
    const target = searchParams.get("scroll");
    if (target && pathname === "/") {
      const delay = 500; // tunggu animasi PageWrapper
      const t = setTimeout(() => {
        const section = document.getElementById(target);
        section?.scrollIntoView({ behavior: "smooth" });

        // bersihkan query param
        const url = new URL(window.location.href);
        url.searchParams.delete("scroll");
        window.history.replaceState(null, "", pathname);
      }, delay);

      return () => clearTimeout(t);
    }
  }, [searchParams, pathname]);

  return (
    <motion.div
      key={key}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex flex-col justify-center items-start px-16 min-h-screen"
    >
      <section
        className="relative w-full min-h-screen flex flex-col items-center justify-center px-10"
      >
        {/* LEFT — TEXT */} 
        <div className="space-y-6 px-10"> 
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 blur-3xl rounded-full pointer-events-none" /> 
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-900/10 blur-3xl rounded-full pointer-events-none" /> 
          <h1 className="source-code-pro-fontText text-4xl md:text-6xl font-bold leading-tight"> Hi, my name is
            <span className="source-code-pro-fontText text-green-500 animate-slideUp"> Liem Steven</span> 
          </h1> 
          <h2 className="text-xl md:text-2xl text-green-500 font-semibold"> 
            <span className="source-code-pro-fontText border-r-2 pr-1 animate-typing overflow-hidden whitespace-nowrap inline-block"> Software Developer. </span> 
          </h2> 
          <p className="text-gray-300 max-w-5xl"> 
            I build web applications with clean UI, reliable backend, and polished developer experience. Always learning. Always improving. I enjoy turning ideas into functional digital experiences. Feel free to contact me. 
          </p>
          
          {/* NAVIGATION BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-6 max-w-xl">
            <button onClick={() => goTo("about")} className="nav-btn transition duration-100 hover:text-green-500">About</button>
            <button onClick={() => goTo("education")} className="nav-btn transition duration-100 hover:text-green-500">Education</button>
            <button onClick={() => goTo("experience")} className="nav-btn transition duration-100 hover:text-green-500">Experience</button>
            <button onClick={() => goTo("projects")} className="nav-btn transition duration-100 hover:text-green-500">Projects</button>
            <button onClick={() => goTo("contact")} className="nav-btn transition duration-100 hover:text-green-500">Contact</button>
          </div>
        </div>
       
      </section>
    </motion.div>
  );
}
