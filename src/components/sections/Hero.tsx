import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 items-start gap-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-[12vw] lg:text-[10vw] font-display font-black leading-[0.85] tracking-tighter mb-12">
                Digital <br />
                <span className="text-accent underline decoration-white/10 underline-offset-[1rem]">Architect</span>
              </h1>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-md"
              >
                <p className="text-2xl text-muted leading-tight mb-8 font-medium">
                  Engineering high-performance web products with technical rigor and aesthetic precision.
                </p>
                <div className="flex gap-4">
                  <a href="#projects" className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all">
                    Selected Work
                  </a>
                  <button onClick={() => document.getElementById('contact')?.scrollIntoView()} className="px-10 py-5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:border-accent transition-all">
                    Hire Me
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="hidden lg:block relative w-48 h-48 border border-white/10 rotate-12"
              >
                <div className="absolute inset-2 border border-accent/20 -rotate-6" />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <span className="text-[10px] font-mono text-muted uppercase tracking-tighter leading-none text-center">
                    Full Stack Excellence <br /> Built for Scale
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-4 self-end pb-24 hidden lg:block"
          >
            <div className="space-y-12">
              {[
                { n: "01", t: "Frontend Architecture", d: "React, Next.js, Framer Motion" },
                { n: "02", t: "Backend Infrastructure", d: "Node, PostgreSQL, AWS" },
              ].map((item) => (
                <div key={item.n} className="group">
                  <p className="text-accent font-mono text-xs mb-2 tracking-widest">{item.n}</p>
                  <h3 className="text-lg font-bold mb-1 tracking-wider text-white group-hover:text-accent transition-colors">{item.t}</h3>
                  <p className="text-muted text-xs uppercase tracking-widest">{item.d}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Side Label */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 vertical-text opacity-10 pointer-events-none hidden md:block">
        <span className="text-[8vw] font-black uppercase tracking-tighter mix-blend-difference">PORTFOLIO_2026</span>
      </div>
    </section>
  );
}
