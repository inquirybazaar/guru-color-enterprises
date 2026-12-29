
"use client";

import {
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";

import Link from "next/link";

import {
  AnimatePresence,
  motion,
  useDragControls,
} from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  ArrowUpDown,
  Check,
  ChevronDown,
  ListFilter,
  PackageSearch,
  Search,
  X,
  LayoutGrid,
  Layers3,
  RotateCcw,
  Plus,
} from "lucide-react";

import Img from "@/components/ui/Img";
import ProductEnquiryForm from "@/components/ProductEnquiryForm";
import { categories, products, formatPrice } from "@/lib/products";

const PAGE_SIZE = 12;

/* =========================================
   SORT OPTIONS
========================================= */

const SORTS = [
  { id: "default", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name: A to Z" },
];

/* =========================================
   CATEGORY OPTIONS
========================================= */

const counts = products.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1;
  return acc;
}, {});

const validCategory = (id) =>
  id === "all" || categories.some((c) => c.id === id);

const CATEGORY_OPTIONS = [
  {
    id: "all",
    label: "All Products",
    count: products.length,
  },
  ...categories.map((c) => ({
    id: c.id,
    label: c.label,
    count: counts[c.id] || 0,
  })),
];

/* =========================================
   PRODUCT CARD
========================================= */

function ProductCard({ p, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index % PAGE_SIZE, 8) * 0.025,
      }}
      className="h-full min-w-0"
    >
      <Link
        href={`/products/${p.slug}`}
        aria-label={`View ${p.name}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[#e7e7e2] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#d6b65f] hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.2)] sm:rounded-[22px]"
      >

        {/* =================================
            PRODUCT IMAGE
        ================================= */}

        <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-white">

          <div className="absolute inset-0 p-3 sm:p-5">

            <Img
              src={p.images?.length ? p.images : p.image}
              alt={p.name}
              draggable={false}
              className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
            />

          </div>

          {/* Top Right Arrow */}

          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#e8e8e3] bg-white text-[#444444] transition-all duration-300 group-hover:border-[#0040a1] group-hover:bg-[#0040a1] group-hover:text-white sm:right-4 sm:top-4 sm:h-10 sm:w-10">

            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
            />

          </span>

        </div>

        {/* =================================
            PRODUCT INFORMATION
        ================================= */}

        <div className="flex flex-1 flex-col border-t border-[#f0f0eb] px-3 pb-3 pt-3.5 sm:px-5 sm:pb-5 sm:pt-4">

          {/* Category */}

          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">

            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4a04e]" />

            <span className="truncate text-[9px] font-semibold uppercase tracking-[0.08em] text-[#8a7951] sm:text-[10px] sm:tracking-[0.12em]">

              {p.categoryLabel}

            </span>

          </div>

          {/* Product Name */}

          <h3 className="outfit mt-2 min-h-[38px] line-clamp-2 text-[14px] font-medium leading-[1.35] text-[#20252b] transition-colors duration-300 group-hover:text-[#0040a1] sm:min-h-[48px] sm:text-[18px]">

            {p.name}

          </h3>

          {/* Price */}

          <div className="mt-auto pt-3 sm:pt-4">

            {p.price != null ? (
              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">

                <span className="outfit text-[17px] font-semibold leading-none text-[#20252b] sm:text-[21px]">

                  {formatPrice(p.price)}

                </span>

                <span className="text-[10px] text-[#858585] sm:text-[12px]">

                  / {p.priceUnit}

                </span>

              </div>
            ) : (
              <span className="text-[12px] font-medium text-[#777777] sm:text-[13px]">

                Price on request

              </span>
            )}

          </div>

          {/* Bottom CTA */}

          <div className="mt-3 flex items-center justify-between gap-1 border-t border-[#eeeeea] pt-3 sm:mt-4 sm:pt-4">

            <span className="text-[11px] font-semibold text-[#414141] transition-colors group-hover:text-[#0040a1] sm:text-[13px]">

              View Product

            </span>

            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5f3ed] text-[#333333] transition-all duration-300 group-hover:bg-[#FFCC2E] group-hover:text-[#20252b] sm:h-9 sm:w-9">

              <ArrowRight
                size={15}
                strokeWidth={1.8}
              />

            </span>

          </div>

        </div>

      </Link>
    </motion.div>
  );
}

/* =========================================
   CATEGORY LIST
   Used for desktop and mobile
========================================= */

function CategoryList({ value, onSelect }) {
  return (
    <div className="flex flex-col gap-1">

      {CATEGORY_OPTIONS.map((c) => {
        const active = value === c.id;

        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            aria-pressed={active}
            className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-300 ${
              active
                ? "border-[#e9dfc5] bg-[#f5f0e3] text-[#292929]"
                : "border-transparent text-[#646464] hover:bg-[#f7f7f4] hover:text-[#20252b]"
            }`}
          >

            {/* Category Icon */}

            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                active
                  ? "bg-[#e9d7a6] text-[#70551e]"
                  : "bg-[#f2f2ef] text-[#777777]"
              }`}
            >

              {c.id === "all" ? (
                <LayoutGrid size={15} strokeWidth={1.7} />
              ) : (
                <Layers3 size={15} strokeWidth={1.7} />
              )}

            </span>

            {/* Category Name */}

            <span
              className={`min-w-0 flex-1 text-[13px] leading-relaxed ${
                active ? "font-semibold" : "font-medium"
              }`}
            >

              {c.label}

            </span>

            {/* Count */}

            <span
              className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium tabular-nums ${
                active
                  ? "bg-white/80 text-[#70551e]"
                  : "bg-[#f3f3f0] text-[#888888]"
              }`}
            >

              {c.count}

            </span>

            {active && (
              <Check
                size={14}
                strokeWidth={2.5}
                className="shrink-0 text-[#9a782e]"
              />
            )}

          </button>
        );
      })}

    </div>
  );
}

