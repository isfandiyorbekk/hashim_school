import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CategoriesSection from "../companets/CategoriesSection";
import PromoBanner from "../companets/PromoBanner";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const popularSearches = [
    "Öquv markaz",
    "3D printer",
    "Robototexnika",
    "Kompyuter",
  ];

  return (
    <main className="w-full min-w-0 overflow-hidden bg-[#F5F7FC] px-3 pb-8 pt-3 sm:px-5 sm:pt-5">
      <section className="relative mx-auto w-full max-w-[1400px] min-w-0 overflow-hidden rounded-[24px] border border-white bg-gradient-to-br from-[#F8FAFF] via-[#F0F5FF] to-[#E7EFFF] shadow-sm sm:rounded-[30px]">
        {/* Background */}
        <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-blue-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-[30%] h-[350px] w-[350px] rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative grid w-full min-w-0 items-center lg:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT CONTENT */}
          <div className="relative z-10 w-full min-w-0 px-5 pb-5 pt-9 sm:px-9 sm:pt-12 lg:px-12 lg:py-12">
            {/* Badge */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-2 shadow-sm">
              <span className="shrink-0 text-sm">🔥</span>
              <span className="text-[10px] font-bold text-blue-700 sm:text-xs">
                Eng yaxşi tanlov — Brand’da!
              </span>
            </div>

            {/* Heading */}
            <h1 className="w-full break-words text-[30px] font-extrabold leading-[1.15] tracking-[-1px] text-[#101A45] min-[400px]:text-[34px] sm:text-[46px] lg:text-[50px] xl:text-[56px]">
              Farğonada barça
              <span className="block text-[#1760E9]">e’lonlar bir joyda!</span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-[430px] text-[12px] font-medium leading-[1.8] text-[#59647D] sm:text-[15px]">
              Öqiş, texnika, xizmat va mahsulotlar —
              <br className="hidden sm:block" />
              endi yanada qulay va tez!
            </p>

            {/* Popular searches */}
            <div className="mt-5 flex w-full max-w-[600px] flex-wrap items-center gap-2">
              <span className="mr-1 text-[10px] font-bold text-[#263451] sm:text-[11px]">
                🔥 Maşhur sörovlar:
              </span>

              {popularSearches.map((item) => (
                <button
                  key={item}
                  onClick={() => searchPopular(item)}
                  className="shrink-0 rounded-full border border-[#E0E8F7] bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-[#56627A] transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative mx-auto flex aspect-square w-full min-w-0 max-w-[390px] items-center justify-center overflow-hidden lg:aspect-auto lg:min-h-[470px] lg:max-w-none">
            {/* Blue circle */}
            <div className="absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#4388FF] via-[#1760E9] to-[#0839B5] shadow-[0_20px_60px_rgba(23,96,233,0.25)]" />

            {/* Brand logo */}
            <div className="relative z-10 flex h-[115px] w-[115px] items-center justify-center rounded-[30px] border border-white/30 bg-white/15 shadow-2xl backdrop-blur-md sm:h-[160px] sm:w-[160px] lg:h-[190px] lg:w-[190px]">
              <div className="flex h-[78px] w-[78px] items-center justify-center rounded-[23px] bg-white shadow-xl sm:h-[110px] sm:w-[110px] lg:h-[130px] lg:w-[130px]">
                <span className="text-[58px] font-black text-[#1760E9] sm:text-[80px] lg:text-[95px]">
                  B
                </span>
              </div>

              <div className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD65A] text-xl shadow-lg">
                ✦
              </div>
            </div>

            {/* Category 1 */}
            <div className="absolute left-2 top-[12%] z-20 flex w-[145px] items-center gap-2 rounded-xl border border-white bg-white p-2 shadow-lg sm:left-3 sm:w-[190px] sm:gap-3 sm:p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl sm:h-11 sm:w-11 sm:text-2xl">
                🎓
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-[10px] font-extrabold text-[#172447] sm:text-xs">
                  Öquv markazlar
                </h3>
                <p className="mt-1 truncate text-[8px] text-slate-400 sm:text-[10px]">
                  Bilim va ta'lim
                </p>
              </div>
            </div>

            {/* Category 2 */}
            <div className="absolute right-2 top-[42%] z-20 flex w-[140px] items-center gap-2 rounded-xl border border-white bg-white p-2 shadow-lg sm:right-3 sm:w-[190px] sm:gap-3 sm:p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl sm:h-11 sm:w-11 sm:text-2xl">
                💻
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-[10px] font-extrabold text-[#172447] sm:text-xs">
                  Texnologiya
                </h3>
                <p className="mt-1 truncate text-[8px] text-slate-400 sm:text-[10px]">
                  Kompyuter va texnika
                </p>
              </div>
            </div>

            {/* Category 3 */}
            <div className="absolute bottom-[12%] left-2 z-20 flex w-[140px] items-center gap-2 rounded-xl border border-white bg-white p-2 shadow-lg sm:left-3 sm:w-[190px] sm:gap-3 sm:p-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl sm:h-11 sm:w-11 sm:text-2xl">
                🖨️
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-[10px] font-extrabold text-[#172447] sm:text-xs">
                  3D printer
                </h3>
                <p className="mt-1 truncate text-[8px] text-slate-400 sm:text-[10px]">
                  Zamonaviy xizmatlar
                </p>
              </div>
            </div>

            {/* Bottom label */}
            <div className="absolute bottom-[2%] right-2 z-20 flex items-center gap-1.5 rounded-full border border-white bg-white px-2.5 py-1.5 shadow-lg sm:bottom-3 sm:right-3">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-[8px] font-bold text-slate-600 sm:text-[10px]">
                Hammasi bir platformada
              </span>
            </div>
          </div>
        </div>
      </section>
      <CategoriesSection />
      <PromoBanner />
    </main>
  );
}

export default Home;
