import React from "react";
import { Link } from "react-router-dom";
import ScrollToTop from "../companets/ScrollToTop";

const websiteTypes = [
  {
    icon: "🚀",
    title: "Landing Page",
    description:
      "Mahsulot yoki xizmatingizni taniştiriş va mijozlarni jalb qiliş uçun bir sahifali sayt.",
    price: "Hamyonbop narxda",
  },
  {
    icon: "🏢",
    title: "Korporativ sayt",
    description:
      "Kompaniyangiz, xizmatlaringiz va jamoangiz haqida töliq ma’lumot beruvçi sayt.",
    price: "Hamyonbop narxda",
  },
  {
    icon: "🛒",
    title: "Internet-dökon",
    description:
      "Mahsulotlaringizni internet orqali namoyiş qiliş va sotiş uçun qulay platforma.",
    price: "Hamyonbop narxda",
  },
  {
    icon: "🎓",
    title: "Öquv markazi sayti",
    description:
      "Kurslar, ustozlar, dars jadvali va öquvçilar uçun maxsus sahifalar.",
    price: "Hamyonbop narxda",
  },
  {
    icon: "💼",
    title: "Portfolio sayti",
    description:
      "Öz işlaringiz, tajribangiz va xizmatlaringizni professional namoyiş qiling.",
    price: "Hamyonbop narxda",
  },
  {
    icon: "⚙️",
    title: "Maxsus web-platforma",
    description:
      "Biznesingiz ehtiyojiga mos, individual funksiyalarga ega web-platformalar.",
    price: "Kelişilgan narxda",
  },
];

const advantages = [
  {
    icon: "💰",
    title: "Hamyonbop narxlar",
    description: "Har qanday byudjetga mos yeçimlarni taklif qilamiz.",
  },
  {
    icon: "📱",
    title: "Responsive dizayn",
    description: "Saytingiz telefon, planşet va kompyuterlarda işlaydi.",
  },
  {
    icon: "🎨",
    title: "Zamonaviy dizayn",
    description: "Brendingizga mos, çiroyli va qulay interfeys yaratamiz.",
  },
  {
    icon: "⚡",
    title: "Tezkor işlaş",
    description: "Saytingiz tez va qulay işlaşi uçun e’tibor beramiz.",
  },
];

const steps = [
  {
    number: "01",
    title: "Murojaat qilasiz",
    description: "Biz bilan boğlanib, qanday sayt kerakligini tuşuntirasiz.",
  },
  {
    number: "02",
    title: "Reja va dizayn",
    description: "Sizning talablaringiz asosida sayt dizaynini tayyorlaymiz.",
  },
  {
    number: "03",
    title: "Dasturlaş",
    description: "Tasdiqlangan dizayn asosida saytni işlab çiqamiz.",
  },
  {
    number: "04",
    title: "Sayt tayyor!",
    description: "Tekşirilgan va tayyor saytni sizga topşiramiz.",
  },
];

