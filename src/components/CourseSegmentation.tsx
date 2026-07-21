"use client";

import Image from "next/image";

const segments = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image: "/segment-program.png",
    details: [
      "Short-term specialized skill certifications",
      "Executive level leadership cohorts",
      "Comprehensive PG diploma pathways",
    ],
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image: "/segment-industry.png",
    details: [
      "Regulatory-aligned healthcare compliance",
      "Financial engineering & risk forecasting",
      "Industry 4.0 IoT & manufacturing optimization",
    ],
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image: "/segment-topic.png",
    details: [
      "Advanced ML pipelines & neural models",
      "Enterprise cybersecurity architecture",
      "AWS / Azure multi-cloud scaling systems",
    ],
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image: "/segment-level.png",
    details: [
      "Board-level strategic decision modules",
      "Middle management growth accelerators",
      "New-grad coding & productivity readiness",
    ],
  },
];

interface CourseSegmentationProps {
  onEnquireClick: () => void;
}

export default function CourseSegmentation({ onEnquireClick }: CourseSegmentationProps) {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Tailored <span className="text-primary">Course Segmentation</span>
          </h2>
          <p className="text-lg text-slate-600 font-semibold">
            Explore Custom-fit Courses Designed to Address Every Professional Focus
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        {/* Grid stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {segments.map((seg, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary-light transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:scale-[1.02]"
            >
              {/* Image Header */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={seg.image}
                  alt={seg.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-w-768px) 100vw, 25vw"
                />
              </div>

              {/* Text / Bullet Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-primary transition-colors">
                      {seg.title}
                    </h3>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mt-1 min-h-[32px]">
                      {seg.description}
                    </p>
                  </div>
                  
                  {/* Bullet details */}
                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {seg.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5">
                        <svg className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M9 5l7 7-7 7" />
                        </svg>
                        <span className="text-slate-600 text-sm font-semibold leading-relaxed">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    onClick={onEnquireClick}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer active:scale-95 shadow-sm"
                  >
                    View Courses
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
