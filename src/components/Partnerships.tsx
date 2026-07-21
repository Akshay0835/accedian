"use client";

const logoItems = [
  {
    name: "Reliance",
    render: (
      <svg viewBox="0 0 200 60" className="h-10 w-auto max-w-[140px] opacity-60 hover:opacity-100 transition-opacity">
        <circle cx="30" cy="30" r="16" fill="#C5A059" />
        <circle cx="30" cy="30" r="10" fill="#ffffff" />
        <path d="M28 22l2-4 2 4z" fill="#C5A059" />
        <text x="56" y="32" fontFamily="sans-serif" fontWeight="bold" fontSize="20" fill="#1e293b">Reliance</text>
        <text x="56" y="44" fontFamily="sans-serif" fontSize="8" fill="#64748b" letterSpacing="0.5">Industries Limited</text>
      </svg>
    ),
  },
  {
    name: "HCL",
    render: (
      <svg viewBox="0 0 120 50" className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity">
        <text x="0" y="38" fontFamily="sans-serif" fontWeight="900" fontStyle="italic" fontSize="38" fill="#0056B3" letterSpacing="-1">HCL</text>
      </svg>
    ),
  },
  {
    name: "IBM",
    render: (
      <svg viewBox="0 0 120 50" className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity">
        <g fill="#006699">
          <rect x="5" y="5" width="30" height="4" />
          <rect x="5" y="11" width="30" height="4" />
          <rect x="5" y="17" width="30" height="4" />
          <rect x="5" y="23" width="30" height="4" />
          <rect x="5" y="29" width="30" height="4" />
          <rect x="5" y="35" width="30" height="4" />
          <rect x="5" y="41" width="30" height="4" />
          
          <rect x="45" y="5" width="30" height="4" />
          <rect x="45" y="11" width="30" height="4" />
          <rect x="45" y="17" width="30" height="4" />
          <rect x="45" y="23" width="30" height="4" />
          <rect x="45" y="29" width="30" height="4" />
          <rect x="45" y="35" width="30" height="4" />
          <rect x="45" y="41" width="30" height="4" />

          <rect x="85" y="5" width="30" height="4" />
          <rect x="85" y="11" width="30" height="4" />
          <rect x="85" y="17" width="30" height="4" />
          <rect x="85" y="23" width="30" height="4" />
          <rect x="85" y="29" width="30" height="4" />
          <rect x="85" y="35" width="30" height="4" />
          <rect x="85" y="41" width="30" height="4" />
        </g>
        <rect x="15" y="9" width="10" height="32" fill="#ffffff" />
        <rect x="52" y="9" width="16" height="12" fill="#ffffff" />
        <rect x="52" y="27" width="16" height="14" fill="#ffffff" />
        <path d="M 95 9 L 105 9 L 105 41 L 95 41 Z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    name: "CRIF",
    render: (
      <svg viewBox="0 0 120 50" className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity">
        <path d="M5 25 c0-10, 20-15, 30-5 s20 10, 30-5" fill="none" stroke="#E05B20" strokeWidth="4" strokeLinecap="round" />
        <text x="5" y="38" fontFamily="sans-serif" fontWeight="bold" fontSize="30" fill="#00356B" fontStyle="italic">CRIF</text>
      </svg>
    ),
  },
  {
    name: "ADP",
    render: (
      <svg viewBox="0 0 120 50" className="h-9 w-auto opacity-60 hover:opacity-100 transition-opacity">
        <text x="0" y="38" fontFamily="sans-serif" fontWeight="900" fontSize="42" fill="#D32F2F" letterSpacing="-2">ADP</text>
      </svg>
    ),
  },
  {
    name: "Bayer",
    render: (
      <svg viewBox="0 0 120 50" className="h-10 w-auto opacity-60 hover:opacity-100 transition-opacity">
        <circle cx="25" cy="25" r="22" fill="none" stroke="#00BCFF" strokeWidth="4" />
        <text x="21" y="21" fontFamily="sans-serif" fontWeight="bold" fontSize="10" fill="#00BCFF" textAnchor="middle">B</text>
        <text x="21" y="35" fontFamily="sans-serif" fontWeight="bold" fontSize="10" fill="#00BCFF" textAnchor="middle">A</text>
        <text x="9" y="28" fontFamily="sans-serif" fontWeight="bold" fontSize="10" fill="#00BCFF" textAnchor="middle">Y</text>
        <text x="33" y="28" fontFamily="sans-serif" fontWeight="bold" fontSize="10" fill="#00BCFF" textAnchor="middle">E</text>
        <text x="21" y="28" fontFamily="sans-serif" fontWeight="bold" fontSize="10" fill="#00BCFF" textAnchor="middle">R</text>
        <text x="56" y="29" fontFamily="sans-serif" fontWeight="bold" fontSize="22" fill="#008037">BAYER</text>
      </svg>
    ),
  },
];

export default function Partnerships() {
  return (
    <section id="clients" className="py-16 bg-white border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center space-y-3">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Our Proven <span className="text-primary">Partnerships</span>
        </h2>
        <p className="text-base text-slate-600 font-semibold">
          Successful Collaborations With the Industry&apos;s Best
        </p>
        <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
      </div>

      {/* Infinite scrolling marquee wrapper */}
      <div className="relative w-full overflow-hidden">
        {/* Soft shadow/fade overlay left & right */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee gap-16 md:gap-24 items-center">
          {/* List 1 */}
          {logoItems.map((item, idx) => (
            <div key={`logo-1-${idx}`} className="flex-shrink-0 flex items-center justify-center p-2">
              {item.render}
            </div>
          ))}
          {/* List 2 (Duplicate for infinite seamless transition) */}
          {logoItems.map((item, idx) => (
            <div key={`logo-2-${idx}`} className="flex-shrink-0 flex items-center justify-center p-2">
              {item.render}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
