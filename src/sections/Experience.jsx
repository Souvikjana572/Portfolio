import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaMapMarkerAlt, FaExternalLinkAlt, FaAward, FaBuilding } from "react-icons/fa";
import { CoconutCard, CoconutButton } from "../components/ui/CoconutUI";
import amazonCert from "../assets/Amazon.pdf";
import amazon_logo from "../assets/amazon_logo1.png";
import solix_logo from "../assets/solix_logo.png";
import amazon_logo2 from "../assets/amazon_logo2.png";

const experiences = [
  {
    role: "Programmer/Analyst",
    company: "Amazon",
    duration: "July - Dec 2025",
    startLabel: "July 2025",
    startDateTime: "2025-07",
    endLabel: "Dec 2025",
    endDateTime: "2025-12",
    location: "HYD13, Amazon Hyderabad Development Center",
    type: "Internship",
    certificate: amazonCert,
    description:
      "Engineered an end-to-end service migration to onboard core logistics services to new geographic regions. Updated deployment configurations, orchestrated controlled canary traffic shifting, and validated 100% regional stability.",
    highlights: [
      "Contributed to large-scale multi-region service migration across Amazon's internal ecosystem",
      "Migrated local business configs via AWS AppConfig with 0% downtime across US Marketplaces",
      "Delivered secure raw data access from data lake using AWS CDK with zero compliance risk",
    ],
    technologies: [
      "AWS CDK",
      "Java",
      "TypeScript",
      "AppConfig",
      "Distributed Systems",
      "CI/CD",
      "CloudWatch",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Solix",
    duration: "June - July 2026",
    startLabel: "June 2026",
    startDateTime: "2026-06",
    endLabel: "July 2026",
    endDateTime: "2026-07",
    location: "Remote",
    type: "Freelance",
    description:
      "Spearheaded development of an AI-powered health tracking application with biometric vitals telemetry, trend insights, and integrated Gemini AI chatbot.",
    highlights: [
      "Implemented cross-platform client architecture using Flutter & Dart",
      "Integrated Gemini API for personalized health recommendations",
      "Engineered real-time data sync with Firebase Cloud Firestore",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Gemini API", "Cloud Firestore", "Auth"],
  },
  {
    role: "Programmer / Analyst",
    company: "Amazon",
    duration: "July 2026 - Present",
    startLabel: "July 2026",
    startDateTime: "2026-07",
    endLabel: "Present",
    location: "HYD13, Amazon Hyderabad Development Center",
    type: "Full Time",
    description:
      "Designing and operating high-throughput backend services and resilient distributed architectures powering carrier logistics and millions of daily shipment workflows.",
    highlights: [
      "Developing services handling hundreds of logistics carriers and millions of requests/day",
      "Designing maintainable distributed architecture and reusable service patterns",
      "Enhancing fault tolerance, automated alarms, and regression validation pipelines",
    ],
    technologies: [
      "TypeScript",
      "Java",
      "AWS",
      "Distributed Systems",
      "System Architecture",
      "CI/CD",
      "DevOps",
    ],
  },
];

const cardVariants = {
  hidden: (isLeft) => ({
    opacity: 0,
    x: isLeft ? -30 : 30,
    y: 16,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleChange = () => setIsMobile(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return isMobile;
}

function TimelineDateMarker({ label, dateTime, position, isLeft, isMobile }) {
  const labelPosition = isMobile
    ? "left-8"
    : isLeft
      ? "left-8"
      : "right-8";

  return (
    <motion.div
      initial={{ opacity: 0, y: position === "top" ? -6 : 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true, amount: 0.55 }}
      className={`absolute left-4 z-30 -translate-x-1/2 md:left-1/2 ${
        position === "top" ? "top-0" : "bottom-0"
      }`}
    >
      <time
        dateTime={dateTime}
        className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-zinc-950 px-3 py-1 text-[11px] font-mono text-zinc-300 ${labelPosition}`}
      >
        {label}
      </time>
    </motion.div>
  );
}

function TimelineItem({ experience, index, isMobile, doomsdayMode }) {
  const isLeft = !isMobile && index % 2 === 0;
  const alignment = isMobile
    ? "ml-10 pl-4"
    : isLeft
      ? "md:mr-[calc(50%+2.5rem)] md:pr-4"
      : "md:ml-[calc(50%+2.5rem)] md:pl-4";

  return (
    <div className="relative min-h-[340px] md:min-h-[370px]">
      <TimelineDateMarker
        label={experience.startLabel}
        dateTime={experience.startDateTime}
        position="top"
        isLeft={isLeft}
        isMobile={isMobile}
      />
      <TimelineDateMarker
        label={experience.endLabel}
        dateTime={experience.endDateTime}
        position="bottom"
        isLeft={isLeft}
        isMobile={isMobile}
      />

      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.35, delay: 0.08 }}
        viewport={{ once: true }}
        className={`absolute left-4 top-10 z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-zinc-950 md:left-1/2 ${
          doomsdayMode ? "bg-emerald-400" : "bg-sky-400"
        }`}
      />

      <motion.article
        custom={isLeft}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className={`relative ${alignment}`}
      >
        <CoconutCard className="p-6 sm:p-7">
          <div className="mb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-mono text-zinc-300">
                  {experience.type}
                </span>
                <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                  <FaBuilding className="text-zinc-500 text-[10px]" />
                  {experience.company}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white font-display">
                {experience.role}
              </h3>

              {experience.location && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400">
                  <FaMapMarkerAlt className="text-zinc-500" />
                  <span>{experience.location}</span>
                </p>
              )}
            </div>

            <div className="h-10 sm:h-11 w-22 shrink-0 flex items-center justify-center p-1.5 rounded-xl bg-zinc-950 border border-white/[0.08]">
              <img
                src={
                  experience.company === "Amazon"
                    ? isMobile
                      ? amazon_logo
                      : amazon_logo2
                    : solix_logo
                }
                alt={`${experience.company} logo`}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            {experience.description}
          </p>

          <div className="mt-4 space-y-2">
            {experience.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${doomsdayMode ? "bg-emerald-400" : "bg-sky-400"}`} />
                <p className="leading-snug">{highlight}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.07] bg-zinc-950/80 px-2.5 py-1 text-[11px] font-mono text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {experience.certificate && (
            <div className="mt-5 pt-4 border-t border-white/[0.08]">
              <CoconutButton
                href={experience.certificate}
                target="_blank"
                rel="noopener noreferrer"
                variant="subtle"
                className="rounded-xl px-4 py-2 text-xs"
                cursorText="Verify"
              >
                <FaAward className="text-amber-400 text-xs" />
                <span>Amazon Recommendation Letter</span>
                <FaExternalLinkAlt className="text-[10px]" />
              </CoconutButton>
            </div>
          )}
        </CoconutCard>
      </motion.article>
    </div>
  );
}

const Experience = ({ doomsdayMode = false }) => {
  const timelineRef = useRef(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 45%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative z-10 overflow-hidden bg-transparent py-24 text-zinc-100 border-t theme-divider"
      aria-label="Professional experience"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
            {doomsdayMode ? "Timeline Log" : "Career"}
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display"
          >
            {doomsdayMode ? "Field Experience" : "Engineering Experience"}
          </motion.h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Production backend systems, multi-region cloud migrations, and full-stack product delivery.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-zinc-800 md:left-1/2" />

          <motion.div
            style={{ scaleY: lineScale }}
            className={`absolute bottom-0 left-4 top-0 w-px origin-top -translate-x-1/2 md:left-1/2 ${
              doomsdayMode ? "bg-emerald-400" : "bg-sky-400"
            }`}
          />

          <div className="space-y-20 md:space-y-24">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={`${experience.company}-${experience.role}-${experience.duration}`}
                experience={experience}
                index={index}
                isMobile={isMobile}
                doomsdayMode={doomsdayMode}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
