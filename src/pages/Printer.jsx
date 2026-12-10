import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "🧩",
    title: "Turli buyumlar",
    description:
      "Kundalik hayotda kerak böladiğan turli buyum va aksessuarlarni tayyorlaş.",
  },
  {
    icon: "⚙️",
    title: "Texnik detallar",
    description:
      "Turli loyihalar va qurilmalar uçun kerakli detallarni çop etiş.",
  },
  {
    icon: "🏛️",
    title: "Arxitektura maketlari",
    description:
      "Binolar, inshootlar va arxitektura loyihalari uçun maketlar tayyorlaş.",
  },
  {
    icon: "🎨",
    title: "Individual modellar",
    description:
      "Özingizning ğoyangiz va dizayningiz asosida maxsus modellar yaratiş.",
  },
  {
    icon: "🔬",
    title: "Öquv loyihalari",
    description:
      "Talim, tajriba va namoyiş loyihalari uçun turli modellar tayyorlaş.",
  },
  {
    icon: "🛠️",
    title: "Maxsus buyurtmalar",
    description:
      "Sizning talablaringiz asosida individual buyum va şakllarni tayyorlaş.",
  },
];

const steps = [
  {
    number: "01",
    title: "Ğoyangizni yuboring",
    description:
      "Bizga qanday buyum kerakligini tuşuntiring yoki modelni yuboring.",
  },
  {
    number: "02",
    title: "Modelni tekşiramiz",
    description:
      "Ölçam va modelni körib çiqib, çop etiş imkoniyatini baholaymiz.",
  },
  {
    number: "03",
    title: "Narxni kelişamiz",
    description: "Buyumning hajmi va murakkabligiga qarab narx belgilanadi.",
  },
  {
    number: "04",
    title: "Çop etib beramiz",
    description: "Kelişilgan buyumni tayyorlab, sizga topşiramiz.",
  },
];

function Printer() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#081A38] via-[#103D83] to-[#0875E8]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[45px] border-white/10" />
        <div className="absolute -bottom-40 -left-28 h-96 w-96 rounded-full border-[50px] border-cyan-300/10" />

        <div className="relative mx-auto grid max-w-[1250px] items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/10 px-4 py-2 text-sm font-bold text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              3D PRINT XIZMATI
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Ğoyangizni <span className="text-cyan-300">haqiqiy buyumga</span>{" "}
              aylantiramiz!
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-blue-100 sm:text-lg">
              Siz xohlagan turli buyumlar, texnik detallar, maketlar va
              individual modellarni 3D printer yordamida tayyorlaymiz.
              Ğoyangizni bizga yuboring!
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#order"
                className="rounded-xl bg-cyan-400 px-7 py-4 text-center font-extrabold text-[#081A38] shadow-lg transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Buyurtma beriş →
              </a>

              <a
                href="#services"
                className="rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-center font-bold text-white transition hover:bg-white hover:text-blue-800"
              >
                Xizmatlarimiz
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold text-blue-100">
              <span>✓ Individual buyurtmalar</span>
              <span>✓ Turli modellar</span>
              <span>✓ Zamonaviy texnologiya</span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute inset-8 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative rounded-[32px] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[3px] text-cyan-300">
                    Hashim School
                  </p>
                  <h2 className="mt-2 text-3xl font-black text-white">
                    3D PRINT
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-cyan-300 text-3xl">
                  🖨️
                </div>
              </div>

              <div className="mt-10 flex h-56 items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5">
                <div className="relative flex h-40 w-40 items-center justify-center">
                  <div className="absolute h-32 w-32 rotate-45 rounded-3xl border-2 border-cyan-300/70" />
                  <div className="absolute h-24 w-24 rotate-45 rounded-2xl border-2 border-white/60" />
                  <span className="relative text-7xl drop-shadow-2xl">🧊</span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 p-5">
                <p className="text-xs font-bold tracking-wider text-blue-950">
                  PRINTER IMKONIYATI
                </p>
                <p className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  220 × 220 × 220
                </p>
                <p className="mt-1 text-sm font-semibold text-blue-950">
                  sm gaça
                </p>
              </div>
            </div>

            <div className="absolute -left-3 top-24 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
              <span className="text-3xl">⚙️</span>
              <p className="mt-1 text-xs font-extrabold text-slate-800">
                Texnik detallar
              </p>
            </div>

            <div className="absolute -right-2 bottom-20 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
              <span className="text-3xl">🎨</span>
              <p className="mt-1 text-xs font-extrabold text-slate-800">
                Maxsus modellar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
            3D PRINT TEXNOLOGIYASI
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
            Siz tasavvur qilasiz, biz çop etamiz!
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">
            3D printer yordamida raqamli modellarni haqiqiy buyumlarga
            aylantiriş mumkin. Oddiy şakllardan tortib murakkab texnik
            detallargaça — loyihangizni körib çiqamiz va mos yeçim taklif
            qilamiz.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="bg-[#F6F9FF] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-10 text-center">
            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
              BIZ NIMALARNI ÇOP ETAMIZ?
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
              Imkoniyatlarimiz
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Turli yönalişlardagi buyum va modellarni tayyorlaş böyiça
              buyurtmalarni qabul qilamiz.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => (
              <div
                key={item.title}
                className="group rounded-[26px] border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl transition group-hover:bg-blue-600">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-xl font-black text-[#15234A]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <a
                  href="#order"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-blue-600 transition group-hover:gap-4"
                >
                  Buyurtma beriş <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINTER SIZE */}
      <section className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[30px] border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-7 sm:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
                PRINTER ÖLÇAMI
              </span>

              <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
                Katta va kiçik modellar uçun
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
                Printerimizning hozirgi çop etiş maydoni quyidagi ölçamlarda.
                Buyurtma berişdan oldin modelingiz ölçamini biz bilan kelişib
                oling.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-700 p-8 text-center text-white shadow-xl">
              <div className="text-5xl">🖨️</div>

              <p className="mt-6 text-sm font-bold tracking-wider text-blue-200">
                ÇOP ETİŞ MAYDONI
              </p>

              <div className="mt-3 text-3xl font-black sm:text-4xl">
                220 × 220 × 220
              </div>

              <p className="mt-2 text-lg font-bold text-cyan-300">sm gaça</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#F8FAFF] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
              IŞ JARAYONI
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
              Buyurtma qanday bajariladi?
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number}>
                <div className="text-5xl font-black text-blue-100">
                  {step.number}
                </div>

                <h3 className="mt-4 text-xl font-black text-[#15234A]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER CTA */}
      <section id="order" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />

          <div className="relative">
            <span className="text-sm font-bold tracking-widest text-cyan-300">
              SIZNING ĞOYANGIZ — BIZNING IŞIMIZ
            </span>

            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black sm:text-4xl lg:text-5xl">
              Özingiz xohlagan buyumni tayyorlatmoqçimisiz?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100 sm:text-base">
              Modelingizni yoki ğoyangizni yuboring. Biz bilan boğlaning va
              buyurtmangizni muhokama qilamiz.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-extrabold text-blue-700 transition hover:-translate-y-1 hover:bg-cyan-50"
            >
              Biz bilan boğlaniş →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Printer;
