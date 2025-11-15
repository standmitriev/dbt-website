"use client";

import { motion } from "framer-motion";
import { AlertTriangle, DollarSign, Clock, TrendingUp } from "lucide-react";

export default function Problem() {
  const problems = [
    {
      icon: AlertTriangle,
      title: "Invisible Costs",
      description: "Data teams write dbt models without knowing which ones are expensive. Everything looks fine on dev data...",
      impact: "Until production 💀",
    },
    {
      icon: DollarSign,
      title: "Surprise Bills",
      description: "Someone sets up a cron job to run hourly on a 3X-Large warehouse. No one notices for months.",
      impact: "$420,480/year wasted",
    },
    {
      icon: Clock,
      title: "No Prevention",
      description: "By the time you see the Snowflake bill, the damage is done. No way to catch issues before running.",
      impact: "React, don't prevent",
    },
    {
      icon: TrendingUp,
      title: "Compound Costs",
      description: "Multiple expensive models + wrong warehouse + frequent runs = Costs spiral out of control",
      impact: "Thousands per month",
    },
  ];

  return (
    <section id="problem" className="py-20 bg-black/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-500 neon-orange font-semibold text-sm uppercase tracking-wide">
            The Problem
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Data Teams Are Bleeding Money
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Without visibility into query costs, teams accidentally run expensive queries that could have been optimized or run on smaller warehouses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-black/50 border border-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 neon-border-orange"
            >
              <div className="flex items-start gap-4">
                <div className="bg-orange-500/10 p-3 rounded-lg">
                  <problem.icon className="w-6 h-6 text-orange-500 neon-orange" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{problem.title}</h3>
                  <p className="text-gray-600 mb-3">{problem.description}</p>
                  <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-400 px-4 py-2 rounded-lg font-semibold text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    {problem.impact}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 md:p-12 text-white text-center max-w-4xl mx-auto"
        >
          <h3 className="text-3xl font-bold mb-4">
            The Real Cost of Not Knowing
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div>
              <div className="text-5xl font-bold mb-2">$17K</div>
              <div className="text-red-100">Daily runs on wrong warehouse</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">$35K</div>
              <div className="text-red-100">Twice daily runs</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">$420K</div>
              <div className="text-red-100">Hourly runs (worst case)</div>
            </div>
          </div>
          <p className="mt-8 text-lg text-red-100">
            These are real numbers from a single team running 15 dbt models on a 3X-Large warehouse.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

