import React from "react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "WeDo LEGO",
    subtitle: "Robototexnikaga ilk qadam",
    description:
      "LEGO WeDo orqali bolalar robotlar yiğış, ularni dasturlaş va texnologiyalar bilan işlaş asoslarini örganadilar.",
    icon: "🧱",
    level: "Boşlangiç",
    color: "from-blue-100 to-cyan-50",
  },
  {
    id: 2,
    title: "Arduino",
    subtitle: "Elektronika va dasturlaş",
    description:
      "Arduino yordamida elektron qurilmalar yaratiş, sensorlar bilan işlaş va turli amaliy loyihalarni bajarişni örganing.",
    icon: "⚡",
    level: "Amaliy maşğulotlar",
    color: "from-cyan-100 to-blue-50",
  },
  {
    id: 3,
    title: "SPIKE Prime LEGO",
    subtitle: "Murakkab robotlar yaratiş",
    description:
      "LEGO SPIKE Prime yordamida aqlli robotlar yiğış, mexanizmlar yaratiş va ularni dasturlaş könikmalarini rivojlantiring.",
    icon: "🤖",
    level: "Robototexnika",
    color: "from-indigo-100 to-blue-50",
  },
  {
    id: 4,
    title: "ESP32",
    subtitle: "Zamonaviy texnologiyalar",
    description:
      "ESP32 platformasida elektron loyihalar işlab çiqiş, qurilmalarni boșqariș va amaliy texnik yeçimlar yaratişni örganing.",
    icon: "🔌",
    level: "Loyiha asosida",
    color: "from-sky-100 to-cyan-50",
  },
  {
    id: 5,
    title: "Python",
    subtitle: "Dasturlaş olamiga kiriş",
    description:
      "Python dasturlaş tilini örganing, algoritmlar tuzing va öz dasturlaringizni yaratiş böyiça bilimga ega böling.",
    icon: "🐍",
    level: "Dasturlaş",
    color: "from-blue-100 to-indigo-50",
  },
  {
    id: 6,
    title: "3D modellaştiriş",
    subtitle: "Tasavvuringizni modelga aylantiring",
    description:
      "Uç ölçamli modellar yaratiş, obyektlarni loyihalaş va kreativ ğoyalarni raqamli şaklda ifodalaşni örganing.",
    icon: "🖥️",
    level: "Kreativ texnologiya",
    color: "from-violet-100 to-blue-50",
  },
];

const benefits = [
  {
    icon: "🤖",
    title: "Robototexnika",
    description: "Robotlar va texnologiyalar bilan amaliy işlaş.",
  },
  {
    icon: "💻",
    title: "Dasturlaş",
    description: "Zamonaviy dasturlaş tillarini örganiş.",
  },
  {
    icon: "🧠",
    title: "Mantiqiy fikrlaş",
    description: "Muammolarga ijodiy va texnik yeçim topiş.",
  },
  {
    icon: "🛠️",
    title: "Amaliy loyihalar",
    description: "Öz ğoyalaringiz asosida loyihalar yaratiş.",
  },
];

