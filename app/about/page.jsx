"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-800 py-5 px-6 overflow-hidden">
      {/* Container */}
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 p-10 text-white relative"
          >
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

            <h1 className="text-5xl font-extrabold mb-4 relative z-10">
              Tentang Aplikasi
            </h1>

            <p className="text-lg text-blue-100 max-w-3xl leading-8 relative z-10">
              Sistem modern untuk membantu pengelolaan pengambilan barang dengan
              lebih cepat, rapi, efisien, dan terorganisir.
            </p>
          </motion.div>

          {/* Content */}
          <div className="p-10 grid md:grid-cols-2 gap-10">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-5">
                Aplikasi Pengambilan Barang
              </h2>

              <p className="text-gray-600 leading-8 text-lg">
                Aplikasi Pengambilan Barang merupakan aplikasi berbasis web yang
                dirancang untuk membantu proses pencatatan data barang serta
                riwayat pengambilan barang secara digital.
              </p>

              <p className="text-gray-600 leading-8 text-lg mt-5">
                Dengan aplikasi ini, pengguna dapat melihat daftar barang yang
                tersedia, jumlah stok barang, serta riwayat barang yang telah
                diambil dengan lebih mudah dan terorganisir.
              </p>

              <p className="text-gray-600 leading-8 text-lg mt-5">
                Sistem ini membantu meningkatkan efisiensi pengelolaan barang
                agar data lebih aman, cepat diakses, dan mudah dipantau kapan
                saja.
              </p>
            </motion.div>

            {/* Right */}
            <div className="flex flex-col gap-6">
              {/* Card 1 */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                whileHover={{
                  scale: 1.03,
                  y: -5,
                }}
                className="bg-blue-50 border border-blue-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition"
              >
                <div className="text-5xl mb-4">📦</div>

                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Manajemen Barang
                </h3>

                <p className="text-gray-600 leading-7">
                  Mengelola data barang dan jumlah stok barang secara lebih
                  terstruktur.
                </p>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                whileHover={{
                  scale: 1.03,
                  y: -5,
                }}
                className="bg-cyan-50 border border-cyan-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition"
              >
                <div className="text-5xl mb-4">📝</div>

                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Riwayat Pengambilan
                </h3>

                <p className="text-gray-600 leading-7">
                  Menyimpan data riwayat pengambilan barang secara otomatis dan
                  rapi.
                </p>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                whileHover={{
                  scale: 1.03,
                  y: -5,
                }}
                className="bg-purple-50 border border-purple-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition"
              >
                <div className="text-5xl mb-4">👨‍💻</div>

                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Developer
                </h3>

                <p className="text-gray-600 leading-7">
                  Aplikasi ini dibuat oleh:
                </p>

                <p className="text-xl font-bold text-purple-700 mt-3">
                  Asriadi, S.PdI.Gr
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
