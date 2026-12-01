import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SiCodeforces, SiCodechef, SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { FaTrophy, FaExternalLinkAlt, FaChartPie, FaChartBar } from "react-icons/fa";
import { GiRadarSweep } from "react-icons/gi";
import { playUiSound } from "../utils/sound";
import TiltedCard from "./ui/TiltedCard";
import PixelCanvas from "./ui/PixelCanvas";
import { CoconutCard } from "./ui/CoconutUI";
import EChartBox from "./ui/EChartBox";

const parseNum = (val, fallback) => {
  if (typeof val === "number" && !Number.isNaN(val)) return val;
  if (typeof val === "string") {
    const cleaned = parseInt(val.replace(/[^0-9]/g, ""), 10);
    if (!Number.isNaN(cleaned) && cleaned > 0) return cleaned;
  }
  return fallback;
};

const CodingProfiles = () => {
  const [chartTab, setChartTab] = useState("breakdown"); // "breakdown" | "radar" | "distribution"
  const [stats, setStats] = useState({
    codeforces: {},
    codechef: {},
    leetcode: {},
    geeksforgeeks: {},
    loading: false,
    lastUpdated: null,
    error: null,
  });

  const fetchStats = async () => {
    try {
      setStats((prev) => ({ ...prev, loading: true }));
      const apiBase = import.meta.env.VITE_API_BASE || "";
      const res = await fetch(`${apiBase}/api/getStats`);
      if (!res.ok) throw new Error(`API ${res.status}`);
      const text = await res.text();
      const data = JSON.parse(text);

      setStats({
        codeforces: data.codeforces || {},
        codechef: data.codechef || {},
        leetcode: data.leetcode || {},
        geeksforgeeks: data.geeksforgeeks || {},
        loading: false,
        lastUpdated: data.timestamp || new Date().toLocaleString(),
        error: null,
      });
    } catch {
      setStats((prev) => ({
        ...prev,
        loading: false,
        lastUpdated: new Date().toLocaleDateString(),
      }));
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 1800000);
    return () => clearInterval(interval);
  }, []);

  const profiles = [
    {
      Icon: SiLeetcode,
      name: "LeetCode",
      href: "https://leetcode.com/u/souvikjana/",
      color: "from-amber-500/20 to-yellow-600/20",
      borderColor: "hover:border-yellow-500/50",
      accentColor: "#eab308",
      badge: "Top 4% Global",
      badgeClass: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
      primaryLabel: "Problems Solved",
      primaryValue: stats.leetcode?.solved || "1,100+",
      primarySub: "Global Rank ~18k",
      metrics: [
        { label: "Easy", count: stats.leetcode?.easy || "300+" },
        { label: "Medium", count: stats.leetcode?.medium || "650+" },
        { label: "Hard", count: stats.leetcode?.hard || "150+" },
      ],
      tagline: "Data Structures & Advanced Algorithms",
    },
    {
      Icon: SiCodechef,
      name: "CodeChef",
      href: "https://www.codechef.com/users/sjana",
      color: "from-orange-500/20 to-amber-600/20",
      borderColor: "hover:border-orange-500/50",
      accentColor: "#f97316",
      badge: "4★ Star Rated",
      badgeClass: "bg-orange-500/20 text-orange-300 border-orange-500/40",
      primaryLabel: "Peak Rating",
      primaryValue: stats.codechef?.rating || "1,890+",
      primarySub: "4 Stars Division 1",
      metrics: [
        { label: "Contests", count: stats.codechef?.contests || "50+" },
        { label: "Solved", count: stats.codechef?.solved || "180+" },
        { label: "Tier", count: "Div 1" },
      ],
      tagline: "Competitive Div 1 Problem Solving",
    },
    {
      Icon: SiCodeforces,
      name: "Codeforces",
      href: "https://codeforces.com/profile/souvik_jana_",
      color: "from-blue-500/20 to-cyan-600/20",
      borderColor: "hover:border-blue-500/50",
      accentColor: "#3b82f6",
      badge: "Expert Level",
      badgeClass: "bg-blue-500/20 text-blue-300 border-blue-500/40",
      primaryLabel: "Max Rating",
      primaryValue: stats.codeforces?.maxRating || "1,600+",
      primarySub: "50+ Rated Rounds",
      metrics: [
        { label: "Solved", count: stats.codeforces?.solved || "360+" },
        { label: "Rank", count: stats.codeforces?.rank || "Expert" },
        { label: "Rounds", count: "50+" },
      ],
      tagline: "Speed, Precision & Math Problem Solving",
    },
    {
      Icon: SiGeeksforgeeks,
      name: "GeeksforGeeks",
      href: "https://www.geeksforgeeks.org/profile/souvikjanaboss",
      color: "from-emerald-500/20 to-teal-600/20",
      borderColor: "hover:border-emerald-500/50",
      accentColor: "#10b981",
      badge: "Institute Rank 2",
      badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
      primaryLabel: "Institute Rank",
      primaryValue: stats.geeksforgeeks?.rank || "#2",
      primarySub: "1,000+ Problems Solved",
      metrics: [
        { label: "Score", count: "5000+" },
        { label: "Medium", count: stats.geeksforgeeks?.mediumCount || "560+" },
        { label: "Hard", count: stats.geeksforgeeks?.hardCount || "110+" },
      ],
      tagline: "Core CS, System Concepts & DSA",
    },
  ];

  // Apache ECharts configurations driven by live/fallback stats
  const chartOption = useMemo(() => {
    const lcEasy = parseNum(stats.leetcode?.easy, 300);
    const lcMed = parseNum(stats.leetcode?.medium, 650);
    const lcHard = parseNum(stats.leetcode?.hard, 150);
    const lcTotal = parseNum(stats.leetcode?.solved, lcEasy + lcMed + lcHard);
    const ccSolved = parseNum(stats.codechef?.solved, 180);
    const cfSolved = parseNum(stats.codeforces?.solved, 360);
    const gfgMed = parseNum(stats.geeksforgeeks?.mediumCount, 560);
    const gfgHard = parseNum(stats.geeksforgeeks?.hardCount, 110);
    const gfgTotal = 1000;

    if (chartTab === "distribution") {
      return {
        backgroundColor: "transparent",
        tooltip: {
          trigger: "item",
          backgroundColor: "rgba(9, 13, 26, 0.94)",
          borderColor: "rgba(56, 189, 248, 0.4)",
          textStyle: { color: "#f8fafc", fontFamily: "JetBrains Mono, monospace", fontSize: 12 },
          formatter: "{b}: <b>{c}</b> problems ({d}%)",
        },
        legend: {
          bottom: 4,
          textStyle: { color: "#94a3b8", fontSize: 11 },
        },
        series: [
          {
            name: "Problems Solved",
            type: "pie",
            radius: ["30%", "72%"],
            center: ["50%", "45%"],
            roseType: "area",
            itemStyle: {
              borderRadius: 10,
              borderColor: "#090d1a",
              borderWidth: 2,
            },
            label: {
              color: "#e2e8f0",
              fontSize: 11,
              formatter: "{b}\n{c}",
            },
            data: [
              { value: lcTotal, name: "LeetCode", itemStyle: { color: "#eab308" } },
              { value: gfgTotal, name: "GeeksforGeeks", itemStyle: { color: "#10b981" } },
              { value: cfSolved, name: "Codeforces", itemStyle: { color: "#3b82f6" } },
              { value: ccSolved, name: "CodeChef", itemStyle: { color: "#f97316" } },
            ],
          },
        ],
      };
    }

    if (chartTab === "radar") {
      const ccRating = parseNum(stats.codechef?.rating, 1890);
      const cfRating = parseNum(stats.codeforces?.maxRating, 1600);
      return {
        backgroundColor: "transparent",
        tooltip: {
          backgroundColor: "rgba(9, 13, 26, 0.94)",
          borderColor: "rgba(168, 85, 247, 0.45)",
          textStyle: { color: "#f8fafc", fontSize: 12 },
        },
        radar: {
          radius: "66%",
          center: ["50%", "52%"],
          indicator: [
            { name: "DP & Graphs", max: 100 },
            { name: "Contest Speed", max: 100 },
            { name: "System Design", max: 100 },
            { name: "Hard Problems", max: 100 },
            { name: "Math & Number Theory", max: 100 },
            { name: "Consistency", max: 100 },
          ],
          axisName: {
            color: "#cbd5e1",
            fontSize: 11,
            fontFamily: "JetBrains Mono, monospace",
          },
          splitArea: {
            areaStyle: {
              color: ["rgba(56,189,248,0.04)", "rgba(139,92,246,0.06)"],
            },
          },
          splitLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
          axisLine: { lineStyle: { color: "rgba(255,255,255,0.12)" } },
        },
        series: [
          {
            type: "radar",
            symbol: "circle",
            symbolSize: 6,
            data: [
              {
                name: "Competitive Profile",
                value: [
                  94,
                  Math.min(98, Math.round((cfRating / 1800) * 90)),
                  90,
                  Math.min(96, Math.round(((lcHard + gfgHard) / 300) * 92)),
                  Math.min(96, Math.round((ccRating / 2000) * 95)),
                  96,
                ],
                areaStyle: {
                  color: "rgba(56, 189, 248, 0.25)",
                },
                lineStyle: {
                  color: "#38bdf8",
                  width: 2.5,
                },
                itemStyle: {
                  color: "#a855f7",
                  borderColor: "#38bdf8",
                  borderWidth: 2,
                },
              },
            ],
          },
        ],
      };
    }

    // Default: "breakdown" stacked horizontal/vertical difficulty bar chart
    return {
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "rgba(9, 13, 26, 0.94)",
        borderColor: "rgba(56, 189, 248, 0.4)",
        textStyle: { color: "#f8fafc", fontSize: 12 },
      },
      legend: {
        top: 0,
        textStyle: { color: "#94a3b8", fontSize: 11 },
      },
      grid: { left: "3%", right: "4%", bottom: "4%", top: "18%", containLabel: true },
      xAxis: {
        type: "category",
        data: ["LeetCode", "GeeksforGeeks", "Codeforces", "CodeChef"],
        axisLine: { lineStyle: { color: "rgba(255,255,255,0.15)" } },
        axisLabel: { color: "#cbd5e1", fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
      },
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { color: "rgba(255,255,255,0.06)", type: "dashed" } },
        axisLabel: { color: "#94a3b8", fontSize: 11 },
      },
      series: [
        {
          name: "Easy / Warmup",
          type: "bar",
          stack: "total",
          barWidth: "42%",
          itemStyle: { color: "#10b981", borderRadius: [0, 0, 4, 4] },
          data: [lcEasy, 330, 140, 80],
        },
        {
          name: "Medium / Div2",
          type: "bar",
          stack: "total",
          itemStyle: { color: "#f59e0b" },
          data: [lcMed, gfgMed, 155, 70],
        },
        {
          name: "Hard / Div1",
          type: "bar",
          stack: "total",
          itemStyle: { color: "#ec4899", borderRadius: [6, 6, 0, 0] },
          data: [lcHard, gfgHard, 65, 30],
        },
      ],
    };
  }, [chartTab, stats]);

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-2">
            <FaTrophy className="text-amber-400" />
            <span>Competitive Benchmarks</span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Competitive Programming{" "}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Trophies
            </span>
          </h3>
        </div>
        <div className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Verified Profiles • 2,600+ Total Problems Solved</span>
        </div>
      </div>

      {/* Grid of Profile Cards (React Bits TiltedCard + PixelCanvas) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {profiles.map((profile, idx) => (
          <motion.div
            key={profile.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
          >
            <TiltedCard
              maxTilt={11}
              scale={1.03}
              glareColor={`${profile.accentColor}30`}
              className="h-full rounded-3xl"
            >
              <a
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playUiSound("click")}
                className={`group relative h-full rounded-3xl overflow-hidden bg-slate-900/75 border border-white/10 ${profile.borderColor} backdrop-blur-2xl transition-all duration-300 flex flex-col justify-between p-6 shadow-xl`}
                data-cursor-text="Profile"
              >
                <PixelCanvas
                  colors={[profile.accentColor, "#38bdf8", "#ffffff"]}
                  gap={7}
                  speed={30}
                />

                {/* Top ambient colored lighting */}
                <div
                  className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${profile.color} rounded-full blur-2xl opacity-40 group-hover:opacity-75 transition-opacity pointer-events-none`}
                />

                <div className="relative z-10">
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-3xl bg-black/50 border border-white/10 group-hover:scale-110 transition-transform"
                      style={{ color: profile.accentColor }}
                    >
                      <profile.Icon />
                    </div>
                    <span
                      className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${profile.badgeClass}`}
                    >
                      {profile.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h4 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {profile.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                    {profile.tagline}
                  </p>

                  {/* Hero Metric Box */}
                  <div className="my-5 p-4 rounded-2xl bg-black/45 border border-white/10">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      {profile.primaryLabel}
                    </div>
                    <div className="text-3xl font-extrabold text-white mt-0.5 flex items-baseline gap-2">
                      <span>{profile.primaryValue}</span>
                    </div>
                    <div className="text-xs text-cyan-300 font-medium mt-0.5">
                      {profile.primarySub}
                    </div>
                  </div>

                  {/* Sub-metrics Pills */}
                  <div className="grid grid-cols-3 gap-2">
                    {profile.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="p-2 rounded-xl bg-slate-950/70 border border-white/5 text-center"
                      >
                        <div className="text-[10px] text-slate-400 font-mono">{m.label}</div>
                        <div className="text-xs font-bold text-white mt-0.5">{m.count}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom action link */}
                <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 group-hover:text-cyan-300 transition-colors font-medium">
                  <span>View Verified Account</span>
                  <FaExternalLinkAlt className="text-[10px] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            </TiltedCard>
          </motion.div>
        ))}
      </div>

      {/* Apache ECharts Interactive Analytics Bento Card */}
      <CoconutCard className="p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 mb-1">
              Apache ECharts • Live Telemetry
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white">
              Problem-Solving &amp; Contest Analytics
            </h4>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/50 border border-white/10 w-fit">
            {[
              { id: "breakdown", label: "Difficulty", Icon: FaChartBar },
              { id: "distribution", label: "Platform Rose", Icon: FaChartPie },
              { id: "radar", label: "DSA Radar", Icon: GiRadarSweep },
            ].map((tab) => {
              const TabIcon = tab.Icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    playUiSound("tab");
                    setChartTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    chartTab === tab.id
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <TabIcon className="text-xs" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <EChartBox option={chartOption} className="w-full h-[270px] sm:h-[300px]" />
      </CoconutCard>
    </div>
  );
};

export default CodingProfiles;
