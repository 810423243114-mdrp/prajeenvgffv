import { useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import HestiaDemo from "./components/HestiaDemo";
import AIAgentDemo from "./components/AIAgentDemo";
import Footer from "./components/Footer";
import { Cpu, ArrowRight, Award, Compass, Sparkles, AlertCircle } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("overview");

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-sky-500/30 selection:text-white flex flex-col justify-between">
      <div>
        {/* Unifying Interactive Glass Header */}
        <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />

        {/* View Routing Strategy */}
        <main className="animate-fade-in">
          {activeSection === "overview" && (
            <>
              {/* Vercel-style interactive introduction */}
              <Hero 
                onExploreProjects={() => setActiveSection("hestia")} 
                onConsultAgent={() => setActiveSection("agent")} 
              />

              {/* Highlight Dashboard (Linear style teaser) */}
              <section className="py-16 sm:py-24 bg-slate-950 border-b border-slate-900 relative">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                      Explore Prajeen's Specialized Modules
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-2">
                      Switch through active tabs inside the header or explore the focus tracks directly below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Module 1: Credentials */}
                    <div 
                      onClick={() => setActiveSection("experience")}
                      className="group cursor-pointer rounded-2xl border border-slate-900 bg-slate-900/10 p-6 hover:bg-slate-900/30 hover:border-slate-800 transition-all duration-300"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 group-hover:scale-105 transition-transform">
                        <Award className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white mt-4 group-hover:text-sky-400 transition-colors">
                        B.Tech Profile & Specializations
                      </h3>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        Examine official educational marks under Anna University, NPTEL cloud systems metrics, and Google ML virtual internship portfolios.
                      </p>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 mt-4 group-hover:text-white transition-colors">
                        Launch Profile Lab
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>

                    {/* Module 2: Hestia Core */}
                    <div 
                      onClick={() => setActiveSection("hestia")}
                      className="group cursor-pointer rounded-2xl border border-slate-900 bg-slate-900/10 p-6 hover:bg-slate-900/30 hover:border-slate-800 transition-all duration-300"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-450 group-hover:scale-105 transition-transform">
                        <Cpu className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white mt-4 group-hover:text-sky-400 transition-colors">
                        Hestia Decision-Tree Engine
                      </h3>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        Interact directly with the mathematical property regression sandbox. Formulates real-time XGBoost price valuations with dynamic parameters.
                      </p>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 mt-4 group-hover:text-white transition-colors">
                        Run Property Forecasts
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>

                    {/* Module 3: Career Oracle */}
                    <div 
                      onClick={() => setActiveSection("agent")}
                      className="group cursor-pointer rounded-2xl border border-slate-900 bg-slate-900/10 p-6 hover:bg-slate-900/30 hover:border-slate-800 transition-all duration-300"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-105 transition-transform">
                        <Sparkles className="h-5 w-5 animate-pulse" />
                      </div>
                      <h3 className="text-sm font-bold text-white mt-4 group-hover:text-sky-400 transition-colors">
                        Conversational Career Oracle
                      </h3>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        Query the Gemini-backed CV assistant directly. Provides instantaneous, verified details regarding skill sets, project code, and availability.
                      </p>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 mt-4 group-hover:text-white transition-colors">
                        Initiate Oracle Session
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>

                  </div>
                </div>
              </section>
            </>
          )}

          {activeSection === "experience" && <About />}
          {activeSection === "hestia" && <HestiaDemo />}
          {activeSection === "agent" && <AIAgentDemo />}
        </main>
      </div>

      {/* Unifying footer with contact tokens */}
      <Footer />
    </div>
  );
}
