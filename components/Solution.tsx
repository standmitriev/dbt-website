"use client";

import { motion } from "framer-motion";
import { Check, Shield, TrendingDown, Zap } from "lucide-react";

export default function Solution() {
  return (
    <section id="solution" className="py-20 bg-black/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-400 neon-green font-semibold text-sm uppercase tracking-wide">
            The Solution
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            dbt-cost-guard
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estimate costs <span className="font-bold">before</span> running. Catch expensive queries early.
            Prevent production disasters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">How It Works</h3>
            <div className="space-y-4">
              {[
                "Analyzes your dbt models before running",
                "Estimates cost using EXPLAIN plans + heuristics",
                "Shows current cost vs. cost at scale",
                "Flags expensive patterns (complexity > 60)",
                "Warns before running costly queries",
                "Provides optimization recommendations",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="bg-green-500/10 p-1 rounded-full mt-1">
                    <Check className="w-5 h-5 text-green-400 neon-green" />
                  </div>
                  <span className="text-lg text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-2xl p-8 text-white font-mono text-sm"
          >
            <div className="text-green-400 mb-4">$ dbt-cost-guard estimate</div>
            <div className="space-y-2 text-gray-300">
              <div>✓ Found 15 models</div>
              <div className="my-4 border-t border-gray-700"></div>
              <div className="text-yellow-400">⚠️  10 models need optimization</div>
              <div className="ml-4 mt-2">
                <div>• fct_orders (complexity: 100, scaled: $6.40)</div>
                <div>• dim_customers (complexity: 100)</div>
                <div>• fct_cartesian_nightmare (complexity: 100)</div>
              </div>
              <div className="my-4 border-t border-gray-700"></div>
              <div className="text-blue-400">💰 Long-Term Projections:</div>
              <div className="ml-4 mt-2">
                <div>Daily (1×):    $17,520/year</div>
                <div>Hourly (24×):  $420,480/year ⚠️</div>
              </div>
              <div className="my-4 border-t border-gray-700"></div>
              <div className="text-green-400">💵 Savings: $15,330/year</div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
          {[
            {
              icon: Shield,
              title: "Prevent Before Running",
              description: "Catch expensive queries before they execute",
            },
            {
              icon: TrendingDown,
              title: "Optimize Warehouse",
              description: "Find $15K+ in annual savings",
            },
            {
              icon: Zap,
              title: "Production Ready",
              description: "CI/CD integration, tests, PyPI package",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