/* =========================================
   MOBILE CATEGORY SHEET
========================================= */

function CategorySheet({
  open,
  onClose,
  value,
  onSelect,
}) {
  const dragControls = useDragControls();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    const media = window.matchMedia("(min-width: 1024px)");

    const onMediaChange = (e) => {
      if (e.matches) onClose();
    };

    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onMediaChange);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMediaChange);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>

      {open && (
        <div
          className="fixed inset-0 z-[999] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-sheet-title"
        >

          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Bottom Sheet */}

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 32,
            }}
            drag="y"
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (
                info.offset.y > 100 ||
                info.velocity.y > 500
              ) {
                onClose();
              }
            }}
            className="absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl"
          >

            {/* Drag Handle */}

            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="shrink-0 touch-none px-5 pb-4 pt-3"
            >

              <div className="mx-auto h-1.5 w-10 rounded-full bg-[#ddddda]" />

              <div className="mt-5 flex items-center justify-between">

                <div>

                  <h3
                    id="category-sheet-title"
                    className="outfit text-[22px] font-medium text-[#20252b]"
                  >

                    Product Categories

                  </h3>

                  <p className="mt-1 text-[12px] text-[#888888]">

                    Find products by category

                  </p>

                </div>

                <button
                  type="button"
                  onClick={onClose}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label="Close category filters"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f3f0] text-[#333333] transition hover:bg-[#e8e8e4]"
                >

                  <X size={18} />

                </button>

              </div>

            </div>

            <div className="h-px shrink-0 bg-[#eeeeea]" />

            {/* Category Options */}

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">

              <CategoryList
                value={value}
                onSelect={onSelect}
              />

            </div>

            {/* Bottom Button */}

            <div className="shrink-0 border-t border-[#eeeeea] bg-white px-5 pt-4 pb-[max(16px,env(safe-area-inset-bottom))]">

              <button
                type="button"
                onClick={onClose}
                className="flex h-12 w-full items-center justify-center rounded-xl bg-[#20252b] text-[14px] font-semibold text-white transition hover:bg-[#0040a1]"
              >

                View Products

              </button>

            </div>

          </motion.div>

        </div>
      )}

    </AnimatePresence>
  );
}

/* =========================================
   MAIN PRODUCTS COMPONENT
========================================= */

