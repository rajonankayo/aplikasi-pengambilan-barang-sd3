"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Login() {
  // State Form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Loading
  const [loading, setLoading] = useState(false);

  // URL Google Script
  const url =
    "https://script.google.com/macros/s/AKfycbyaqbhvh4d5sGRv8eI2okdIP7rJJojIh462cVnyLC3Q_tHtotANl-EniD2k84JkOYCs/exec?sheet=data_user";

  // Handle Login (JSX VERSION - NO TYPESCRIPT)
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(url);
      const res = await response.json();

      if (!res.success) {
        alert("Gagal mengambil data user");
        return;
      }

      const users = res.data || [];

      const user = users.find(
        (item) =>
          item.username === username.trim() &&
          String(item.password) === password.trim(),
      );

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));

        alert(`Login berhasil, selamat datang ${user.nama}`);

        window.location.href = "/";
      } else {
        alert("Username atau password salah");
      }
    } catch (error) {
      console.log(error);
      alert("Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-800 px-6 overflow-hidden relative">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl"></div>

      {/* Card Login */}
      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8"
          >
            <div className="text-6xl mb-4">🔐</div>
            <h1 className="text-4xl font-extrabold text-white">Login</h1>
            <p className="text-blue-100 mt-3">
              Masuk ke Aplikasi Pengambilan Barang
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username */}
            <div>
              <label className="block text-white font-medium mb-2">
                Username
              </label>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/20 border border-white/20 text-white placeholder-blue-100 outline-none focus:ring-2 focus:ring-white/50 transition"
                />
                <span className="absolute right-4 top-4 text-xl">👤</span>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-white font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/20 border border-white/20 text-white placeholder-blue-100 outline-none focus:ring-2 focus:ring-white/50 transition"
                />
                <span className="absolute right-4 top-4 text-xl">🔑</span>
              </div>
            </div>

            {/* Button Login */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-blue-700 font-bold py-4 rounded-2xl shadow-xl hover:bg-blue-50 transition duration-300"
            >
              {loading ? "Loading..." : "Masuk Sekarang"}
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-8 text-blue-100 text-sm">
            © 2026 Aplikasi Pengambilan Barang
          </div>
        </div>
      </motion.div>
    </div>
  );
}
