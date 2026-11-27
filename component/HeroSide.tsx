
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ShieldCheck,
  Server,
  Code2,
  Smartphone,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
  Cloud,
  BarChart3,
} from "lucide-react";

export default function HeroSide() {
  return (
    <div className="relative h-[520px] w-full select-none">

      {/* Floating development card */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-2 right-0 w-[290px] bg-white rounded-2xl p-5 shadow-2xl z-20"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Code2 size={21} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Development
              </h3>
              <p className="text-xs text-slate-400">
                Digital Experiences
              </p>
            </div>
          </div>
          <ArrowUpRight size={18} className="text-slate-400" />
        </div>

        <div className="space-y-3">
          {[
            { name: "Web Development", icon: Code2 },
            { name: "Mobile Applications", icon: Smartphone },
            { name: "Custom Solutions", icon: Activity },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between bg-slate-50 rounded-xl p-3"
            >
              <div className="flex items-center gap-2 text-slate-700">
                <item.icon size={15} className="text-purple-600" />
                <span className="text-xs font-medium">{item.name}</span>
              </div>
              <CheckCircle2 size={15} className="text-green-500" />
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">
          <span className="text-xs text-slate-400">Built for growth</span>
          <span className="text-xs font-semibold text-purple-700">
            CodeVira Labs
          </span>
        </div>
      </motion.div>

      {/* Managed IT floating card */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="absolute top-[185px] left-0 w-[245px] bg-[#17131f] border border-white/10 rounded-2xl p-5 shadow-2xl z-30"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
            <Server size={21} />
          </div>
          <span className="text-[10px] uppercase tracking-wider text-green-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Active
          </span>
        </div>

        <h3 className="text-white text-lg font-semibold">
          Managed IT & DevOps
        </h3>

        <p className="text-white/50 text-xs leading-5 mt-2">
          Reliable infrastructure. Secure systems. Always-on performance.
        </p>

        <div className="mt-5 flex items-center justify-between text-xs">
          <span className="text-white/50">Infrastructure health</span>
          <span className="text-green-400 font-semibold">Optimal</span>
        </div>

        <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "96%" }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="h-full bg-gradient-to-r from-purple-500 to-green-400 rounded-full"
          />
        </div>
      </motion.div>

      {/* Digital marketing card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute bottom-0 right-2 w-[270px] bg-white rounded-2xl p-5 shadow-2xl z-40"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <TrendingUp size={21} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Digital Growth
            </h3>
            <p className="text-xs text-slate-400">
              Marketing & Performance
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-xs text-slate-400 mb-1">
              Growth starts with strategy
            </p>
            <p className="text-xl font-bold text-slate-900">
              More Reach.
            </p>
            <p className="text-xl font-bold text-purple-700">
              More Results.
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-700">
            <BarChart3 size={23} />
          </div>
        </div>

        <div className="flex gap-2 mt-5">
          {["SEO", "Ads", "Growth"].map((item) => (
            <span
              key={item}
              className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-3 py-1.5 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Floating cloud badge */}
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[330px] left-[30px] w-12 h-12 bg-[#d9c5ff] text-purple-900 rounded-xl flex items-center justify-center shadow-xl z-50"
      >
        <Cloud size={23} />
      </motion.div>

      {/* Floating security badge */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[95px] left-[15px] w-11 h-11 bg-[#d4ffad] text-green-900 rounded-xl flex items-center justify-center shadow-xl z-10"
      >
        <ShieldCheck size={22} />
      </motion.div>

    </div>
  );
}
