"use client";

import { useState } from "react";

const domains = [
  {
    id: "product",
    name: "Product & Innovation Hub",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    description: "Equip your teams with the frameworks to conceptualize, launch, and scale market-leading products.",
    programs: [
      { name: "Executive Program in Product Management", duration: "6 Months", level: "Mid-Senior" },
      { name: "Advanced Product Strategy & Growth", duration: "3 Months", level: "Senior Leadership" },
      { name: "UX Design & Design Thinking Workshop", duration: "4 Weeks", level: "All Levels" },
    ],
  },
  {
    id: "genai",
    name: "Gen-AI Mastery",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    description: "Future-proof your enterprise with cutting-edge training in Large Language Models, prompt engineering, and ML workflows.",
    programs: [
      { name: "Generative AI for Business Leaders", duration: "8 Weeks", level: "C-Suite & VP" },
      { name: "Applied Machine Learning & LLM Integration", duration: "5 Months", level: "Technical Teams" },
      { name: "Enterprise Prompt Engineering Boot Camp", duration: "3 Weeks", level: "All Teams" },
    ],
  },
  {
    id: "leadership",
    name: "Leadership Elevation",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    description: "Transform managers into visionary leaders who align strategy, inspire teams, and execute seamlessly.",
    programs: [
      { name: "Strategic Business Leadership Program", duration: "4 Months", level: "Senior Managers" },
      { name: "Leading High-Performance Digital Teams", duration: "6 Weeks", level: "Mid-Management" },
      { name: "C-Suite Executive Management Masterclass", duration: "3 Months", level: "Executives" },
    ],
  },
  {
    id: "fintech",
    name: "Fintech Innovation Lab",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 16v1" />
      </svg>
    ),
    description: "Unlock new growth paths in finance technology, payment systems, blockchain architecture, and risk modeling.",
    programs: [
      { name: "Digital Banking & Payments Innovation", duration: "3 Months", level: "Product & Fin Teams" },
      { name: "Blockchain and Smart Contracts in Finance", duration: "12 Weeks", level: "Tech Developers" },
      { name: "Fintech Risk Analytics & Compliance", duration: "4 Months", level: "Risk Professionals" },
    ],
  },
];

interface DomainExpertiseProps {
  onEnquireClick: () => void;
}

export default function DomainExpertise({ onEnquireClick }: DomainExpertiseProps) {
  const [activeTab, setActiveTab] = useState("product");

  const currentDomain = domains.find((d) => d.id === activeTab) || domains[0];

  return (
    <section id="expertise" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our <span className="text-primary">Domain Expertise</span>
          </h2>
          <p className="text-lg text-slate-600 font-semibold">
            Specialized Programs Designed to Fuel Innovation
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        {/* Tab Buttons Grid - Responsive: scrollable row on mobile, grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-4 gap-4 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 mb-12 scrollbar-none snap-x snap-mandatory">
          {domains.map((domain) => (
            <button
              key={domain.id}
              onClick={() => setActiveTab(domain.id)}
              className={`flex-shrink-0 w-[270px] lg:w-auto snap-center flex items-center gap-4 px-6 py-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                activeTab === domain.id
                  ? "bg-primary-light/50 border-primary shadow-md shadow-primary/5 text-primary"
                  : "bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <div
                className={`p-3 rounded-xl transition-colors ${
                  activeTab === domain.id ? "bg-primary text-white" : "bg-white text-slate-500 shadow-sm"
                }`}
              >
                {domain.icon}
              </div>
              <span className="font-bold text-base">{domain.name}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Panel */}
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 lg:p-12 transition-all duration-500">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-slate-200/60 mb-8">
            <div className="max-w-2xl space-y-3">
              <h3 className="text-2xl font-extrabold text-slate-900">{currentDomain.name}</h3>
              <p className="text-slate-600 leading-relaxed font-medium">{currentDomain.description}</p>
            </div>
            <button
              onClick={onEnquireClick}
              className="self-start lg:self-auto bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3.5 rounded-xl shadow-md cursor-pointer transition-colors active:scale-95 flex items-center gap-2 group"
            >
              Request Syllabus
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentDomain.programs.map((prog, index) => (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center gap-2">
                    <span className="bg-primary-light text-primary font-bold text-xs px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {prog.level}
                    </span>
                    <span className="text-slate-500 font-semibold text-xs flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {prog.duration}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 leading-snug min-h-[56px]">
                    {prog.name}
                  </h4>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center">
                  <span className="text-slate-500 font-bold text-sm">Certification Program</span>
                  <button
                    onClick={onEnquireClick}
                    className="text-primary hover:text-primary-dark font-extrabold text-sm flex items-center gap-1 group/btn cursor-pointer"
                  >
                    Details
                    <svg className="w-4 h-4 transform group-hover/btn:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
