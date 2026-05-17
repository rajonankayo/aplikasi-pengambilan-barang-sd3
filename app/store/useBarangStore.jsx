import { create } from "zustand";

const GAS_URL =
  "https://script.google.com/macros/s/AKfycbyaqbhvh4d5sGRv8eI2okdIP7rJJojIh462cVnyLC3Q_tHtotANl-EniD2k84JkOYCs/exec";

const useBarangStore = create((set, get) => ({
  barang: [],
  loading: false,
  lastFetch: null,

  fetchBarang: async (force = false) => {
    const { barang, lastFetch } = get();
    const now = Date.now();

    // cache 5 menit
    if (
      !force &&
      barang.length > 0 &&
      lastFetch &&
      now - lastFetch < 5 * 60 * 1000
    ) {
      return;
    }

    set({ loading: true });

    try {
      const response = await fetch(`${GAS_URL}?sheet=data_barang`);
      const res = await response.json();

      if (!res.success) {
        console.error("GAS error:", res.message);
        set({ loading: false });
        return;
      }

      const hasil = (res.data || []).map((item) => ({
        id: item.id_barang,
        nama: item.nama_barang,
        kategori: item.kategori_barang,
        jumlah: Number(item.jumlah_barang ?? 0),
      }));

      set({
        barang: hasil,
        lastFetch: Date.now(),
      });
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      set({ loading: false });
    }
  },
}));

export default useBarangStore;
