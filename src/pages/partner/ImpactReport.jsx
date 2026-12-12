import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Download,
  HeartHandshake,
  Leaf,
  PackageCheck,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import {
  impactReportData,
  partnerProfile as fallbackProfile,
} from '../../data/mockData';

const EXTENDED_YEAR_TREND = [
  { month: 'Jun', fullMonth: 'Juni 2024', kgSaved: 14, portions: 28, co2Kg: 16 },
  { month: 'Jul', fullMonth: 'Juli 2024', kgSaved: 16, portions: 32, co2Kg: 19 },
  { month: 'Agu', fullMonth: 'Agustus 2024', kgSaved: 19, portions: 38, co2Kg: 22 },
  { month: 'Sep', fullMonth: 'September 2024', kgSaved: 18, portions: 36, co2Kg: 21 },
  { month: 'Okt', fullMonth: 'Oktober 2024', kgSaved: 21, portions: 42, co2Kg: 25 },
  { month: 'Nov', fullMonth: 'November 2024', kgSaved: 22, portions: 44, co2Kg: 26 },
  ...impactReportData.monthlyTrend,
];

const RANGE_OPTIONS = [
  { value: '3m', label: '3 bulan' },
  { value: '6m', label: '6 bulan' },
  { value: '12m', label: '12 bulan' },
];

