import React, { useState } from "react";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
const API_URL = "https://hashim-school-backend.onrender.com";

function AdminLogin() {
  const navigate = useNavigate();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/banners/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        throw new Error(data.message || "Login yoki parol nöğri!");
      }

      sessionStorage.setItem("robot_admin_token", data.token);
      sessionStorage.setItem("robot_admin_logged", "true");

      const from = location.state?.from || "/admin";

      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Server bilan boğlanib bölmadi!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl bg-white p-7 shadow-xl sm:p-9"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <LockKeyhole size={30} />
        </div>

        <h1 className="text-center text-2xl font-extrabold text-slate-900">
          Admin panel
        </h1>
        <p className="mb-7 mt-2 text-center text-sm text-slate-500">
          Davom etiş uçun tizimga kiring
        </p>

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Login
        </label>
        <input
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Admin login"
          autoComplete="username"
          required
        />

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Parol
        </label>
        <div className="relative mb-5">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 outline-none focus:border-blue-500"
            placeholder="Admin paroli"
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
            aria-label="Parolni körsatish"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {error && (
          <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Tekşirilmoqda..." : "Kiriş"}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
