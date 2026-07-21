"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How do we customize courses for our enterprise?",
    answer:
      "We begin with a detailed skills capability mapping exercise for your team. Our curriculum experts then co-design learning path modules alongside your business stakeholders, incorporating your company's own case studies, datasets, and strategic priorities into the course material.",
  },
  {
    question: "What formats of delivery are available (online vs. offline)?",
    answer:
      "We support fully flexible delivery models. You can choose from 100% live virtual instructor-led cohorts, in-person executive workshops at your offices, hybrid structures, or asynchronous self-paced formats powered by our premium Learning Management System (LMS).",
  },
  {
    question: "How do you measure and report program ROI?",
    answer:
      "We track multiple layers of metrics, including skill-baseline assessments, project completion velocities, actual workflow speedups, and final capstone project outcomes. We provide monthly business review (MBR) dashboards to your HR and leadership teams outlining capabilities unlocked and performance gains.",
  },
  {
    question: "Is there post-program support or mentoring available?",
    answer:
      "Yes, all graduates of our enterprise programs receive 6 months of post-program mentoring, access to office hours with industry instructors, and placement in the global Accredian alumni network for continued career growth.",
  },
  {
    question: "Can we integrate Accredian with our existing corporate LMS?",
    answer:
      "Yes! Our system supports standard SCORM, xAPI (Tin Can), and LTI protocols, allowing seamless integration with leading corporate platforms like SuccessFactors, Workday, Moodle, and Degreed.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-slate-600 font-semibold">
            Everything You Need to Know About Our Enterprise Programs
          </p>
          <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        {/* FAQ Accordions Stack */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer transition-colors hover:bg-slate-50/50"
                >
                  <span className="text-base sm:text-lg font-bold text-slate-900 pr-4 select-none">
                    {faq.question}
                  </span>
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-primary text-white" : "text-slate-500"
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100 border-t border-slate-100" : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  <div className="p-6 text-slate-600 font-semibold text-sm sm:text-base leading-relaxed bg-slate-50/30">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