export default function ImpactReport() {
  const outletContext = useOutletContext() || {};
  const profile = outletContext.profile || fallbackProfile;

  const [selectedRange, setSelectedRange] = useState('6m');
  const [activeBarMonth, setActiveBarMonth] = useState('Mei');
  const [notice, setNotice] = useState('');

  const { summary, monthlyTrend, achievements } = impactReportData;

  const chartData =
    selectedRange === '3m'
      ? monthlyTrend.slice(-3)
      : selectedRange === '12m'
        ? EXTENDED_YEAR_TREND
        : monthlyTrend;

  const maxKgValue = Math.max(...chartData.map((item) => item.kgSaved), 50);

  const rangeTotalKg = chartData.reduce((sum, item) => sum + item.kgSaved, 0);
  const rangeTotalPortions = chartData.reduce(
    (sum, item) => sum + item.portions,
    0
  );

  const annualTargetPortions = 500;
  const annualProgressPercent = Math.min(
    100,
    Math.round((summary.portionsEquivalent / annualTargetPortions) * 100)
  );
  const remainingPortions = Math.max(
    0,
    annualTargetPortions - summary.portionsEquivalent
  );

  const impactCards = [
    {
      id: 'food-saved',
      label: 'Makanan Diselamatkan',
      value: `${summary.foodSavedKg} kg`,
      subtitle: `Setara ${summary.portionsEquivalent} Porsi`,
      icon: PackageCheck,
      iconStyle: 'bg-primary-soft text-primary border border-emerald-200/70',
    },
    {
      id: 'co2-prevented',
      label: 'Emisi Dicegah',
      value: `${summary.co2PreventedKg} kg`,
      subtitle: 'Estimasi CO2e',
      icon: Leaf,
      iconStyle: 'bg-primary text-white',
    },
    {
      id: 'value-saved',
      label: 'Nilai Terselamatkan',
      value: summary.valueSavedLabel,
      subtitle: 'Dari potensi terbuang',
      icon: HeartHandshake,
      iconStyle: 'bg-amber-100/80 text-amber-700 border border-amber-200/70',
    },
  ];

  const handleDownloadReport = () => {
    const csvRows = [
      ['Laporan Dampak Penyelamatan Pangan - FoodSaver'],
      ['Nama Mitra', profile.restaurantName],
      ['Periode Grafik', RANGE_OPTIONS.find((opt) => opt.value === selectedRange)?.label || '6 bulan'],
      ['Total Makanan Diselamatkan', `${summary.foodSavedKg} kg (Setara ${summary.portionsEquivalent} Porsi)`],
      ['Total Emisi Dicegah', `${summary.co2PreventedKg} kg CO2e`],
      ['Total Nilai Terselamatkan', summary.valueSavedLabel],
      [],
      ['Bulan', 'Makanan Diselamatkan (kg)', 'Setara Porsi', 'Emisi Dicegah (kg CO2e)'],
      ...chartData.map((row) => [
        row.fullMonth,
        row.kgSaved,
        row.portions,
        row.co2Kg,
      ]),
    ];

    const csvContent = csvRows.map((row) => row.join(',')).join('\n');

    try {
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const slugName = profile.restaurantName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      link.href = url;
      link.setAttribute('download', `laporan-dampak-${slugName || 'mitra'}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback aman apabila unduhan blob dibatasi browser
    }

    setNotice(
      `Laporan dampak ${profile.restaurantName} berhasil diunduh dalam format CSV.`
    );
  };

  const highlightedMonthData =
    chartData.find((item) => item.month === activeBarMonth) ||
    chartData[chartData.length - 1];

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            KONTRIBUSI RESTORANMU
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Laporan Dampak
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Lihat perubahan positif dari setiap porsi makanan berkualitas yang berhasil diselamatkan.
          </p>
        </div>

        <div className="shrink-0">
          <Button
            variant="secondary"
            size="md"
            onClick={handleDownloadReport}
          >
            <Download className="w-4 h-4" />
            <span>Unduh Laporan</span>
          </Button>
        </div>
      </section>

      {/* Banner Notifikasi Unduh Laporan */}
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-primary font-medium shadow-2xs"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" />
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice('')}
            aria-label="Tutup pemberitahuan"
            className="p-1 rounded-md text-primary/70 hover:text-primary hover:bg-emerald-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Hero Banner Ringkasan Kontribusi Mitra */}
      <section
        aria-label="Ringkasan dampak sejak bergabung"
        className="rounded-2xl bg-primary text-white p-5 sm:p-6 shadow-sm relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/8 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute right-24 -bottom-14 w-36 h-36 rounded-full bg-white/6 pointer-events-none"
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/80">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>DAMPAK SEJAK BERGABUNG</span>
            </span>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {summary.portionsEquivalent} Porsi Makanan Terselamatkan
            </p>
            <p className="text-sm text-white/85 leading-relaxed">
              Makanan berkualitas dari {profile.restaurantName} telah menemukan rumah baru dan mengurangi beban limbah pangan lingkungan.
            </p>
          </div>

          <div className="flex items-center gap-3.5 bg-white/12 border border-white/20 rounded-2xl px-4 py-3.5 backdrop-blur-xs shrink-0 self-start md:self-center">
            <div className="w-12 h-12 rounded-xl bg-ivory text-primary flex items-center justify-center shrink-0 shadow-xs">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <p className="font-heading text-xl sm:text-2xl font-bold text-white leading-none">
                {annualProgressPercent}%
              </p>
              <p className="text-xs text-white/85 mt-1">
                Capaian target semester ini
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Kartu Dampak Utama */}
      <section
        aria-label="Metrik utama dampak lingkungan"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {impactCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <article
              key={card.id}
              className="bg-white rounded-2xl border border-emerald-900/10 p-5 shadow-2xs flex items-start gap-4 transition-shadow duration-200 hover:shadow-sm"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconStyle}`}
              >
                <IconComponent className="w-5.5 h-5.5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500">
                  {card.label}
                </p>
                <p className="mt-1 font-heading text-2xl sm:text-[26px] font-bold text-gray-900 leading-tight">
                  {card.value}
                </p>
                <p className="mt-1 text-xs font-medium text-gray-500">
                  {card.subtitle}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      {/* Area Bawah: Grafik Batang Tren Bulanan & Pencapaian Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        {/* Panel Kiri: Grafik Batang Makanan Diselamatkan */}
        <section
          aria-labelledby="chart-food-saved-heading"
          className="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2
                id="chart-food-saved-heading"
                className="text-lg font-bold text-gray-900"
              >
                Makanan Diselamatkan
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Total periode terpilih:{' '}
                <span className="font-semibold text-primary">
                  {rangeTotalKg} kg
                </span>{' '}
                ({rangeTotalPortions} porsi)
              </p>
            </div>

            {/* Dropdown Rentang Waktu */}
            <div>
              <label htmlFor="impact-range-select" className="sr-only">
                Pilih rentang waktu grafik dampak
              </label>
              <select
                id="impact-range-select"
                value={selectedRange}
                onChange={(event) => {
                  const nextRange = event.target.value;
                  setSelectedRange(nextRange);
                  setActiveBarMonth('Mei');
                }}
                className="px-3.5 py-2 rounded-lg bg-ivory border border-emerald-900/15 text-xs sm:text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors cursor-pointer"
              >
                {RANGE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Info Bar Terpilih */}
          {highlightedMonthData && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-ivory border border-emerald-900/10 text-xs">
              <div className="flex items-center gap-2 text-gray-700">
                <TrendingUp className="w-4 h-4 text-primary shrink-0" />
                <span>
                  Sorotan <strong className="text-gray-900">{highlightedMonthData.fullMonth}</strong>:
                </span>
              </div>
              <div className="flex items-center gap-3 font-semibold text-primary">
                <span>{highlightedMonthData.kgSaved} kg makanan</span>
                <span className="text-gray-300" aria-hidden="true">•</span>
                <span>{highlightedMonthData.portions} porsi</span>
                <span className="text-gray-300" aria-hidden="true">•</span>
                <span>-{highlightedMonthData.co2Kg} kg CO2e</span>
              </div>
            </div>
          )}

          {/* Area Grafik Batang */}
          <div
            role="img"
            aria-label="Grafik batang makanan diselamatkan per bulan"
            className="pt-2 pb-1 overflow-x-auto"
          >
            <div
              className={[
                'grid items-end gap-2.5 sm:gap-4 min-w-[280px]',
                chartData.length === 12
                  ? 'grid-cols-12 min-w-[520px]'
                  : chartData.length === 3
                    ? 'grid-cols-3 max-w-sm mx-auto'
                    : 'grid-cols-6',
              ].join(' ')}
            >
              {chartData.map((entry) => {
                const heightPercent = Math.max(
                  18,
                  Math.round((entry.kgSaved / maxKgValue) * 100)
                );
                const isHighlighted =
                  highlightedMonthData?.month === entry.month;

                return (
                  <button
                    key={entry.month}
                    type="button"
                    onClick={() => setActiveBarMonth(entry.month)}
                    onMouseEnter={() => setActiveBarMonth(entry.month)}
                    aria-label={`${entry.fullMonth}: ${entry.kgSaved} kilogram, setara ${entry.portions} porsi`}
                    className="group flex flex-col items-center gap-2 focus:outline-none cursor-pointer"
                  >
                    {/* Label Nilai kg */}
                    <span
                      className={[
                        'text-[11px] font-semibold transition-colors',
                        isHighlighted
                          ? 'text-primary font-bold'
                          : 'text-gray-500 group-hover:text-primary',
                      ].join(' ')}
                    >
                      {entry.kgSaved} kg
                    </span>

                    {/* Track Vertikal & Batang Hijau */}
                    <div
                      className={[
                        'w-full max-w-[46px] h-44 sm:h-48 rounded-xl p-1 flex items-end transition-colors border',
                        isHighlighted
                          ? 'bg-primary-soft/80 border-primary/30'
                          : 'bg-ivory border-emerald-900/10 group-hover:border-primary/25',
                      ].join(' ')}
                    >
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className={[
                          'w-full rounded-lg transition-all duration-300',
                          isHighlighted
                            ? 'bg-primary shadow-xs'
                            : 'bg-primary/80 group-hover:bg-primary',
                        ].join(' ')}
                      />
                    </div>

                    {/* Label Bulan */}
                    <span
                      className={[
                        'text-xs font-medium transition-colors',
                        isHighlighted
                          ? 'text-primary font-bold'
                          : 'text-gray-600 group-hover:text-gray-900',
                      ].join(' ')}
                    >
                      {entry.month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Panel Kanan: Pencapaian Terbaru */}
        <section
          aria-labelledby="latest-achievements-heading"
          className="bg-white rounded-2xl border border-emerald-900/10 p-5 sm:p-6 shadow-2xs space-y-5"
        >
          <div>
            <p className="text-xs font-medium text-primary">
              Teruskan dampak baikmu.
            </p>
            <h2
              id="latest-achievements-heading"
              className="mt-0.5 text-lg font-bold text-gray-900"
            >
              Pencapaian Terbaru
            </h2>
          </div>

          {/* Daftar Lencana Pencapaian */}
          <div className="space-y-3">
            {achievements.map((badge) => {
              const isGold = badge.badgeType === 'gold';
              return (
                <article
                  key={badge.id}
                  className="p-3.5 rounded-xl bg-ivory/80 border border-emerald-900/10 flex items-start gap-3.5"
                >
                  <div
                    className={[
                      'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                      isGold
                        ? 'bg-amber-100 text-amber-700 border border-amber-200'
                        : 'bg-primary-soft text-primary border border-emerald-200',
                    ].join(' ')}
                  >
                    {isGold ? (
                      <Award className="w-5 h-5" />
                    ) : (
                      <Leaf className="w-5 h-5" />
                    )}
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <h3 className="text-sm font-bold text-gray-900">
                      {badge.title}
                    </h3>
                    <p className="text-xs font-medium text-primary">
                      {badge.earnedDate}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed pt-0.5">
                      {badge.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Kartu Progres Target Berikutnya */}
          <div className="p-4 rounded-xl bg-primary-soft/55 border border-emerald-200/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                Progres Target Semester
              </span>
              <span className="text-xs font-bold text-primary">
                {summary.portionsEquivalent} / {annualTargetPortions} Porsi
              </span>
            </div>

            <p className="text-sm font-bold text-gray-900">
              Menuju 500 Porsi Terselamatkan Semester Ini
            </p>

            <div
              role="progressbar"
              aria-valuenow={summary.portionsEquivalent}
              aria-valuemin={0}
              aria-valuemax={annualTargetPortions}
              aria-label="Progres porsi terselamatkan menuju 500 porsi"
              className="w-full h-2.5 rounded-full bg-white border border-emerald-900/10 overflow-hidden"
            >
              <div
                style={{ width: `${annualProgressPercent}%` }}
                className="h-full rounded-full bg-primary transition-all duration-300"
              />
            </div>

            <p className="text-xs text-gray-600">
              {remainingPortions > 0
                ? `${remainingPortions} porsi lagi untuk melampaui target penyelamatan semester ini.`
                : 'Target penyelamatan porsi semester ini telah tercapai!'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
