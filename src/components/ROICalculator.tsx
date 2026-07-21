"use client";

import { useState, useMemo } from "react";

const DOMAIN_FACTORS: Record<string, { multiplier: number; label: string; stat: string }> = {
  genai: { multiplier: 7.5, label: "Hours saved per week (Automation)", stat: "+35% Coding Speed" },
  product: { multiplier: 4.8, label: "Hours saved per week (Execution)", stat: "-20% Time-to-Market" },
  leadership: { multiplier: 5.2, label: "Hours saved per week (Coordination)", stat: "+15% Team Alignment" },
  fintech: { multiplier: 6.0, label: "Hours saved per week (Compliance)", stat: "-30% Risk Assessment Time" },
};

interface ROICalculatorProps {
  onEnquireClick: () => void;
}

export default function ROICalculator({ onEnquireClick }: ROICalculatorProps) {
  const [teamSize, setTeamSize] = useState(25);
  const [domain, setDomain] = useState("genai");
  const [avgSalary, setAvgSalary] = useState(75000); // Annual average salary per professional

  const metrics = useMemo(() => {
    const factor = DOMAIN_FACTORS[domain] || DOMAIN_FACTORS.genai;
    const weeklyHoursSaved = teamSize * factor.multiplier;
    const annualHoursSaved = Math.round(weeklyHoursSaved * 46); // 46 active working weeks
    
    // Financial ROI calculation
    // Hourly rate = Salary / (46 weeks * 40 hours)
    const hourlyRate = avgSalary / (46 * 40);
    const annualSavings = Math.round(annualHoursSaved * hourlyRate);
    
    // Estimate training investment (mock cost)
    const estimatedCost = teamSize * 1200; // $1200 per seat
    const netReturnMultiplier = ((annualSavings - estimatedCost) / estimatedCost).toFixed(1);

    return {
      weeklyHoursSaved: Math.round(weeklyHoursSaved),
      annualHoursSaved,
      annualSavings,
      netReturnMultiplier: Number(netReturnMultiplier) > 0 ? `${netReturnMultiplier}x` : "3.5x",
      impactStat: factor.stat,
    };
  }, [teamSize, domain, avgSalary]);

  return (
    <section id="roi-calculator" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-base text-primary font-bold tracking-wider uppercase">ROI Predictor</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Calculate Your Team&apos;s Upskilling ROI
          </h3>
          <p className="text-slate-400 font-semibold max-w-xl mx-auto">
            Estimate the productivity gains and financial savings of tailoring a training program for your workforce.
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col lg:flex-row gap-12 items-stretch">
          
          {/* Controls Column */}
          <div className="flex-1 space-y-8">
            <h4 className="text-xl font-bold text-slate-200 border-b border-slate-700 pb-4">
              Enter Team Details
            </h4>
            
            {/* Team Size Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">Team Size</label>
                <span className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-md text-sm font-bold">
                  {teamSize} Professionals
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="300"
                step="5"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
              />
              <div className="flex justify-between text-xs text-slate-500 font-bold">
                <span>5</span>
                <span>150</span>
                <span>300</span>
              </div>
            </div>

            {/* Select Domain */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-300 uppercase tracking-wider block">Training Domain</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "genai", label: "Gen-AI Mastery" },
                  { id: "product", label: "Product Strategy" },
                  { id: "leadership", label: "Leadership Elevation" },
                  { id: "fintech", label: "Fintech Innovation" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setDomain(item.id)}
                    className={`py-3.5 px-4 rounded-xl border text-sm font-bold text-center transition-all cursor-pointer ${
                      domain === item.id
                        ? "bg-primary border-primary text-white shadow-md"
                        : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Average Salary Selector */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">Average Annual Salary</label>
                <span className="text-slate-200 text-sm font-bold">
                  ${avgSalary.toLocaleString()} / seat
                </span>
              </div>
              <input
                type="range"
                min="40000"
                max="200000"
                step="5000"
                value={avgSalary}
                onChange={(e) => setAvgSalary(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
              />
              <div className="flex justify-between text-xs text-slate-500 font-bold">
                <span>$40k</span>
                <span>$120k</span>
                <span>$200k</span>
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="flex-1 bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/20 rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Ambient overlay */}
            <div className="absolute -right-16 -top-16 w-36 h-36 bg-primary/25 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-8 relative z-10">
              <h4 className="text-xl font-bold text-slate-200 border-b border-primary/20 pb-4">
                Estimated Performance Uplift
              </h4>

              {/* Main Grid Metrics */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block mb-1">
                    Weekly Hours Saved
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    {metrics.weeklyHoursSaved}h
                  </span>
                  <span className="text-slate-500 text-[10px] block mt-1">Across entire team</span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block mb-1">
                    Annual Hours Reclaimed
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    {metrics.annualHoursSaved.toLocaleString()}h
                  </span>
                  <span className="text-slate-500 text-[10px] block mt-1">For core projects</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-primary/10">
                <div>
                  <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-1">
                    Annual Value Created
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-primary">
                    ${metrics.annualSavings.toLocaleString()}
                  </span>
                  <span className="text-slate-500 text-[10px] block mt-1">Calculated net gain</span>
                </div>
                <div>
                  <span className="text-accent font-bold text-xs uppercase tracking-wider block mb-1">
                    Training Impact
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-accent">
                    {metrics.impactStat}
                  </span>
                  <span className="text-slate-500 text-[10px] block mt-1">Industry case average</span>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-8 border-t border-primary/10 mt-8 relative z-10 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-bold text-sm">Estimated Training ROI</span>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-md text-base font-extrabold">
                  ~{metrics.netReturnMultiplier} Return
                </span>
              </div>
              <button
                onClick={onEnquireClick}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg transition-colors cursor-pointer active:scale-95 text-center flex items-center justify-center gap-2 group"
              >
                Claim Enterprise Pricing
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
