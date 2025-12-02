"use client";

export default function LeftNav({
  sections,
  active,
  scrollTo
}: {
  sections: string[];
  active: string;
  scrollTo: (id: string) => void;
}) {
  return (
    <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {sections.map((sec) => {
        const isActive = sec.toLowerCase() === active.toLowerCase();

        return (
          <button
            key={sec}
            onClick={() => scrollTo(sec)}
            className={`relative text-left px-4 py-2 
              transition-all duration-200 
              ${isActive ? "text-blue-500 font-bold" : "text-gray-500 hover:text-gray-300"}
            `}
          >
            {/* Indicator Bar */}
            {isActive && (
              <div className="absolute -left-3 top-0 h-full w-1 bg-blue-500 rounded-full" />
            )}

            {sec}
          </button>
        );
      })}
    </nav>
  );
}
