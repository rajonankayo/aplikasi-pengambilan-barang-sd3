import { create } from "zustand";

const GAS_URL =
  "https://script.google.com/macros/s/AKfycbyaqbhvh4d5sGRv8eI2okdIP7rJJojIh462cVnyLC3Q_tHtotANl-EniD2k84JkOYCs/exec";

const useRiwayatStore = create((set, get) => ({
  riwayat: [],
  loading: false,
  lastFetch: null,

  fetchRiwayat: async (force = false) => {
    const { riwayat, lastFetch } = get();
    const now = Date.now();

    // cache 5 menit (bisa di-bypass dengan force)
    if (
      !force &&
      riwayat.length > 0 &&
      lastFetch &&
      now - lastFetch < 5 * 60 * 1000
    ) {
      return;
    }

    set({ loading: true });

    try {
      const response = await fetch(`${GAS_URL}?sheet=riwayat`);
      const res = await response.json();

      if (!res.success) {
        console.error("GAS error:", res.message);
        set({ loading: false });
        return;
      }

      const hasil = (res.data || []).map((item) => ({
        id: item.id_riwayat,
        nama: item.nama,
        nama_barang: item.nama_barang,
        kategori: item.kategori_barang,
        jumlah: Number(item.jumlah_barang),

        tanggal: item.tanggal
          ? new Date(item.tanggal).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "-",
      }));

      set({
        riwayat: hasil,
        lastFetch: Date.now(),
      });
    } catch (error) {
      console.error("Error Fetch Riwayat:", error);
    } finally {
      set({ loading: false });
    }
  },
}));

export default useRiwayatStore;
