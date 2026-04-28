import { motion } from "motion/react";

const stack = [
  { category: "Frontend", tools: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Redux"] },
  { category: "Backend", tools: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase", "GraphQL"] },
  { category: "Tools & DevOps", tools: ["Git", "Docker", "AWS", "Vercel", "Figma", "Sentry"] },
];

export default function TechStack() {
  return (
    <section id="tech" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-bold mb-6">Expertise Stack</h2>
          <p className="text-muted text-lg">
            I work with modern technologies to build scalable and performant applications.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stack.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors"
            >
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.tools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    whileHover={{ scale: 1.1, color: "#3b82f6" }}
                    className="px-4 py-2 bg-white/5 rounded-xl text-sm text-muted cursor-default border border-white/5 transition-colors"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
