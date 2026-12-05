import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Platform, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { requireOptionalNativeModule } from 'expo';

import PageTemplate from '@/components/templates/PageTemplate';
import PerkiraanVsKenyataan from '@/components/organisms/PerkiraanVsKenyataan';
import { ambilTransaksi, ambilStokMasuk } from '@/lib/transaksi-api';
import type { DetailTransaksi } from '@/utils/detail-transaksi';
import { showAlert } from '@/utils/show-alert';

type Mode = 'Tanggal' | 'Bulan' | 'Tahun';
const MODE: Mode[] = ['Tanggal', 'Bulan', 'Tahun'];

type Jenis = 'masuk' | 'keluar';
type FilterJenis = 'Semua' | 'Pemasukan' | 'Pengeluaran';
const FILTER_JENIS: FilterJenis[] = ['Semua', 'Pemasukan', 'Pengeluaran'];

type Catatan = {
  id: string;
  jenis: Jenis;
  judul: string;
  tgl: string; // YYYY-MM-DD
  jam: string;
  keterangan: string;
  nominal: number;
};

const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const formatRupiah = (angka: number) =>
  'Rp ' + Math.abs(angka).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const formatSaldo = (angka: number) => (angka < 0 ? '-' : '') + formatRupiah(angka);

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const jamDari = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

const escCsv = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
const escHtml = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function buatCsvLaporan(
  periode: string,
  filter: FilterJenis,
  pendapatan: number,
  pengeluaran: number,
  saldo: number,
  data: Catatan[]
): string {
  const header = ['Tanggal', 'Jam', 'Jenis', 'Judul', 'Keterangan', 'Nominal'];
  const rows = data.map((c) => [
    escCsv(c.tgl),
    escCsv(c.jam),
    escCsv(c.jenis === 'masuk' ? 'Pemasukan' : 'Pengeluaran'),
    escCsv(c.judul),
    escCsv(c.keterangan),
    c.jenis === 'masuk' ? c.nominal : -c.nominal,
  ]);

  return [
    `Laporan Keuangan Sticky Milk,${escCsv(periode)},Filter: ${escCsv(filter)}`,
    `Pendapatan,${pendapatan},Pengeluaran,${pengeluaran},Saldo,${saldo}`,
    '',
    header.join(','),
    ...rows.map((r) => r.join(',')),
  ].join('\n');
}

function buatTeksLaporan(
  periode: string,
  filter: FilterJenis,
  pendapatan: number,
  pengeluaran: number,
  saldo: number,
  data: Catatan[]
): string {
  const garis = '--------------------------------';
  const rincian = data
    .map(
      (c) =>
        `${c.tgl} ${c.jam} | ${c.jenis === 'masuk' ? '+' : '-'}${formatRupiah(c.nominal)}\n  ${c.judul} (${c.keterangan})`
    )
    .join('\n');

  return [
    'LAPORAN KEUANGAN STICKY MILK',
    `Periode : ${periode}`,
    `Filter  : ${filter}`,
    garis,
    `Pendapatan  : ${formatRupiah(pendapatan)}`,
    `Pengeluaran : ${formatRupiah(pengeluaran)}`,
    `Saldo       : ${formatSaldo(saldo)}`,
    garis,
    `Rincian (${data.length} catatan):`,
    rincian,
  ].join('\n');
}

