import { motion } from "motion/react";
import { Github, Star, GitBranch, GitPullRequest } from "lucide-react";

export default function GithubStats() {
  const stats = [
    { label: "Repos", value: "48", icon: <GitBranch size={16} /> },
    { label: "Stars", value: "1.2k", icon: <Star size={16} /> },
    { label: "PRs", value: "250+", icon: <GitPullRequest size={16} /> },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 relative overflow-hidden group">
          {/* Decorative background logo */}
          <Github className="absolute -right-20 -bottom-20 text-white/[0.02] w-96 h-96 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Github className="text-white" />
                <h2 className="text-2xl font-bold">Open Source Contribution</h2>
              </div>
              <p className="text-muted text-lg leading-relaxed mb-8">
                I believe in giving back to the community. Most of my work is public, 
                ranging from small utility libraries to complex AI-assisted frameworks.
              </p>
              <div className="flex gap-12">
                {stats.map((stat, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-2 text-accent mb-1">
                      {stat.icon}
                      <span className="text-2xl font-bold text-white">{stat.value}</span>
                    </div>
                    <p className="text-xs uppercase tracking-widest text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-mono text-muted">@moiz-dev / contributions</span>
                <span className="text-xs text-accent">Real-time stats</span>
              </div>
              {/* Fake contribution graph */}
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 60 }).map((_, i) => {
                  const opacity = Math.random() * 0.8 + 0.1;
                  return (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: i * 0.01 }}
                      style={{ backgroundColor: `rgba(59, 130, 246, ${opacity})` }}
                      className="aspect-square rounded-sm"
                    />
                  );
                })}
              </div>
              <div className="mt-6 flex justify-between items-center text-xs text-muted">
                <span>Less</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-sm bg-blue-900/30" />
                  <div className="w-2 h-2 rounded-sm bg-blue-700/50" />
                  <div className="w-2 h-2 rounded-sm bg-blue-500/70" />
                  <div className="w-2 h-2 rounded-sm bg-blue-400" />
                </div>
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
