import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (login === "admin" && password === "admin123") {
      sessionStorage.setItem("robot_admin_logged", "true");
      navigate("/admin");
    } else {
      setError("Login yoki parol notöğıri!");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl"
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <LockKeyhole size={30} />
        </div>

        <h1 className="text-center text-2xl font-bold text-gray-900">
          Admin panel
        </h1>

        <p className="mb-8 mt-2 text-center text-sm text-gray-500">
          Davom etish uchun login va parolni kiriting.
        </p>

        <label className="mb-2 block text-sm font-semibold">Login</label>

        <input
          type="text"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          placeholder="Loginni kiriting"
          autoComplete="username"
          required
          className="mb-5 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
        />

        <label className="mb-2 block text-sm font-semibold">Parol</label>

        <div className="mb-5 flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-blue-500">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parolni kiriting"
            autoComplete="current-password"
            required
            className="w-full py-3 outline-none"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400"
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
          type="submit"
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Kirish
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
