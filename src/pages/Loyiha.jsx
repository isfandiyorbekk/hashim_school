import React from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    icon: "🤖",
    title: "Robotlar yasaş",
    subtitle: "Ğoyalaringizni harakatga keltiring",
    description:
      "Turli vazifalarni bajaradigan robotlar yaratiş, mexanik qismlarni yiğış va ularni dasturlaş.",
    tags: ["Robototexnika", "LEGO", "Arduino"],
    color: "from-blue-100 to-indigo-50",
  },
  {
    id: 2,
    icon: "⚡",
    title: "Aqlli qurilmalar",
    subtitle: "Smart texnologiyalar",
    description:
      "Sensorlar va elektron komponentlar yordamida aqlli qurilmalar hamda avtomatik boşqariș tizimlarini yaratiş.",
    tags: ["ESP32", "Arduino", "Sensorlar"],
    color: "from-cyan-100 to-blue-50",
  },
  {
    id: 3,
    icon: "🏠",
    title: "Smart Home loyihalari",
    subtitle: "Aqlli uy tizimlari",
    description:
      "Uy qurilmalarini avtomatik boşqariș, yoritiş tizimlari va turli smart home yeçimlarini işlab çiqiş.",
    tags: ["Avtomatlaştiris", "Elektronika"],
    color: "from-indigo-100 to-sky-50",
  },
  {
    id: 4,
    icon: "🖥️",
    title: "Elektron loyihalar",
    subtitle: "Elektronika va texnika",
    description:
      "Elektron sxemalar, boşqaruv qurilmalari va turli texnik vazifalar uçun individual yeçimlar tayyorlaş.",
    tags: ["Elektronika", "ESP32", "Arduino"],
    color: "from-sky-100 to-blue-50",
  },
  {
    id: 5,
    icon: "🧩",
    title: "Öquv loyihalari",
    subtitle: "Bilimni amaliyotga aylantiring",
    description:
      "Robototexnika, dasturlaş va muhandislik yönalişlarida öquv loyihalari hamda amaliy maketlar tayyorlaş.",
    tags: ["Ta’lim", "Robototexnika"],
    color: "from-violet-100 to-indigo-50",
  },
  {
    id: 6,
    icon: "⚙️",
    title: "Maxsus texnik loyihalar",
    subtitle: "Sizning ğoyangiz asosida",
    description:
      "Mijoz talabiga qarab individual mexanik, elektron va dasturiy loyihalarni işlab çiqiş.",
    tags: ["Individual loyiha", "Muhandislik"],
    color: "from-blue-100 to-cyan-50",
  },
];

const advantages = [
  {
    icon: "💡",
    title: "Individual yondaşuv",
    description:
      "Har bir loyihani sizning ğoyangiz va talablaringiz asosida işlab çiqamiz.",
  },
  {
    icon: "🔧",
    title: "Amaliy yeçimlar",
    description:
      "Nazariy ğoyalarni işlaydigan texnik loyihalarga aylantirişga yordam beramiz.",
  },
  {
    icon: "💻",
    title: "Zamonaviy texnologiyalar",
    description:
      "Arduino, ESP32, Python va boşqa texnologiyalardan foydalanamiz.",
  },
  {
    icon: "🤝",
    title: "Kelişilgan narx",
    description:
      "Loyihaning murakkabligi va hajmiga qarab narxni kelişib olamiz.",
  },
];

const steps = [
  {
    number: "01",
    title: "Ğoyangizni ayting",
    description:
      "Qanday loyiha kerakligini tuşuntiring yoki namunani yuboring.",
  },
  {
    number: "02",
    title: "Reja tuzamiz",
    description: "Loyiha uçun kerakli qismlar va texnologiyalarni belgilaymiz.",
  },
  {
    number: "03",
    title: "Loyihani yaratamiz",
    description: "Kelişilgan reja asosida loyihani işlab çiqamiz.",
  },
  {
    number: "04",
    title: "Tekşiramiz va topşiramiz",
    description: "Tayyor loyihani tekşirib, sizga topşiramiz.",
  },
];

