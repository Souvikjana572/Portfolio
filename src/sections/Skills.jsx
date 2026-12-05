import React, { useState, useMemo, useRef, useEffect } from "react";
import { FaJava, FaReact } from "react-icons/fa";
import {
  SiTypescript,
  SiPython,
  SiMongodb,
  SiAngular,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiGit,
  SiExpress,
  SiCplusplus,
  SiPandas,
  SiJupyter,
  SiThreedotjs,
  SiIntellijidea,
  SiAmazonwebservices,
  SiAmazonec2,
  SiAwslambda,
  SiAmazons3,
  SiAmazoncloudwatch,
  SiMysql,
  SiGithubactions,
  SiTailwindcss,
  SiFirebase,
} from "react-icons/si";
import { DiNodejsSmall } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { FiSearch, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { animate, stagger } from "animejs";
import { playUiSound } from "../utils/sound";
import { CoconutCard } from "../components/ui/CoconutUI";
import EChartBox from "../components/ui/EChartBox";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "web", label: "Frontend" },
  { id: "backend", label: "Backend & DB" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "tools", label: "Tools" },
];

const SKILLS_DATA = [
  { name: "Java", category: "languages", level: "Primary", icon: FaJava, color: "#f89820", tag: "Enterprise & AWS" },
  { name: "C/C++", category: "languages", level: "Advanced", icon: SiCplusplus, color: "#00599c", tag: "DSA & CP" },
  { name: "Python", category: "languages", level: "Proficient", icon: SiPython, color: "#3776ab", tag: "Scripting & AI" },
  { name: "JavaScript", category: "languages", level: "Advanced", icon: SiJavascript, color: "#f7df1e", tag: "Full Stack" },
  { name: "TypeScript", category: "languages", level: "Advanced", icon: SiTypescript, color: "#3178c6", tag: "Typed System" },
  { name: "SQL", category: "languages", level: "Proficient", icon: SiMysql, color: "#4479a1", tag: "Relational Queries" },

  { name: "React", category: "web", level: "Advanced", icon: FaReact, color: "#61dafb", tag: "UI Components" },
  { name: "Tailwind CSS", category: "web", level: "Advanced", icon: SiTailwindcss, color: "#38bdf8", tag: "Styling" },
  { name: "HTML5", category: "web", level: "Proficient", icon: SiHtml5, color: "#e34f26", tag: "Markup" },
  { name: "CSS3", category: "web", level: "Proficient", icon: SiCss3, color: "#1572b6", tag: "Responsive UI" },
  { name: "Angular", category: "web", level: "Familiar", icon: SiAngular, color: "#dd0031", tag: "SPA" },

  { name: "Node.js", category: "backend", level: "Advanced", icon: DiNodejsSmall, color: "#539e43", tag: "Runtime Services" },
  { name: "Express.js", category: "backend", level: "Advanced", icon: SiExpress, color: "#ffffff", tag: "REST APIs" },
  { name: "MongoDB", category: "backend", level: "Proficient", icon: SiMongodb, color: "#47a248", tag: "NoSQL" },
  { name: "MySQL", category: "backend", level: "Proficient", icon: SiMysql, color: "#00758f", tag: "RDBMS" },
  { name: "Firebase", category: "backend", level: "Proficient", icon: SiFirebase, color: "#ffca28", tag: "Auth & Firestore" },

  { name: "AWS", category: "cloud", level: "Production", icon: SiAmazonwebservices, color: "#ff9900", tag: "Amazon Experience" },
  { name: "AWS EC2", category: "cloud", level: "Production", icon: SiAmazonec2, color: "#ff9900", tag: "Compute" },
  { name: "AWS Lambda", category: "cloud", level: "Production", icon: SiAwslambda, color: "#ff9900", tag: "Serverless" },
  { name: "AWS S3", category: "cloud", level: "Production", icon: SiAmazons3, color: "#569a31", tag: "Object Storage" },
  { name: "CloudWatch", category: "cloud", level: "Production", icon: SiAmazoncloudwatch, color: "#ff4f8b", tag: "Monitoring" },
  { name: "CI/CD", category: "cloud", level: "Proficient", icon: SiGithubactions, color: "#2088ff", tag: "Pipelines" },

  { name: "Git", category: "tools", level: "Advanced", icon: SiGit, color: "#f05032", tag: "Version Control" },
  { name: "VS Code", category: "tools", level: "Advanced", icon: VscVscode, color: "#007acc", tag: "IDE" },
  { name: "IntelliJ", category: "tools", level: "Proficient", icon: SiIntellijidea, color: "#fe315d", tag: "Java IDE" },
  { name: "Three.js", category: "tools", level: "Creative", icon: SiThreedotjs, color: "#ffffff", tag: "WebGL 3D" },
  { name: "NumPy/Pandas", category: "tools", level: "Proficient", icon: SiPandas, color: "#6366f1", tag: "Data" },
  { name: "Jupyter", category: "tools", level: "Proficient", icon: SiJupyter, color: "#f37626", tag: "Notebooks" },
];

