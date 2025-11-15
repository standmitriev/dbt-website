"use client";

import { motion } from "framer-motion";
import { 
  BarChart3, 
  Shield, 
  Zap, 
  TrendingDown, 
  Clock, 
  GitBranch,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: BarChart3,
      title: "Multi-Layered Accuracy",
      description: "Uses EXPLAIN plans, historical data, and heuristics for precise cost estimation",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Shield,
      title: "Scaled Cost Projection",
      description: "Shows what queries WOULD cost on 100x data - catch expensive patterns early",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: TrendingDown,
      title: "Long-Term Projections",
      description: "See daily, weekly, monthly, and annual costs. Understand true financial impact",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Zap,
      title: "Optimization Detection",
      description: "Automatically flags models with complexity > 60 that need attention",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: Clock,
      title: "Billing Accuracy",
      description: "Applies Snowflake's actual billing rules (1-minute minimum, per-minute charges)",
      color: "from-red-500 to-red-600",
    },
    {
      icon: GitBranch,
      title: "CI/CD Ready",
      description: "GitHub Actions, pre-commit hooks, Airflow integration out of the box",
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  return (
    <section id="features" className="py-20 bg-black/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-green-400 neon-green font-semibold text-sm uppercase tracking-wide">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Production-Ready Cost Guard
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built with multiple estimation layers, real-world accuracy, and production features
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-black/50 border border-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <div className={`bg-gradient-to-br ${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-black/50 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-xl max-w-5xl mx-auto"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">What Makes It Accurate?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Estimation Layers
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• EXPLAIN plans (most accurate)</li>
                <li>• Historical query data</li>
                <li>• Complexity scoring (100+ factors)</li>
                <li>• Cache detection</li>
                <li>• Billing rules (1-min minimum)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                What It Detects
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>• High complexity (> 60 score)</li>
                <li>• CROSS JOINs (Cartesian products)</li>
                <li>• Many window functions (5+)</li>
                <li>• Complex joins and subqueries</li>
                <li>• Wrong warehouse selection</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

