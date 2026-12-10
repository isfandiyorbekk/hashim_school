import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    title: "Robotlar dökoni",
    subtitle: "Zamonaviy robotlar va qurilmalar",
    description:
      "Robototexnika olamiga qadam qöying! Turli xil robotlar, elektron qurilmalar va zamonaviy texnologiyalar bilan tanişing.",
    icon: "🤖",
    bg: "from-blue-100 via-indigo-50 to-white",
    color: "bg-blue-600",
    features: ["Zamonaviy robotlar", "Elektron qurilmalar", "Robototexnika"],
  },
  {
    id: 2,
    title: "Muhandislik öquv markazi",
    subtitle: "Muhandislik sari ilk qadam",
    description:
      "Muhandislik va texnologiya sohasidagi bilimlaringizni rivojlantiring. Yangi könikmalar va amaliy tajribaga ega böling.",
    icon: "🎓",
    bg: "from-cyan-100 via-blue-50 to-white",
    color: "bg-cyan-600",
    features: ["Amaliy maşğulotlar", "Zamonaviy bilimlar", "Yangi könikmalar"],
  },
  {
    id: 3,
    title: "3D printerda çop etiş",
    subtitle: "Ğoyalaringizni haqiqatga aylantiring",
    description:
      "Özingiz xohlagan model yoki buyumni 3D printer yordamida tayyorlatişingiz mumkin. Ğoyangizni real mahsulotga aylantiramiz.",
    icon: "🖨️",
    bg: "from-indigo-100 via-blue-50 to-white",
    color: "bg-indigo-600",
    features: ["3D modellar", "Maxsus buyurtmalar", "Turli şakllar"],
  },
  {
    id: 4,
    title: "Loyihalar tayyorlab beriş",
    subtitle: "Loyihalaringizni amalga oşiramiz",
    description:
      "Turli ğoyalar va texnik loyihalarni işlab çiqişda yordam beramiz. Sizning talablaringiz asosida individual yeçimlar tayyorlaymiz.",
    icon: "📐",
    bg: "from-sky-100 via-indigo-50 to-white",
    color: "bg-sky-600",
    features: ["Individual loyihalar", "Texnik yeçimlar", "Loyiha işlab çiqiş"],
  },
  {
    id: 5,
    title: "Veb-sayt yaratiş",
    subtitle: "Biznesingiz uçun zamonaviy saytlar",
    description:
      "Biznesingiz, dökoningiz yoki loyihangiz uçun zamonaviy veb-saytlar yaratamiz. Har qanday turdagi saytlarni hamyonbop narxlarda işlab çiqamiz.",
    icon: "💻",
    bg: "from-blue-100 via-cyan-50 to-white",
    color: "bg-blue-700",
    features: ["Landing page", "Internet-dökon", "Korporativ sayt"],
    link: "/website-creation",
  },
];

function Categories() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F8FAFF]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0D3FAE] via-[#155BE0] to-[#0878F5]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[50px] border-white/10" />

        <div className="relative mx-auto max-w-[1250px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Hashim School xizmatlari
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Barça xizmatlar <br className="hidden sm:block" />
              <span className="text-blue-200">bir joyda!</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-lg sm:leading-8">
              Siz izlayotgan mahsulot, ta’lim yoki xizmatni bizdan topişingiz
              mumkin. Özingizga kerakli yönalişni tanlang va imkoniyatlardan
              foydalaning.
            </p>

            <a
              href="#all-categories"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-700 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Kategoriyalarni köriş
              <span>↓</span>
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {categories.map((item) => (
              <a
                key={item.id}
                href={`#category-${item.id}`}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-blue-700 sm:text-sm"
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY LIST */}
      <section
        id="all-categories"
        className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Bizning yönalişlar
            </span>

            <h2 className="mt-2 text-3xl font-black text-[#101A45] sm:text-4xl">
              Barça kategoriyalar
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Özingizga kerakli yönalişni tanlang. Biz sizga eng yaxşi
              yeçimlarni taklif qilamiz.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-3 text-sm font-bold text-blue-700 shadow-sm">
            <span className="text-lg">✦</span>
            {categories.length} ta yönaliş
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((item) => (
            <article
              id={`category-${item.id}`}
              key={item.id}
              className={`group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border border-blue-100 bg-gradient-to-br ${item.bg} p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8`}
            >
              {/* Decorative circle */}
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/50 transition duration-500 group-hover:scale-125" />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm sm:h-20 sm:w-20 sm:text-5xl">
                    {item.icon}
                  </div>

                  <span className="rounded-full border border-white/70 bg-white/70 px-3 py-2 text-xs font-bold text-blue-700">
                    0{item.id}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-black text-[#15234A] sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm font-bold text-blue-600">
                  {item.subtitle}
                </p>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-lg border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-600"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-8 flex items-center justify-between border-t border-blue-200/50 pt-5">
                <span className="text-sm font-bold text-slate-500">
                  Batafsil ma’lumot
                </span>

                <Link
                  to={
                    item.link ||
                    `/categories?search=${encodeURIComponent(item.title)}`
                  }
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color} text-xl font-bold text-white shadow-lg transition hover:scale-110`}
                  aria-label={`${item.title} haqida batafsil`}
                >
                  →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full border-[35px] border-white/10" />

          <div className="relative">
            <h2 className="text-3xl font-black sm:text-4xl">
              Kerakli xizmatni topa olmadingizmi?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
              Biz bilan boğlaning. Sizning talablaringizga mos individual yeçim
              topişga yordam beramiz.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Biz bilan boğlaniş →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Categories;