export default function Skills({ doomsdayMode = false }) {
  const [activeTab, setActiveTab] = useState("languages");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [showChart, setShowChart] = useState(false);

  const gridRef = useRef(null);

  const filteredSkills = useMemo(() => {
    return SKILLS_DATA.filter((skill) => {
      const matchesTab = activeTab === "all" || skill.category === activeTab;
      const matchesSearch =
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.level.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  // Anime.js staggered wave on tab change
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".skill-anime-card");
    if (!cards.length) return;
    const anim = animate(cards, {
      scale: [0.94, 1],
      translateY: [10, 0],
      opacity: [0.5, 1],
      delay: stagger(20),
      duration: 360,
      ease: "outExpo",
    });
    return () => anim.revert();
  }, [activeTab]);

  // Real ECharts breakdown derived directly from SKILLS_DATA counts per domain
  const stackChartOption = useMemo(() => {
    const domainTabs = CATEGORIES.filter((c) => c.id !== "all");
    const counts = domainTabs.map((c) => ({
      name: c.label,
      count: SKILLS_DATA.filter((s) => s.category === c.id).length,
      items: SKILLS_DATA.filter((s) => s.category === c.id)
        .map((s) => s.name)
        .join(", "),
    }));

    return {
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "#18181b",
        borderColor: "rgba(255,255,255,0.14)",
        textStyle: { color: "#f4f4f5", fontSize: 12 },
        formatter: (params) => {
          const item = counts[params[0].dataIndex];
          return `<b>${item.name}</b> (${item.count})<br/><span style="color:#a1a1aa">${item.items}</span>`;
        },
      },
      grid: { left: "2%", right: "4%", bottom: "4%", top: "6%", containLabel: true },
      xAxis: {
        type: "value",
        minInterval: 1,
        splitLine: { lineStyle: { color: "rgba(255,255,255,0.06)", type: "dashed" } },
        axisLabel: { color: "#71717a", fontSize: 11 },
      },
      yAxis: {
        type: "category",
        data: counts.map((c) => c.name),
        axisLine: { lineStyle: { color: "rgba(255,255,255,0.12)" } },
        axisLabel: { color: "#e4e4e7", fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
      },
      series: [
        {
          type: "bar",
          barWidth: 16,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: doomsdayMode ? "#10b981" : "#38bdf8",
          },
          data: counts.map((c) => c.count),
        },
      ],
    };
  }, [doomsdayMode]);

  return (
    <section
      id="skills"
      className="relative z-10 w-full py-20 bg-transparent text-zinc-100 border-t theme-divider"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
              {doomsdayMode ? "Arsenal // Tech Matrix" : "Technical Stack"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-white">
              {doomsdayMode ? "Engineering Arsenal" : "Tools & Technologies"}
            </h2>
          </div>

          <button
            onClick={() => {
              playUiSound("toggle");
              setShowChart((v) => !v);
            }}
            className="w-fit px-3.5 py-1.5 rounded-full bg-zinc-900 border border-white/10 hover:border-white/25 text-xs font-mono text-zinc-300 transition-colors cursor-pointer"
          >
            {showChart ? "Hide Stack Chart" : "View Stack Breakdown"}
          </button>
        </div>

        {showChart && (
          <CoconutCard className="p-5 mb-6">
            <div className="text-xs font-mono text-zinc-400 mb-2">
              Technologies by domain (hover bars for list)
            </div>
            <EChartBox option={stackChartOption} className="w-full h-[190px]" />
          </CoconutCard>
        )}

        {/* Filter Controls */}
        <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="w-full sm:w-auto flex items-center gap-1 p-1 rounded-xl theme-surface border overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    playUiSound("tab");
                    setActiveTab(cat.id);
                  }}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? doomsdayMode
                        ? "text-emerald-950"
                        : "text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                  data-cursor-text={cat.label}
                >
                  {cat.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillTab"
                      className={`absolute inset-0 rounded-lg -z-10 ${
                        doomsdayMode ? "bg-emerald-400" : "bg-zinc-100"
                      }`}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-56 shrink-0">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-xs pointer-events-none" />
            <input
              type="text"
              placeholder="Filter stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 pl-8 pr-8 rounded-xl theme-surface border text-zinc-100 placeholder-zinc-500 text-xs focus:outline-none focus:border-[var(--border-hover)] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
              >
                <FiX className="text-xs" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Skills Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5 sm:gap-3"
        >
          {filteredSkills.map((skill) => {
            const SkillIcon = skill.icon;
            const isSelected = selectedSkill?.name === skill.name;
            return (
              <button
                type="button"
                key={skill.name}
                onClick={() => {
                  playUiSound("click");
                  setSelectedSkill(isSelected ? null : skill);
                }}
                className={`skill-anime-card group relative p-3 rounded-xl border transition-all duration-200 cursor-pointer flex flex-row sm:flex-col items-center sm:justify-center text-left sm:text-center gap-2.5 sm:gap-1.5 min-h-[46px] sm:min-h-[96px] ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "theme-surface hover:border-[var(--border-hover)]"
                }`}
                data-cursor-text={skill.name}
              >
                <div
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-950 border border-white/[0.08] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                  style={{ color: skill.color }}
                >
                  <SkillIcon className="text-sm sm:text-lg" />
                </div>

                <div className="min-w-0 flex-1 sm:w-full">
                  <div className="text-xs font-medium text-zinc-100 truncate">
                    {skill.name}
                  </div>
                  <div className="hidden md:block text-[10px] text-zinc-500 truncate mt-0.5">
                    {skill.tag}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-10 text-zinc-400">
            <p className="text-xs sm:text-sm">No matching technologies for &ldquo;{searchQuery}&rdquo;</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="mt-2 px-3 py-1 rounded-full bg-zinc-800 text-zinc-200 border border-white/10 text-xs cursor-pointer"
            >
              Reset
            </button>
          </div>
        )}

        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="mt-4 p-3.5 rounded-xl bg-zinc-900/90 border border-white/15 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-base bg-zinc-950 border border-white/10 shrink-0"
                  style={{ color: selectedSkill.color }}
                >
                  <selectedSkill.icon />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white flex items-center gap-2">
                    {selectedSkill.name}
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-zinc-300">
                      {selectedSkill.level}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 truncate">{selectedSkill.tag}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedSkill(null)}
                aria-label="Close skill detail"
                className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
              >
                <FiX />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
