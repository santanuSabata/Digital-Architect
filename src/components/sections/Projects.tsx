import { motion } from "motion/react";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "EcoSphere AI",
    category: "AI & Sustainability",
    description: "An AI-powered platform for monitoring carbon footprints and suggesting sustainable alternatives for businesses.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    tech: ["Next.js", "Gemini AI", "Tailwind", "PostgreSQL"],
    links: { github: "#", live: "#" }
  },
  {
    title: "CryptoFlow Dashboard",
    category: "Fintech",
    description: "Real-time cryptocurrency tracking dashboard with advanced charting and portfolio management features.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop",
    tech: ["React", "D3.js", "Node.js", "Socket.io"],
    links: { github: "#", live: "#" }
  },
  {
    title: "Nexus Collaborative Editor",
    category: "Productivity",
    description: "A real-time collaborative code and markdown editor with built-in voice chat and version control.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    tech: ["TypeScript", "WebRTC", "ProseMirror", "Redis"],
    links: { github: "#", live: "#" }
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-6xl font-display font-black tracking-tighter mb-4">Selected <br /> <span className="text-accent underline underline-offset-8">Artifacts</span></h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group border border-white/5 p-10 hover:bg-white/[0.02] transition-colors relative"
            >
              <div className="relative aspect-square overflow-hidden mb-8">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                />
              </div>
              
              <div className="space-y-4">
                <p className="text-accent font-mono text-[10px] uppercase tracking-[0.4em]">[{project.category}]</p>
                <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-8">
                  {project.description}
                </p>
                <div className="flex gap-6 pt-4 border-t border-white/5">
                   <a href={project.links.live} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-accent transition-colors">
                    Deployment <ArrowUpRight size={14} />
                  </a>
                  <a href={project.links.github} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-accent transition-colors">
                    Repository <Github size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
