import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SiCodeforces, SiCodechef, SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { FaExternalLinkAlt, FaChartBar, FaChartPie } from "react-icons/fa";
import { BsLayersFill } from "react-icons/bs";
import { playUiSound } from "../utils/sound";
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

const CodingProfiles = ({ doomsdayMode = false }) => {
  const [chartTab, setChartTab] = useState("totals"); // "totals" | "difficulty" | "share"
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
      accentColor: "#eab308",
      badge: "Top 4%",
      primaryLabel: "Solved",
      primaryValue: stats.leetcode?.solved || "1,100+",
      primarySub: "Global Rank ~18k",
      metrics: [
        { label: "Easy", count: stats.leetcode?.easy || "300+" },
        { label: "Med", count: stats.leetcode?.medium || "650+" },
        { label: "Hard", count: stats.leetcode?.hard || "150+" },
      ],
    },
    {
      Icon: SiCodechef,
      name: "CodeChef",
      href: "https://www.codechef.com/users/sjana",
      accentColor: "#f97316",
      badge: "4★ Div 1",
      primaryLabel: "Peak Rating",
      primaryValue: stats.codechef?.rating || "1,890+",
      primarySub: "50+ Contests",
      metrics: [
        { label: "Contests", count: stats.codechef?.contests || "50+" },
        { label: "Solved", count: stats.codechef?.solved || "180+" },
        { label: "Tier", count: "Div 1" },
      ],
    },
    {
      Icon: SiCodeforces,
      name: "Codeforces",
      href: "https://codeforces.com/profile/souvik_jana_",
      accentColor: "#38bdf8",
      badge: "Expert",
      primaryLabel: "Max Rating",
      primaryValue: stats.codeforces?.maxRating || "1,600+",
      primarySub: "50+ Rated Rounds",
      metrics: [
        { label: "Solved", count: stats.codeforces?.solved || "360+" },
        { label: "Rank", count: stats.codeforces?.rank || "Expert" },
        { label: "Rounds", count: stats.codeforces?.contests || "50+" },
      ],
    },
    {
      Icon: SiGeeksforgeeks,
      name: "GeeksforGeeks",
      href: "https://www.geeksforgeeks.org/profile/souvikjanaboss",
      accentColor: "#10b981",
      badge: "Rank #2",
      primaryLabel: "Institute Rank",
      primaryValue: stats.geeksforgeeks?.rank || "#2",
      primarySub: "1,000+ Solved",
      metrics: [
        { label: "Easy", count: stats.geeksforgeeks?.easyCount || "330+" },
        { label: "Med", count: stats.geeksforgeeks?.mediumCount || "560+" },
        { label: "Hard", count: stats.geeksforgeeks?.hardCount || "110+" },
      ],
    },
  ];

  const chartOption = useMemo(() => {
    const lcEasy = parseNum(stats.leetcode?.easy, 300);
    const lcMed = parseNum(stats.leetcode?.medium, 650);
    const lcHard = parseNum(stats.leetcode?.hard, 150);
    const lcTotal = parseNum(stats.leetcode?.solved, lcEasy + lcMed + lcHard);

    const gfgEasy = parseNum(stats.geeksforgeeks?.easyCount, 330);
    const gfgMed = parseNum(stats.geeksforgeeks?.mediumCount, 560);
    const gfgHard = parseNum(stats.geeksforgeeks?.hardCount, 110);
    const gfgTotal = parseNum(stats.geeksforgeeks?.totalSolved, 1000);

    const cfSolved = parseNum(stats.codeforces?.solved, 360);
    const ccSolved = parseNum(stats.codechef?.solved, 180);

    const tooltipStyle = {
      backgroundColor: "#18181b",
      borderColor: "rgba(255, 255, 255, 0.14)",
      textStyle: {
        color: "#f4f4f5",
        fontFamily: "JetBrains Mono, monospace",
        fontSize: 12,
      },
    };

    if (chartTab === "share") {
      return {
        backgroundColor: "transparent",
        tooltip: {
          ...tooltipStyle,
          trigger: "item",
          formatter: "{b}: <b>{c}</b> ({d}%)",
        },
        legend: {
          bottom: 0,
          textStyle: { color: "#a1a1aa", fontSize: 11 },
        },
        series: [
          {
            name: "Problems Solved",
            type: "pie",
            radius: ["45%", "72%"],
            center: ["50%", "44%"],
            itemStyle: {
              borderRadius: 6,
              borderColor: "#111114",
              borderWidth: 2,
            },
            label: {
              color: "#e4e4e7",
              fontSize: 11,
              formatter: "{b}: {c}",
            },
            data: [
              { value: lcTotal, name: "LeetCode", itemStyle: { color: "#eab308" } },
              { value: gfgTotal, name: "GeeksforGeeks", itemStyle: { color: "#10b981" } },
              { value: cfSolved, name: "Codeforces", itemStyle: { color: "#38bdf8" } },
              { value: ccSolved, name: "CodeChef", itemStyle: { color: "#f97316" } },
            ],
          },
        ],
      };
    }

    if (chartTab === "difficulty") {
      return {
        backgroundColor: "transparent",
        tooltip: {
          ...tooltipStyle,
          trigger: "axis",
          axisPointer: { type: "shadow" },
        },
        legend: {
          top: 0,
          textStyle: { color: "#a1a1aa", fontSize: 11 },
        },
        grid: { left: "3%", right: "4%", bottom: "4%", top: "18%", containLabel: true },
        xAxis: {
          type: "category",
          data: ["LeetCode", "GeeksforGeeks"],
          axisLine: { lineStyle: { color: "rgba(255,255,255,0.12)" } },
          axisLabel: { color: "#d4d4d8", fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
        },
        yAxis: {
          type: "value",
          splitLine: { lineStyle: { color: "rgba(255,255,255,0.06)", type: "dashed" } },
          axisLabel: { color: "#71717a", fontSize: 11 },
        },
        series: [
          {
            name: "Easy",
            type: "bar",
            barMaxWidth: 44,
            itemStyle: { color: "#10b981", borderRadius: [4, 4, 0, 0] },
            data: [lcEasy, gfgEasy],
          },
          {
            name: "Medium",
            type: "bar",
            barMaxWidth: 44,
            itemStyle: { color: "#f59e0b", borderRadius: [4, 4, 0, 0] },
            data: [lcMed, gfgMed],
          },
          {
            name: "Hard",
            type: "bar",
            barMaxWidth: 44,
            itemStyle: { color: "#f43f5e", borderRadius: [4, 4, 0, 0] },
            data: [lcHard, gfgHard],
          },
        ],
      };
    }

    return {
      backgroundColor: "transparent",
      tooltip: {
        ...tooltipStyle,
        trigger: "axis",
        axisPointer: { type: "shadow" },
        formatter: "{b}: <b>{c}</b> problems solved",
      },
      grid: { left: "3%", right: "4%", bottom: "4%", top: "10%", containLabel: true },
      xAxis: {
        type: "category",
        data: ["LeetCode", "GeeksforGeeks", "Codeforces", "CodeChef"],
        axisLine: { lineStyle: { color: "rgba(255,255,255,0.12)" } },
        axisLabel: { color: "#d4d4d8", fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
      },
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { color: "rgba(255,255,255,0.06)", type: "dashed" } },
        axisLabel: { color: "#71717a", fontSize: 11 },
      },
      series: [
        {
          name: "Solved",
          type: "bar",
          barMaxWidth: 48,
          data: [
            { value: lcTotal, itemStyle: { color: "#eab308", borderRadius: [6, 6, 0, 0] } },
            { value: gfgTotal, itemStyle: { color: "#10b981", borderRadius: [6, 6, 0, 0] } },
            { value: cfSolved, itemStyle: { color: "#38bdf8", borderRadius: [6, 6, 0, 0] } },
            { value: ccSolved, itemStyle: { color: "#f97316", borderRadius: [6, 6, 0, 0] } },
          ],
        },
      ],
    };
  }, [chartTab, stats]);

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-1.5">
            {doomsdayMode ? "Combat Benchmarks" : "Competitive Programming"}
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-display">
            Profiles &amp; Benchmarks
          </h3>
        </div>
        <span className="text-xs text-zinc-400 font-mono">
          2,600+ problems solved across platforms
        </span>
      </div>

      {/* 4 Clean Profile Bento Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {profiles.map((profile, idx) => {
          const ProfileIcon = profile.Icon;
          return (
            <motion.div
              key={profile.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <CoconutCard
                spotlightColor={`${profile.accentColor}16`}
                borderGlow={`${profile.accentColor}40`}
                className="h-full"
              >
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playUiSound("click")}
                  className="h-full flex flex-col justify-between p-5"
                  data-cursor-text={profile.name}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-zinc-950 border border-white/10"
                        style={{ color: profile.accentColor }}
                      >
                        <ProfileIcon />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300">
                        {profile.badge}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold text-white">{profile.name}</h4>

                    <div className="my-4 p-3.5 rounded-xl theme-inset border">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {profile.primaryLabel}
                      </div>
                      <div className="text-2xl font-bold text-white mt-0.5">
                        {profile.primaryValue}
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">
                        {profile.primarySub}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {profile.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-2 rounded-lg theme-inset border text-center"
                        >
                          <div className="text-[10px] text-zinc-500 font-mono">{m.label}</div>
                          <div className="text-xs font-semibold text-zinc-200 mt-0.5">{m.count}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t theme-divider flex items-center justify-between text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors">
                    <span>Open profile</span>
                    <FaExternalLinkAlt className="text-[10px]" />
                  </div>
                </a>
              </CoconutCard>
            </motion.div>
          );
        })}
      </div>

      {/* Grounded ECharts Analytics Card */}
      <CoconutCard className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h4 className="text-base sm:text-lg font-semibold text-white">
              Problem-Solving Distribution
            </h4>
            <p className="text-xs text-zinc-400">
              Platform totals and difficulty split across LeetCode &amp; GeeksforGeeks
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl theme-inset border w-fit">
            {[
              { id: "totals", label: "Platform Totals", Icon: FaChartBar },
              { id: "difficulty", label: "LC & GFG Split", Icon: BsLayersFill },
              { id: "share", label: "Share", Icon: FaChartPie },
            ].map((tab) => {
              const TabIcon = tab.Icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    playUiSound("tab");
                    setChartTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    chartTab === tab.id
                      ? doomsdayMode
                        ? "bg-emerald-500 text-emerald-950"
                        : "bg-zinc-100 text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <TabIcon className="text-[11px]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <EChartBox option={chartOption} className="w-full h-[250px] sm:h-[280px]" />
      </CoconutCard>
    </div>
  );
};

export default CodingProfiles;
