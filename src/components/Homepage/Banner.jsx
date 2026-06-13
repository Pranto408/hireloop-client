"use client";

import React from "react";
import { Search, MapPin } from "lucide-react";
import { motion } from "motion/react";

const BannerSection = () => {
  return (
    <section className="relative w-full bg-[url('/globe.png')] bg-cover bg-center min-h-screen flex flex-col items-center justify-center py-20 px-4 text-white">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center gap-2 text-sm"
      >
        <span>💼</span>
        <span>50,000+ NEW JOBS THIS MONTH</span>
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-center max-w-3xl mb-8"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
          Find Your Dream Job Today
        </h1>
        <p className="text-gray-400 text-lg">
          HireLoop connects top talent with world-class companies.
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="w-full max-w-3xl bg-white/5 backdrop-blur-md p-2 rounded-2xl border border-white/10 flex flex-col md:flex-row gap-2 mb-8"
      >
        <div className="flex-1 flex items-center px-4 py-3 gap-3 border-b md:border-b-0 md:border-r border-white/10">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Job title, skill or company"
            className="bg-transparent outline-none w-full placeholder:text-gray-500"
          />
        </div>

        <div className="flex items-center px-4 py-3 gap-3">
          <MapPin className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Location or Remote"
            className="bg-transparent outline-none w-full placeholder:text-gray-500"
          />
        </div>

        <button className="bg-blue-600 hover:bg-blue-500 transition-colors p-3 rounded-xl flex items-center justify-center">
          <Search className="w-5 h-5" />
        </button>
      </motion.div>

      {/* Trending */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-3 mb-80 text-sm"
      >
        <span className="text-gray-500">Trending Position</span>

        {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map(
          (tag, i) => (
            <motion.button
              key={tag}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="px-3 py-1 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
            >
              {tag}
            </motion.button>
          ),
        )}
      </motion.div>

      {/* Stats text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-xl">
          Assisting over{" "}
          <span className="text-blue-400 font-bold">15,000 job seekers</span>
        </p>
        <p>find their dream positions.</p>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl">
        {[
          { label: "Active Jobs", value: "50K" },
          { label: "Companies", value: "12K" },
          { label: "Job Seekers", value: "2M" },
          { label: "Satisfaction Rate", value: "97%" },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + idx * 0.1 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm"
          >
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BannerSection;
