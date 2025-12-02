import { MotionConfig, motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";

export default function Education() {
  const timeline = [
    {
      title: "Senior High School",
      institution: "Loyola College",
      period: "July 2019 - July 2022",
      icon: <School className="w-6 h-6 text-blue-400" />,
      description: "Focused on science stream, participated in organization/extracurriculars, and built foundational academic and soft skills."
    },
    {
      title: "Bachelor of Computer Science",
      institution: "Bina Nusantara University",
      period: "Sept 2022 - Present",
      icon: <GraduationCap className="w-6 h-6 text-blue-400" />,
      description: "Specializing in software engineering and web development with hands-on projects in frontend, backend, and full-stack technologies."
    }
  ];

  return (
    <section id="education" className="min-h-screen w-full flex justify-center py-20 px-6 pl-40 xl:pl-30 bg-linear-to-b from-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center py-10">Education</h2>

        <div className="relative border-l border-blue-300 pl-8">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-14 relative"
            >
              {/* Dot */}
              <div className="absolute -left-12 w-8 h-8 rounded-full bg-gray-800 border-2 border-blue-300 flex items-center justify-center shadow-lg">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="text-blue-300 text-sm tracking-wide mb-2">{item.period}</p>
              <p className="text-gray-300 font-medium">{item.institution}</p>
              <p className="text-gray-400 mt-2 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
