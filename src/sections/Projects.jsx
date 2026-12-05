import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaGooglePlay, FaCheck, FaThLarge, FaFilm, FaCube } from "react-icons/fa";
import { playUiSound } from "../utils/sound";
import TiltedCard from "../components/ui/TiltedCard";
import PixelCanvas from "../components/ui/PixelCanvas";
import { CoconutButton } from "../components/ui/CoconutUI";
import Gallery3D from "../components/ui/Gallery3D";

import img1 from "../assets/SOLIX.png";
import img2 from "../assets/StudentMS.png";
import img3 from "../assets/chess1.png";
import img4 from "../assets/Lagao.png";
import img5 from "../assets/QuickGames.png";
import photo1 from "../assets/solixMobile.png";
import photo2 from "../assets/studentms1.png";
import photo3 from "../assets/CHESS.png";
import photo4 from "../assets/lagaoMobile.png";
import photo5 from "../assets/quickGamesMobile.png";

const useIsMobile = (query = "(max-width: 768px)") => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const handler = (e) => setIsMobile(e.matches);
    mql.addEventListener?.("change", handler) || mql.addListener(handler);
    return () =>
      mql.removeEventListener?.("change", handler) || mql.removeListener(handler);
  }, [query]);

  return isMobile;
};

function ShowcaseView({ projects }) {
  const sceneRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((v) => {
      const idx = Math.min(
        projects.length - 1,
        Math.floor(v * projects.length)
      );
      setActiveIndex(idx >= 0 ? idx : 0);
    });
    return () => unsubscribe();
  }, [scrollYProgress, projects.length]);

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <div
      ref={sceneRef}
      className="relative"
      style={{ height: `${115 * projects.length}vh` }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center items-center overflow-hidden px-5 sm:px-8 py-10">
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700 opacity-15"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${activeProject.color} 0%, transparent 60%)`,
          }}
        />

        <div className="relative z-30 mb-4 flex items-center gap-2 bg-zinc-950/85 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-xl">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                playUiSound("tab");
                setActiveIndex(idx);
              }}
              className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                activeIndex === idx
                  ? "bg-zinc-100 text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <span>0{idx + 1}</span>
              <span className="hidden md:inline">{p.title.split("-")[0]}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full max-w-6xl mx-auto flex-1 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 relative group">
                <TiltedCard
                  maxTilt={8}
                  scale={1.015}
                  glareColor="rgba(255, 255, 255, 0.14)"
                  className="relative rounded-2xl overflow-hidden border border-white/[0.1] bg-zinc-950 shadow-2xl h-[300px] sm:h-[400px] md:h-[440px] flex items-center justify-center p-4"
                >
                  <PixelCanvas
                    colors={[activeProject.color, "#e4e4e7", "#71717a"]}
                    gap={8}
                    speed={28}
                    className="opacity-30"
                  />
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="relative z-10 max-h-full max-w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  <div className="absolute z-20 top-4 left-4 px-2.5 py-0.5 rounded-full bg-zinc-950/85 border border-white/10 text-[11px] font-mono text-zinc-300">
                    {activeProject.status}
                  </div>
                </TiltedCard>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center text-left space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-display">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-sky-400 font-medium">
                  {activeProject.tagline}
                </p>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {activeProject.description}
                </p>

                <ul className="space-y-1.5 py-1">
                  {activeProject.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                      <FaCheck className="text-emerald-400 mt-1 flex-shrink-0 text-[10px]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.techList.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-900 border border-white/[0.08] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  {activeProject.playStore && (
                    <CoconutButton
                      href={activeProject.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="rounded-xl px-5 py-2.5"
                      cursorText="Store"
                    >
                      <FaGooglePlay /> Google Play Store
                    </CoconutButton>
                  )}
                  {activeProject.live && (
                    <CoconutButton
                      href={activeProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="rounded-xl px-5 py-2.5"
                      cursorText="Live"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </CoconutButton>
                  )}
                  {activeProject.repo && (
                    <CoconutButton
                      href={activeProject.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="glass"
                      className="rounded-xl px-5 py-2.5"
                      cursorText="Code"
                    >
                      <FaGithub /> Source
                    </CoconutButton>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ doomsdayMode = false }) {
  const isMobile = useIsMobile();
  const [viewMode, setViewMode] = useState("gallery"); // "gallery" | "showcase" | "grid"
  const [activeCategory, setActiveCategory] = useState("all");

  const projects = useMemo(
    () => [
      {
        id: "solix",
        category: "mobile",
        title: "Solix - AI Health Monitoring",
        tagline: "Healthcare tracking with Gemini AI analytics",
        playStore: "https://play.google.com/store/apps/details?id=app.solix.com&pcampaignid=web_share",
        image: isMobile ? photo1 : img1,
        color: "#38bdf8",
        description:
          "AI-powered health monitoring mobile app tracking biometric vitals, providing trend insights, and integrating Google Gemini API for personalized recommendations.",
        techList: ["Flutter", "Dart", "Firebase", "Gemini API", "Cloud Firestore", "Auth"],
        highlights: [
          "Published & live on Google Play Store",
          "Conversational health assistant via Gemini API",
          "Real-time vitals sync with Cloud Firestore",
        ],
        status: "Play Store",
      },
      {
        id: "lagao",
        category: "web",
        title: "Lagao - E-Commerce Plant Store",
        tagline: "Full-stack plant marketplace with geolocation & payments",
        live: "https://lagao-store.vercel.app/",
        image: isMobile ? photo4 : img4,
        color: "#10b981",
        description:
          "Full-stack plant nursery and botanical e-commerce platform featuring catalog filtering, geolocation-assisted nursery lookup, cart state, and online payments.",
        techList: ["React", "Node.js", "Tailwind CSS", "TypeScript", "PostgreSQL", "Razorpay / Stripe", "JWT"],
        highlights: [
          "End-to-end checkout with automated invoice generation",
          "Browser geolocation for local nursery discovery",
          "Instant client-side catalog search & filtering",
        ],
        status: "Production",
      },
      {
        id: "studentms",
        category: "web",
        title: "Student Management System",
        tagline: "Role-based institutional management platform",
        repo: "https://github.com/Souvikjana572/Student-Management-System",
        image: isMobile ? photo2 : img2,
        color: "#a78bfa",
        description:
          "Role-based academic platform with dedicated workflows for Admins, Teachers, and Students covering attendance, marks submission, scheduling, and grading.",
        techList: ["React", "Express.js", "Node.js", "MongoDB", "Mongoose", "JWT Auth", "Axios"],
        highlights: [
          "Role-based access control across 3 user tiers",
          "Automated GPA calculation & grade reports",
          "RESTful backend optimized for low-latency queries",
        ],
        status: "Open Source",
      },
      {
        id: "chess",
        category: "realtime",
        title: "Chess 1v1 Real-Time Engine",
        tagline: "Multiplayer chess with WebSockets & spectator mode",
        repo: "https://github.com/Souvikjana572/Chess",
        image: isMobile ? photo3 : img3,
        color: "#f472b6",
        description:
          "Real-time 1v1 multiplayer chess engine powered by Socket.IO with instant board synchronization, legal move validation via chess.js, room matchmaking, and spectator mode.",
        techList: ["Socket.IO", "Node.js", "Express", "chess.js", "Vanilla JS", "Tailwind CSS"],
        highlights: [
          "Low-latency WebSocket board synchronization",
          "Spectator rooms with live move history",
          "FEN validation and automated checkmate detection",
        ],
        status: "Open Source",
      },
      {
        id: "quickgames",
        category: "realtime",
        title: "QuickGames - BINGO, Tic-Tac-Toe & Ludo",
        tagline: "Real-time P2P multiplayer & AI game hub",
        live: "https://bingo-game-drab.vercel.app/",
        image: isMobile ? photo5 : img5,
        color: "#6366f1",
        description:
          "Interactive multiplayer game hub featuring 5×5 BINGO, 3×3 Tic-Tac-Toe, and Ludo. Supports live 2-player online rooms via shareable codes and solo matches against adjustable AI.",
        techList: ["React", "PeerJS", "WebRTC", "Tailwind CSS", "Lucide Icons", "Web Audio API"],
        highlights: [
          "5×5 BINGO, 3×3 Tic-Tac-Toe, and Ludo in one responsive hub",
          "Live 2-player online matches via room codes & invite links",
          "Adjustable Easy/Medium/Hard AI & synthesized Web Audio SFX",
        ],
        status: "Live Game",
      },
    ],
    [isMobile]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section
      id="projects"
      className="relative z-10 text-zinc-100 bg-transparent border-t theme-divider overflow-x-clip"
    >
      <div className="relative z-20 max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
            {doomsdayMode ? "Incursion Lab // Builds" : "Selected Work"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-white">
            {doomsdayMode ? "Deployed Artifacts" : "Featured Projects"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl theme-surface border">
            {[
              { id: "all", label: "All" },
              { id: "mobile", label: "Mobile" },
              { id: "web", label: "Web" },
              { id: "realtime", label: "Real-time" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  playUiSound("tab");
                  setActiveCategory(cat.id);
                  if (viewMode === "showcase" && cat.id !== "all") {
                    setViewMode("grid");
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? doomsdayMode
                      ? "bg-emerald-400 text-emerald-950"
                      : "bg-zinc-100 text-zinc-950"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center p-1 rounded-xl theme-surface border">
            <button
              onClick={() => {
                playUiSound("toggle");
                setViewMode("gallery");
              }}
              title="3D Gallery"
              className={`px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === "gallery"
                  ? doomsdayMode
                    ? "bg-emerald-400 text-emerald-950 font-medium"
                    : "bg-zinc-100 text-zinc-950 font-medium"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FaCube className="text-xs" />
              <span className="hidden sm:inline">3D Gallery</span>
            </button>
            <button
              onClick={() => {
                playUiSound("toggle");
                setViewMode("showcase");
              }}
              title="Scroll Showcase"
              className={`px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === "showcase"
                  ? doomsdayMode
                    ? "bg-emerald-400 text-emerald-950 font-medium"
                    : "bg-zinc-100 text-zinc-950 font-medium"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FaFilm className="text-xs" />
              <span className="hidden sm:inline">Showcase</span>
            </button>
            <button
              onClick={() => {
                playUiSound("toggle");
                setViewMode("grid");
              }}
              title="Card Grid"
              className={`px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? doomsdayMode
                    ? "bg-emerald-400 text-emerald-950 font-medium"
                    : "bg-zinc-100 text-zinc-950 font-medium"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FaThLarge className="text-xs" />
              <span className="hidden sm:inline">Grid</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === "gallery" && <Gallery3D projects={filteredProjects} doomsdayMode={doomsdayMode} />}

      {viewMode === "showcase" && <ShowcaseView projects={projects} />}

      {viewMode === "grid" && (
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ delay: idx * 0.05 }}
              >
                <TiltedCard
                  maxTilt={7}
                  scale={1.01}
                  glareColor="rgba(255, 255, 255, 0.14)"
                  className="group relative h-full rounded-2xl overflow-hidden theme-surface border hover:border-[var(--border-hover)] transition-colors duration-300 flex flex-col justify-between"
                >
                  <PixelCanvas
                    colors={[project.color, "#e4e4e7", "#71717a"]}
                    gap={8}
                    speed={28}
                    className="opacity-25"
                  />

                  <div className="relative z-10 h-60 sm:h-68 w-full overflow-hidden bg-zinc-950/70 flex items-center justify-center p-6 border-b border-white/[0.08]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="max-h-full max-w-full object-contain drop-shadow-xl group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 left-3.5 px-2.5 py-0.5 rounded-full bg-zinc-950/85 border border-white/10 text-[11px] font-mono text-zinc-300">
                      {project.status}
                    </div>
                  </div>

                  <div className="relative z-10 p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white font-display">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-sky-400 font-medium mt-1">
                        {project.tagline}
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                          <FaCheck className="text-emerald-400 mt-1 flex-shrink-0 text-[10px]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techList.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-950/80 border border-white/[0.07] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/[0.08] flex items-center gap-3">
                      {project.playStore && (
                        <CoconutButton
                          href={project.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          className="rounded-xl px-4 py-2 text-xs"
                          cursorText="Store"
                        >
                          <FaGooglePlay /> Play Store
                        </CoconutButton>
                      )}
                      {project.live && (
                        <CoconutButton
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          className="rounded-xl px-4 py-2 text-xs"
                          cursorText="Live"
                        >
                          <FaExternalLinkAlt /> Live Demo
                        </CoconutButton>
                      )}
                      {project.repo && (
                        <CoconutButton
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="glass"
                          className="rounded-xl px-4 py-2 text-xs"
                          cursorText="Code"
                        >
                          <FaGithub /> Source
                        </CoconutButton>
                      )}
                    </div>
                  </div>
                </TiltedCard>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
