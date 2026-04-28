import { motion } from "motion/react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "TechNova Solutions",
    period: "2022 - Present",
    description: "Leading the development of a cloud-based SaaS platform using React and Node.js. Optimized database queries resulting in 40% faster performance.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"]
  },
  {
    role: "Frontend Engineer",
    company: "Creative Pulse Agency",
    period: "2020 - 2022",
    description: "Built highly interactive marketing websites and internal dashboards. Implemented a design system that reduced development time by 30%.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "GraphQL"]
  },
  {
    role: "Junior Web Developer",
    company: "Startup Hub",
    period: "2018 - 2020",
    description: "Contributed to various client projects, focusing on responsive design and cross-browser compatibility.",
    tech: ["PHP", "JavaScript", "MySQL", "SASS"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Experience</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A background in both corporate environments and fast-paced startups.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line for desktop */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-accent rounded-full -translate-x-1/2 z-10 border-4 border-black hidden md:block" />

                <div className="md:w-1/2 px-0 md:px-12">
                  <div className={`flex flex-col ${i % 2 === 0 ? "md:items-start" : "md:items-end"}`}>
                    <div className="flex items-center gap-2 text-accent text-sm font-medium mb-3">
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                    <h3 className="text-2xl font-bold mb-1 text-white">{exp.role}</h3>
                    <p className="text-muted-foreground font-medium mb-4 flex items-center gap-2">
                       <Briefcase size={16} />
                       {exp.company}
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                    <p className="text-muted leading-relaxed mb-6">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-muted">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
