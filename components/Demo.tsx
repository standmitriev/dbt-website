"use client";

import { motion } from "framer-motion";
import { Terminal, AlertTriangle, DollarSign, CheckCircle } from "lucide-react";

export default function Demo() {
  return (
    <section id="demo" className="py-20 bg-black/30 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-400 neon-green font-semibold text-sm uppercase tracking-wide">
            Live Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            See It In Action
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Watch how dbt-cost-guard identifies expensive models and prevents costly mistakes
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-black border-2 neon-border-green rounded-2xl p-8 shadow-2xl font-mono text-sm terminal-scanline"
          >
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-green-500/30">
              <Terminal className="w-5 h-5 text-green-400" />
              <span className="text-gray-400">Terminal</span>
            </div>

            <div className="space-y-3">
              <div className="text-green-400">$ dbt-cost-guard --project-dir test_project estimate</div>
              <div className="text-gray-600">11:36:02  Running with dbt=1.10.15</div>
              <div className="text-green-400">✓ Found 15 models</div>
              <div className="text-green-400 my-4">🔍 Estimating query costs...</div>

              {/* Cost Table */}
              <div className="bg-black/50 border border-green-500/20 rounded-lg p-4 my-4 overflow-x-auto">
                <div className="neon-green mb-2">Cost Estimate Breakdown</div>
                <div className="space-y-1 text-xs">
                  <div className="grid grid-cols-6 gap-2 text-gray-600 pb-2 border-b border-gray-800">
                    <div className="col-span-2">Model</div>
                    <div>Current</div>
                    <div>At Scale</div>
                    <div>Time</div>
                    <div>Status</div>
                  </div>
                  <div className="grid grid-cols-6 gap-2">
                    <div className="col-span-2 text-gray-300">stg_customers</div>
                    <div className="text-green-400">$3.20</div>
                    <div className="text-green-400">$3.20</div>
                    <div className="text-gray-500">1.7s</div>
                    <div className="text-green-400">✓</div>
                  </div>
                  <div className="grid grid-cols-6 gap-2">
                    <div className="col-span-2 text-gray-300">fct_orders_enriched</div>
                    <div className="text-yellow-400">$3.20</div>
                    <div className="neon-orange">$6.40</div>
                    <div className="text-gray-500">17.8s</div>
                    <div className="neon-orange">⚠️ OPTIMIZE</div>
                  </div>
                  <div className="grid grid-cols-6 gap-2">
                    <div className="col-span-2 text-gray-300">fct_cartesian_nightmare</div>
                    <div className="text-yellow-400">$3.20</div>
                    <div className="text-yellow-400">$3.20</div>
                    <div className="text-gray-500">1.8s</div>
                    <div className="neon-orange">⚠️ OPTIMIZE</div>
                  </div>
                  <div className="text-gray-600 my-2">... 12 more models</div>
                  <div className="grid grid-cols-6 gap-2 pt-2 border-t border-gray-800 font-bold">
                    <div className="col-span-2">TOTAL</div>
                    <div className="text-white">$48.00</div>
                    <div className="text-white">$54.40</div>
                    <div></div>
                    <div></div>
                  </div>
                </div>
              </div>

              {/* Warning Box */}
              <div className="bg-orange-500/10 border-2 neon-border-orange rounded-lg p-4 my-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="neon-orange font-bold mb-2">⚠️ 10 model(s) need optimization</div>
                    <div className="text-sm text-orange-300 space-y-1">
                      <div>These queries have expensive patterns:</div>
                      <div className="ml-4 mt-2 space-y-1">
                        <div>• dim_customers (complexity: 100, scaled: $3.20)</div>
                        <div>• fct_orders_enriched (complexity: 100, scaled: $6.40)</div>
                        <div>• fct_cartesian_nightmare (complexity: 100)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Long-term projections */}
              <div className="bg-green-500/10 border-2 neon-border-green rounded-lg p-4 my-4">
                <div className="flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                  <div className="text-sm">
                    <div className="neon-green font-bold mb-2">💰 Long-Term Cost Projections</div>
                    <div className="space-y-1 text-green-300">
                      <div>Daily (1×):    $48.00    →  $17,520/year</div>
                      <div>Twice Daily:   $96/day   →  $35,040/year</div>
                      <div className="neon-orange font-bold">Hourly (24×):  $1,152/day → $420,480/year ⚠️</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Savings */}
              <div className="bg-green-500/10 border-2 neon-border-green rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="neon-green font-bold mb-1">💵 Cost Optimization Opportunity</div>
                    <div className="text-sm text-green-300">
                      <div>Potential Annual Savings: <span className="font-bold neon-green">$15,330</span></div>
                      <div className="text-xs mt-1">(using X-Small instead of 3X-Large)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-12 text-center"
          >
            <p className="text-lg text-gray-400 mb-6">
              <strong className="neon-green">Result:</strong> Identified 10 expensive models before running.
              <br />
              Prevented a <span className="neon-orange">$420K/year</span> mistake!
            </p>
            <a
              href="https://github.com/standmitriev/dbt-cost-guard"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-button inline-flex items-center gap-2 bg-green-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-400 transition-all border-2 border-green-400"
            >
              Try It Yourself
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
