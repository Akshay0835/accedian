"use client";

import { useState } from "react";

const steps = [
  {
    letter: "C",
    title: "Core Foundation",
    description: "Acquire fundamental concepts and align business objectives.",
    details: [
      "Rigorous introduction to core concepts and methodologies",
      "Interactive assessments to baseline team capabilities",
      "Case studies focused on business alignment and readiness",
    ],
    color: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20",
  },
  {
    letter: "A",
    title: "Advanced Application",
    description: "Deep dive into real-world projects and collaborative coding.",
    details: [
      "Hands-on labs and simulator-driven environments",
      "Co-creation of solutions addressing company bottlenecks",
      "Mentored coding sprints and live sandbox deployment",
    ],
    color: "from-primary to-indigo-500",
    shadow: "shadow-primary/20",
  },
  {
    letter: "T",
    title: "Transformation & Growth",
    description: "Consolidate learning into career elevation and tangible ROI.",
    details: [
      "Final capstone project evaluated by corporate panels",
      "Direct measurement of workflow speedups & cost improvements",
      "Executive mentorship for career path transition",
    ],
    color: "from-purple-600 to-indigo-600",
    shadow: "shadow-purple-600/20",
  },
];

export default function CatFramework() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="cat" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The <span className="text-primary">CAT Framework</span>
          </h2>
          <p className="text-lg text-slate-600 font-semibold">
            Our Proven Approach to <span className="text-primary">Learning Excellence</span>
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        {/* Steps Selector - Mobile view */}
        <div className="flex justify-between items-center gap-3 max-w-xs mx-auto mb-10 lg:hidden relative px-4">
          {/* Connecting line */}
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-0.5 border-t border-dashed border-slate-300 -z-10" />
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`w-14 h-14 rounded-full flex items-center justify-center font-black text-xl border-2 transition-all cursor-pointer ${
                activeStep === idx
                  ? "bg-primary border-primary text-white scale-110 shadow-md"
                  : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
              }`}
            >
              {step.letter}
            </button>
          ))}
        </div>

        {/* Steps Layout Grid */}
        <div className="flex flex-col lg:flex-row items-stretch gap-12">
          {/* Left Panel: Nodes / Timeline - Desktop only */}
          <div className="hidden lg:flex flex-1 flex-col justify-center space-y-8 relative">
            {/* Timeline vertical connector line */}
            <div className="absolute left-[39px] top-6 bottom-6 w-0.5 border-l border-dashed border-slate-300 -z-10" />

            {steps.map((step, idx) => (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`flex items-start gap-6 p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeStep === idx
                    ? "bg-white border-primary shadow-lg shadow-primary/5 translate-x-2"
                    : "bg-transparent border-transparent text-slate-600 hover:bg-white/40"
                }`}
              >
                {/* Node circle */}
                <div
                  className={`flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-tr ${
                    step.color
                  } flex items-center justify-center text-3xl font-black text-white shadow-lg ${
                    activeStep === idx ? step.shadow : "opacity-75"
                  } transition-all duration-300`}
                >
                  {step.letter}
                </div>
                
                {/* Node details summary */}
                <div className="space-y-1 pt-1.5">
                  <h3
                    className={`text-xl font-extrabold transition-colors ${
                      activeStep === idx ? "text-primary" : "text-slate-900"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed font-semibold">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Panel: Active Node Detailed Preview */}
          <div className="flex-1 bg-white border border-slate-100 rounded-3xl p-8 lg:p-12 shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Visual background badge */}
            <div className="absolute -top-10 -right-10 text-[200px] font-black text-slate-100/50 select-none pointer-events-none">
              {steps[activeStep].letter}
            </div>

            <div className="space-y-6 relative z-10">
              <span className="text-primary font-bold text-xs uppercase tracking-widest bg-primary-light px-3 py-1.5 rounded-full">
                Phase {activeStep + 1} details
              </span>
              <h3 className="text-3xl font-extrabold text-slate-900 pt-2">
                {steps[activeStep].title}
              </h3>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                {steps[activeStep].description}
              </p>

              {/* Bullet list of details */}
              <ul className="space-y-4 pt-4">
                {steps[activeStep].details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-700 font-semibold text-sm md:text-base leading-relaxed">
                      {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-slate-100 mt-8 relative z-10 flex items-center justify-between">
              <span className="text-slate-500 font-bold text-sm">
                Framework Step {activeStep + 1} of 3
              </span>
              <button
                onClick={() => setActiveStep((prev) => (prev + 1) % 3)}
                className="text-primary hover:text-primary-dark font-extrabold text-sm flex items-center gap-1.5 cursor-pointer group/btn"
              >
                Next Phase
                <svg className="w-4 h-4 transform group-hover/btn:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
