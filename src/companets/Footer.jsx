import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const socialLinks = [
    {
      name: "Telegram",
      url: "https://t.me/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.8 3.2 18.5 20c-.25 1.2-.9 1.5-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.3L6 13.5l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.4 2.8c.9-.3 1.7.2 1.4.4Z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      url: "https://youtube.com/",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1a31 31 0 0 0-.5 4.9 31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      url: "https://instagram.com/",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "Website",
      url: "/",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="w-full border-t border-[#E8EDF7] bg-white">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-5 py-7 sm:px-8 lg:flex-row lg:gap-5 lg:py-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#175DE5] text-3xl font-black text-white shadow-md shadow-blue-500/20">
            B
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#101A45]">
              Brand
            </h2>
            <p className="text-[10px] font-medium text-slate-500">
              Bepul e’lonlar platformasi
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-7">
          <Link
            to="/"
            className="text-[11px] font-semibold text-[#263451] transition hover:text-blue-600"
          >
            Boş sahifa
          </Link>

          <Link
            to="/categories"
            className="text-[11px] font-semibold text-[#263451] transition hover:text-blue-600"
          >
            Kategoriyalar
          </Link>

          <Link
            to="/contact"
            className="text-[11px] font-semibold text-[#263451] transition hover:text-blue-600"
          >
            Aloqa
          </Link>
        </nav>

        {/* Social links */}
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              aria-label={social.name}
              target={social.name === "Website" ? undefined : "_blank"}
              rel={social.name === "Website" ? undefined : "noreferrer"}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#175DE5] transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="h-[19px] w-[19px]">{social.icon}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="border-t border-[#EEF1F7] py-3 text-center">
        <p className="text-[10px] font-medium text-slate-400">
          © {new Date().getFullYear()} Brand. Barça huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
