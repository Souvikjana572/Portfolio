import React from "react";
import { motion } from "framer-motion";
import { CoconutCard } from "../components/ui/CoconutUI";
import { FaAward, FaUniversity, FaSchool } from "react-icons/fa";

const educationData = [
  {
    icon: FaUniversity,
    institution: "JIS College of Engineering, Nadia",
    degree: "B.Tech in Computer Science & Engineering",
    score: "8.50 CGPA",
    scoreLabel: "Cumulative Grade",
    period: "2022 – 2026",
    status: "Graduating 2026",
    badge: "Undergraduate",
    details: [
      "Focus in Software Systems, Cloud & Algorithms",
      "Coursework: DSA, OS, DBMS, Distributed Systems, Networks",
    ],
  },
  {
    icon: FaSchool,
    institution: "Digha Vidyabhawan",
    degree: "Higher Secondary (Class XII)",
    score: "88.6%",
    scoreLabel: "Board Score",
    period: "2021 – 2022",
    status: "WBCHSE",
    badge: "Science (PCMB)",
    details: [
      "Physics, Chemistry, Mathematics, Biology",
      "Distinction in Mathematics & Physical Sciences",
    ],
  },
  {
    icon: FaSchool,
    institution: "Digha Vidyabhawan",
    degree: "Secondary Education (Class X)",
    score: "91.42%",
    scoreLabel: "Board Score",
    period: "2019 – 2020",
    status: "WBBSE",
    badge: "Secondary",
    details: [
      "91.42% overall aggregate",
      "Top percentile in Mathematics & Analytical subjects",
    ],
  },
];

export default function Education({ doomsdayMode = false }) {
  return (
    <section
      id="education"
      className="w-full py-24 bg-transparent text-zinc-100 relative z-10 border-t theme-divider"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
            {doomsdayMode ? "Origin // Academics" : "Academics"}
          </span>
          <motion.h2
            className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-white"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Education
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {educationData.map((item, index) => {
            const EduIcon = item.icon;
            return (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <CoconutCard className="h-full p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-white/10 flex items-center justify-center text-zinc-300 text-base">
                        <EduIcon />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400">
                        {item.period}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      {item.badge}
                    </span>
                    <h3 className="text-base font-semibold text-white mt-1">
                      {item.institution}
                    </h3>
                    <p className="text-xs theme-accent font-medium mt-1">
                      {item.degree}
                    </p>

                    <div className="my-5 p-3.5 rounded-xl theme-inset border flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                          {item.scoreLabel}
                        </div>
                        <div className="text-xl font-bold text-white mt-0.5">
                          {item.score}
                        </div>
                      </div>
                      <FaAward className="text-zinc-500 text-base" />
                    </div>

                    <ul className="space-y-1.5 text-xs text-zinc-400">
                      {item.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 rounded-full bg-zinc-500 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/[0.07] text-[11px] font-mono text-zinc-500">
                    {item.status}
                  </div>
                </CoconutCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
