"use client";

import { useEffect, useState } from "react";

import useBarangStore from "./store/useBarangStore";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import { Plus } from "lucide-react";

export default function Home() {
  // ======================
  // STATE
  // ======================
  const { barang, loading, fetchBarang } = useBarangStore();

  const [loadingSubmit, setLoadingSubmit] = useState(false);

  // Search
  const [search, setSearch] = useState("");

  // Filter Kategori
  const [kategori, setKategori] = useState("Semua");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // User Login
  const [user, setUser] = useState(null);

  // ======================
  // MODAL AMBIL BARANG
  // ======================
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBarang, setSelectedBarang] = useState(null);
  const [jumlahAmbil, setJumlahAmbil] = useState(1);

  // ======================
  // MODAL EDIT BARANG
  // ======================
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editBarang, setEditBarang] = useState(null);

  const [editNama, setEditNama] = useState("");
  const [editKategori, setEditKategori] = useState("");
  const [editJumlah, setEditJumlah] = useState(0);

  // ======================
  // MODAL TAMBAH BARANG
  // ======================
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newNama, setNewNama] = useState("");
  const [newKategori, setNewKategori] = useState("");
  const [newJumlah, setNewJumlah] = useState(0);

  useEffect(() => {
    fetchBarang();
  }, [fetchBarang]);

  // Ambil user login dari localStorage
  useEffect(() => {
    const dataUser = localStorage.getItem("user");

    if (dataUser) {
      setUser(JSON.parse(dataUser));
    }
  }, []);

  // ======================
  // FILTER DATA
  // ======================

  const filteredBarang = barang.filter((item) => {
    const searchLower = search.toLowerCase().trim();

    const cocokSearch =
      item.nama.toLowerCase().includes(searchLower) ||
      item.kategori.toLowerCase().includes(searchLower) ||
      (searchLower === "" ? true : item.jumlah.toString() === searchLower);

    const cocokKategori =
      kategori === "Semua" ? true : item.kategori === kategori;

    return cocokSearch && cocokKategori;
  });

  // ======================
  // PAGINATION
  // ======================

  const totalPages = Math.ceil(filteredBarang.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentData = filteredBarang.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // ======================
  // KATEGORI UNIK
  // ======================

  const kategoriList = [
    "Semua",
    ...new Set(barang.map((item) => item.kategori)),
  ];

  const handleOpenModal = (item) => {
    setSelectedBarang(item);
    setJumlahAmbil(1);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditBarang(item);
    setEditNama(item.nama);
    setEditKategori(item.kategori);
    setEditJumlah(item.jumlah);
    setIsEditModalOpen(true);
  };

  const GAS_URL =
    "https://script.google.com/macros/s/AKfycbyaqbhvh4d5sGRv8eI2okdIP7rJJojIh462cVnyLC3Q_tHtotANl-EniD2k84JkOYCs/exec";

  const handleAmbilBarang = async () => {
    if (!selectedBarang) return;

    if (jumlahAmbil < 1 || jumlahAmbil > selectedBarang.jumlah) {
      toast.error("Jumlah tidak valid");
      return;
    }

    setLoadingSubmit(true);

    try {
      const res = await fetch(GAS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          action: "ambil_barang",
          id_barang: selectedBarang.id,
          jumlah_barang: jumlahAmbil,
          nama: user?.nama,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message);

        await fetchBarang(true); // 🔥 force refresh biar realtime

        setIsModalOpen(false);
        setSelectedBarang(null);
        setJumlahAmbil(1);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan server");
    } finally {
      setLoadingSubmit(false);
    }
  };

  const handleEditBarang = async () => {
    if (!editBarang) return;

    if (!editNama || !editKategori || editJumlah < 0) {
      toast.error("Data tidak valid");
      return;
    }

    setLoadingSubmit(true);

    try {
      const res = await fetch(GAS_URL, {
        method: "POST",
        // headers: {
        //   "Content-Type": "text/plain;charset=utf-8",
        // },
        body: JSON.stringify({
          action: "edit_barang",
          id_barang: editBarang.id,
          nama: editNama,
          kategori: editKategori,
          jumlah: editJumlah,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message);

        await fetchBarang(true);

        setIsEditModalOpen(false);
        setEditBarang(null);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan server");
    } finally {
      setLoadingSubmit(false);
    }
  };

  const handleHapusBarang = async (item) => {
    if (!confirm(`Yakin ingin menghapus ${item.nama}?`)) return;

    try {
      const res = await fetch(GAS_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "hapus_barang",
          id_barang: item.id,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message);
        await fetchBarang(true);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan server");
    }
  };

  const handleTambahBarang = async () => {
    if (!newNama || !newKategori || newJumlah < 0) {
      toast.error("Data tidak valid");
      return;
    }

    setLoadingSubmit(true);

    try {
      const res = await fetch(GAS_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "tambah_barang",
          nama: newNama,
          kategori: newKategori,
          jumlah: newJumlah,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message);

        await fetchBarang(true);

        setIsAddModalOpen(false);
        setNewNama("");
        setNewKategori("");
        setNewJumlah(0);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan server");
    } finally {
      setLoadingSubmit(false);
    }
  };

  const kategoriEditList = [...new Set(barang.map((item) => item.kategori))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-cyan-600 to-blue-900 py-5 px-6 overflow-hidden">
      {/* Statistik */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 mb-2">
        {/* Total */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl px-5 py-2 shadow-2xl"
        >
          <div className="text-5xl mb-3">📦</div>

          <h2 className="text-gray-500">Total Barang</h2>

          <p className="text-5xl font-bold text-blue-700 mt-3">
            {barang.length}
          </p>
        </motion.div>

        {/* Tersedia */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl px-5 py-2 shadow-2xl"
        >
          <div className="text-5xl mb-3">✅</div>

          <h2 className="text-gray-500">Barang Tersedia</h2>

          <p className="text-5xl font-bold text-green-600 mt-3">
            {barang.filter((item) => item.jumlah > 0).length}
          </p>
        </motion.div>

        {/* Habis */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl px-5 py-2 shadow-2xl"
        >
          <div className="text-5xl mb-3">❌</div>

          <h2 className="text-gray-500">Barang Habis</h2>

          <p className="text-5xl font-bold text-red-600 mt-3">
            {barang.filter((item) => item.jumlah === 0).length}
          </p>
        </motion.div>
      </div>

      {/* Table */}
      <motion.div
        initial={{
          opacity: 0,
          y: 80,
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
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-r from-blue-700 to-cyan-500 px-5">
          {/* KIRI */}
          <div className="p-2 rounded-2xl shadow-none flex-1">
            <h2 className="text-3xl font-bold text-white">Daftar Barang</h2>

            <p className="text-blue-100 mt-2">
              Data barang tersedia di SDIT Adzkia 3 Padang
            </p>
          </div>

          {/* KANAN - BUTTON */}
          {user && user.level === "admin" && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-2xl shadow-lg transition-all duration-200 active:scale-95"
            >
              <span className="text-2xl font-bold">
                <Plus size={22} />
              </span>

              <div className="text-left">
                <p className="font-bold">Tambah Barang</p>
                <p className="text-xs text-green-100">Input data baru</p>
              </div>
            </button>
          )}
        </div>

        {/* FILTER */}
        <div className="p-6 flex flex-col md:flex-row gap-4 justify-between bg-white">
          {/* Search */}
          <input
            type="text"
            placeholder="🔍 Cari barang..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);

              setCurrentPage(1);
            }}
            className="w-full md:w-80 px-5 py-3 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Filter */}
          <div className="flex gap-4">
            <select
              value={kategori}
              onChange={(e) => {
                setKategori(e.target.value);

                setCurrentPage(1);
              }}
              className="px-5 py-3 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
            >
              {kategoriList.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                localStorage.removeItem("barang-cache");
                window.location.reload();
              }}
              className="px-5 py-3 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Loading */}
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

                    <th className="p-5 text-left">Nama Barang</th>

                    <th className="p-5 text-left">Kategori</th>

                    <th className="p-5 text-center">Jumlah</th>

                    <th className="p-5 text-left">Status</th>

                    {/* Kolom aksi hanya muncul jika login */}
                    {user && <th className="p-5 text-center">Aksi</th>}
                  </tr>
                </thead>

                <tbody>
                  {currentData.length > 0 ? (
                    currentData.map((item, index) => {
                      const status = item.jumlah > 0 ? "Tersedia" : "Habis";

                      return (
                        <motion.tr
                          key={item.id}
                          initial={{
                            opacity: 0,
                            x: -50,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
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

                          <td className="p-5">
                            <span
                              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                status === "Tersedia"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {status}
                            </span>
                          </td>

                          {/* Aksi */}
                          {user && (
                            <td className="p-5">
                              <div className="flex items-center justify-center gap-2 flex-wrap">
                                {/* Tombol Ambil */}
                                <button
                                  onClick={() => handleOpenModal(item)}
                                  disabled={item.jumlah === 0}
                                  className={`px-4 py-2 rounded-xl text-white text-sm font-semibold transition ${
                                    item.jumlah === 0
                                      ? "bg-gray-400 cursor-not-allowed"
                                      : "bg-green-500 hover:bg-green-600"
                                  }`}
                                >
                                  📦 Ambil
                                </button>

                                {/* Jika Admin */}
                                {user.level === "admin" && (
                                  <>
                                    <button
                                      onClick={() => handleOpenEditModal(item)}
                                      className="px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-semibold transition"
                                    >
                                      ✏️ Edit
                                    </button>

                                    <button
                                      onClick={() => handleHapusBarang(item)}
                                      className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition"
                                    >
                                      🗑️ Hapus
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          )}
                        </motion.tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={user ? 6 : 5}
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
                <span className="font-bold">{filteredBarang.length}</span>
              </p>

              <div className="flex items-center gap-2">
                {/* Prev */}
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                >
                  ←
                </button>

                {/* Number */}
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

                {/* Next */}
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

      {isModalOpen && selectedBarang && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl"
          >
            <h2 className="text-2xl font-bold mb-4">📦 Ambil Barang</h2>

            <div className="space-y-3">
              <p>
                <span className="font-semibold">Nama:</span>{" "}
                {selectedBarang.nama}
              </p>

              <p>
                <span className="font-semibold">Stok:</span>{" "}
                {selectedBarang.jumlah}
              </p>

              <p>
                <span className="font-semibold">Kategori:</span>{" "}
                {selectedBarang.kategori}
              </p>

              {/* INPUT JUMLAH */}
              <div>
                <label className="block mb-2 font-semibold">Jumlah Ambil</label>

                <input
                  type="number"
                  min={1}
                  max={selectedBarang.jumlah}
                  value={jumlahAmbil}
                  onChange={(e) => setJumlahAmbil(Number(e.target.value))}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>
            </div>

            {/* BUTTON ACTION */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                Batal
              </button>

              <button
                onClick={handleAmbilBarang}
                disabled={loadingSubmit || selectedBarang.jumlah === 0}
                className="px-5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white"
              >
                {loadingSubmit ? "Memproses..." : "Konfirmasi"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {isEditModalOpen && editBarang && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl"
          >
            <h2 className="text-2xl font-bold mb-4">✏️ Edit Barang</h2>

            <div className="space-y-3">
              <div>
                <label className="font-semibold">Nama Barang</label>
                <input
                  value={editNama}
                  onChange={(e) => setEditNama(e.target.value)}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-semibold">Kategori</label>
                <select
                  value={editKategori}
                  onChange={(e) => setEditKategori(e.target.value)}
                  className="w-full px-4 py-3 border rounded-xl bg-white"
                >
                  {kategoriEditList.map((kat, index) => (
                    <option key={index} value={kat}>
                      {kat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold">Jumlah</label>
                <input
                  type="number"
                  value={editJumlah}
                  onChange={(e) => setEditJumlah(Number(e.target.value))}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                Batal
              </button>

              <button
                onClick={handleEditBarang}
                disabled={loadingSubmit}
                className="px-5 py-2 rounded-xl bg-yellow-600 hover:bg-yellow-700 text-white"
              >
                {loadingSubmit ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl"
          >
            <h2 className="text-2xl font-bold mb-4">➕ Tambah Barang</h2>

            <div className="space-y-3">
              <div>
                <label className="font-semibold">Nama Barang</label>
                <input
                  value={newNama}
                  onChange={(e) => setNewNama(e.target.value)}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-semibold">Kategori</label>
                <select
                  value={newKategori}
                  onChange={(e) => setNewKategori(e.target.value)}
                  className="w-full px-4 py-3 border rounded-xl bg-white"
                >
                  <option value="">Pilih kategori</option>
                  {kategoriList
                    .filter((k) => k !== "Semua")
                    .map((kat, i) => (
                      <option key={i} value={kat}>
                        {kat}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="font-semibold">Jumlah</label>
                <input
                  type="number"
                  value={newJumlah}
                  onChange={(e) => setNewJumlah(Number(e.target.value))}
                  className="w-full px-4 py-3 border rounded-xl"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                Batal
              </button>

              <button
                onClick={handleTambahBarang}
                disabled={loadingSubmit}
                className="px-5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white"
              >
                {loadingSubmit ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