const LearningCenter = () => {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07152D] via-[#102B55] to-[#0757B8]">
        <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border-[45px] border-white/5" />
        <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full border-[50px] border-cyan-400/10" />

        <div className="relative mx-auto grid max-w-[1250px] items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              HASHIM SCHOOL
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Kelajak texnologiyalarini{" "}
              <span className="text-cyan-300">bugun örganing!</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-blue-100 sm:text-lg">
              Robototexnika, dasturlaş, elektronika va 3D modellaştiriş
              yönalişlarida bilim oling. Öz ğoyalaringizni haqiqiy loyihalarga
              aylantirişni boșlang!
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#courses"
                className="rounded-xl bg-cyan-400 px-7 py-4 text-center font-extrabold text-[#07152D] shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Kurslarni köriş →
              </a>

              <Link
                to={"/contact"}
                className="rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-center font-bold text-white backdrop-blur transition hover:bg-white hover:text-blue-900"
              >
                Boğlaniş
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold text-blue-100">
              <span>✓ Robototexnika</span>
              <span>✓ Dasturlaş</span>
              <span>✓ Amaliy loyihalar</span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute inset-8 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[3px] text-cyan-300">
                    HASHIM SCHOOL
                  </p>
                  <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                    ROBOTICS
                  </h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-cyan-300 text-3xl font-black text-white">
                  H
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["🤖", "Robotlar"],
                  ["🧱", "LEGO"],
                  ["⚡", "Arduino"],
                  ["🐍", "Python"],
                  ["🔌", "ESP32"],
                  ["🖥️", "3D Model"],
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
                  KELAJAK SARI
                </p>
                <p className="mt-1 text-xl font-black text-white sm:text-2xl">
                  Bilim. Ğoya. Texnologiya.
                </p>
              </div>
            </div>

            <div className="absolute -left-3 top-24 rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:-left-8">
              <span className="text-3xl">🤖</span>
              <p className="mt-1 text-xs font-extrabold text-slate-800">
                Robototexnika
              </p>
            </div>

            <div className="absolute -right-2 bottom-16 rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:-right-8">
              <span className="text-3xl">💡</span>
              <p className="mt-1 text-xs font-extrabold text-slate-800">
                Yangi ğoyalar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
            HASHIM SCHOOL HAQIDA
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
            Texnologiyalar olamiga xuş kelibsiz!
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">
            Hashim School — robototexnika va zamonaviy texnologiyalar yönalişida
            talim beruvchi öquv markazi. Bu yerda LEGO, Arduino, ESP32, Python
            va 3D modellaştiriş kabi yönalişlar bilan tanişişingiz mumkin.
          </p>
        </div>
      </section>

      {/* COURSES */}
      <section
        id="courses"
        className="bg-[#F6F9FF] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-10 text-center">
            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
              TALIM YÖNALIŞLARI
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
              Özingizga mos yönalişni tanlang
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Har bir yönaliş yangi bilimlar, texnologiyalar va qiziqarli
              loyihalar bilan tanişiş imkonini beradi.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <article
                key={course.id}
                className="group overflow-hidden rounded-[26px] border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-900/10"
              >
                <div
                  className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${course.color}`}
                >
                  <div className="absolute h-36 w-36 rounded-full bg-white/40 blur-2xl" />

                  <span className="relative text-7xl transition duration-300 group-hover:scale-110">
                    {course.icon}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-2 text-xs font-bold text-blue-700">
                    {course.level}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-black text-[#15234A]">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-blue-600">
                    {course.subtitle}
                  </p>

                  <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-500">
                    {course.description}
                  </p>

                  <Link
                    to={"/contact"}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-50 px-5 py-3 font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                  >
                    Kurs haqida söraş
                    <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
            IMKONIYATLAR
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
            Nimalarni örganişingiz mumkin?
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                {benefit.icon}
              </div>

              <h3 className="mt-5 text-lg font-black text-[#15234A]">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-br from-[#092B61] to-[#0867D9] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold tracking-wider text-cyan-300">
                HASHIM SCHOOL
              </span>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                Texnologiyalarni örganişni bugun boșlang!
              </h2>

              <p className="mt-5 text-sm leading-8 text-blue-100 sm:text-base">
                Öquv yönalişlari va maşğulotlar haqida batafsil malumot oliş
                uçun Hashim School bilan boğlaning.
              </p>

              <a
                href="tel:+998902550660"
                className="mt-8 inline-flex rounded-xl bg-cyan-400 px-7 py-4 font-extrabold text-blue-950 transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                +998 90 255 06 60
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-start gap-4">
                <span className="text-3xl">📍</span>
                <div>
                  <h3 className="font-extrabold">Manzilimiz</h3>
                  <p className="mt-2 text-sm leading-7 text-blue-100">
                    Farğona şahri, Sakkokiy köçasi, 20A-uy
                  </p>
                </div>
              </div>

              <div className="my-6 h-px bg-white/15" />

              <div className="flex items-start gap-4">
                <span className="text-3xl">📞</span>
                <div>
                  <h3 className="font-extrabold">Telefon raqam</h3>
                  <a
                    href="tel:+998902550660"
                    className="mt-2 block text-sm text-blue-100 transition hover:text-white"
                  >
                    +998 90 255 06 60
                  </a>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Sakkokiy+20A+Fargona+Uzbekistan"
                target="_blank"
                rel="noreferrer"
                className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-4 font-bold text-blue-700 transition hover:bg-cyan-50"
              >
                Manzilni xaritada köriş →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LearningCenter;
