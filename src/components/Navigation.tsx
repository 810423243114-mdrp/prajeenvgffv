import { Cpu, Terminal, Compass, GraduationCap, Sparkles } from "lucide-react";

interface NavigationProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const navItems = [
    { id: "overview", label: "Overview", icon: Compass },
    { id: "experience", label: "Profile Lab", icon: GraduationCap },
    { id: "hestia", label: "Hestia ML Engine", icon: Cpu },
    { id: "agent", label: "AI Career Oracle", icon: Sparkles }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveSection("overview")}
          className="flex cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-600 shadow-lg shadow-indigo-500/15">
            <Terminal className="h-5 w-5 text-white" />
            <div className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-slate-900 animate-pulse" />
          </div>
          <div>
            <span className="font-sans font-bold tracking-tight text-white">
              P R A J E E N <span className="text-sky-400 font-normal">. M</span>
            </span>
            <div className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
              Applied ML Portfolio
            </div>
          </div>
        </div>

        {/* Dynamic Desktop Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/40 p-1.5 rounded-full border border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? "text-white bg-slate-800 shadow shadow-sky-500/10 border border-slate-700/60"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-sky-400" : "text-slate-400"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Active View Badge for Mobile */}
        <div className="flex md:hidden items-center gap-2">
          <span className="text-[10px] bg-slate-900 border border-slate-800 text-sky-400 font-mono px-2.5 py-1 rounded-full uppercase tracking-wider">
            {activeSection}
          </span>
          <button 
            onClick={() => setActiveSection(activeSection === "agent" ? "overview" : "agent")}
            className="flex items-center justify-center h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            <Sparkles className="h-4 w-4 text-sky-400 animate-pulse" />
          </button>
        </div>
      </div>
    </header>
  );
}
