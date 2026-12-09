import React from "react";
import { Link, useNavigate } from "react-router-dom";

const categories = [
  {
    title: "Robotlar dökoni",
    subtitle: "Zamonaviy robotlar va qurilmalar",
    icon: "🤖",
    search: "dokon",
    bg: "from-blue-100 to-indigo-50",
  },
  {
    title: "Muhandislik öquv markazi",
    subtitle: "Muhandislik sari ilk qadam",
    icon: "🎓",
    search: "öquv_markazi",
    bg: "from-cyan-100 to-blue-50",
  },
  {
    title: "3D printerda çop etiş",
    subtitle: "Ğoyalaringizni haqiqatga aylantiring",
    icon: "🖨️",
    search: "printer",
    bg: "from-indigo-100 to-blue-50",
  },
  {
    title: "Loyihalar tayyorlab beriş",
    subtitle: "Loyihalaringizni amalga oşiramiz",
    icon: "📐",
    search: "loyiha",
    bg: "from-sky-100 to-indigo-50",
  },
  {
    title: "Veb-sayt yaratiş",
    subtitle: "Biznesingiz uçun zamonaviy saytlar",
    icon: "💻",
    search: "website",
    bg: "from-blue-100 to-cyan-50",
  },
];

function CategoriesSection() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-3 py-7 sm:px-5 sm:py-10">
      <div className="mb-5">
        <h2 className="text-xl font-extrabold text-[#101A45] sm:text-2xl">
          Ommabop yönalişlar
        </h2>

        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Özingizga kerakli xizmat va mahsulotni tanlang
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {categories.map((item) => (
          <Link
            key={item.title}
            to={item.search}
            className={`group relative flex min-h-[135px] min-w-0 items-center justify-between overflow-hidden rounded-2xl border border-[#E4EAF8] bg-gradient-to-br ${item.bg} p-3 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[155px] sm:rounded-[20px] sm:p-4`}
          >
            <div className="relative z-10 flex h-full min-w-0 flex-1 flex-col items-start justify-between">
              <div>
                <h3 className="max-w-[125px] text-[12px] font-extrabold leading-4 text-[#15234A] sm:max-w-[145px] sm:text-[15px] sm:leading-5">
                  {item.title}
                </h3>

                <p className="mt-1 max-w-[125px] text-[9px] font-medium leading-4 text-slate-500 sm:max-w-[145px] sm:text-[11px]">
                  {item.subtitle}
                </p>
              </div>

              <span className="mt-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-600 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white">
                →
              </span>
            </div>

            <div className="relative flex h-full w-[55px] shrink-0 items-center justify-center sm:w-[85px]">
              <div className="absolute h-14 w-14 rounded-full bg-white/50 blur-xl sm:h-24 sm:w-24" />

              <span className="relative z-10 text-[38px] drop-shadow-md transition duration-300 group-hover:scale-110 sm:text-[58px]">
                {item.icon}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategoriesSection;
