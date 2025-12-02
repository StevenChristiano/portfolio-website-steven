"use client";
import Image from "next/image";
import { SiDotnet, SiReact, SiVuedotjs, SiTypescript, 
  SiTailwindcss, SiAngular,SiNextdotjs, SiMysql } 
  from "react-icons/si";

const skills = [
  { name: ".NET", Icon: SiDotnet},
  { name: "React", Icon: SiReact },
  { name: "Vue", Icon: SiVuedotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Angular", Icon: SiAngular },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "MySQL", Icon: SiMysql },
];

export default function About() {

  const trackItems = [...skills, ...skills];
  
  return (
    <div className="min-h-screen">
      <section
        className="max-w-3xl mx-auto py-16 pt-20 px-6 sm:px-8 text-center"
        aria-label="About"
      >
        {/* Profile photo */}
        <div className="mx-auto w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden ring-2 ring-white/10 shadow-lg">
          {/* ganti src ke /public/me.jpg atau path yang sesuai */}
          <Image
            src="/profile_mnyt.jpeg"
            alt="Profile"
            width={176}
            height={176}
            className="object-cover"
            priority
          />
        </div>

        {/* Profession */}
        <div className="py-2">
          <h2 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-tight">Steven Liem</h2>
          <p className="mt-1 text-sm sm:text-base text-muted-foreground/80">Fullstack Developer • Backend-Focused</p>
        </div>

        {/* Hard skills */}
        <div className="mt-8">
          <h3 className="mt-6 text-lg sm:text-2xl font-semibold tracking-tight py-2 pb-10">Hard Skills:</h3>
          <div className="skills-carousel" tabIndex={0} aria-label="Hard skills carousel">
            <div
              className="skills-track"
              style={{ ["--scroll-duration" as any]: "20s"}} // sesuaikan speed di sini
            >
              {trackItems.map((s, i) => {
                const delay = `${i * 140}ms`;
                const Icon = s.Icon;
                return (
                  <div key={i} className="skill-item px-2" style = {{ ["--delay" as any]: delay }}>
                    <div className="skill-badge-inner w-20 h-16 flex items-center justify-center rounded-xl shadow-lg bg-blue-700">
                      <div className="skill-badge flex flex-col items-center">
                        <Icon className="text-2xl" aria-hidden />
                        <span className="text-xs mt-1">{s.name}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
