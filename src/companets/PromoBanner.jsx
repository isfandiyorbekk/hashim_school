import React from "react";
import { Link } from "react-router-dom";

function PromoBanner() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-3 py-5 sm:px-5 sm:py-8">
      <div className="relative flex min-h-[155px] w-full items-center overflow-hidden rounded-[22px] bg-gradient-to-r from-[#103DBB] via-[#1260E8] to-[#0878F5] px-5 py-6 shadow-lg shadow-blue-900/15 sm:min-h-[180px] sm:rounded-[26px] sm:px-9 lg:px-12">
        {/* Background decorations */}
        <div className="absolute -right-10 -top-28 h-64 w-64 rounded-full bg-blue-400/30 blur-2xl" />
        <div className="absolute right-[25%] top-[-80px] h-52 w-52 rounded-full bg-cyan-300/20 blur-2xl" />

        <div className="absolute right-[35%] top-0 h-full w-px rotate-[25deg] bg-white/10" />

        {/* Left content */}
        <div className="relative z-10 w-[65%] sm:w-[60%]">
          <h2 className="max-w-[420px] text-[22px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[28px] lg:text-[34px]">
            Hashim School bilan
            <span className="block">imkoniyatlar çeksiz!</span>
          </h2>

          <p className="mt-2 max-w-[340px] text-[10px] font-medium leading-5 text-blue-100 sm:text-xs">
            Yangi imkoniyatlar, yangi imkoniyatlar siz uçun!
          </p>

          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-bold text-[#175DE5] shadow-md transition hover:-translate-y-1 hover:bg-blue-50 sm:px-6 sm:py-3 sm:text-xs"
          >
            Aloqa
            <span className="text-base">→</span>
          </Link>
        </div>

        {/* Right illustration */}
        <div className="absolute right-3 top-1/2 flex h-full w-[43%] -translate-y-1/2 items-center justify-center sm:right-8 sm:w-[40%]">
          {/* Megaphone */}
          <div className="relative z-10 -rotate-[18deg] drop-shadow-[0_10px_12px_rgba(0,0,0,0.2)]">
            <svg
              viewBox="0 0 180 150"
              className="w-[125px] sm:w-[165px] lg:w-[190px]"
              fill="none"
            >
              <path
                d="M30 48 L128 15 Q140 12 142 27 L142 105 Q140 119 128 115 L30 84 Z"
                fill="#F4F8FF"
                stroke="#C9DFFF"
                strokeWidth="3"
              />
              <path
                d="M30 48 L30 84 Q12 83 12 66 Q12 49 30 48Z"
                fill="#B7D4FF"
              />
              <path
                d="M43 85 L55 119 Q58 129 69 126 L78 123 L62 91"
                fill="#E5EEFF"
                stroke="#B8D2FF"
                strokeWidth="3"
              />
              <path
                d="M128 15 Q140 12 142 27 L142 105 Q140 119 128 115Z"
                fill="#DCEBFF"
              />
              <path d="M143 43 L162 35 L162 97 L143 88" fill="#8EBBFF" />
              <path
                d="M7 25 L-1 12 M2 68 L-12 68 M8 108 L-1 121"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M30 48 L128 15"
                stroke="white"
                strokeWidth="3"
                opacity=".7"
              />
            </svg>
          </div>

          {/* Chat bubble */}
          <div className="absolute right-[0%] top-[12%] flex h-10 w-12 items-center justify-center rounded-xl bg-white/90 shadow-lg sm:h-12 sm:w-14">
            <span className="text-xl text-blue-600">•••</span>
            <div className="absolute -bottom-1 left-3 h-3 w-3 rotate-45 bg-white/90" />
          </div>

          {/* Telegram icon */}
          <div className="absolute bottom-[9%] right-[4%] rotate-[15deg] text-3xl text-white drop-shadow-lg sm:text-4xl">
            ➤
          </div>

          {/* Decorative dots */}
          <div className="absolute left-[10%] top-[10%] h-2 w-2 rounded-full bg-white/80" />
          <div className="absolute bottom-[12%] left-[15%] h-3 w-3 rounded-full bg-cyan-200/80" />
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
