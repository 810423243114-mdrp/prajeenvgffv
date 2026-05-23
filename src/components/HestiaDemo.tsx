import { useState, useEffect } from "react";
import { Cpu, RotateCcw, Sparkles, Building2, TrendingUp, Info, ShieldCheck, FileText, Loader2 } from "lucide-react";
import { ForecastParams } from "../types";

export default function HestiaDemo() {
  // Input parameters
  const [params, setParams] = useState<ForecastParams>({
    sizeSqft: 1850,
    bedrooms: 3,
    location: "High-Tech Corridor",
    yearBuilt: 2018,
    luxuryLevel: "premium",
  });

  const [predictedPrice, setPredictedPrice] = useState<number>(0);
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);
  const [aiReport, setAiReport] = useState<string | null>(null);

  // Simulated live XGBoost regression formulation
  const calculateSimulation = () => {
    const baseValuation = 28.5; // Lakhs Base
    const sizeContribution = params.sizeSqft * 0.075; // 0.075 Lakhs per sqft
    const bedroomContribution = params.bedrooms * 6.8; // 6.8 Lakhs per bedroom

    // Location index coefficients
    const locationCoefficients = {
      "Suburban Growth": 1.05,
      "High-Tech Corridor": 1.35,
      "Metro Core": 1.55,
      "Coastal Premium": 1.85,
    };
    const locMultiplier = locationCoefficients[params.location] || 1.0;

    // Age depreciation (1-3% decay per year, bounded at 0.6)
    const buildingAge = 2026 - params.yearBuilt;
    const ageMultiplier = Math.max(0.65, 1 - buildingAge * 0.012);

    // Luxury Level additions
    const luxuryMultipliers = {
      "standard": 1.0,
      "premium": 1.30,
      "ultra-luxury": 1.65,
    };
    const luxuryMultiplier = luxuryMultipliers[params.luxuryLevel] || 1.0;

    // Compile valuation formula
    const rawVal = (baseValuation + sizeContribution + bedroomContribution) * locMultiplier * ageMultiplier * luxuryMultiplier;
    
    // Set predicted state - round to two decimals
    setPredictedPrice(parseFloat(rawVal.toFixed(2)));
  };

  // Recalculate anytime parameters edit
  useEffect(() => {
    calculateSimulation();
  }, [params]);

  // Request detailed market analysis from our server endpoint
  const handleGenerateAIReport = async () => {
    setIsGeneratingReport(true);
    setAiReport(null);
    try {
      const response = await fetch("/api/forecast/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          params,
          calculatedPrice: predictedPrice,
        }),
      });
      const data = await response.json();
      if (data.report) {
        setAiReport(data.report);
      } else {
        setAiReport("Analysis generation completed, but empty content received.");
      }
    } catch (err) {
      console.error("Failed to generate AI appraisal report:", err);
      setAiReport("A secondary system timeout occurred. Please ensure the backend server is listening.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // Reset parameters to defaults
  const resetParams = () => {
    setParams({
      sizeSqft: 1850,
      bedrooms: 3,
      location: "High-Tech Corridor",
      yearBuilt: 2018,
      luxuryLevel: "premium",
    });
    setAiReport(null);
  };

  // Calculate distinct vector attributes for the visual breakdown
  const rawBase = 28.5;
  const rawSize = params.sizeSqft * 0.075;
  const rawBed = params.bedrooms * 6.8;
  const comboBase = rawBase + rawSize + rawBed;
  const afterLoc = comboBase * (params.location === "Suburban Growth" ? 1.05 : params.location === "High-Tech Corridor" ? 1.35 : params.location === "Metro Core" ? 1.55 : 1.85);
  const afterAge = afterLoc * Math.max(0.65, 1 - (2026 - params.yearBuilt) * 0.012);
  
  // Weights relative sizes for customized bar charts
  const baseWeight = (rawBase / comboBase) * 100;
  const sizeWeight = (rawSize / comboBase) * 100;
  const bedWeight = (rawBed / comboBase) * 100;

  return (
    <section className="bg-slate-950 py-16 sm:py-24 border-b border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header and Storytelling Introduction */}
        <div className="mb-12">
          <div className="text-xs font-mono tracking-widest text-sky-400 uppercase">
            02 / Featured Case Study & Simulation
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            Hestia: XGBoost Real-Estate Forecaster
          </h2>
          <p className="text-slate-400 max-w-3xl text-sm sm:text-base mt-4 leading-relaxed">
            In standard real estate datasets, predictive variables like neighborhood profiles, parcel sizes, configurations, 
            and property age structures exhibit high collinearity. To design an engine with institutional fidelity, Prajeen 
            engineered <span className="text-white font-medium">Hestia</span>, utilizing a gradient boosted decision tree ensemble 
            that maximizes variance explanation (<span className="text-sky-300 font-mono font-bold">95.0% $R^2$ accuracy</span>).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 flex gap-3.5 items-start">
              <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Gradient Boost Architecture</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Ensembled 300 gradient-boosted decision trees using XGBoost to prevent variance bloat and maintain optimal residuals.
                </p>
              </div>
            </div>

            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 flex gap-3.5 items-start">
              <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-lg bg-green-500/10 text-green-400">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Multi-Dimensional Inputs</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Ingests physical footage indices, location-premium coefficients, age depreciation multipliers, and finishes material levels.
                </p>
              </div>
            </div>

            <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4 flex gap-3.5 items-start">
              <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Overfit Regularization</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Used L1 (Lasso) and L2 (Ridge) leaf node penalties to prevent variance scaling across high-leverage premium segments.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Simulator Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 bg-slate-900/30 border border-slate-800 rounded-3xl p-6 sm:p-8 overflow-hidden backdrop-blur-sm relative">
          
          {/* Controls Panel (Span 3) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Live Simulator Playground</h3>
                <p className="text-xs text-slate-400 mt-0.5">Tweak historical variables and trigger the validation weights.</p>
              </div>
              <button 
                onClick={resetParams}
                className="flex items-center gap-1 text-[10px] font-mono hover:text-white text-slate-400 transition-colors uppercase border border-slate-800 px-2.5 py-1 rounded bg-slate-950"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            {/* Input Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              
              {/* Size Slider */}
              <div className="sm:col-span-2">
                <div className="flex justify-between items-center text-xs font-mono text-slate-300 mb-1.5">
                  <span className="flex items-center gap-1">
                    <Building2 className="h-3 w-3 text-slate-450" />
                    Property Size
                  </span>
                  <span className="text-white font-bold">{params.sizeSqft} Sq. Ft.</span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="5000" 
                  step="50"
                  value={params.sizeSqft}
                  onChange={(e) => setParams({ ...params, sizeSqft: parseInt(e.target.value) })}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
                <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1">
                  <span>500 sqft (Studio)</span>
                  <span>5,000 sqft (Estate)</span>
                </div>
              </div>

              {/* Bedrooms Picker */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-2">
                  Bedroom Configuration
                </label>
                <div className="flex gap-1 bg-slate-950 border border-slate-850 p-1 rounded-xl">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      onClick={() => setParams({ ...params, bedrooms: num })}
                      className={`flex-1 text-[11px] font-mono font-bold py-1.5 rounded-lg transition-transform ${
                        params.bedrooms === num
                          ? "bg-sky-500 text-slate-950 shadow scale-[1.03]"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Year Built Picker */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-300 mb-1.5">
                  <span>Year of Construction</span>
                  <span className="text-white font-bold">{params.yearBuilt}</span>
                </div>
                <input 
                  type="range" 
                  min="1990" 
                  max="2026" 
                  step="1"
                  value={params.yearBuilt}
                  onChange={(e) => setParams({ ...params, yearBuilt: parseInt(e.target.value) })}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                />
                <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-1">
                  <span>1990 (Vintage)</span>
                  <span>2026 (New-Build)</span>
                </div>
              </div>

              {/* Location Selector */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Spatial Location Sector
                </label>
                <select
                  value={params.location}
                  onChange={(e) => setParams({ ...params, location: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-xl px-3 py-2 focus:ring-1 focus:ring-sky-500"
                >
                  <option value="Suburban Growth">Suburban Growth Area (1.05 Coefficient)</option>
                  <option value="High-Tech Corridor">High-Tech Corridor (1.35 Coefficient)</option>
                  <option value="Metro Core">Civic Metro Core (1.55 Coefficient)</option>
                  <option value="Coastal Premium">Coastal Ocean Premium (1.85 Coefficient)</option>
                </select>
              </div>

              {/* Luxury finishes Level */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Finishes & Material Grade
                </label>
                <select
                  value={params.luxuryLevel}
                  onChange={(e) => setParams({ ...params, luxuryLevel: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-xl px-3 py-2 focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="standard">Standard Contractor Class (1.00x Base)</option>
                  <option value="premium">Premium Engineered Oak + Slab Marble (1.30x Base)</option>
                  <option value="ultra-luxury">Bespoke Architectural Customization (1.65x Base)</option>
                </select>
              </div>

            </div>

            {/* Custom SVG Distribution Chart / Weight analysis */}
            <div className="border border-slate-800 rounded-2xl bg-slate-950/45 p-4 mt-6">
              <h4 className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Info className="h-3 w-3 text-sky-400" />
                Feature-Value Decomposition (Regression Weight Stack)
              </h4>
              
              <div className="space-y-3">
                {/* Custom responsive percentage bar stack representing inputs contribution */}
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mb-1">
                    <span>Base Structural Shell</span>
                    <span>INR {rawBase.toFixed(1)}L ({baseWeight.toFixed(1)}%)</span>
                  </div>
                  <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-400 rounded-full" style={{ width: `${baseWeight}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mb-1">
                    <span>Footage Index Contribution ({params.sizeSqft} sqft)</span>
                    <span>INR {rawSize.toFixed(1)}L ({sizeWeight.toFixed(1)}%)</span>
                  </div>
                  <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-500 rounded-full" style={{ width: `${sizeWeight}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mb-1">
                    <span>Bedroom Configuration Weight ({params.bedrooms} beds)</span>
                    <span>INR {rawBed.toFixed(1)}L ({bedWeight.toFixed(1)}%)</span>
                  </div>
                  <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${bedWeight}%` }} />
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-850/60 flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] font-mono text-slate-500">
                <span>Location Multiplier: <span className="text-white">{params.location === "Suburban Growth" ? "1.05x" : params.location === "High-Tech Corridor" ? "1.35x" : params.location === "Metro Core" ? "1.55x" : "1.85x"}</span></span>
                <span>Age Weight (Deprec): <span className="text-white">{Math.max(0.65, 1 - (2026 - params.yearBuilt) * 0.012).toFixed(3)}x</span></span>
                <span>Finish Premium: <span className="text-white">{params.luxuryLevel === "standard" ? "1.00x" : params.luxuryLevel === "premium" ? "1.30x" : "1.65x"}</span></span>
              </div>
            </div>

          </div>

          {/* Forecasting Target Outputs (Span 2) */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-transparent blur-xl" />
            
            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Ensemble Forecast Target</span>
              </div>
              
              <div className="mt-6">
                <div className="text-[11px] font-mono text-slate-400">Algorithmic Valuation</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white mt-1.5 font-sans tracking-tight">
                  INR {predictedPrice.toLocaleString()} <span className="text-sm font-semibold text-slate-400">Lakhs</span>
                </div>
                <div className="text-[10px] font-mono text-sky-400 mt-2">
                  ~ USD ${(predictedPrice * 1200).toLocaleString()} (Estimated Conversion)
                </div>
              </div>

              {/* Mini validation statement */}
              <div className="border border-slate-800 rounded-xl bg-slate-900/25 p-3 mt-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  95.0% Validation Accuracy
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Validated against actual localized property data via XGBoost gradient boosting using a k-fold cross-validation approach.
                </p>
              </div>
            </div>

            {/* AI Report trigger */}
            <div className="border-t border-slate-850 pt-6 mt-8 space-y-4">
              <button
                onClick={handleGenerateAIReport}
                disabled={isGeneratingReport}
                className="w-full flex items-center justify-center gap-2 h-10 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:opacity-90 disabled:opacity-50 transition-all font-medium text-xs tracking-wider uppercase"
              >
                {isGeneratingReport ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Assembling Deep Report...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Compile Hestia AI Report
                  </>
                )}
              </button>

              <p className="text-[10px] font-mono text-slate-500 text-center leading-relaxed">
                Applies server-side Gemini intelligence models to synthesize localized macrotrends, space values, and construction depreciation indices.
              </p>
            </div>

          </div>

        </div>

        {/* AI Report Display Card */}
        {aiReport && (
          <div className="mt-8 bg-slate-900/35 border border-slate-800 rounded-3xl p-6 sm:p-8 animate-fade-in relative overflow-hidden max-w-4xl mx-auto">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-sky-400/5 to-transparent rounded-full pointer-events-none" />
            <div className="flex items-center gap-2 border-b border-slate-800 pb-4 mb-4">
              <FileText className="h-5 w-5 text-sky-400" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Hestia Real-Estate Appraisal Memo</h4>
                <p className="text-[10px] font-mono text-slate-500">Synthesized instantly via Gemini 3.5 Flash Model</p>
              </div>
            </div>
            
            {/* Displaying formatted markdown appraisal report cleanly */}
            <div className="prose prose-invert prose-xs text-xs sm:text-sm text-slate-300 leading-relaxed font-sans space-y-4 whitespace-pre-wrap">
              {aiReport}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
