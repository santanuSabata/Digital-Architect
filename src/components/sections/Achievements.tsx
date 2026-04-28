import { motion } from "motion/react";
import { Award, ShieldCheck, Zap } from "lucide-react";

const achievements = [
  {
    title: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    date: "2023",
    icon: <ShieldCheck className="text-orange-400" />
  },
  {
    title: "Top 1% React Developer",
    issuer: "HackerRank",
    date: "2023",
    icon: <Zap className="text-yellow-400" />
  },
  {
    title: "Open Source Contributor",
    issuer: "Microsoft / VS Code",
    date: "2022",
    icon: <Award className="text-blue-400" />
  }
];

export default function Achievements() {
  return (
    <section className="py-24 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-20">
          <div className="h-px flex-1 bg-white/10" />
          <h2 className="text-3xl font-bold tracking-tight">Achievements & Certs</h2>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-6 p-6 rounded-2xl border border-white/5 bg-black hover:border-white/20 transition-all group"
            >
              <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-muted mb-2">{item.issuer}</p>
                <span className="text-[10px] font-mono uppercase tracking-widest text-accent/60 px-2 py-0.5 border border-accent/20 rounded-full">
                  {item.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
