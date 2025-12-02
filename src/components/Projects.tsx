import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Project Placeholder 1",
      desc: "A brief explanation of the project. This will later link to the deployed version.",
      image: "/project-placeholder-1.png",
      link: "#",
    },
    {
      title: "Project Placeholder 2",
      desc: "Short description about what this project does and what tech it uses.",
      image: "/project-placeholder-2.png",
      link: "#",
    },
    {
      title: "Project Placeholder 3",
      desc: "You can replace this later with your real deployed project link.",
      image: "/project-placeholder-3.png",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-950 to-gray-900 text-white py-20 px-6 pl-40 xl:pl-30">
      <section className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-14 text-center"
        >
          Projects
        </motion.h2>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 bg-blue-400/10 p-6 rounded-2xl">
          {projects.map((p, i) => (
            <motion.a
              key={i}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-xl hover:bg-white/20 transition-colors block"
            >
              {/* Image */}
              <div className="w-full h-48 relative overflow-hidden rounded-xl">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Text */}
              <h3 className="text-xl font-semibold mt-4 flex items-center justify-between">
                {p.title}
                <ExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity" size={18} />
              </h3>
              <p className="text-blue-200 text-sm mt-2">{p.desc}</p>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}