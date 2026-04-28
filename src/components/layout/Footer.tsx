export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <a href="#home" className="text-xl font-display font-bold tracking-tighter">
              MOIZ<span className="text-accent">.</span>
            </a>
            <p className="text-sm text-muted mt-2">Built with passion & precision.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
            <a href="#home" className="text-muted hover:text-white transition-colors">Home</a>
            <a href="#about" className="text-muted hover:text-white transition-colors">About</a>
            <a href="#experience" className="text-muted hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="text-muted hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="text-muted hover:text-white transition-colors">Contact</a>
          </div>

          <div className="text-sm text-muted">
            © {currentYear} All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