function buatHtmlLaporan(
  periode: string,
  filter: FilterJenis,
  pendapatan: number,
  pengeluaran: number,
  saldo: number,
  data: Catatan[]
): string {
  const baris = data
    .map(
      (c) => `
      <tr>
        <td>${escHtml(c.tgl)} ${escHtml(c.jam)}</td>
        <td>${c.jenis === 'masuk' ? 'Pemasukan' : 'Pengeluaran'}</td>
        <td>${escHtml(c.judul)}</td>
        <td>${escHtml(c.keterangan)}</td>
        <td style="text-align:right;color:${c.jenis === 'masuk' ? '#2E7D32' : '#C62828'};">
          ${c.jenis === 'masuk' ? '+' : '-'}${formatRupiah(c.nominal)}
        </td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: Arial, sans-serif; color: #3B2A1E; padding: 20px; font-size: 12px; }
    h1 { font-size: 18px; margin: 0 0 4px; }
    .sub { color: #8A7A6B; margin-bottom: 14px; }
    .ringkas { display: flex; gap: 12px; margin-bottom: 16px; }
    .kotak { border: 1px solid #E5D4C3; border-radius: 8px; padding: 10px 14px; flex: 1; }
    .label { font-size: 11px; color: #8A7A6B; }
    .nilai { font-size: 15px; font-weight: bold; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border-bottom: 1px solid #F0E2D2; padding: 7px 6px; text-align: left; }
    th { background: #FBF6F0; font-size: 11px; color: #8A7A6B; }
  </style>
</head>
<body>
  <h1>Laporan Keuangan Sticky Milk</h1>
  <div class="sub">Periode: ${escHtml(periode)} · Filter: ${escHtml(filter)}</div>
  <div class="ringkas">
    <div class="kotak"><div class="label">Pendapatan</div><div class="nilai" style="color:#2E7D32;">${formatRupiah(pendapatan)}</div></div>
    <div class="kotak"><div class="label">Pengeluaran</div><div class="nilai" style="color:#C62828;">${formatRupiah(pengeluaran)}</div></div>
    <div class="kotak"><div class="label">Saldo</div><div class="nilai">${formatSaldo(saldo)}</div></div>
  </div>
  <table>
    <thead><tr><th>Waktu</th><th>Jenis</th><th>Rincian</th><th>Keterangan</th><th style="text-align:right;">Nominal</th></tr></thead>
    <tbody>${baris}</tbody>
  </table>
</body>
</html>`;
}

export default function LaporanScreen() {
  const [semua, setSemua] = useState<Catatan[]>([]);
  // transaksi mentah, dipakai bagian "Perkiraan vs Kenyataan" (tanpa permintaan tambahan ke Supabase)
  const [trxMentah, setTrxMentah] = useState<DetailTransaksi[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [gagal, setGagal] = useState(false);

  const [mode, setMode] = useState<Mode>('Tanggal');
  const [filterJenis, setFilterJenis] = useState<FilterJenis>('Semua');
  const [acuan, setAcuan] = useState(new Date());
  const [sedangEkspor, setSedangEkspor] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let aktif = true;
      (async () => {
        const [trx, stok] = await Promise.all([ambilTransaksi(), ambilStokMasuk()]);
        if (!aktif) return;

        if (trx === null || stok === null) {
          setGagal(true);
        } else {
          setGagal(false);
          const pemasukan: Catatan[] = trx.map((t) => {
            const d = new Date(t.waktu);
            return {
              id: `trx-${t.id}-${t.waktu}`,
              jenis: 'masuk',
              judul: `${t.id} · ${t.items.map((i) => `${i.nama} × ${i.qty}`).join(', ')}`,
              tgl: toIso(d),
              jam: jamDari(d),
              keterangan: t.metode,
              nominal: t.total,
            };
          });
          const pengeluaran: Catatan[] = stok.map((s) => {
            const d = new Date(s.tanggal);
            return {
              id: `sm-${s.id}`,
              jenis: 'keluar',
              judul: `Beli ${s.nama} ${s.jumlah} ${s.satuan}`.trim(),
              tgl: toIso(d),
              jam: jamDari(d),
              keterangan: s.catatan || 'Stok masuk',
              nominal: s.harga,
            };
          });
          setSemua([...pemasukan, ...pengeluaran]);
          setTrxMentah(trx);
        }
        setMemuat(false);
      })();
      return () => {
        aktif = false;
      };
    }, [])
  );

  const geser = (arah: 1 | -1) => {
    const d = new Date(acuan);
    if (mode === 'Tanggal') d.setDate(d.getDate() + arah);
    else if (mode === 'Bulan') d.setMonth(d.getMonth() + arah, 1);
    else d.setFullYear(d.getFullYear() + arah, 0, 1);
    setAcuan(d);
  };

  const labelPeriode =
    mode === 'Tanggal'
      ? `${acuan.getDate()} ${NAMA_BULAN[acuan.getMonth()]} ${acuan.getFullYear()}`
      : mode === 'Bulan'
      ? `${NAMA_BULAN[acuan.getMonth()]} ${acuan.getFullYear()}`
      : `${acuan.getFullYear()}`;

  const cocok = (tgl: string) => {
    if (mode === 'Tanggal') return tgl === toIso(acuan);
    if (mode === 'Bulan') return tgl.startsWith(`${acuan.getFullYear()}-${pad(acuan.getMonth() + 1)}`);
    return tgl.startsWith(`${acuan.getFullYear()}`);
  };

  const dataTampil = semua
    .filter((c) => cocok(c.tgl))
    .sort((a, b) => (b.tgl + b.jam).localeCompare(a.tgl + a.jam));

  const pendapatan = dataTampil.filter((c) => c.jenis === 'masuk').reduce((j, c) => j + c.nominal, 0);
  const pengeluaran = dataTampil.filter((c) => c.jenis === 'keluar').reduce((j, c) => j + c.nominal, 0);
  const saldo = pendapatan - pengeluaran;

  const dataRincian = dataTampil.filter((c) =>
    filterJenis === 'Semua' ? true : filterJenis === 'Pemasukan' ? c.jenis === 'masuk' : c.jenis === 'keluar'
  );

  const handleEkspor = async () => {
    if (memuat || sedangEkspor) return;
    if (dataRincian.length === 0) {
      showAlert('Ekspor Laporan', 'Belum ada catatan pada periode ini untuk diekspor.');
      return;
    }

    setSedangEkspor(true);
    try {
      if (Platform.OS === 'web') {
        const csv = '\uFEFF' + buatCsvLaporan(labelPeriode, filterJenis, pendapatan, pengeluaran, saldo, dataRincian);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `laporan-sticky-milk-${toIso(acuan)}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        return;
      }

      if (requireOptionalNativeModule('ExpoPrint')) {
        const Print = await import('expo-print');
        await Print.printAsync({
          html: buatHtmlLaporan(labelPeriode, filterJenis, pendapatan, pengeluaran, saldo, dataRincian),
        });
      } else {
        await Share.share({
          title: `Laporan Keuangan ${labelPeriode}`,
          message: buatTeksLaporan(labelPeriode, filterJenis, pendapatan, pengeluaran, saldo, dataRincian),
        });
      }
    } catch (err) {
      const pesan = err instanceof Error ? err.message : String(err);
      if (!/cancel/i.test(pesan)) {
        showAlert('Gagal mengekspor', 'Terjadi kesalahan saat mengekspor laporan.');
      }
    } finally {
      setSedangEkspor(false);
    }
  };

  return (
    <PageTemplate>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.content}>
          <Text style={styles.judul}>Laporan Keuangan</Text>
          <Text style={styles.subjudul}>Saldo, pendapatan, dan pengeluaran</Text>

          <View style={styles.filterRow}>
            {MODE.map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.tab, mode === m && styles.tabAktif]}
                onPress={() => setMode(m)}
              >
                <Text style={[styles.tabText, mode === m && styles.tabTextAktif]}>{m}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.tombolHariIni} onPress={() => setAcuan(new Date())}>
              <Text style={styles.tombolHariIniText}>Hari ini</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.pemilih}>
            <TouchableOpacity style={styles.panah} onPress={() => geser(-1)}>
              <Text style={styles.panahText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.labelPeriode}>{labelPeriode}</Text>
            <TouchableOpacity style={styles.panah} onPress={() => geser(1)}>
              <Text style={styles.panahText}>›</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.kartuSaldo}>
            <Text style={styles.saldoLabel}>Saldo</Text>
            <Text style={styles.saldoAngka}>{formatSaldo(saldo)}</Text>
            <Text style={styles.saldoInfo}>{dataTampil.length} catatan pada periode ini</Text>
          </View>

          <View style={styles.rowKotak}>
            <View style={styles.kotak}>
              <Text style={styles.kotakLabel}>Pendapatan</Text>
              <Text style={[styles.kotakAngka, { color: '#2E7D32' }]}>{formatRupiah(pendapatan)}</Text>
            </View>
            <View style={styles.kotak}>
              <Text style={styles.kotakLabel}>Pengeluaran</Text>
              <Text style={[styles.kotakAngka, { color: '#C62828' }]}>{formatRupiah(pengeluaran)}</Text>
            </View>
          </View>

          <View style={styles.headerRiwayat}>
            <Text style={styles.riwayatJudul}>Rincian</Text>
            <TouchableOpacity onPress={handleEkspor} disabled={sedangEkspor || memuat}>
              <Text style={[styles.ekspor, (sedangEkspor || memuat) && { opacity: 0.5 }]}>
                {sedangEkspor ? 'Mengekspor…' : 'Ekspor'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.filterJenisRow}>
            {FILTER_JENIS.map((j) => (
              <TouchableOpacity
                key={j}
                style={[styles.chip, filterJenis === j && styles.chipAktif]}
                onPress={() => setFilterJenis(j)}
              >
                <Text style={[styles.chipText, filterJenis === j && styles.chipTextAktif]}>{j}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {memuat ? (
            <ActivityIndicator color="#8B5A3C" style={{ marginTop: 20 }} />
          ) : (
            <FlatList
              data={dataRincian}
              keyExtractor={(item) => item.id}
              ListHeaderComponent={
                gagal ? (
                  <Text style={styles.kosong}>Gagal memuat laporan. Periksa koneksi internet.</Text>
                ) : undefined
              }
              ListEmptyComponent={
                gagal ? undefined : <Text style={styles.kosong}>Belum ada catatan di periode ini.</Text>
              }
              ListFooterComponent={gagal ? undefined : <PerkiraanVsKenyataan transaksi={trxMentah} />}
              renderItem={({ item }) => {
                const masuk = item.jenis === 'masuk';
                return (
                  <View style={styles.kartuTrx}>
                    <View style={[styles.trxBadge, { backgroundColor: masuk ? '#DDF3E0' : '#FBE0E0' }]}>
                      <Text style={[styles.trxBadgeText, { color: masuk ? '#2E7D32' : '#C62828' }]}>
                        {masuk ? 'IN' : 'OUT'}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.trxProduk} numberOfLines={2}>{item.judul}</Text>
                      <Text style={styles.trxWaktu}>
                        {item.tgl} · {item.jam} · {item.keterangan}
                      </Text>
                    </View>
                    <Text style={[styles.trxTotal, { color: masuk ? '#2E7D32' : '#C62828' }]}>
                      {masuk ? '+' : '-'}{formatRupiah(item.nominal)}
                    </Text>
                  </View>
                );
              }}
            />
          )}
        </View>
      </SafeAreaView>
    </PageTemplate>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 22, paddingTop: 20, paddingBottom: 16 },
  judul: { fontSize: 26, fontWeight: 'bold', color: '#3B2A1E' },
  subjudul: { fontSize: 13, color: '#8A7A6B', marginTop: 2, marginBottom: 14 },
  filterRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0E2D2',
    marginRight: 8,
  },
  tabAktif: { backgroundColor: '#8B5A3C', borderColor: '#8B5A3C' },
  tabText: { fontSize: 12, fontWeight: '600', color: '#8B5A3C' },
  tabTextAktif: { color: '#FFFFFF' },
  tombolHariIni: { marginLeft: 'auto', paddingVertical: 8, paddingHorizontal: 6 },
  tombolHariIniText: { fontSize: 12, fontWeight: '600', color: '#C08A5B' },
  pemilih: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  panah: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3E3D3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  panahText: { fontSize: 22, color: '#8B5A3C', fontWeight: 'bold', marginTop: -2 },
  labelPeriode: { fontSize: 14, fontWeight: 'bold', color: '#3B2A1E' },
  kartuSaldo: {
    backgroundColor: '#8B5A3C',
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
  },
  saldoLabel: { color: '#F3E3D3', fontSize: 12 },
  saldoAngka: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold', marginVertical: 4 },
  saldoInfo: { color: '#F3E3D3', fontSize: 12 },
  rowKotak: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  kotak: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14 },
  kotakLabel: { fontSize: 11, color: '#8A7A6B' },
  kotakAngka: { fontSize: 16, fontWeight: 'bold', marginTop: 2 },
  headerRiwayat: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  riwayatJudul: { fontSize: 15, fontWeight: 'bold', color: '#3B2A1E' },
  ekspor: { fontSize: 12, color: '#C08A5B', fontWeight: '600' },
  filterJenisRow: { flexDirection: 'row', marginBottom: 10 },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0E2D2',
    marginRight: 8,
  },
  chipAktif: { backgroundColor: '#8B5A3C', borderColor: '#8B5A3C' },
  chipText: { fontSize: 11, fontWeight: '600', color: '#8B5A3C' },
  chipTextAktif: { color: '#FFFFFF' },
  kosong: { textAlign: 'center', color: '#8A7A6B', marginTop: 20, fontSize: 12 },
  kartuTrx: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
  },
  trxBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  trxBadgeText: { fontSize: 10, fontWeight: 'bold' },
  trxProduk: { fontSize: 13, fontWeight: '600', color: '#3B2A1E' },
  trxWaktu: { fontSize: 11, color: '#8A7A6B', marginTop: 2 },
  trxTotal: { fontSize: 13, fontWeight: 'bold' },
});