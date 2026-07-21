"use client";

import Image from "next/image";

const categories = [
  {
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
      </svg>
    ),
  },
  {
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function WhoShouldJoin() {
  return (
    <section id="who-should-join" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row relative">
          
          {/* Decorative Accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
          
          {/* Left Column: Title & Photo */}
          <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-between relative z-10">
            <div className="space-y-4">
              <h2 className="text-sm md:text-base font-extrabold uppercase tracking-wider text-blue-100">
                Who Should Join?
              </h2>
              <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Strategic Skill Enhancement
              </p>
              <p className="text-blue-100 font-medium leading-relaxed max-w-md">
                Empower professionals across all levels and domains to confidently navigate modern technological disruptions.
              </p>
            </div>
            
            {/* Image section */}
            <div className="relative mt-8 w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-blue-400/30">
              <Image
                src="/banner-team.png"
                alt="Corporate Professionals Enhancing Skills"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right Column: Audience Categories Grid */}
          <div className="flex-1 bg-primary-dark/85 backdrop-blur-sm p-8 md:p-12 lg:p-16 flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {categories.map((cat, idx) => (
                <div
                  key={idx}
                  className="border border-blue-400/30 hover:border-white/60 bg-white/5 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-0.5 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{cat.title}</h3>
                  <p className="text-blue-100/80 text-sm leading-relaxed">{cat.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
