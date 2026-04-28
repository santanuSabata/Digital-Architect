import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "CTO @ TechFlow",
    content: "Moiz is a rare talent who understands both the technical and business aspects of product development. The platform he built for us is world-class.",
    avatar: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Sarah Jenkins",
    role: "Founder @ GreenStep",
    content: "Working with Moiz was a game-changer. He delivered a complex AI integration ahead of schedule and with incredible attention to detail.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Michael Chen",
    role: "Director of UX @ DesignHub",
    content: "His ability to take a design and turn it into a high-performance, smooth experience is unparalleled. Truly a top-tier developer.",
    avatar: "https://i.pravatar.cc/150?u=michael"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 border-t border-white/5 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">What people say</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Kind words from clients and colleagues I've worked with.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 relative group"
            >
              <Quote className="absolute top-8 right-8 text-white/5 group-hover:text-accent/20 transition-colors" size={40} />
              
              <div className="flex items-center gap-4 mb-8">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-white/10" />
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-xs text-muted uppercase tracking-wider">{t.role}</p>
                </div>
              </div>

              <p className="text-muted leading-relaxed italic">
                "{t.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
