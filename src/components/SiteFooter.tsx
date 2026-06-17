import { Link } from "@tanstack/react-router";
import logo from "@/assets/charvex-logo.png.asset.json";

export function SiteFooter() {
  return (
    <footer className="bg-obsidian text-white mt-20">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo.url} alt="Charvex Global" className="h-9 w-auto bg-white rounded-sm p-1" />
              <span className="font-display text-base font-bold tracking-tight">CHARVEX GLOBAL LLP</span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed mb-4">
              Building India's next generation of industry-ready professionals through structured internships, mentorship and career guidance.
            </p>
            <a
              href="https://charvexglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:underline"
            >
              charvexglobal.com →
            </a>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4">Programs</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/programs" className="text-white/80 hover:text-white transition-colors">All Internships</Link></li>
              <li><Link to="/quiz" className="text-white/80 hover:text-white transition-colors">Aptitude Test</Link></li>
              <li><Link to="/enroll" className="text-white/80 hover:text-white transition-colors">Enroll Now</Link></li>
              <li><Link to="/dashboard" className="text-white/80 hover:text-white transition-colors">Student Dashboard</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="text-white/80 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/terms" className="text-white/80 hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-white/80 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li>
                <a href="https://charvexglobal.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                  Main Website
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Email</p>
                <a href="mailto:support@charvexglobal.com" className="text-white/90 hover:text-brand-accent transition-colors">
                  support@charvexglobal.com
                </a>
              </li>
              <li>
                <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Careers</p>
                <a href="mailto:careers@charvexglobal.com" className="text-white/90 hover:text-brand-accent transition-colors">
                  careers@charvexglobal.com
                </a>
              </li>
              <li>
                <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Office</p>
                <p className="text-white/90">Charvex Global LLP<br />India</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-medium text-white/40 uppercase tracking-widest">
            © {new Date().getFullYear()} Charvex Global LLP · All Rights Reserved
          </p>
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-wider text-white/60">
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