function WebsiteCreation() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">
      <ScrollToTop />
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1250px] items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Veb-sayt yaratiş xizmati
            </div>

            <h1 className="max-w-[650px] text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Ğoyangizni <span className="text-blue-600">zamonaviy saytga</span>{" "}
              aylantiramiz!
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Biznesingiz yoki loyihangiz uçun professional veb-saytlar
              yaratamiz. Sifatli xizmat, zamonaviy dizayn va hamyonbop narxlar —
              barçasi bir joyda.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#order"
                className="rounded-xl bg-blue-600 px-7 py-4 text-center font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Buyurtma beriş →
              </a>

              <a
                href="#services"
                className="rounded-xl border border-slate-200 bg-white px-7 py-4 text-center font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                Xizmatlarimiz
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm font-medium text-slate-600">
              <span>✓ Hamyonbop narxlar</span>
              <span>✓ Responsive saytlar</span>
              <span>✓ Zamonaviy dizayn</span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute inset-8 rounded-full bg-blue-200/50 blur-3xl" />

            <div className="relative rounded-[30px] border border-blue-100 bg-white p-3 shadow-2xl shadow-blue-900/10 sm:p-5">
              <div className="flex items-center gap-2 border-b border-slate-100 px-2 pb-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />

                <div className="ml-3 flex-1 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-400">
                  www.yourwebsite.uz
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white sm:p-9">
                <div className="flex items-center justify-between">
                  <div className="text-xl font-black">Brand.</div>
                  <div className="flex gap-2">
                    <span className="h-2 w-2 rounded-full bg-white/50" />
                    <span className="h-2 w-2 rounded-full bg-white/50" />
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </div>
                </div>

                <div className="mt-12 max-w-xs">
                  <div className="text-3xl font-black leading-tight sm:text-4xl">
                    Biznesingiz uçun yangi imkoniyatlar
                  </div>
                  <div className="mt-4 h-2 w-32 rounded-full bg-white/30" />
                  <div className="mt-2 h-2 w-24 rounded-full bg-white/20" />

                  <div className="mt-7 inline-block rounded-lg bg-white px-5 py-3 text-sm font-bold text-blue-700">
                    Batafsil
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-3">
                  <div className="h-16 rounded-xl bg-white/15" />
                  <div className="h-16 rounded-xl bg-white/25" />
                  <div className="h-16 rounded-xl bg-white/15" />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="h-12 rounded-xl bg-blue-50" />
                <div className="h-12 rounded-xl bg-indigo-50" />
                <div className="h-12 rounded-xl bg-sky-50" />
              </div>
            </div>

            <div className="absolute -left-3 top-20 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:-left-10">
              <div className="text-2xl">💻</div>
              <p className="mt-1 text-xs font-bold text-slate-700">
                Zamonaviy sayt
              </p>
            </div>

            <div className="absolute -right-2 bottom-12 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:-right-8">
              <div className="text-2xl">📱</div>
              <p className="mt-1 text-xs font-bold text-slate-700">
                Mobil versiya
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="mx-auto max-w-[1250px] px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-bold text-blue-600">BIZNING XIZMATLAR</span>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Qanday saytlar yaratamiz?
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Oddiy sahifalardan tortib murakkab web-platformalargaça — sizga
            kerakli yeçimni işlab çiqamiz.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {websiteTypes.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition group-hover:bg-blue-600">
                <span className="transition group-hover:scale-110">
                  {item.icon}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-extrabold">{item.title}</h3>

              <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-500">
                {item.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-5">
                <span className="text-sm font-bold text-blue-600">
                  {item.price}
                </span>
                <a
                  href="#order"
                  className="text-sm font-bold text-slate-700 transition hover:text-blue-600"
                >
                  Buyurtma →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-[1250px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-bold text-blue-600">NEGA AYNAN BIZ?</span>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Siz uçun qulay imkoniyatlar
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl border border-slate-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl">{item.icon}</div>
                <h3 className="mt-5 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-[1250px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-bold text-blue-600">IŞ JARAYONI</span>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Saytingiz qanday yaratiladi?
          </h2>
          <p className="mt-4 text-slate-500">
            Buyurtmadan tayyor saytga qadar barça bosqichlar aniq va tuşunarli.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-5xl font-black text-blue-100">
                {step.number}
              </div>
              <h3 className="mt-4 text-xl font-extrabold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {step.description}
              </p>
              {index !== steps.length - 1 && (
                <div className="absolute right-0 top-7 hidden text-2xl text-blue-300 lg:block">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

          <div className="relative">
            <h2 className="text-3xl font-black sm:text-4xl lg:text-5xl">
              Ğoyangiz bormi? Keling, uni amalga oşiramiz!
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Biz bilan boğlaning. Loyihangizni muhokama qilamiz va sizga mos
              hamyonbop taklif tayyorlaymiz.
            </p>
            <a
              href="#order"
              className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Buyurtma beriş →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default WebsiteCreation;
