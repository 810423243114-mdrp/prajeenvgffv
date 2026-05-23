import { ArrowRight, Sparkles, Cpu, Github, Linkedin, Mail } from "lucide-react";

interface HeroProps {
  onExploreProjects: () => void;
  onConsultAgent: () => void;
}

export default function Hero({ onExploreProjects, onConsultAgent }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-28 border-b border-slate-900">
      {/* Background radial gradient glow inspired by Linear design */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.07)_0,transparent_60%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-sky-500/5 to-indigo-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-400 backdrop-blur-md mb-8 hover:bg-sky-500/15 transition-all">
          <Sparkles className="h-3 w-3 animate-spin duration-3000" />
          <span>Active ML Researcher & Developer</span>
        </div>

        {/* Multi-layered display typography */}
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
          Engineering High-Accuracy
          <span className="block mt-2 bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            AI Models & Predictive Systems
          </span>
        </h1>

        {/* Narrative Rewrite (Storytelling & Persona transformation) */}
        <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed mb-10">
          Prajeen is an AI engineer specializing in building high-accuracy predictive pipelines and intelligence layers. 
          Through algorithmic rigor and cloud architecture, he bridges the gap between raw dimensional data 
          and actionable market decisions—demonstrated with <span className="text-white font-medium">Hestia (95% Price Predictor)</span>.
        </p>

        {/* Actions Button Grid */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onExploreProjects}
            className="group relative inline-flex items-center gap-2.5 h-11 px-6 rounded-full bg-white text-slate-950 font-medium text-xs tracking-wide hover:bg-slate-100 transition-all shadow-md shadow-white/5 cursor-pointer"
          >
            Launch Forecast Demo
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={onConsultAgent}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-slate-900 border border-slate-800 text-slate-300 font-medium text-xs tracking-wide hover:text-white hover:bg-slate-800/80 hover:border-slate-700 transition-all cursor-pointer"
          >
            <Cpu className="h-3.5 w-3.5 text-sky-400" />
            Interview Prajeen's AI Agent
          </button>
        </div>

        {/* Floating Quick Stats - Stripe style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-slate-900 pt-10">
          <div>
            <div className="text-xl sm:text-3xl font-extrabold text-white">95%</div>
            <div className="text-[11px] font-mono tracking-wider text-slate-500 uppercase mt-1">XGBoost Accuracy Rating</div>
          </div>
          <div>
            <div className="text-xl sm:text-3xl font-extrabold text-white">2027</div>
            <div className="text-[11px] font-mono tracking-wider text-slate-500 uppercase mt-1">B.Tech Graduation Timeline</div>
          </div>
          <div>
            <div className="text-xl sm:text-3xl font-extrabold text-sky-400">Google</div>
            <div className="text-[11px] font-mono tracking-wider text-slate-500 uppercase mt-1">AI/ML Internship Alum</div>
          </div>
          <div>
            <div className="text-xl sm:text-3xl font-extrabold text-white">NPTEL</div>
            <div className="text-[11px] font-mono tracking-wider text-slate-500 uppercase mt-1">Cloud Computing Certified</div>
          </div>
        </div>

        {/* Quick Contact Ribbons */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-xs font-mono text-slate-500 border-t border-slate-900/45 pt-6 max-w-md mx-auto">
          <a href="mailto:prajeenmdrp504@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="h-3 w-3 text-slate-400" />
            prajeenmdrp504@gmail.com
          </a>
          <a href="https://linkedin.com/in/prajeen-m-640545250" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Linkedin className="h-3 w-3 text-slate-400" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
