import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChefHat,
  Clock,
  Heart,
  Leaf,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import { recipes as initialRecipes } from '../../data/mockData';

const SUGGESTED_INGREDIENTS = [
  'nasi semalam',
  'telur',
  'wortel',
  'roti tawar',
  'pisang',
  'ayam suwir',
  'kentang',
  'tomat',
];

function normalizeIngredient(value) {
  return value
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function recipeMatchesChip(recipe, chip) {
  const target = normalizeIngredient(chip);
  if (!target) return true;

  const inIngredients = recipe.ingredients.some((ing) => {
    const normIng = normalizeIngredient(ing);
    return normIng.includes(target) || target.includes(normIng);
  });

  const inDetails = recipe.ingredientDetails.some((detail) =>
    normalizeIngredient(detail).includes(target)
  );

  const inTitle = normalizeIngredient(recipe.title).includes(target);

  return inIngredients || inDetails || inTitle;
}

export default function RecipeCatalog() {
  // State daftar resep lokal (mendukung toggle favorit)
  const [recipeList, setRecipeList] = useState(() =>
    initialRecipes.map((item) => ({ ...item }))
  );

  // State input chip bahan makanan interaktif
  const [ingredientInput, setIngredientInput] = useState('');
  const [selectedChips, setSelectedChips] = useState([]);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'favorites'
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [failedImages, setFailedImages] = useState({});

  // State modal detail resep ("Bahan" & "Langkah Memasak")
  const [activeRecipeId, setActiveRecipeId] = useState(null);
  const [checkedIngredients, setCheckedIngredients] = useState([]);
  const [completedSteps, setCompletedSteps] = useState([]);

  const activeRecipe = useMemo(
    () => recipeList.find((item) => item.id === activeRecipeId) || null,
    [recipeList, activeRecipeId]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(recipeList.map((r) => r.category)));
    return ['Semua', ...unique];
  }, [recipeList]);

  const favoriteCount = useMemo(
    () => recipeList.filter((r) => r.isFavorite).length,
    [recipeList]
  );

  // Tambah satu atau beberapa bahan (dipisah koma) menjadi chip hijau muda
  const addIngredientChip = useCallback((rawText) => {
    const parts = rawText
      .split(',')
      .map((part) => normalizeIngredient(part))
      .filter(Boolean);

    if (parts.length === 0) return;

    setSelectedChips((prev) => {
      const next = [...prev];
      parts.forEach((part) => {
        if (!next.includes(part)) {
          next.push(part);
        }
      });
      return next;
    });
    setIngredientInput('');
  }, []);

  const removeIngredientChip = useCallback((chipToRemove) => {
    setSelectedChips((prev) => prev.filter((chip) => chip !== chipToRemove));
  }, []);

  const toggleSuggestedChip = (suggestion) => {
    const norm = normalizeIngredient(suggestion);
    if (selectedChips.includes(norm)) {
      removeIngredientChip(norm);
    } else {
      addIngredientChip(norm);
    }
  };

  const handleInputKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      if (ingredientInput.trim()) {
        addIngredientChip(ingredientInput);
      }
    } else if (
      event.key === 'Backspace' &&
      !ingredientInput &&
      selectedChips.length > 0
    ) {
      setSelectedChips((prev) => prev.slice(0, -1));
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (ingredientInput.trim()) {
      addIngredientChip(ingredientInput);
    }
  };

  const handleToggleFavorite = (recipeId, event) => {
    if (event) {
      event.stopPropagation();
    }
    setRecipeList((prev) =>
      prev.map((item) =>
        item.id === recipeId
          ? { ...item, isFavorite: !item.isFavorite }
          : item
      )
    );
  };

  const handleResetFilters = () => {
    setSelectedChips([]);
    setIngredientInput('');
    setActiveTab('all');
    setSelectedCategory('Semua');
  };

  const handleOpenRecipeModal = (recipe) => {
    setActiveRecipeId(recipe.id);
    setCheckedIngredients([]);
    setCompletedSteps([]);
  };

  const handleCloseRecipeModal = useCallback(() => {
    setActiveRecipeId(null);
    setCheckedIngredients([]);
    setCompletedSteps([]);
  }, []);

  // Tutup modal dengan Escape & kunci scroll body saat modal terbuka
  useEffect(() => {
    if (!activeRecipeId) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleCloseRecipeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeRecipeId, handleCloseRecipeModal]);

  const filteredRecipes = useMemo(() => {
    return recipeList.filter((recipe) => {
      if (activeTab === 'favorites' && !recipe.isFavorite) {
        return false;
      }
      if (
        selectedCategory !== 'Semua' &&
        recipe.category !== selectedCategory
      ) {
        return false;
      }
      if (selectedChips.length > 0) {
        return selectedChips.every((chip) => recipeMatchesChip(recipe, chip));
      }
      return true;
    });
  }, [recipeList, activeTab, selectedCategory, selectedChips]);

  const toggleIngredientChecklist = (detail) => {
    setCheckedIngredients((prev) =>
      prev.includes(detail)
        ? prev.filter((item) => item !== detail)
        : [...prev, detail]
    );
  };

  const toggleStepCompleted = (stepIndex) => {
    setCompletedSteps((prev) =>
      prev.includes(stepIndex)
        ? prev.filter((idx) => idx !== stepIndex)
        : [...prev, stepIndex]
    );
  };

  const hasActiveFilters =
    selectedChips.length > 0 ||
    activeTab !== 'all' ||
    selectedCategory !== 'Semua';

  return (
    <div className="bg-ivory text-gray-800 pb-16">
      {/* HEADER & PENCARIAN CHIP BAHAN MAKANAN */}
      <section className="bg-primary-soft/85 border-b border-emerald-900/10 py-10 sm:py-12">
        <div className="container-fit space-y-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-emerald-900/12 text-primary text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Masak Tanpa Sisa
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Katalog Resep
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Ketik bahan makanan yang tersisa di dapurmu lalu tekan{' '}
              <kbd className="px-1.5 py-0.5 text-xs font-semibold bg-white border border-emerald-900/20 rounded text-gray-700">
                Enter
              </kbd>{' '}
              untuk menambahkan chip bahan dan menemukan resep yang cocok.
            </p>
          </div>

          {/* Kotak Input Bahan Interaktif + Daftar Chip Hijau Muda */}
          <div className="w-full bg-white border border-emerald-900/15 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5">
            <form
              onSubmit={handleFormSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            >
              <div className="flex items-center gap-2.5 flex-1 px-3 py-2 rounded-xl bg-ivory/70 border border-emerald-900/12 focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <Search className="w-4 h-4 text-primary shrink-0" />
                <input
                  type="text"
                  value={ingredientInput}
                  onChange={(e) => setIngredientInput(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  aria-label="Ketik bahan makanan tersisa di rumah"
                  placeholder="Ketik bahan sisa lalu tekan Enter (mis. nasi semalam, telur, wortel)..."
                  className="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
                />
                {ingredientInput && (
                  <button
                    type="button"
                    onClick={() => setIngredientInput('')}
                    aria-label="Bersihkan teks bahan"
                    className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={!ingredientInput.trim()}
                className="sm:px-5 shrink-0"
              >
                <Plus className="w-4 h-4" />
                Tambah Bahan
              </Button>
            </form>

            {/* Area Chip Bahan Aktif (Hijau Muda + Tombol Hapus x) */}
            {selectedChips.length > 0 && (
              <div
                aria-label="Bahan terpilih untuk menyaring resep"
                className="flex flex-wrap items-center gap-2 pt-1 border-t border-emerald-900/10"
              >
                <span className="text-xs font-medium text-gray-500 mr-1">
                  Bahan dipilih:
                </span>
                {selectedChips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-[#DCFCE7] border border-primary/25 text-primary text-xs sm:text-sm font-medium shadow-2xs"
                  >
                    <span>{chip}</span>
                    <button
                      type="button"
                      onClick={() => removeIngredientChip(chip)}
                      aria-label={`Hapus bahan ${chip}`}
                      className="w-5 h-5 rounded-full inline-flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}

                <button
                  type="button"
                  onClick={() => setSelectedChips([])}
                  className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-primary transition-colors cursor-pointer py-1 px-2 rounded-lg hover:bg-primary-soft/60"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Hapus semua
                </button>
              </div>
            )}

            {/* Saran Bahan Sisa Populer */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="text-xs text-gray-500 mr-1">
                Coba bahan populer:
              </span>
              {SUGGESTED_INGREDIENTS.map((suggestion) => {
                const isSelected = selectedChips.includes(suggestion);
                return (
                  <button
                    key={suggestion}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleSuggestedChip(suggestion)}
                    className={[
                      'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer border',
                      isSelected
                        ? 'bg-primary text-white border-primary'
                        : 'bg-ivory text-gray-700 border-emerald-900/15 hover:border-primary/40 hover:bg-primary-soft/70 hover:text-primary',
                    ].join(' ')}
                  >
                    {isSelected ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3 text-primary" />
                    )}
                    <span>{suggestion}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* KONTROL TAB, KATEGORI & DAFTAR RESEP */}
      <section className="container-fit pt-8 sm:pt-10 space-y-6">
        {/* Baris Kontrol Filter Kategori & Tab Favorit */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Pilihan Kategori Resep */}
          <div
            role="group"
            aria-label="Filter kategori resep"
            className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={[
                    'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border',
                    isActive
                      ? 'bg-primary text-white border-primary shadow-2xs'
                      : 'bg-white text-gray-700 border-emerald-900/12 hover:border-primary/40 hover:text-primary',
                  ].join(' ')}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Toggle Semua Resep vs Favorit */}
          <div className="flex items-center justify-between md:justify-end gap-3">
            <div
              role="tablist"
              aria-label="Tampilan koleksi resep"
              className="inline-flex p-1 rounded-xl bg-white border border-emerald-900/12"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
                className={[
                  'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer',
                  activeTab === 'all'
                    ? 'bg-primary-soft text-primary font-semibold'
                    : 'text-gray-600 hover:text-gray-900',
                ].join(' ')}
              >
                Semua ({recipeList.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'favorites'}
                onClick={() => setActiveTab('favorites')}
                className={[
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer',
                  activeTab === 'favorites'
                    ? 'bg-primary-soft text-primary font-semibold'
                    : 'text-gray-600 hover:text-gray-900',
                ].join(' ')}
              >
                <Heart
                  className={[
                    'w-3.5 h-3.5',
                    favoriteCount > 0
                      ? 'fill-rose-500 text-rose-500'
                      : 'text-gray-400',
                  ].join(' ')}
                />
                <span>Favorit ({favoriteCount})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Info Jumlah Hasil & Tombol Reset */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            aria-live="polite"
            className="text-sm text-gray-600"
          >
            Menampilkan{' '}
            <strong className="font-semibold text-gray-900">
              {filteredRecipes.length} resep
            </strong>
            {selectedChips.length > 0 && (
              <>
                {' '}
                yang cocok dengan bahan{' '}
                <strong className="text-primary">
                  {selectedChips.join(', ')}
                </strong>
              </>
            )}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-primary-dark transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Atur ulang filter
            </button>
          )}
        </div>

        {/* Empty State bila tidak ada resep yang cocok */}
        {filteredRecipes.length === 0 ? (
          <div className="bg-white border border-emerald-900/12 rounded-2xl p-8 sm:p-12 text-center max-w-xl mx-auto space-y-4 shadow-2xs">
            <div className="w-14 h-14 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mx-auto">
              <Utensils className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-heading text-xl font-bold text-gray-900">
                Belum Ada Resep yang Cocok
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {activeTab === 'favorites' && favoriteCount === 0
                  ? 'Kamu belum menandai resep favorit. Klik ikon hati pada kartu resep untuk menyimpannya di sini.'
                  : 'Belum ada resep yang memakai seluruh kombinasi bahan tersebut sekaligus. Coba hapus salah satu chip bahan untuk memperluas pencarian.'}
              </p>
            </div>
            <div className="pt-1">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleResetFilters}
              >
                <RotateCcw className="w-4 h-4" />
                Tampilkan Semua Resep
              </Button>
            </div>
          </div>
        ) : (
          /* GRID KARTU RESEP (3 Kolom di Desktop) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => {
              const imageFailed = Boolean(failedImages[recipe.id]);

              return (
                <article
                  key={recipe.id}
                  onClick={() => handleOpenRecipeModal(recipe)}
                  className="group bg-white rounded-2xl border border-emerald-900/12 overflow-hidden shadow-2xs hover:shadow-md hover:border-primary/35 transition-all duration-200 flex flex-col cursor-pointer"
                >
                  {/* Foto Hidangan + Kategori + Tombol Toggle Favorit */}
                  <div className="relative aspect-16/10 w-full bg-primary-soft overflow-hidden">
                    {!imageFailed ? (
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [recipe.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-primary/70">
                        <Leaf className="w-10 h-10" />
                        <span className="text-xs font-medium">
                          {recipe.category}
                        </span>
                      </div>
                    )}

                    {/* Badge Kategori */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ivory/95 backdrop-blur-xs border border-emerald-900/10 text-primary text-xs font-semibold shadow-2xs">
                      {recipe.category}
                    </span>

                    {/* Tombol Ikon Favorit (Toggle) */}
                    <button
                      type="button"
                      aria-pressed={recipe.isFavorite}
                      aria-label={
                        recipe.isFavorite
                          ? `Hapus ${recipe.title} dari favorit`
                          : `Simpan ${recipe.title} ke favorit`
                      }
                      onClick={(e) => handleToggleFavorite(recipe.id, e)}
                      className={[
                        'absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                        recipe.isFavorite
                          ? 'bg-white text-rose-500 hover:scale-105'
                          : 'bg-white/90 text-gray-500 hover:text-rose-500 hover:bg-white',
                      ].join(' ')}
                    >
                      <Heart
                        className={[
                          'w-4 h-4 transition-transform',
                          recipe.isFavorite ? 'fill-rose-500 scale-110' : '',
                        ].join(' ')}
                      />
                    </button>
                  </div>

                  {/* Isi Kartu Resep */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      {/* Metrik Waktu Masak & Tingkat Kesulitan */}
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-gray-600">
                        <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          {recipe.cookTime}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                          <ChefHat className="w-3.5 h-3.5 text-primary" />
                          {recipe.difficulty}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-gray-500">
                          <Users className="w-3.5 h-3.5 text-primary/80" />
                          {recipe.servings}
                        </span>
                      </div>

                      {/* Judul Resep */}
                      <h2 className="font-heading text-lg font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug">
                        {recipe.title}
                      </h2>

                      {/* Deskripsi Singkat */}
                      <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed">
                        {recipe.description}
                      </p>
                    </div>

                    <div className="space-y-3.5">
                      {/* Cuplikan Chip Bahan Utama */}
                      <div className="flex flex-wrap gap-1.5">
                        {recipe.ingredients.slice(0, 4).map((ing) => {
                          const isMatched =
                            selectedChips.length > 0 &&
                            selectedChips.some(
                              (chip) =>
                                normalizeIngredient(ing).includes(chip) ||
                                chip.includes(normalizeIngredient(ing))
                            );
                          return (
                            <span
                              key={ing}
                              className={[
                                'px-2 py-0.5 rounded-md text-xs font-medium border',
                                isMatched
                                  ? 'bg-[#DCFCE7] text-primary border-primary/30 font-semibold'
                                  : 'bg-ivory text-gray-600 border-emerald-900/10',
                              ].join(' ')}
                            >
                              {ing}
                            </span>
                          );
                        })}
                        {recipe.ingredients.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md text-xs text-gray-500 bg-gray-50 border border-gray-200/80">
                            +{recipe.ingredients.length - 4} lainnya
                          </span>
                        )}
                      </div>

                      {/* Footer Aksi Kartu */}
                      <div className="pt-3 border-t border-emerald-900/10 flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          {recipe.steps.length} langkah praktis
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenRecipeModal(recipe);
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-primary-dark transition-colors cursor-pointer"
                        >
                          <span>Lihat Resep</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* MODAL DETAIL RESEP ("Bahan" & "Langkah Memasak") */}
      {activeRecipe && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-modal-title"
          onClick={handleCloseRecipeModal}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-2xs flex items-center justify-center p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] bg-ivory rounded-2xl border border-emerald-900/15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Kontainer Scrollable Gabungan: Header & Isi (Bahan + Langkah Memasak) */}
            <div className="flex-1 overflow-y-auto">
              {/* Header Gambar & Informasi Utama Modal */}
              <div className="bg-primary-soft border-b border-emerald-900/10">
                <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                  {/* Foto Hidangan (Penuh Mengikuti Tinggi Header) */}
                  <div className="relative md:col-span-4 h-52 md:h-auto w-full bg-primary-soft overflow-hidden">
                    {!failedImages[activeRecipe.id] ? (
                      <img
                        src={activeRecipe.image}
                        alt={activeRecipe.title}
                        className="w-full h-full object-cover md:absolute md:inset-0"
                      />
                    ) : (
                      <div className="w-full h-full md:absolute md:inset-0 flex items-center justify-center text-primary/70">
                        <Leaf className="w-12 h-12" />
                      </div>
                    )}
                    <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-full bg-ivory/95 text-primary text-xs font-semibold border border-emerald-900/10 shadow-2xs">
                      {activeRecipe.category}
                    </span>
                  </div>

                  {/* Ringkasan Judul, Kontrol Aksi & Metrik */}
                  <div className="md:col-span-8 p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      {/* Baris Atas: Label & Tombol Favorit + Tutup (Sejajar Rapi) */}
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                          <Leaf className="w-3.5 h-3.5" />
                          Resep Anti-Sisa
                        </span>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-pressed={activeRecipe.isFavorite}
                            aria-label={
                              activeRecipe.isFavorite
                                ? 'Hapus dari resep favorit'
                                : 'Simpan ke resep favorit'
                            }
                            onClick={(e) =>
                              handleToggleFavorite(activeRecipe.id, e)
                            }
                            className={[
                              'w-9 h-9 rounded-full flex items-center justify-center border shadow-xs transition-colors cursor-pointer',
                              activeRecipe.isFavorite
                                ? 'bg-white text-rose-500 border-rose-200'
                                : 'bg-white/95 text-gray-600 border-emerald-900/10 hover:text-rose-500',
                            ].join(' ')}
                          >
                            <Heart
                              className={[
                                'w-4 h-4',
                                activeRecipe.isFavorite ? 'fill-rose-500' : '',
                              ].join(' ')}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={handleCloseRecipeModal}
                            aria-label="Tutup detail resep"
                            className="w-9 h-9 rounded-full bg-white/95 text-gray-700 hover:text-gray-900 hover:bg-white border border-emerald-900/10 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <h2
                        id="recipe-modal-title"
                        className="font-heading text-xl sm:text-2xl font-bold text-gray-900 leading-snug"
                      >
                        {activeRecipe.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {activeRecipe.description}
                      </p>
                    </div>

                    {/* 3 Kartu Info Ringkas (Durasi, Kesulitan, Porsi) */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="bg-white/95 rounded-xl p-2.5 border border-emerald-900/10">
                        <div className="flex items-center gap-1.5 text-primary text-xs font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Waktu Masak</span>
                        </div>
                        <p className="font-heading text-sm font-bold text-gray-900 mt-0.5">
                          {activeRecipe.cookTime}
                        </p>
                      </div>

                      <div className="bg-white/95 rounded-xl p-2.5 border border-emerald-900/10">
                        <div className="flex items-center gap-1.5 text-primary text-xs font-medium">
                          <ChefHat className="w-3.5 h-3.5" />
                          <span>Kesulitan</span>
                        </div>
                        <p className="font-heading text-sm font-bold text-gray-900 mt-0.5">
                          {activeRecipe.difficulty}
                        </p>
                      </div>

                      <div className="bg-white/95 rounded-xl p-2.5 border border-emerald-900/10">
                        <div className="flex items-center gap-1.5 text-primary text-xs font-medium">
                          <Users className="w-3.5 h-3.5" />
                          <span>Porsi</span>
                        </div>
                        <p className="font-heading text-sm font-bold text-gray-900 mt-0.5">
                          {activeRecipe.servings}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Isi Modal: Subjudul "Bahan" & "Langkah Memasak" */}
              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Kolom Kiri (5/12): BAHAN */}
                <section
                  aria-labelledby="recipe-ingredients-heading"
                  className="lg:col-span-5 bg-white rounded-2xl border border-emerald-900/12 p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                        Persiapan Dapur
                      </span>
                      <h3
                        id="recipe-ingredients-heading"
                        className="font-heading text-lg font-bold text-gray-900"
                      >
                        Bahan
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-primary-soft text-primary text-xs font-semibold">
                      {checkedIngredients.length}/
                      {activeRecipe.ingredientDetails.length} siap
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {activeRecipe.ingredientDetails.map((detail) => {
                      const isChecked = checkedIngredients.includes(detail);
                      const matchesChip =
                        selectedChips.length > 0 &&
                        selectedChips.some((chip) =>
                          normalizeIngredient(detail).includes(chip)
                        );

                      return (
                        <li key={detail}>
                          <label
                            className={[
                              'flex items-start gap-3 p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer select-none',
                              isChecked
                                ? 'bg-primary-soft/80 border-primary/35 text-gray-700'
                                : matchesChip
                                  ? 'bg-[#DCFCE7]/45 border-primary/30 text-gray-800'
                                  : 'bg-ivory/50 border-emerald-900/10 text-gray-800 hover:border-primary/30',
                            ].join(' ')}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleIngredientChecklist(detail)}
                              className="mt-0.5 w-4 h-4 rounded accent-[#2E7D32] cursor-pointer shrink-0"
                            />
                            <span
                              className={[
                                'leading-relaxed flex-1',
                                isChecked ? 'line-through text-gray-500' : '',
                              ].join(' ')}
                            >
                              {detail}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>

                  <p className="rounded-xl bg-accent-soft/75 border border-amber-300/60 p-3 text-xs text-amber-900 leading-relaxed">
                    Tip hemat: Bumbu dasar seperti garam, lada, atau minyak dapat
                    disesuaikan dengan stok yang tersedia di dapurmu.
                  </p>
                </section>

                {/* Kolom Kanan (7/12): LANGKAH MEMASAK */}
                <section
                  aria-labelledby="recipe-steps-heading"
                  className="lg:col-span-7 bg-white rounded-2xl border border-emerald-900/12 p-5 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                        Panduan Bertahap
                      </span>
                      <h3
                        id="recipe-steps-heading"
                        className="font-heading text-lg font-bold text-gray-900"
                      >
                        Langkah Memasak
                      </h3>
                    </div>
                    <span
                      aria-live="polite"
                      className="text-xs font-medium text-gray-500"
                    >
                      {completedSteps.length} dari {activeRecipe.steps.length}{' '}
                      selesai
                    </span>
                  </div>

                  <ol className="space-y-3">
                    {activeRecipe.steps.map((step, index) => {
                      const isCompleted = completedSteps.includes(index);
                      return (
                        <li
                          key={step}
                          onClick={() => toggleStepCompleted(index)}
                          className={[
                            'flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl border transition-colors cursor-pointer',
                            isCompleted
                              ? 'bg-primary-soft/65 border-primary/30'
                              : 'bg-white border-emerald-900/12 hover:border-primary/30',
                          ].join(' ')}
                        >
                          <span
                            className={[
                              'w-7 h-7 rounded-full flex items-center justify-center font-heading text-xs font-bold shrink-0 mt-0.5 transition-colors',
                              isCompleted
                                ? 'bg-primary text-white'
                                : 'bg-primary-soft text-primary',
                            ].join(' ')}
                          >
                            {isCompleted ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              index + 1
                            )}
                          </span>

                          <div className="flex-1 space-y-1.5">
                            <p
                              className={[
                                'text-xs sm:text-sm leading-relaxed',
                                isCompleted
                                  ? 'line-through text-gray-500'
                                  : 'text-gray-800',
                              ].join(' ')}
                            >
                              {step}
                            </p>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleStepCompleted(index);
                              }}
                              className="text-xs font-semibold text-primary hover:text-primary-dark cursor-pointer"
                            >
                              {isCompleted
                                ? 'Tandai belum selesai'
                                : 'Tandai langkah selesai'}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  {completedSteps.length === activeRecipe.steps.length && (
                    <div
                      role="status"
                      className="rounded-xl bg-primary-soft border border-primary/30 p-4 flex items-center gap-3 text-primary"
                    >
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <div>
                        <p className="font-heading text-sm font-bold">
                          Hidanganmu siap disajikan!
                        </p>
                        <p className="text-xs text-gray-700 mt-0.5">
                          Terima kasih telah menyelamatkan bahan makanan di rumah
                          agar tidak terbuang.
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              </div>
            </div>

            {/* Footer Modal (Menempel di Bawah) */}
            <div className="shrink-0 px-5 py-3.5 bg-white border-t border-emerald-900/10 flex items-center justify-between gap-3">
              <span className="text-xs text-gray-500 hidden sm:inline">
                Klik pada daftar bahan atau langkah memasak untuk menandai
                progresmu.
              </span>
              <div className="ml-auto flex items-center gap-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={(e) => handleToggleFavorite(activeRecipe.id, e)}
                >
                  <Heart
                    className={[
                      'w-4 h-4',
                      activeRecipe.isFavorite
                        ? 'fill-rose-500 text-rose-500'
                        : '',
                    ].join(' ')}
                  />
                  <span>
                    {activeRecipe.isFavorite ? 'Tersimpan' : 'Simpan Favorit'}
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleCloseRecipeModal}
                >
                  Selesai Membaca
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
