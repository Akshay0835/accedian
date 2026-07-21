"use client";

import Image from "next/image";

interface HeroProps {
  onEnquireClick: () => void;
}

export default function Hero({ onEnquireClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/30"
    >
      {/* Decorative Background Gradients */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Card */}
        <div className="bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-100/50 p-6 md:p-12 lg:p-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-10 md:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 max-w-xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Next-Gen <span className="text-primary">Expertise</span> <br />
              For Your <span className="text-primary">Enterprise</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 font-medium">
              Cultivate high-performance teams through expert-led, customizable learning programs designed to fuel business growth.
            </p>

            {/* Checkmarks list */}
            <div className="flex flex-col sm:flex-row lg:flex-col sm:justify-center lg:justify-start gap-3 md:gap-4 py-2">
              {[
                "Tailored Solutions (Custom Curriculum)",
                "Industry Insights (Hands-on Case Studies)",
                "Expert Guidance (Mentors & Executives)",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-700 font-semibold text-sm md:text-base">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={onEnquireClick}
                className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer active:scale-95"
              >
                Enquire Now
              </button>
            </div>
          </div>

          {/* Graphic/Image Content */}
          <div className="flex-1 w-full max-w-md lg:max-w-none relative flex justify-center items-center">
            {/* Visual background blob */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-indigo-100 rounded-3xl opacity-30 blur-2xl transform rotate-3" />
            <div className="relative w-full aspect-square max-h-[460px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/hero-team.png"
                alt="Accredian Enterprise Corporate Team"
                fill
                priority
                className="object-cover"
                sizes="(max-w-768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
