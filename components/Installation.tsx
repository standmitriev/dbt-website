"use client";

import { motion } from "framer-motion";
import { Terminal, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Installation() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="installation" className="py-20 bg-black/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
            Getting Started
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Quick Installation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started in under 60 seconds
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-black border-2 neon-border-green terminal-scanline rounded-2xl p-8 text-white font-mono mb-8"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-700">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-400">Installation</span>
              </div>
              <button
                onClick={() => copyToClipboard("pip install git+https://github.com/standmitriev/dbt-cost-guard.git")}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="text-gray-400"># Install from GitHub</div>
              <div className="text-green-400">
                $ pip install git+https://github.com/standmitriev/dbt-cost-guard.git
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-black/50 border border-gray-800 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6">Basic Usage</h3>
            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-4 font-mono text-sm">
                <div className="text-gray-500 mb-1"># Estimate costs without running</div>
                <div className="text-blue-600">dbt-cost-guard --project-dir my_project estimate</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 font-mono text-sm">
                <div className="text-gray-500 mb-1"># Run dbt with cost checking</div>
                <div className="text-blue-600">dbt-cost-guard --project-dir my_project run</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 font-mono text-sm">
                <div className="text-gray-500 mb-1"># Analyze a specific model</div>
                <div className="text-blue-600">dbt-cost-guard --project-dir my_project analyze -m my_model</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 bg-green-500/10 border-l-4 neon-border-green rounded-lg p-6"
          >
            <h4 className="font-bold text-lg mb-2">💡 Configuration</h4>
            <p className="text-gray-700 mb-4">
              Create a <code className="bg-white px-2 py-1 rounded text-sm">.dbt-cost-guard.yml</code> in your project root:
            </p>
            <div className="bg-black/50 border border-gray-800 rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <div className="text-gray-600">
                <div>version: 1</div>
                <div>cost_per_credit: 3.00</div>
                <div>thresholds:</div>
                <div>  per_model_dollars: 1.00</div>
                <div>  total_run_dollars: 5.00</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