export default function Products() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [initialized, setInitialized] = useState(false);

  /* =========================================
     READ CATEGORY FROM URL
  ========================================= */

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const currentCategory = params.get("category");

    if (
      currentCategory &&
      validCategory(currentCategory)
    ) {
      setCategory(currentCategory);
    }

    setInitialized(true);
  }, []);

  /* Keep URL synchronized */

  useEffect(() => {
    if (!initialized) return;

    const url = new URL(window.location.href);

    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }

    window.history.replaceState(null, "", url);
  }, [category, initialized]);

  /* Reset pagination when filters change */

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [category, query, sort]);

  /* =========================================
     FILTER AND SORT PRODUCTS
  ========================================= */

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    let list = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (
          !search ||
          p.name.toLowerCase().includes(search) ||
          (p.categoryLabel || "")
            .toLowerCase()
            .includes(search)
        )
    );

    if (
      sort === "price-asc" ||
      sort === "price-desc"
    ) {
      const direction = sort === "price-asc" ? 1 : -1;

      list = [...list].sort((a, b) => {
        if (a.price == null && b.price == null) return 0;
        if (a.price == null) return 1;
        if (b.price == null) return -1;

        return (a.price - b.price) * direction;
      });
    } else if (sort === "name") {
      list = [...list].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return list;
  }, [category, query, sort]);

  const shown = filtered.slice(0, visible);

  const activeCat = categories.find(
    (c) => c.id === category
  );

  const hasFilters =
    category !== "all" ||
    query.trim() !== "" ||
    sort !== "default";

  const reset = () => {
    setCategory("all");
    setQuery("");
    setSort("default");
    setVisible(PAGE_SIZE);
  };

  const closeSheet = useCallback(() => {
    setSheetOpen(false);
  }, []);

  const pickFromSheet = (id) => {
    setCategory(id);
    setSheetOpen(false);
  };

  const progress =
    filtered.length > 0
      ? (shown.length / filtered.length) * 100
      : 0;

  return (
    <section
      id="products"
      className="relative bg-[#f8f8f5] py-10 sm:py-14 lg:py-16"
    >

      <div className="mx-auto max-w-[1760px] px-4 sm:px-[5%] lg:px-[4%]">

        {/* =================================
            SECTION HEADING
        ================================= */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex flex-col justify-between gap-5 border-b border-[#e4e4de] pb-7 sm:pb-9 lg:flex-row lg:items-end"
        >

          <div>

            {/* Eyebrow */}

            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e5dfce] bg-[#f2eee2] px-3.5 py-2">

              <PackageSearch
                size={15}
                strokeWidth={1.8}
                className="text-[#9c7a32]"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8c7138] sm:text-[11px]">

                Our Product Catalogue

              </span>

            </div>

            {/* Main Heading */}

            <h2 className="outfit mt-4 text-[32px] font-medium leading-[1.12] tracking-[-0.035em] text-[#20252b] sm:text-[44px] lg:text-[clamp(36px,3.3vw,54px)]">

              Find the Right Product

              <span className="mt-1 block font-700  text-[#a78b4c]">

                For Your Application.

              </span>

            </h2>

            <div className="mt-5 h-[3px] w-14 rounded-full bg-[#d6b65f]" />

          </div>

          {/* Description */}

          <p className="max-w-[440px] text-[14px] leading-[1.8] text-[#747474] sm:text-[15px] lg:pb-1">

            Explore our product range and find the right
            grade for your industrial requirements.
            Browse by category, compare prices and discover
            suitable products.

          </p>

        </motion.div>

        {/* =================================
            MAIN CATALOGUE LAYOUT
        ================================= */}

        <div className="mt-7 grid items-start gap-6 sm:mt-9 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)] 2xl:grid-cols-[280px_minmax(0,1fr)] 2xl:gap-8">

          {/* =================================
              DESKTOP SIDEBAR
          ================================= */}

          <aside className="sticky top-28 hidden min-w-0 lg:block">

            <div className="rounded-[20px] border border-[#e5e5df] bg-white p-4 xl:p-5">

              {/* Sidebar Header */}

              <div className="flex items-center justify-between gap-3 border-b border-[#eeeeea] pb-4">

                <div className="flex items-center gap-2.5">

                  <ListFilter
                    size={19}
                    strokeWidth={1.8}
                    className="text-[#555555]"
                  />

                  <h3 className="outfit text-[19px] font-medium text-[#20252b]">

                    Categories

                  </h3>

                </div>

                {category !== "all" && (
                  <button
                    type="button"
                    onClick={() => setCategory("all")}
                    aria-label="Reset category"
                    className="text-[#999999] transition hover:text-[#0040a1]"
                  >

                    <RotateCcw size={15} />

                  </button>
                )}

              </div>

              {/* Category List */}

              <div className="mt-3">

                <CategoryList
                  value={category}
                  onSelect={setCategory}
                />

              </div>

            </div>

            {/* Sidebar Help Card */}

            <div className="mt-5 overflow-hidden rounded-[20px] border border-[#e7e1d2] bg-[#f1ede2] p-5">

              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#9c7a32]">

                <PackageSearch
                  size={23}
                  strokeWidth={1.6}
                />

              </span>

              <h3 className="outfit mt-4 text-[20px] font-medium leading-tight text-[#333333]">

                Need help choosing a product?

              </h3>

              <p className="mt-2 text-[13px] leading-[1.7] text-[#80796a]">

                Our team can assist you in finding the
                right product for your application.

              </p>

              <Link
                href="/contact"
                className="group mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-[#70551e]"
              >

                Contact Our Team

                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </Link>

            </div>

          </aside>

          {/* =================================
              RIGHT PRODUCT CONTENT
          ================================= */}

          <div className="min-w-0">

            {/* =================================
                SEARCH AND SORT TOOLBAR
            ================================= */}

            <div className="rounded-[18px] border border-[#e5e5df] bg-white p-3 sm:p-4">

              <div className="flex flex-col gap-3 md:flex-row">

                {/* Search */}

                <label className="relative min-w-0 flex-1">

                  <span className="sr-only">

                    Search products

                  </span>

                  <Search
                    size={19}
                    strokeWidth={1.7}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b8b8b]"
                  />

                  <input
                    type="text"
                    value={query}
                    onChange={(e) =>
                      setQuery(e.target.value)
                    }
                    placeholder="Search products, grades..."
                    className="h-12 w-full rounded-xl border border-[#e8e8e3] bg-[#f8f8f6] pl-11 pr-10 text-[13px] text-[#20252b] outline-none transition-all placeholder:text-[#999999] focus:border-[#bba36a] focus:bg-white focus:ring-2 focus:ring-[#d6b65f]/15 sm:text-[14px]"
                  />

                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#888888] transition hover:bg-[#eeeeea]"
                    >

                      <X size={15} />

                    </button>
                  )}

                </label>

                {/* Filter and Sort */}

                <div className="flex min-w-0 gap-2.5">

                  {/* Mobile Category Filter */}

                  <button
                    type="button"
                    onClick={() => setSheetOpen(true)}
                    aria-haspopup="dialog"
                    aria-expanded={sheetOpen}
                    className={`flex h-12 min-w-0 flex-1 items-center gap-2 rounded-xl border px-3 text-[13px] font-medium transition lg:hidden ${
                      activeCat
                        ? "border-[#e5d7b4] bg-[#f5f0e3] text-[#80652d]"
                        : "border-[#e5e5df] bg-white text-[#555555]"
                    }`}
                  >

                    <ListFilter
                      size={17}
                      className="shrink-0"
                    />

                    <span className="min-w-0 flex-1 truncate text-left">

                      {activeCat
                        ? activeCat.label
                        : "Categories"}

                    </span>

                    <ChevronDown
                      size={15}
                      className="shrink-0"
                    />

                  </button>

                  {/* Sort Dropdown */}

                  <label className="relative min-w-0 flex-1 md:w-[200px]">

                    <span className="sr-only">

                      Sort products

                    </span>

                    <ArrowUpDown
                      size={16}
                      strokeWidth={1.7}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777777]"
                    />

                    <select
                      value={sort}
                      onChange={(e) =>
                        setSort(e.target.value)
                      }
                      className="h-12 w-full appearance-none truncate rounded-xl border border-[#e5e5df] bg-white pl-9 pr-8 text-[12px] font-medium text-[#555555] outline-none transition focus:border-[#bba36a] focus:ring-2 focus:ring-[#d6b65f]/15 sm:text-[13px]"
                    >

                      {SORTS.map((s) => (
                        <option
                          key={s.id}
                          value={s.id}
                        >

                          {s.label}

                        </option>
                      ))}

                    </select>

                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#888888]"
                    />

                  </label>

                </div>

              </div>

            </div>

            {/* =================================
                RESULTS AND ACTIVE FILTERS
            ================================= */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

              <div>

                <h3 className="outfit text-[20px] font-medium text-[#20252b] sm:text-[23px]">

                  {activeCat
                    ? activeCat.label
                    : "All Products"}

                </h3>

                <p
                  aria-live="polite"
                  className="mt-1 text-[12px] text-[#888888] sm:text-[13px]"
                >

                  Showing{" "}

                  <strong className="font-semibold text-[#333333]">

                    {shown.length}

                  </strong>

                  {" "}of{" "}

                  <strong className="font-semibold text-[#333333]">

                    {filtered.length}

                  </strong>

                  {" "}products

                </p>

              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#e3e3dd] bg-white px-3 py-2 text-[12px] font-medium text-[#777777] transition hover:border-[#c8aa64] hover:text-[#70551e]"
                >

                  <RotateCcw size={13} />

                  Clear Filters

                </button>
              )}

            </div>

            {/* Active Filter Tags */}

            {(activeCat || query.trim()) && (
              <div className="mt-4 flex flex-wrap gap-2">

                {activeCat && (
                  <button
                    type="button"
                    onClick={() => setCategory("all")}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#e5d7b4] bg-[#f5f0e3] px-3 py-1.5 text-[11px] font-medium text-[#80652d]"
                  >

                    {activeCat.label}

                    <X size={13} />

                  </button>
                )}

                {query.trim() && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="inline-flex max-w-full items-center gap-2 rounded-lg border border-[#e5e5df] bg-white px-3 py-1.5 text-[11px] font-medium text-[#666666]"
                  >

                    <span className="truncate">

                      Search: {query}

                    </span>

                    <X size={13} className="shrink-0" />

                  </button>
                )}

              </div>
            )}

            {/* =================================
                PRODUCTS (3 COLUMNS) + ENQUIRY FORM (4TH COLUMN)
            ================================= */}

            <div className="mt-5 grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_260px] xl:gap-4 2xl:grid-cols-[minmax(0,1fr)_300px] 2xl:gap-6">

              <div className="min-w-0">

                {/* =================================
                    PRODUCT GRID
                ================================= */}

                {shown.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">

                    {shown.map((p, index) => (
                      <ProductCard
                        key={p.slug}
                        p={p}
                        index={index}
                      />
                    ))}

                  </div>
                ) : (

                  /* Empty State */

                  <div className="flex flex-col items-center rounded-[24px] border border-dashed border-[#d9d9d0] bg-white px-6 py-14 text-center sm:py-20">

                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f5f1e7] text-[#b49a5f]">

                      <PackageSearch
                        size={36}
                        strokeWidth={1.3}
                      />

                    </span>

                    <h3 className="outfit mt-5 text-[25px] font-medium text-[#20252b]">

                      No products found

                    </h3>

                    <p className="mt-2 max-w-[350px] text-[14px] leading-relaxed text-[#888888]">

                      We couldn't find any products matching
                      your selection. Try another search or
                      clear your filters.

                    </p>

                    <button
                      type="button"
                      onClick={reset}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#20252b] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#0040a1]"
                    >

                      <RotateCcw size={15} />

                      Reset Filters

                    </button>

                  </div>
                )}

                {/* =================================
                    LOAD MORE AND PROGRESS
                ================================= */}

                {filtered.length > 0 && (
                  <div className="mt-9 flex flex-col items-center sm:mt-12">

                    <p className="text-[13px] text-[#888888]">

                      You've viewed{" "}

                      <strong className="font-semibold text-[#333333]">

                        {shown.length} of {filtered.length}

                      </strong>

                      {" "}products

                    </p>

                    {/* Progress Bar */}

                    <div
                      role="progressbar"
                      aria-label="Products displayed"
                      aria-valuemin={0}
                      aria-valuemax={filtered.length}
                      aria-valuenow={shown.length}
                      className="mt-3 h-1 w-full max-w-[220px] overflow-hidden rounded-full bg-[#e5e5df]"
                    >

                      <div
                        className="h-full rounded-full bg-[#c4a04e] transition-all duration-500"
                        style={{
                          width: `${progress}%`,
                        }}
                      />

                    </div>

                    {filtered.length > visible && (
                      <button
                        type="button"
                        onClick={() =>
                          setVisible((v) => v + PAGE_SIZE)
                        }
                        className="group mt-6 inline-flex w-full border-2  border-[#DFB022] items-center justify-between gap-8 rounded-full border border-[#deded7] bg-white py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-[#333333] transition-all duration-300 hover:border-[#c4a04e] hover:shadow-md sm:w-auto"
                      >

                        Load More Products

                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFCC2E] text-[#20252b] transition-transform duration-300 group-hover:rotate-90">

                          <Plus size={20} strokeWidth={1.8} />

                        </span>

                      </button>
                    )}

                  </div>
                )}

              </div>

              {/* Sticky Enquiry Form */}

              <aside className="min-w-0 xl:sticky xl:top-28">

                <ProductEnquiryForm />

              </aside>

            </div>

          </div>

        </div>

      </div>

      {/* Mobile Category Sheet */}

      <CategorySheet
        open={sheetOpen}
        onClose={closeSheet}
        value={category}
        onSelect={pickFromSheet}
      />

    </section>
  );
}
