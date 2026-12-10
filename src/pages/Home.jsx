import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search, Loader2 } from "lucide-react";

import CategoriesSection from "../companets/CategoriesSection";

const API_URL = "https://hashim-school-backend.onrender.com";

function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [banners, setBanners] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [bannerLoading, setBannerLoading] = useState(true);

  const popularSearches = [
    "Robototexnika",
    "Arduino",
    "3D printer",
    "Lego",
    "Python",
  ];

  // Backenddan bannerlarni olish
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch(`${API_URL}/api/banners`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Bannerlarni yuklashda xatolik");
        }

        const bannerList = Array.isArray(data) ? data : data.banners || [];

        setBanners(bannerList);
      } catch (error) {
        console.error("Banner xatosi:", error);
        setBanners([]);
      } finally {
        setBannerLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // Bannerlarni avtomatik almashtirish
  useEffect(() => {
    if (banners.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [banners]);

  // Oldingi banner
  const prevBanner = () => {
    setActiveIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  // Keyingi banner
  const nextBanner = () => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  };

  // Qidiruv
  const handleSearch = (e) => {
    e.preventDefault();

    const value = search.trim();

    if (!value) return;

    navigate(`/dokon?search=${encodeURIComponent(value)}`);
  };

  // Mashhur qidiruv
  const searchPopular = (value) => {
    setSearch(value);
    navigate(`/dokon?search=${encodeURIComponent(value)}`);
  };

  const activeBanner = banners[activeIndex];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO / BANNER */}
      <section className="mx-auto w-full max-w-[1400px] px-3 py-5 sm:px-5 sm:py-8">
        {bannerLoading ? (
          <div className="flex min-h-[250px] items-center justify-center rounded-[24px] bg-slate-100 sm:min-h-[400px]">
            <div className="flex flex-col items-center gap-3 text-slate-500">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p className="text-sm">Banner yuklanmoqda...</p>
            </div>
          </div>
        ) : banners.length > 0 ? (
          <div className="relative overflow-hidden rounded-[22px] bg-slate-200 shadow-lg">
            {/* Banner rasmi */}
            <div className="relative">
              {activeBanner?.link ? (
                <a
                  href={activeBanner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={activeBanner.image}
                    alt={activeBanner.title || "Reklama banneri"}
                    className="h-[220px] w-full object-cover sm:h-[350px] lg:h-[430px]"
                  />
                </a>
              ) : (
                <img
                  src={activeBanner?.image}
                  alt={activeBanner?.title || "Reklama banneri"}
                  className="h-[220px] w-full object-cover sm:h-[350px] lg:h-[430px]"
                />
              )}

              {/* Banner sarlavhasi */}
              {activeBanner?.title && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-8 pt-16 sm:px-10">
                  <h2 className="max-w-2xl text-xl font-bold text-white sm:text-3xl">
                    {activeBanner.title}
                  </h2>
                </div>
              )}
            </div>

            {/* Oldingi banner */}
            {banners.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevBanner}
                  aria-label="Oldingi banner"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition hover:bg-white sm:left-5 sm:h-12 sm:w-12"
                >
                  <ChevronLeft size={24} />
                </button>

                {/* Keyingi banner */}
                <button
                  type="button"
                  onClick={nextBanner}
                  aria-label="Keyingi banner"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition hover:bg-white sm:right-5 sm:h-12 sm:w-12"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Banner nuqtalari */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                  {banners.map((banner, index) => (
                    <button
                      key={banner._id || index}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`${index + 1}-banner`}
                      className={`h-2.5 rounded-full transition-all ${
                        activeIndex === index
                          ? "w-7 bg-white"
                          : "w-2.5 bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          /* Banner bo'lmasa standart HERO */
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 py-10 text-white sm:px-12 sm:py-16">
            <div className="relative z-10 max-w-2xl">
              <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                Hashim School
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
                Robototexnika va zamonaviy texnologiyalar bir joyda!
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Robototexnika, Arduino, 3D modellashtirish va boshqa zamonaviy
                texnologiyalar bilan tanishing.
              </p>

              <button
                onClick={() => navigate("/dokon")}
                className="mt-7 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Mahsulotlarni ko‘rish
              </button>
            </div>

            <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10 sm:h-96 sm:w-96" />
            <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          </div>
        )}
      </section>

      {/* KATEGORIYALAR */}
      <CategoriesSection />
    </main>
  );
}

export default Home;
