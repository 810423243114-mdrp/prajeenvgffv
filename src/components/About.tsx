import { useState } from "react";
import { GraduationCap, Award, Compass, KeyRound, Heart, Languages, Brain, BookOpen } from "lucide-react";

export default function About() {
  const [cubeState, setCubeState] = useState<"solved" | "mixed" | "solving">("solved");
  const [solveTime, setSolveTime] = useState<number | null>(null);

  const simulateSolve = () => {
    setCubeState("solving");
    setTimeout(() => {
      setCubeState("solved");
      setSolveTime(parseFloat((12.4 + Math.random() * 4).toFixed(2))); // realistic speed cuber stats
    }, 1800);
  };

  const mixCube = () => {
    setCubeState("mixed");
    setSolveTime(null);
  };

  return (
    <section className="bg-slate-950 py-16 sm:py-24 border-b border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="text-xs font-mono tracking-widest text-sky-400 uppercase">
            01 / Professional Credentials
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            Engineering Blueprint & Core Lab Focus
          </h2>
          <p className="text-slate-400 max-w-xl text-xs sm:text-sm mt-3">
            Translating mathematical rigor and neural foundations into resilient web systems. Below is an academic and operational mapping.
          </p>
        </div>

        {/* Bento Grid Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Academic Profile (Span 2) */}
          <div className="group relative col-span-1 md:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 overflow-hidden backdrop-blur-sm hover:border-slate-700/60 transition-all duration-300">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-sky-500/10 to-transparent blur-2xl rounded-full" />
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
                  Institutional Education
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                  Bachelor of Technology
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                  Dhanalakshmi Srinivasan Engineering College — Anna University
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-4 text-xs font-mono text-slate-400">
                  <span className="bg-slate-950 border border-slate-800 px-3 py-1 rounded-full">
                    Timeline: 2023 - 2027
                  </span>
                  <span className="bg-sky-950/40 border border-sky-500/20 text-sky-300 px-3 py-1 rounded-full font-bold">
                    CGPA: 7.0 / 10
                  </span>
                  <span className="bg-slate-950 border border-slate-800 px-3 py-1 rounded-full">
                    Affiliation: Anna University, TN
                  </span>
                </div>
                <div className="border-t border-slate-800/80 mt-6 pt-5">
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                    Core Coursework Emphasis
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-xs text-slate-400">
                    <li className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-sky-400" />
                      Design & Analysis of Algorithms
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-sky-400" />
                      Statistical Inference & Probabilities
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-sky-400" />
                      Relational Database Management
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-sky-400" />
                      Modern Programming Architectures (Python & Java)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Cognitive Speed Solver (Rubik's Cube) */}
          <div className="col-span-1 rounded-3xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-between overflow-hidden backdrop-blur-sm hover:border-slate-700/60 transition-all duration-300">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 mb-4">
                <Brain className="h-5 w-5" />
              </div>
              <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
                Cognitive Complexity Play
              </div>
              <h3 className="text-base font-bold text-white mt-1">
                Spatial Rubik's Algorithm
              </h3>
              <p className="text-xs text-slate-400 mt-2">
                Speed-cubing trains recursive tree calculations, algorithmic selection, and sub-second spatial parsing. Prajeen leverages this tactical logic in ML pipeline structuring.
              </p>
            </div>

            {/* Interactive Solving Visualizer (Stripe/Vercel Detail style) */}
            <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 mt-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Status: {cubeState}
                </span>
                {solveTime && (
                  <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded">
                    Solve: {solveTime}s
                  </span>
                )}
              </div>
              
              {/* Mini CSS Rubik Representation */}
              <div className="flex items-center justify-center h-20 mb-3 gap-1">
                <div className={`grid grid-cols-3 gap-0.5 p-1 bg-slate-800 rounded transition-all duration-300 ${cubeState === "solving" ? "animate-spin scale-110" : ""}`}>
                  {Array.from({ length: 9 }).map((_, i) => {
                    const colors = [
                      "bg-sky-500", "bg-emerald-500", "bg-orange-500", 
                      "bg-amber-500", "bg-rose-500", "bg-white"
                    ];
                    // Mix color positions depending on state
                    const colorIndex = cubeState === "solved" 
                      ? Math.floor(i / 3) % colors.length // unified patterns
                      : (i * 7 + 3) % colors.length;      // mixed patterns
                    return (
                      <div key={i} className={`h-3 w-3 rounded-sm ${colors[colorIndex]} transition-colors duration-500`} />
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={simulateSolve}
                  disabled={cubeState === "solving" || cubeState === "solved"}
                  className="flex-1 text-[10px] font-mono py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700/50 text-white disabled:opacity-40 disabled:cursor-not-allowed uppercase"
                >
                  Solve Cube
                </button>
                <button
                  onClick={mixCube}
                  disabled={cubeState === "solving" || cubeState === "mixed"}
                  className="text-[10px] font-mono px-3.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700/50 text-slate-300 disabled:opacity-40 uppercase"
                >
                  Mix
                </button>
              </div>
            </div>
          </div>

          {/* Modern AI Toolkit Card */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-sm hover:border-slate-700/60 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 mb-4">
              <KeyRound className="h-5 w-5" />
            </div>
            <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
              Technology Stack
            </div>
            <h3 className="text-base font-bold text-white mt-1">
              Core Stack Portfolio
            </h3>
            
            <div className="space-y-4 mt-4">
              <div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Machine Learning (Primary)</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Artificial Intelligence", "Python 3", "XGBoost", "Predictive Modeling", "Supervised Learning"].map((s) => (
                    <span key={s} className="text-[10px] bg-slate-950 border border-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Software Architecture</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Java Core", "HTML5 Hub", "Tailwind CSS", "Express Server", "API Intermediaries"].map((s) => (
                    <span key={s} className="text-[10px] bg-slate-950 border border-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Professional Standards</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Logical Inferences", "Structural Problem Solving", "Cloud Deployment", "Clean Documentation"].map((s) => (
                    <span key={s} className="text-[10px] bg-slate-950 border border-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Credentials Certifications (Span 2) */}
          <div className="group relative col-span-1 md:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 overflow-hidden backdrop-blur-sm hover:border-slate-700/60 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 to-transparent blur-xl rounded-full" />
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
                <Award className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
                  Industry & National Badges
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                  Accredited Specializations
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {/* Google Internship */}
                  <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl relative">
                    <div className="text-[9px] font-mono text-sky-400 font-bold uppercase tracking-wider">
                      Google For Developers
                    </div>
                    <h4 className="text-sm font-semibold text-white mt-1">
                      AI & ML Virtual Internship
                    </h4>
                    <p className="text-xs text-slate-400 mt-2">
                      Rigorous study of computer vision, deep supervised training paradigms, optimization heuristics, and enterprise model evaluation criteria.
                    </p>
                  </div>

                  {/* NPTEL Certification */}
                  <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl relative">
                    <div className="text-[9px] font-mono text-purple-400 font-bold uppercase tracking-wider">
                      NPTEL National Certification
                    </div>
                    <h4 className="text-sm font-semibold text-white mt-1">
                      Cloud Computing Specialist
                    </h4>
                    <p className="text-xs text-slate-400 mt-2">
                      Covered high-performance hyper-scalers, virtualization layer protocols, distributed storage layouts, VPC setups, and multi-tenant billing models.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Languages & Core Traits (Span 1) */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-sm sm:col-span-1 md:col-span-1 hover:border-slate-700/60 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-4">
              <Languages className="h-5 w-5" />
            </div>
            <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
              Linguistic & Personal DNA
            </div>
            <h3 className="text-base font-bold text-white mt-1">
              Communication & Mediums
            </h3>

            <div className="space-y-4 mt-5">
              <div>
                <h4 className="text-xs font-mono text-slate-400">Fluency Indices</h4>
                <div className="mt-2 space-y-2">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300">
                      <span>English (Technical & Oral)</span>
                      <span>Full Professional</span>
                    </div>
                    <div className="h-1 bg-slate-900 rounded-full mt-1 overflow-hidden">
                      <div className="h-full bg-sky-500 rounded-full w-11/12" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300">
                      <span>Tamil (Native Assembly)</span>
                      <span>Bilingual Mastery</span>
                    </div>
                    <div className="h-1 bg-slate-900 rounded-full mt-1 overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full w-full" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-4">
                <h4 className="text-xs font-mono text-slate-400">Core Personal Metrics</h4>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Critical Walking", "Cinematic Story Lover", "Aesthetic Music Ears", "Analytical Thinking"].map((hobby) => (
                    <span key={hobby} className="text-[10px] bg-slate-950 border border-slate-800 text-slate-400 px-2 py-0.5 rounded-full">
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Highlight Quote (Span 2) */}
          <div className="bg-gradient-to-r from-sky-950/20 via-indigo-950/10 to-slate-950 border border-slate-800 md:col-span-2 rounded-3xl p-6 sm:p-8 flex items-center justify-between overflow-hidden relative backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-full bg-radial-gradient from-sky-400/5 to-transparent pointer-events-none" />
            <div>
              <BookOpen className="h-6 w-6 text-sky-400 mb-3" />
              <p className="text-xs sm:text-sm font-sans italic text-slate-300 max-w-xl leading-relaxed">
                "Technical development is more than writing instruction sets; it is about building accurate, explainable foresight mechanisms that align machine logic with tangible real-world growth matrices."
              </p>
              <div className="text-[11px] font-mono text-slate-500 mt-3 uppercase tracking-wider">
                — Prajeen M, Philosophy of Applied Systems
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
