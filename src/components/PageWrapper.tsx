"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const [lastPath, setLastPath] = useState<string | null>(null);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (lastPath !== null) {
      if (lastPath === "/contact" && pathname === "/") {
        setDirection(-1);
      } else {
        setDirection(1);
      }
    }

    setLastPath(pathname);
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ x: 80 * direction, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -80 * direction, opacity: 0 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
