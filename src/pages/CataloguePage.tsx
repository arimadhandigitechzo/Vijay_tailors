import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, Scissors, Search, SlidersHorizontal, Sparkles, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Design } from '../types';

export const CataloguePage: React.FC = () => {
  const { designs, categories, wishlist, toggleWishlist } = useApp();
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedOccasion, setSelectedOccasion] = useState('All');
  const [maxPrice, setMaxPrice] = useState(15000);
  const [search, setSearch] = useState('');
  const [activeDesign, setActiveDesign] = useState<Design | null>(null);

  const filtered = useMemo(() => {
    return designs.filter((d) => {
      if (selectedCategory !== 'all' && d.category_slug !== selectedCategory) return false;
      if (selectedOccasion !== 'All' && d.occasion !== selectedOccasion) return false;
      if (d.base_price > maxPrice) return false;
      if (
        search.trim() &&
        !`${d.title} ${d.fabric_name} ${d.color_name}`.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [designs, selectedCategory, selectedOccasion, maxPrice, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">The Royal Collection</p>
          <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
            Bespoke Design Catalogue
          </h1>
        </div>
        <Link
          to="/designer"
          className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] hover:brightness-110 transition self-start"
        >
          <Sparkles className="h-4 w-4" />
          Design From Scratch
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="mb-8 grid gap-4 rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5 md:grid-cols-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-[#D4AF37]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search suit, silk, cotton..."
            className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] py-2.5 pl-9 pr-3 text-sm text-[#FAF6EE] placeholder:text-[#EDE3D2]/40 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={selectedOccasion}
          onChange={(e) => setSelectedOccasion(e.target.value)}
          className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE] focus:border-[#D4AF37] focus:outline-none"
        >
          {['All', 'Wedding', 'Festive', 'Formal', 'Casual', 'Party'].map((occ) => (
            <option key={occ} value={occ}>
              Occasion: {occ}
            </option>
          ))}
        </select>

        <div className="flex flex-col justify-center">
          <div className="flex items-center justify-between text-xs text-[#EDE3D2]/80 mb-1">
            <span className="inline-flex items-center gap-1">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#D4AF37]" /> Max Price
            </span>
            <span className="font-semibold text-[#D4AF37]">₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range"
            min={1000}
            max={15000}
            step={500}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="accent-[#D4AF37]"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-12 text-center">
          <p className="font-serif-luxury text-xl text-[#FAF6EE]">No matching designs found</p>
          <p className="mt-2 text-sm text-[#EDE3D2]/65">
            Try widening your filters or create a custom outfit in our Designer Studio.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((design) => {
            const saved = wishlist.includes(design.id);
            return (
              <div
                key={design.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#141418] hover:border-[#D4AF37]/60 transition"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={design.image_url}
                    alt={design.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                    onClick={() => setActiveDesign(design)}
                  />
                  <button
                    onClick={() => toggleWishlist(design.id)}
                    className="absolute top-3 right-3 rounded-full bg-[#0B0B0D]/80 p-2 text-[#FAF6EE] hover:text-[#D4AF37]"
                  >
                    <Heart className={`h-4 w-4 ${saved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
                  </button>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-[#0B0B0D]/85 px-3 py-1 text-[11px] font-medium text-[#E8CC6E]">
                      {design.occasion}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0B0D]/85 px-2.5 py-1 text-[11px] text-[#FAF6EE]">
                      <Star className="h-3 w-3 fill-[#D4AF37] text-[#D4AF37]" /> {design.rating}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#D4AF37]">
                      <span>{design.category_name}</span>
                      <span>{design.stitching_days} days</span>
                    </div>
                    <h3
                      onClick={() => setActiveDesign(design)}
                      className="font-serif-luxury mt-1 text-xl font-semibold text-[#FAF6EE] cursor-pointer hover:text-[#D4AF37]"
                    >
                      {design.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#EDE3D2]/70 line-clamp-2">{design.description}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#D4AF37]/15 pt-4">
                    <div>
                      <span className="text-[11px] text-[#EDE3D2]/55">{design.fabric_name}</span>
                      <p className="font-serif-luxury text-xl font-bold text-[#D4AF37]">
                        ₹{design.base_price.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveDesign(design)}
                        className="rounded-full border border-[#D4AF37]/30 px-3 py-1.5 text-xs text-[#EDE3D2] hover:border-[#D4AF37]"
                      >
                        Details
                      </button>
                      <Link
                        to={`/designer?design=${design.id}`}
                        className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-3.5 py-1.5 text-xs font-semibold text-[#0B0B0D] hover:brightness-110"
                      >
                        <Scissors className="h-3.5 w-3.5" /> Customize
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Design Detail Modal */}
      {activeDesign && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveDesign(null)}
        >
          <div
            className="max-w-2xl w-full overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#141418] grid md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeDesign.image_url}
              alt={activeDesign.title}
              className="h-72 md:h-full w-full object-cover"
            />
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D4AF37]">
                  {activeDesign.category_name} • {activeDesign.occasion}
                </p>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#FAF6EE] mt-1">
                  {activeDesign.title}
                </h2>
                <p className="mt-3 text-sm text-[#EDE3D2]/80">{activeDesign.description}</p>
                <div className="mt-4 space-y-2 rounded-xl bg-[#0B0B0D] p-3.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#EDE3D2]/60">Recommended Fabric</span>
                    <span className="text-[#FAF6EE] font-medium">{activeDesign.fabric_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#EDE3D2]/60">Signature Colour</span>
                    <span className="inline-flex items-center gap-1.5 text-[#FAF6EE] font-medium">
                      <span
                        className="h-3 w-3 rounded-full border border-white/20"
                        style={{ backgroundColor: activeDesign.color_hex }}
                      />
                      {activeDesign.color_name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#EDE3D2]/60">Estimated Stitching</span>
                    <span className="text-[#FAF6EE] font-medium">{activeDesign.stitching_days} days</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#D4AF37]/20">
                <div>
                  <span className="text-xs text-[#EDE3D2]/60">Base Price</span>
                  <p className="font-serif-luxury text-2xl font-bold text-[#D4AF37]">
                    ₹{activeDesign.base_price.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveDesign(null)}
                    className="rounded-full border border-[#D4AF37]/30 px-4 py-2 text-xs text-[#EDE3D2]"
                  >
                    Close
                  </button>
                  <Link
                    to={`/designer?design=${activeDesign.id}`}
                    className="rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#0B0B0D]"
                  >
                    Customize & Order
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
