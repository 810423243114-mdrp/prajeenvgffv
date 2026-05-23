import { Mail, Phone, Linkedin, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-slate-900">
          
          {/* Col 1: Brand & Affiliation */}
          <div className="space-y-4">
            <div>
              <span className="font-sans font-bold text-white tracking-widest text-sm uppercase">
                PRAJEEN M
              </span>
              <p className="text-[10px] font-mono tracking-wider text-slate-500 uppercase mt-0.5">
                Applied AI & Machine Learning Lab
              </p>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Synthesizing rigorous mathematical optimization parameters with highly polished software systems. Available for enterprise internships, research assistantships, and design roles.
            </p>
          </div>

          {/* Col 2: Regional Coordinates */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest">Regional Placement</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Dhanalakshmi Srinivasan Engineering College<br />
                  Perambalur, Tamil Nadu, India — 621212
                </span>
              </div>
            </div>
          </div>

          {/* Col 3: Secure Pathways */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest">Connect Directly</h4>
            <div className="space-y-2 text-xs font-mono">
              <a 
                href="mailto:prajeenmdrp504@gmail.com" 
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                prajeenmdrp504@gmail.com
              </a>
              <a 
                href="tel:+919943604063" 
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                +91 9943604063
              </a>
              <a 
                href="https://linkedin.com/in/prajeen-m-640545250" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>LinkedIn Workspace</span>
                <ExternalLink className="h-3 w-3 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Rights and Metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-[10px] font-mono text-slate-500 gap-4">
          <div>
            &copy; {currentYear} Prajeen M. All systems engineering reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Node.js Container Engaged
            </span>
            <span>Ref: Anna University (2023 - 2027)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
