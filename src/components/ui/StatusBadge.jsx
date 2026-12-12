const STATUS_STYLES = {
  Aktif: {
    badge: 'bg-emerald-100 text-primary border-emerald-200',
    dot: 'bg-primary',
  },
  Tersedia: {
    badge: 'bg-emerald-100 text-primary border-emerald-200',
    dot: 'bg-primary',
  },
  'Hampir Habis': {
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    dot: 'bg-accent',
  },
  Baru: {
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    dot: 'bg-accent',
  },
  Disiapkan: {
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
    dot: 'bg-sky-600',
  },
  Selesai: {
    badge: 'bg-emerald-50 text-gray-700 border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  'Sudah Diambil': {
    badge: 'bg-gray-100 text-gray-600 border-gray-200',
    dot: 'bg-gray-400',
  },
};

const DEFAULT_STYLE = {
  badge: 'bg-gray-100 text-gray-700 border-gray-200',
  dot: 'bg-gray-400',
};

export default function StatusBadge({
  status = 'Aktif',
  showDot = true,
  className = '',
}) {
  const style = STATUS_STYLES[status] || DEFAULT_STYLE;

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium leading-none',
        style.badge,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showDot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`}
          aria-hidden="true"
        />
      )}
      {status}
    </span>
  );
}
