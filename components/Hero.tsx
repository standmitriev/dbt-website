"use client";

import { motion } from "framer-motion";
import { DollarSign, Shield, TrendingDown, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg cyber-grid">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-green-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: "10%", right: "10%" }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-6 py-2 mb-8 border neon-border-green">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-green-400">Cost Protection for dbt</span>
          </div>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-white">Prevent Costly</span>
          <br />
          <span className="neon-orange">Snowflake Mistakes</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Estimate dbt model costs <span className="font-bold neon-green">before</span> running.
          <br />
          Catch expensive queries early. Save{" "}
          <span className="neon-orange font-bold">$420K/year</span>.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#demo"
            className="glow-button bg-green-500 text-black px-8 py-4 rounded-lg font-semibold hover:bg-green-400 transition-all shadow-lg hover:shadow-green-500/50 transform hover:scale-105 border-2 border-green-400"
          >
            See Live Demo
          </a>
          <a
            href="https://github.com/standmitriev/dbt-cost-guard"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black/50 backdrop-blur-sm border-2 neon-border-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-black/70 transition-all"
          >
            View on GitHub
          </a>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-6 border neon-border-green">
            <DollarSign className="w-12 h-12 mb-4 mx-auto text-green-400" />
            <div className="text-3xl font-bold mb-2 neon-green">$420K</div>
            <div className="text-sm text-gray-400">Annual savings potential</div>
          </div>
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-6 border neon-border-orange">
            <TrendingDown className="w-12 h-12 mb-4 mx-auto text-orange-500" />
            <div className="text-3xl font-bold mb-2 neon-orange">87%</div>
            <div className="text-sm text-gray-400">Cost reduction possible</div>
          </div>
          <div className="bg-black/50 backdrop-blur-sm rounded-lg p-6 border neon-border-green">
            <Shield className="w-12 h-12 mb-4 mx-auto text-green-400" />
            <div className="text-3xl font-bold mb-2 neon-green">10/15</div>
            <div className="text-sm text-gray-400">Expensive models caught</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#problem">
          <ChevronDown className="w-8 h-8 text-green-400 opacity-70" />
        </a>
      </motion.div>
    </section>
  );
}

