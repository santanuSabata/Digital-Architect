import { motion } from "motion/react";
import { User, Code2, Rocket, Heart } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Code2 className="text-accent" />,
      title: "System Design",
      description: "Developing robust architectures that scale with user base growth."
    },
    {
      icon: <Rocket className="text-accent" />,
      title: "Rapid Deployment",
      description: "Implementing CI/CD pipelines for seamless and frequent updates."
    },
    {
      icon: <Heart className="text-accent" />,
      title: "UX Psychology",
      description: "Applying cognitive load principles to create focused interfaces."
    }
  ];

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sticky top-24"
          >
            <h2 className="text-5xl font-display font-black mb-8 leading-none">
              The <span className="text-accent italic tracking-tighter">philosophy</span> <br /> 
              behind the build.
            </h2>
            <div className="space-y-8 text-xl text-muted leading-relaxed">
              <p>
                I don't just "write code." I design systems that solve problems. 
                My approach is mathematical and methodical, ensuring every pixel 
                and every route serves a core objective.
              </p>
              <div className="pt-8 grid grid-cols-2 gap-12 border-t border-white/10">
                <div>
                  <p className="text-4xl font-display font-bold text-white mb-2">08+</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted">Core Frameworks</p>
                </div>
                <div>
                  <p className="text-4xl font-display font-bold text-white mb-2">99.9%</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted">System SLA</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-10 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all"
              >
                <div className="flex justify-between items-start mb-8">
                   <div className="w-10 h-10 border border-accent/20 flex items-center justify-center">
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-mono text-muted/30">0{i+1}</span>
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-wider">{card.title}</h3>
                <p className="text-muted leading-relaxed text-sm uppercase tracking-wider">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
