import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -bottom-1/2 -right-1/4 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[150px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
              Ready to start <br />
              <span className="text-muted">your next project?</span>
            </h2>
            <p className="text-xl text-muted mb-12 max-w-md">
              I'm always open to discussing new projects, creative ideas or 
              opportunities to be part of your vision.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Mail size={20} />, label: "Email", value: "hello@moiz.dev" },
                { icon: <Phone size={20} />, label: "Phone", value: "+1 (555) 000-0000" },
                { icon: <MapPin size={20} />, label: "Location", value: "Earth, Solar System" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted mb-1">{item.label}</p>
                    <p className="text-lg font-medium text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-sm"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-4 mb-8">
                <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Select Meeting Duration</label>
                <div className="grid grid-cols-3 gap-4">
                  {["15 min", "30 min", "60 min"].map((time) => (
                    <button
                      key={time}
                      type="button"
                      className="py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-accent hover:border-accent transition-all focus:ring-2 ring-accent/50"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent transition-colors text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent transition-colors text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Subject</label>
                <select className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent transition-colors text-white appearance-none">
                  <option className="bg-black">Project Inquiry</option>
                  <option className="bg-black">General Discussion</option>
                  <option className="bg-black">Speaking Engagement</option>
                  <option className="bg-black">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted ml-1">Your Message</label>
                <textarea 
                  rows={5} 
                  placeholder="Tell me about your project..." 
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent transition-colors text-white resize-none"
                ></textarea>
              </div>

              <button className="w-full group flex items-center justify-center gap-3 bg-white text-black font-bold py-5 rounded-2xl hover:bg-accent hover:text-white transition-all">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
