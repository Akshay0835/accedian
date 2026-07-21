"use client";

import { useEffect, useState } from "react";

const statsData = [
  { value: 100, suffix: "+", label: "Enterprise Clients", subtext: "Leading organizations globally" },
  { value: 15, suffix: "K+", label: "Alumni Trained", subtext: "Upskilled professionals worldwide" },
  { value: 50, suffix: "+", label: "Specialized Programs", subtext: "In tech, leadership & AI" },
  { value: 92, suffix: "%", label: "Satisfaction Rate", subtext: "Directly measured ROI & impact" },
];

export default function Stats() {
  return (
    <section id="stats" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative dots background */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />
      
      {/* Visual background ambient gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-base text-primary font-bold tracking-wider uppercase">Our Track Record</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            The Numbers Behind Our Success
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="text-5xl font-extrabold text-primary mb-3 group-hover:scale-105 transition-transform duration-300">
                {stat.value}
                {stat.suffix}
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{stat.label}</h3>
              <p className="text-slate-400 text-sm">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
