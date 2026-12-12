import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  ShoppingBag,
  Star,
  Store,
} from 'lucide-react';
import StatusBadge from './ui/StatusBadge';
import { formatRupiah } from '../data/mockData';

export default function ProductCard({ item, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isOutOfStock = item.stock <= 0;
  const effectiveStatus = isOutOfStock
    ? 'Sudah Diambil'
    : item.stock <= 3
      ? 'Hampir Habis'
      : item.status || 'Tersedia';

  return (
    <article className="group bg-white border border-emerald-900/12 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <button
        type="button"
        onClick={() => onSelect?.(item)}
        aria-label={`Lihat detail ${item.name} dari ${item.storeName}`}
        className="w-full text-left flex flex-col h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-inset"
      >
        {/* Foto Produk + Fallback Ikon + Badge Diskon & Status */}
        <div className="relative aspect-16/10 w-full overflow-hidden bg-primary-soft flex items-center justify-center text-primary">
          <ShoppingBag className="w-10 h-10 opacity-45" aria-hidden="true" />
          {!imgFailed && item.image && (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className={[
                'absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105',
                isOutOfStock ? 'grayscale opacity-75' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          )}

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary text-white text-xs font-semibold shadow-xs">
            Hemat {item.discountPercent}%
          </span>

          <div className="absolute top-3 right-3">
            <StatusBadge
              status={isOutOfStock ? 'Sudah Diambil' : effectiveStatus}
              className="bg-ivory/95 backdrop-blur-xs shadow-xs"
            />
          </div>

          <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-md bg-ivory/95 backdrop-blur-xs text-gray-700 text-[11px] font-medium border border-emerald-900/10">
            {item.category}
          </span>
        </div>

        {/* Isi Kartu */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
          <div className="space-y-2">
            {/* Nama Toko & Jarak */}
            <div className="flex items-center justify-between gap-2 text-xs text-gray-600">
              <span className="inline-flex items-center gap-1.5 font-semibold text-primary truncate">
                <Store className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.storeName}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-gray-500 shrink-0">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                {item.distanceLabel}
              </span>
            </div>

            {/* Nama Paket */}
            <h3 className="font-heading text-lg font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug">
              {item.name}
            </h3>

            {/* Lokasi Kecamatan/Kota & Rating */}
            <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
              <span className="truncate">{item.location}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-gray-700 shrink-0">
                <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                {item.rating}
              </span>
            </div>

            {/* Harga Diskon, Harga Coret & Stok */}
            <div className="pt-1.5 flex items-baseline justify-between gap-2 flex-wrap">
              <div className="flex items-baseline gap-2">
                <span className="font-heading text-xl font-bold text-primary">
                  {formatRupiah(item.discountPrice)}
                </span>
                <span className="text-xs text-gray-400 line-through">
                  {formatRupiah(item.originalPrice)}
                </span>
              </div>
              <span
                className={[
                  'text-xs font-medium',
                  isOutOfStock
                    ? 'text-gray-400'
                    : item.stock <= 3
                      ? 'text-amber-700'
                      : 'text-gray-500',
                ].join(' ')}
              >
                {isOutOfStock ? 'Stok habis' : `Sisa ${item.stock} paket`}
              </span>
            </div>
          </div>

          {/* Batas Waktu Pengambilan & CTA Detail */}
          <div className="pt-3.5 border-t border-emerald-900/10 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-gray-600">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span>Ambil {item.pickupTime} WIB</span>
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:translate-x-0.5 transition-transform">
              <span>{isOutOfStock ? 'Detail' : 'Pesan'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
