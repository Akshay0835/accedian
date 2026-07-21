"use client";

import { useState } from "react";

const testimonials = [
  {
    quote: "Accredian's customized Gen-AI training was pivotal for our product teams. The hands-on labs and expert-led curriculum allowed us to deploy LLMs in production months ahead of schedule.",
    author: "Shalini Sharma",
    designation: "Director of L&D",
    company: "HCL Technologies",
    rating: 5,
  },
  {
    quote: "The product management program helped align our engineering and marketing teams on key execution metrics. The practical design thinking sprints were highly impactful.",
    author: "Rohan Verma",
    designation: "VP of Engineering",
    company: "Reliance Industries",
    rating: 5,
  },
  {
    quote: "Outstanding delivery. The mix of state-of-the-art LMS modules and live executive masterclasses was exactly what our middle management needed to drive business growth.",
    author: "Amit Patel",
    designation: "Head of Talent Development",
    company: "CRIF India",
    rating: 5,
  },
];

const renderCompanyLogo = (company: string) => {
  switch (company) {
    case "HCL Technologies":
      return (
        <svg viewBox="0 0 120 40" className="h-6 w-auto max-w-[80px]">
          <text x="0" y="30" fontFamily="sans-serif" fontWeight="900" fontStyle="italic" fontSize="30" fill="#0056B3" letterSpacing="-1">HCL</text>
        </svg>
      );
    case "Reliance Industries":
      return (
        <svg viewBox="0 0 200 50" className="h-7 w-auto max-w-[110px]">
          <circle cx="20" cy="25" r="12" fill="#C5A059" />
          <circle cx="20" cy="25" r="8" fill="#ffffff" />
          <path d="M18.5 19l1.5-3 1.5 3z" fill="#C5A059" />
          <text x="40" y="27" fontFamily="sans-serif" fontWeight="bold" fontSize="15" fill="#1e293b">Reliance</text>
          <text x="40" y="36" fontFamily="sans-serif" fontSize="6" fill="#64748b" letterSpacing="0.5">Industries Limited</text>
        </svg>
      );
    case "CRIF India":
      return (
        <svg viewBox="0 0 120 45" className="h-6 w-auto max-w-[80px]">
          <path d="M5 20 c0-8, 15-12, 22-4 s15 8, 22-4" fill="none" stroke="#E05B20" strokeWidth="3" strokeLinecap="round" />
          <text x="5" y="32" fontFamily="sans-serif" fontWeight="bold" fontSize="22" fill="#00356B" fontStyle="italic">CRIF</text>
        </svg>
      );
    default:
      return null;
  }
};

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary-light rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-blue-50 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Client <span className="text-primary">Testimonials</span>
          </h2>
          <p className="text-lg text-slate-600 font-semibold">
            What Our Partners Say About Their Learning Journey
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        {/* Carousel Container */}
        <div className="relative bg-slate-50 border border-slate-100 rounded-3xl p-8 md:p-12 shadow-md">
          {/* Quote Icon */}
          <div className="absolute top-6 left-6 md:top-10 md:left-10 text-primary-light/50 text-7xl font-serif select-none pointer-events-none">
            &ldquo;
          </div>

          {/* Testimonial Content */}
          <div className="min-h-[220px] md:min-h-[160px] flex flex-col justify-between relative z-10">
            <p className="text-base sm:text-lg md:text-xl text-slate-700 italic font-medium leading-relaxed mb-6 pl-4 md:pl-8">
              {testimonials[activeIndex].quote}
            </p>

            <div className="pl-4 md:pl-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-slate-200/60">
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">
                      {testimonials[activeIndex].author}
                    </h4>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mt-0.5">
                      {testimonials[activeIndex].designation} &bull; {testimonials[activeIndex].company}
                    </p>
                  </div>
                  <div className="flex-shrink-0 bg-white px-3 py-1 rounded-lg border border-slate-200/50 shadow-sm flex items-center justify-center h-9 self-start sm:self-auto select-none">
                    {renderCompanyLogo(testimonials[activeIndex].company)}
                  </div>
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer transition-colors active:scale-90"
                  aria-label="Previous testimonial"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer transition-colors active:scale-90"
                  aria-label="Next testimonial"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === i ? "w-6 bg-primary" : "w-2 bg-slate-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
