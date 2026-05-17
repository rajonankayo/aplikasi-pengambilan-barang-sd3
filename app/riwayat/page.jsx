"use client";

import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import useRiwayatStore from "../store/useRiwayatStore";

export default function Riwayat() {
  // ======================
  // ZUSTAND STORE
  // ======================

  const { riwayat, loading, fetchRiwayat } = useRiwayatStore();

  // ======================
  // STATE
  // ======================

  // Search
  const [search, setSearch] = useState("");

  // Filter kategori
  const [kategori, setKategori] = useState("Semua");

  // Format YYYY-MM-DD
  const today = new Date().toLocaleDateString("en-CA");
  // Filter tanggal
  const [tanggalDari, setTanggalDari] = useState(today);
  const [tanggalSampai, setTanggalSampai] = useState(today);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // ======================
  // FETCH DATA
  // ======================

  useEffect(() => {
    fetchRiwayat();
  }, []);

  // ======================
  // FILTER DATA
  // ======================

  const filteredRiwayat = riwayat.filter((item) => {
    const cocokSearch =
      item.nama?.toLowerCase().includes(search.toLowerCase()) ||
      item.nama_barang?.toLowerCase().includes(search.toLowerCase());

    const cocokKategori =
      kategori === "Semua" ? true : item.kategori === kategori;

    // ======================
    // FILTER TANGGAL
    // ======================

    let cocokTanggal = true;

    if (item.tanggal) {
      // contoh:
      // 16 Mei 2026

      const bulanIndonesia = {
        Januari: 0,
        Februari: 1,
        Maret: 2,
        April: 3,
        Mei: 4,
        Juni: 5,
        Juli: 6,
        Agustus: 7,
        September: 8,
        Oktober: 9,
        November: 10,
        Desember: 11,
      };

      const parts = item.tanggal.split(" ");

      if (parts.length === 3) {
        const hari = parseInt(parts[0]);

        const bulan = bulanIndonesia[parts[1]];

        const tahun = parseInt(parts[2]);

        const tanggalData = new Date(tahun, bulan, hari);

        const dari = new Date(tanggalDari);

        const sampai = new Date(tanggalSampai);

        tanggalData.setHours(0, 0, 0, 0);
        dari.setHours(0, 0, 0, 0);
        sampai.setHours(0, 0, 0, 0);

        cocokTanggal = tanggalData >= dari && tanggalData <= sampai;
      }
    }

    return cocokSearch && cocokKategori && cocokTanggal;
  });

  // ======================
  // PAGINATION
  // ======================

  const totalPages = Math.ceil(filteredRiwayat.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentData = filteredRiwayat.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // ======================
  // KATEGORI LIST
  // ======================

  const kategoriList = [
    "Semua",
    ...new Set(riwayat.map((item) => item.kategori)),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-cyan-600 to-blue-900 py-5 px-6 overflow-hidden">
      {/* STATISTIK */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 mb-2">
        {/* Total Riwayat */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl px-5 py-2 shadow-2xl"
        >
          <div className="text-5xl mb-3">📋</div>

          <h2 className="text-gray-500">Total Riwayat</h2>

          <p className="text-5xl font-bold text-blue-700 mt-3">
            {riwayat.length}
          </p>
        </motion.div>

        {/* Total Barang */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl px-5 py-2 shadow-2xl"
        >
          <div className="text-5xl mb-3">📦</div>

          <h2 className="text-gray-500">Total Barang Diambil</h2>

          <p className="text-5xl font-bold text-green-600 mt-3">
            {riwayat.reduce((total, item) => total + item.jumlah, 0)}
          </p>
        </motion.div>

        {/* Total Kategori */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl px-5 py-2 shadow-2xl"
        >
          <div className="text-5xl mb-3">🗂️</div>

          <h2 className="text-gray-500">Total Kategori</h2>

          <p className="text-5xl font-bold text-purple-600 mt-3">
            {kategoriList.length - 1}
          </p>
        </motion.div>
      </div>

      {/* TABLE */}
      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="max-w-7xl mx-auto bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* HEADER TABLE */}
        <div className="bg-gradient-to-r from-blue-700 to-cyan-500 p-6">
          <h2 className="text-3xl font-bold text-white">Data Riwayat</h2>

          <p className="text-blue-100 mt-2">
            Riwayat pengambilan barang di SDIT Adzkia 3 Padang
          </p>
        </div>

        {/* SEARCH & FILTER */}
        <div className="p-6 flex flex-col md:flex-row gap-4 bg-white">
          {/* SEARCH */}
          <input
            type="text"
            placeholder="🔍 Cari nama atau barang..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="flex-1 border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* FILTER KATEGORI */}
          <select
            value={kategori}
            onChange={(e) => {
              setKategori(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          >
            {kategoriList.map((item, index) => (
              <option key={index} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* TANGGAL DARI */}
          <input
            type="date"
            title="Tanggal dari"
            value={tanggalDari}
            onChange={(e) => {
              setTanggalDari(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* TANGGAL SAMPAI */}
          <input
            type="date"
            title="Tanggal sampai"
            value={tanggalSampai}
            onChange={(e) => {
              setTanggalSampai(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="p-20 text-center">
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                repeat: Infinity,
                duration: 1,
                ease: "linear",
              }}
              className="w-14 h-14 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto"
            />

            <p className="mt-5 text-gray-600">Loading data...</p>
          </div>
        ) : (
          <>
            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50 text-gray-700">
                  <tr>
                    <th className="p-5 text-left">No</th>

                    <th className="p-5 text-left">Nama</th>

                    <th className="p-5 text-left">Barang</th>

                    <th className="p-5 text-left">Kategori</th>

                    <th className="p-5 text-center">Jumlah</th>

                    <th className="p-5 text-left">Tanggal</th>
                  </tr>
                </thead>

                <tbody>
                  {currentData.length > 0 ? (
                    currentData.map((item, index) => (
                      <motion.tr
                        key={item.id}
                        initial={{
                          opacity: 0,
                          x: -30,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: index * 0.05,
                        }}
                        whileHover={{
                          backgroundColor: "#f9fafb",
                        }}
                        className="border-b"
                      >
                        <td className="p-5">{startIndex + index + 1}</td>

                        <td className="p-5 font-bold text-gray-800">
                          {item.nama}
                        </td>

                        <td className="p-5">{item.nama_barang}</td>

                        <td className="p-5">
                          <span className="bg-gray-100 px-4 py-1 rounded-full text-sm">
                            {item.kategori}
                          </span>
                        </td>

                        <td className="p-5 text-center">
                          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold">
                            {item.jumlah}
                          </span>
                        </td>

                        <td className="p-5 text-gray-600">{item.tanggal}</td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="p-10 text-center text-gray-500"
                      >
                        Data tidak ditemukan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="p-6 flex items-center justify-between flex-wrap gap-4 bg-white border-t">
              <p className="text-gray-600">
                Total Data:{" "}
                <span className="font-bold">{filteredRiwayat.length}</span>
              </p>

              <div className="flex items-center gap-2">
                {/* PREV */}
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                >
                  ←
                </button>

                {/* NUMBER */}
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`w-10 h-10 rounded-xl font-semibold ${
                      currentPage === index + 1
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                {/* NEXT */}
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                >
                  →
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
