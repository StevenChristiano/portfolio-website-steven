import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-900 to-blue-950 text-white py-20 px-6 pl-40 xl:pl-30">
      <section className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Experience
        </motion.h2>

        {/* Timeline Container */}
        <div className="relative border-l-[2] border-blue-400/70 ml-4">
          {/* Timeline Item */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 ml-6 group"
          >
            {/* Dot */}
            <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 shadow-lg ring-4 ring-blue-900 group-hover:scale-125 transition-transform">
              <Briefcase size={20} />
            </span>

            {/* Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 group-hover:bg-white/20 transition-colors ml-10">
              <h3 className="text-2xl font-semibold">Full Stack Developer Intern</h3>
              <p className="text-blue-300 text-lg mt-1">PT Accelist Lentera Indonesia</p>
              <p className="text-sm text-blue-200 mt-1">Feb 2025 – Feb 2026</p>

              <p className="mt-4 text-blue-100 leading-relaxed">
                Contributed to two major external projects for one of Indonesia's largest automotive companies. Involved in frontend, backend, and database-related tasks including optimization and schema updates.
              </p>

              {/* Project 1 */}
              <div className="mt-6">
                <h4 className="text-xl font-semibold text-blue-200">Project 1 — Delivery Planning Improvement</h4>
                <ul className="list-disc ml-5 mt-3 space-y-2 text-blue-100">
                  <li>Added new validations and attributes based on user requirements.</li>
                  <li>Developed a reusable UI component used across multiple features.</li>
                  <li>Built a full CRUD feature including Excel file upload and data transformation.</li>
                </ul>
              </div>

              {/* Project 2 */}
              <div className="mt-6">
                <h4 className="text-xl font-semibold text-blue-200">Project 2 — UI Separation for Automotive A & B</h4>
                <ul className="list-disc ml-5 mt-3 space-y-2 text-blue-100">
                  <li>Added additional business logic validations.</li>
                  <li>Developed the UI for Automotive B.</li>
                  <li>Separated UI structure and flows between Automotive A and B.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
