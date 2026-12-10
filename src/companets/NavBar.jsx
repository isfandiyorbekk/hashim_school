import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { title: "Boş sahifa", path: "/", icon: "home" },
    { title: "Kategoriyalar", path: "/categories", icon: "grid" },
    { title: "Aloqa", path: "/contact", icon: "phone" },
  ];

  const Icon = ({ name, size = 18 }) => {
    const common = {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };

    const icons = {
      home: (
        <svg {...common}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
      ),
      grid: (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
      heart: (
        <svg {...common}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        </svg>
      ),
      phone: (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
        </svg>
      ),
    };

    return icons[name];
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="relative mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Öng tarafdagi kök fon */}
        <div className="absolute right-0 top-0 -z-0 hidden h-full w-[230px]" />

        {/* Logo */}
        <Link to="/" className="relative z-10 flex shrink-0 items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-3xl font-extrabold text-white shadow-md">
            <img className="rounded-[10px]" src="/logo.png" alt="logo" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Hashim School
          </span>
        </Link>

        {/* Desktop navigatsiya */}
        <div className="relative z-10 hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                    : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <Icon name={link.icon} size={17} />
              {link.title}
            </NavLink>
          ))}
        </div>

        {/* Öng Aloqa tugmasi */}
        <Link
          to="/contact"
          className="relative z-10 hidden items-center gap-2 rounded-full border border-white/30 bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-blue-800 lg:flex"
        >
          <Icon name="phone" />
          Aloqa
        </Link>

        {/* Mobile menyu tugmasi */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition hover:bg-blue-100 lg:hidden"
          aria-label="Menyuni oçiş"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <span className="text-2xl">×</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </button>
      </nav>

      {/* Mobile menyu */}
      <div
        className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-96 border-t border-slate-100" : "max-h-0"
        }`}
      >
        <div className="space-y-1 px-4 py-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-700 hover:bg-slate-50"
                }`
              }
            >
              <Icon name={link.icon} />
              {link.title}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white"
          >
            <Icon name="phone" />
            Boğlaniş
          </Link>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