function Loyiha() {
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
              LOYIHALAR YARATIŞ
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Ğoyangizni <span className="text-cyan-300">haqiqiy loyihaga</span>{" "}
              aylantiramiz!
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-blue-100 sm:text-lg">
              Robotlar, aqlli qurilmalar, elektronika va turli texnik
              loyihalarni sizning talablaringiz asosida yaratamiz. Özingiz
              istagan loyihani biz bilan amalga oşiring!
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#order"
                className="rounded-xl bg-cyan-400 px-7 py-4 text-center font-extrabold text-[#081A38] shadow-lg transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Loyiha buyurtma qiliş →
              </a>

              <a
                href="#projects"
                className="rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-center font-bold text-white transition hover:bg-white hover:text-blue-800"
              >
                Loyihalarni köriş
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold text-blue-100">
              <span>✓ Robototexnika</span>
              <span>✓ Elektronika</span>
              <span>✓ Dasturlaş</span>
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
                    ENGINEERING
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-cyan-300 text-3xl text-white">
                  B
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["🤖", "Robotlar"],
                  ["⚡", "Arduino"],
                  ["🔌", "ESP32"],
                  ["🐍", "Python"],
                  ["🧩", "LEGO"],
                  ["⚙️", "Mexanika"],
                ].map(([icon, title]) => (
                  <div
                    key={title}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4"
                  >
                    <span className="text-2xl">{icon}</span>

                    <span className="text-sm font-bold text-white">
                      {title}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 p-5">
                <p className="text-xs font-bold tracking-wider text-blue-950">
                  KELAJAK TEXNOLOGIYALARI
                </p>

                <p className="mt-2 text-xl font-black text-white sm:text-2xl">
                  Ğoya. Yaratiş. Natija.
                </p>
              </div>
            </div>

            <div className="absolute -left-3 top-24 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
              <span className="text-3xl">🤖</span>

              <p className="mt-1 text-xs font-extrabold text-slate-800">
                Robotlar
              </p>
            </div>

            <div className="absolute -right-2 bottom-20 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
              <span className="text-3xl">⚙️</span>

              <p className="mt-1 text-xs font-extrabold text-slate-800">
                Muhandislik
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
            BIZNING FAOLIYATIMIZ
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
            Har bir ğoya — yangi imkoniyat!
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">
            Biz turli texnik ğoyalarni amaliy loyihalarga aylantiriş bilan
            şuğullanamiz. Robototexnika, elektronika, dasturlaş va
            avtomatlaştiris yönalişlarida individual loyihalar tayyorlaşga
            yordam beramiz.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="bg-[#F6F9FF] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-10 text-center">
            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
              LOYIHA YÖNALIŞLARI
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
              Qanday loyihalar yaratamiz?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Sizning ğoyangiz va talablaringizga mos turli texnik loyihalarni
              işlab çiqamiz.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-[26px] border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div
                  className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${item.color}`}
                >
                  <div className="absolute h-36 w-36 rounded-full bg-white/50 blur-2xl" />

                  <span className="relative text-7xl transition duration-300 group-hover:scale-110">
                    {item.icon}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-2 text-xs font-bold text-blue-700">
                    0{item.id}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-black text-[#15234A]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-blue-600">
                    {item.subtitle}
                  </p>

                  <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#order"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-50 px-5 py-3 font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                  >
                    Buyurtma beriş →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
            NEGA BIZ?
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
            Biz bilan işlaş afzalliklari
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                {item.icon}
              </div>

              <h3 className="mt-5 text-lg font-black text-[#15234A]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#F6F9FF] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
              IŞ JARAYONI
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
              Loyiha qanday tayyorlanadi?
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

      {/* CTA */}
      <section id="order" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />

          <div className="relative">
            <span className="text-sm font-bold tracking-widest text-cyan-300">
              SIZNING ĞOYANGIZ — BIZNING LOYIHAMIZ
            </span>

            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black sm:text-4xl lg:text-5xl">
              Öz loyihangizni yaratişga tayyormisiz?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100 sm:text-base">
              Bizga ğoyangiz haqida ayting. Uni amalga oşiriş uçun birgalikda
              reja tuzamiz va mos yeçimni taklif qilamiz.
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

export default Loyiha;
