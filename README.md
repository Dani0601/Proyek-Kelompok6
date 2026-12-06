# Sticky Milk — Proyek Kelompok 6 (Kelas B)

Aplikasi kasir (*Point of Sale*), manajemen stok bahan baku, laporan keuangan, dan prediksi penjualan on-device (TFLite) untuk UMKM **Sticky Milk**, dibangun dengan **Expo SDK 58 (React Native + Expo Router + TypeScript)** dan **Supabase**.

## Cara Menjalankan (Development)
```bash
cd kelompok6
npm install
npm start
```

## Cara Build (EAS Build)
```bash
cd kelompok6
# Build APK untuk pengujian & distribusi internal
npx eas-cli build --platform android --profile preview
# Build AAB untuk rilis produksi
npx eas-cli build --platform android --profile production
```

## Dokumentasi
- **User Guide:** [kelompok6/docs/USER-GUIDE.md](kelompok6/docs/USER-GUIDE.md)
- **Skrip Video Demo:** [kelompok6/docs/skrip-video-demo.md](kelompok6/docs/skrip-video-demo.md)
- **Draft Laporan UAS:** [kelompok6/docs/LAPORAN-UAS-DRAFT.md](kelompok6/docs/LAPORAN-UAS-DRAFT.md)
- **Screenshot Perangkat:** `kelompok6/docs/screenshot/`
