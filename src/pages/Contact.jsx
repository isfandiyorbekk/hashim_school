import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Send,
  Clock,
  ArrowRight,
  MessageCircle,
  Navigation,
  Headphones,
  Mail,
} from "lucide-react";

const contactItems = [
  {
    icon: Phone,
    title: "Telefon raqam",
    subtitle: "Bizga qönğiroq qiling",
    value: "+998 90 255 06 60",
    action: "Qönğiroq qiliş",
    href: "tel:+998902550660",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Send,
    title: "Telegram",
    subtitle: "Telegram orqali yozing",
    value: "@ceo_hashim_school",
    action: "Telegramga ötiş",
    href: "https://t.me/ceo_hashim_school",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: MapPin,
    title: "Manzilimiz",
    subtitle: "Bizni şu yerdan topasiz",
    value: "Farğona şahri, Sakkokiy köçasi, 20A-uy",
    action: "Xaritada köriş",
    href: "https://www.google.com/maps/search/?api=1&query=Sakkokiy+20A+Fargona+Uzbekistan",
    color: "bg-indigo-50 text-indigo-600",
  },
];

function Contact() {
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
              BIZ BILAN BOĞLANING
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Sizning ğoyangiz,{" "}
              <span className="text-cyan-300">bizning yeçimimiz!</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-blue-100 sm:text-lg">
              Savollaringiz bormi yoki biror xizmatimizga buyurtma
              bermoqçimisiz? Biz bilan boğlaning. Sizga kerakli ma’lumotlarni
              taqdim etişdan mamnunmiz!
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+998902550660"
                className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-extrabold text-[#081A38] shadow-lg transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                <Phone size={19} />
                Qönğiroq qiliş
              </a>

              <a
                href="https://t.me/ceo_hashim_school"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-blue-800"
              >
                <Send size={19} />
                Telegram
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold text-blue-100">
              <span>✓ Tezkor aloqa</span>
              <span>✓ Individual yondaşuv</span>
              <span>✓ İşonçli xizmat</span>
            </div>
          </div>

          {/* HERO CONTACT CARD */}
          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="absolute inset-8 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative rounded-[32px] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-9">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[3px] text-cyan-300">
                    Hashim School
                  </p>

                  <h2 className="mt-2 text-3xl font-black text-white">
                    CONTACT
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-cyan-300 text-3xl text-white">
                  H
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-blue-950">
                    <Phone size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-blue-200">Telefon raqam</p>
                    <p className="mt-1 break-words font-extrabold text-white">
                      +998 90 255 06 60
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-blue-950">
                    <Send size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-blue-200">Telegram</p>
                    <p className="mt-1 break-all font-extrabold text-white">
                      @ceo_hashim_school
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-blue-950">
                    <MapPin size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-blue-200">Bizning manzil</p>
                    <p className="mt-1 font-extrabold leading-6 text-white">
                      Farğona şahri, Sakkokiy köçasi, 20A-uy
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 p-5">
                <p className="text-xs font-bold tracking-wider text-blue-950">
                  SIZ BILAN ALOQADA
                </p>

                <p className="mt-2 text-xl font-black text-white sm:text-2xl">
                  Har bir ğoya muhim!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="mx-auto max-w-[1250px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
            ALOQA MA’LUMOTLARI
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
            Biz bilan boğlaniş
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Sizga qulay bölgan aloqa usulini tanlang. Savollaringiz va
            takliflaringizni kutib qolamiz.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex flex-col rounded-[26px] border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:p-8"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} transition group-hover:scale-110`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-xl font-black text-[#15234A]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-slate-400">{item.subtitle}</p>

                <p className="mt-4 min-h-[52px] break-words text-base font-bold leading-7 text-slate-700">
                  {item.value}
                </p>

                <a
                  href={item.href}
                  target={
                    item.href.startsWith("https://") ? "_blank" : undefined
                  }
                  rel="noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-blue-50 px-5 py-4 font-extrabold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                >
                  {item.action}
                  <ArrowRight size={18} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#F6F9FF] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-[1250px] items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-600">
              BIZNING JOYLAŞUVIMIZ
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#101A45] sm:text-4xl">
              Bizni Farğonada topasiz!
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">
              Bizning manzilimiz Farğona şahrida joylaşgan. Taşrif buyuriş yoki
              xizmatlarimiz haqida ma’lumot oliş uçun oldindan telefon orqali
              boğlanişingiz mumkin.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MapPin size={25} />
              </div>

              <div>
                <h3 className="font-extrabold text-[#15234A]">Töliq manzil</h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Farğona şahri, Sakkokiy köçasi, 20A-uy
                </p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Sakkokiy+20A+Fargona+Uzbekistan"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              <Navigation size={20} />
              Google Maps orqali köriş
            </a>
          </div>

          {/* MAP VISUAL */}
          <div className="relative overflow-hidden rounded-[30px] border border-blue-100 bg-white p-3 shadow-lg">
            <iframe
              title="Farğona şahri, Sakkokiy köçasi xaritasi"
              src="https://maps.google.com/maps?q=Sakkokiy%2020A%20Fargona%20Uzbekistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-[320px] w-full rounded-[22px] sm:h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-cyan-300">
              <MessageCircle size={34} />
            </div>

            <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-black sm:text-4xl lg:text-5xl">
              Siz bilan hamkorlik qilişdan mamnunmiz!
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100 sm:text-base">
              Özingizga kerakli xizmatni tanlang va biz bilan boğlaning.
              Ğoyalaringizni birgalikda amalga oşiramiz!
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="https://t.me/ceo_hashim_school"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-extrabold text-blue-700 transition hover:-translate-y-1 hover:bg-cyan-50"
              >
                <Send size={19} />
                Telegram orqali yoziş
              </a>

              <a
                href="tel:+998902550660"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-extrabold text-white transition hover:bg-white hover:text-blue-700"
              >
                <Phone size={19} />
                Qönğiroq qiliş
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
