"use client";

import { motion } from "framer-motion";
import { Search, BarChart3, AlertTriangle, CheckCircle } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Analyze Models",
      description: "Compiles your dbt models and analyzes SQL complexity, detecting expensive patterns like CROSS JOINs, many window functions, and complex joins.",
      color: "from-blue-500 to-blue-600",
    },
    {
      number: "02",
      icon: BarChart3,
      title: "Estimate Costs",
      description: "Uses 3 layers: EXPLAIN plans, historical data, and heuristics. Calculates current cost + scaled cost (what it would cost on 100x data).",
      color: "from-purple-500 to-purple-600",
    },
    {
      number: "03",
      icon: AlertTriangle,
      title: "Flag Issues",
      description: "Identifies models with complexity > 60, high scaled costs, or dangerous patterns. Shows optimization recommendations.",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      number: "04",
      icon: CheckCircle,
      title: "Prevent Waste",
      description: "Warns before running expensive queries. Shows long-term cost projections. Suggests warehouse optimization. Saves thousands!",
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-black/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-400 neon-green font-semibold text-sm uppercase tracking-wide">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Four Steps to Cost Safety
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From SQL analysis to cost prevention in seconds
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-12 last:mb-0"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className={`flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}>
                  <step.icon className="w-12 h-12" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-5xl font-bold text-gray-200">{step.number}</span>
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 text-lg">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute left-12 top-24 w-0.5 h-12 bg-gradient-to-b from-gray-300 to-transparent"></div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-br from-green-500/5 to-orange-500/5 border-2 neon-border-green rounded-2xl p-8 md:p-12 max-w-5xl mx-auto"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">The Magic: Multi-Layered Estimation</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-black/30 rounded-xl p-6 shadow-sm">
              <div className="font-bold text-lg mb-2 text-blue-600">Layer 1: EXPLAIN</div>
              <p className="text-gray-600 text-sm">
                Analyzes Snowflake query plans for bytes scanned, partition pruning, and optimization hints.
              </p>
            </div>
            <div className="bg-black/30 rounded-xl p-6 shadow-sm">
              <div className="font-bold text-lg mb-2 text-green-400 neon-green">Layer 2: History</div>
              <p className="text-gray-600 text-sm">
                Learns from past executions in QUERY_HISTORY to predict actual runtime and cost.
              </p>
            </div>
            <div className="bg-black/30 rounded-xl p-6 shadow-sm">
              <div className="font-bold text-lg mb-2 text-green-600">Layer 3: Heuristics</div>
              <p className="text-gray-600 text-sm">
                Scores complexity (JOINs, window functions, CTEs) and estimates based on data volume.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

