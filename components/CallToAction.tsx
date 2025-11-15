"use client";

import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="py-20 bg-black/40 border-t-2 neon-border-green text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Save $420K/Year?
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/90">
            Start preventing costly Snowflake mistakes today. It's open source and free to use.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://github.com/standmitriev/dbt-cost-guard"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 glow-button bg-green-500 text-black border-2 border-green-400 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Github className="w-6 h-6" />
              View on GitHub
              <ExternalLink className="w-5 h-5" />
            </a>
            <button
              onClick={() => {
                const installSection = document.getElementById('installation');
                installSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-3 bg-black/50 border border-gray-800 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all"
            >
              Get Started
            </button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-black/50 border border-gray-800 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <Star className="w-8 h-8 mb-4 mx-auto" />
              <div className="text-2xl font-bold mb-2">Open Source</div>
              <div className="text-white/80">MIT License - Free forever</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-black/50 border border-gray-800 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <GitFork className="w-8 h-8 mb-4 mx-auto" />
              <div className="text-2xl font-bold mb-2">Production Ready</div>
              <div className="text-white/80">Tests, CI/CD, documentation</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-black/50 border border-gray-800 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <ExternalLink className="w-8 h-8 mb-4 mx-auto" />
              <div className="text-2xl font-bold mb-2">Easy Integration</div>
              <div className="text-white/80">GitHub Actions, Airflow, pre-commit</div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 text-sm text-white/70"
          >
            Made with ❤️ for the dbt community
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

