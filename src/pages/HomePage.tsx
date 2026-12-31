import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Heart,
  MapPin,
  MessageCircle,
  Ruler,
  Scissors,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CornerStitch, GoldenStitchDivider } from '../components/StitchingDecor';

export const HomePage: React.FC = () => {
  const { categories, designs, coupons, reviews, wishlist, toggleWishlist, showToast, t } = useApp();
  const featuredDesigns = designs.filter((d) => d.is_featured).slice(0, 4);

  return (
    <div className="bg-[#0B0B0D] text-[#FAF6EE]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(237,227,210,0.08),transparent_42%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#141418] px-4 py-1.5 text-xs font-medium tracking-wider text-[#E8CC6E]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {t('BESPOKE COUTURE • MEN • WOMEN • KIDS', 'தனிப்பயன் தையல் • ஆண்கள் • பெண்கள் • குழந்தைகள்')}
            </div>

            <h1 className="font-serif-luxury text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              {t('Crafted to Your ', 'உங்கள் அளவிற்கு ஏற்ப ')}
              <span className="gold-gradient-text italic">
                {t('Exact Silhouette', 'நேர்த்தியான வடிவமைப்பு')}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#EDE3D2]/80 sm:text-lg">
              {t(
                'Experience bespoke craftsmanship at Vijay Tailors. Customize fabrics, collars, and embroidery live online, book shop or home measurement visits, and track every stitch to delivery.',
                'விஜய் டெய்லர்ஸின் நேர்த்தியான தையல் அனுபவம். துணி, காலர் மற்றும் எம்ப்ராய்டரியை ஆன்லைனில் வடிவமைத்து, உங்கள் ஆர்டரை நேரடியாக கண்காணிக்கவும்.'
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/designer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8CC6E] px-7 py-3.5 text-sm font-semibold text-[#0B0B0D] shadow-[0_8px_30px_rgba(212,175,55,0.28)] hover:brightness-110 transition"
              >
                <Scissors className="h-4 w-4" />
                {t('Launch Custom Designer', 'தனிப்பயன் வடிவமைப்பாளர்')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/appointments"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#141418] px-6 py-3.5 text-sm font-semibold text-[#FAF6EE] hover:border-[#D4AF37] hover:bg-[#1C1C22] transition"
              >
                <Calendar className="h-4 w-4 text-[#D4AF37]" />
                {t('Book Fitting Visit', 'சந்திப்பு முன்பதிவு')}
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#D4AF37]/15 max-w-lg">
              <div>
                <p className="font-serif-luxury text-2xl font-bold text-[#D4AF37]">25+ Yrs</p>
                <p className="text-xs text-[#EDE3D2]/65">Master Craftsmanship</p>
              </div>
              <div>
                <p className="font-serif-luxury text-2xl font-bold text-[#FAF6EE]">4,800+</p>
                <p className="text-xs text-[#EDE3D2]/65">Bespoke Outfits Delivered</p>
              </div>
              <div>
                <p className="font-serif-luxury text-2xl font-bold text-[#D4AF37]">4.9 ★</p>
                <p className="text-xs text-[#EDE3D2]/65">Client Fit Satisfaction</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#141418] p-3 shadow-2xl">
              <CornerStitch />
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85"
                alt="Bespoke tailored suit"
                className="h-[420px] w-full rounded-xl object-cover"
              />
              {/* Floating Live Stitch Card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-[#D4AF37]/40 bg-[#0B0B0D]/90 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-[#D4AF37]">
                      Live Atelier Tracker • #VT1024
                    </p>
                    <p className="font-serif-luxury text-base font-semibold text-[#FAF6EE]">
                      Imperial Peak-Lapel 3-Piece Tuxedo
                    </p>
                  </div>
                  <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs font-semibold text-[#E8CC6E]">
                    Stage 5/8
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#24242C]">
                  <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8CC6E]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <GoldenStitchDivider />

      {/* TAILORING CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              {t('Our Expertise', 'எங்கள் நிபுணத்துவம்')}
            </p>
            <h2 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
              {t('Tailoring Service Categories', 'தையல் சேவை வகைகள்')}
            </h2>
          </div>
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4AF37] hover:underline"
          >
            {t('Explore Full Catalogue', 'முழு தொகுப்பையும் காண்க')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalogue?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#141418] hover:border-[#D4AF37]/60 transition-all duration-300"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#FAF6EE] group-hover:text-[#D4AF37] transition">
                    {t(cat.name, cat.name_ta)}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform group-hover:translate-x-1" />
                </div>
                <p className="mt-2 text-sm text-[#EDE3D2]/70 line-clamp-2">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED DESIGNS */}
      <section className="border-y border-[#D4AF37]/15 bg-[#111115] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Signature Pieces</p>
              <h2 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
                {t('Featured Bespoke Designs', 'சிறப்பு வடிவமைப்புகள்')}
              </h2>
            </div>
            <Link
              to="/designer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 px-5 py-2 text-xs font-semibold text-[#E8CC6E] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
            >
              <Scissors className="h-3.5 w-3.5" />
              Create Custom Outfit
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDesigns.map((design) => {
              const saved = wishlist.includes(design.id);
              return (
                <div
                  key={design.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#18181E] hover:border-[#D4AF37]/60 transition"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={design.image_url}
                      alt={design.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      onClick={() => toggleWishlist(design.id)}
                      className="absolute top-3 right-3 rounded-full bg-[#0B0B0D]/75 p-2 text-[#FAF6EE] backdrop-blur-sm hover:text-[#D4AF37] transition"
                      aria-label="Save to wishlist"
                    >
                      <Heart className={`h-4 w-4 ${saved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
                    </button>
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#0B0B0D]/80 px-3 py-1 text-[11px] font-medium text-[#E8CC6E] backdrop-blur-sm">
                      {design.occasion}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[#D4AF37]">{design.fabric_name}</p>
                      <h3 className="font-serif-luxury mt-1 text-lg font-semibold text-[#FAF6EE]">
                        {design.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#D4AF37]/15 pt-3">
                      <div>
                        <span className="text-xs text-[#EDE3D2]/60">Starts at</span>
                        <p className="font-serif-luxury text-lg font-bold text-[#D4AF37]">
                          ₹{design.base_price.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <Link
                        to={`/designer?design=${design.id}`}
                        className="rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3.5 py-1.5 text-xs font-semibold text-[#E8CC6E] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
                      >
                        Customize
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS & WORKFLOW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 space-y-16">
        {/* Festive Offers */}
        <div className="rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#181612] via-[#141418] to-[#0E0E12] p-8 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
                Festive & Wedding Privileges
              </p>
              <h2 className="font-serif-luxury text-2xl font-bold sm:text-3xl text-[#FAF6EE]">
                Exclusive Tailoring Offers
              </h2>
              <p className="text-sm text-[#EDE3D2]/75">
                Apply these codes in the Custom Clothing Studio or walk-in billing counter.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {coupons.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    navigator.clipboard?.writeText(c.code);
                    showToast(`Copied coupon code ${c.code}`);
                  }}
                  className="rounded-xl border border-dashed border-[#D4AF37]/50 bg-[#0B0B0D]/80 px-4 py-3 text-left hover:border-[#D4AF37] transition"
                >
                  <p className="font-mono text-sm font-bold text-[#D4AF37]">{c.code}</p>
                  <p className="text-xs text-[#FAF6EE] mt-0.5">{c.title}</p>
                  <p className="text-[11px] text-[#EDE3D2]/50 mt-1">Click to copy</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Seamless Journey</p>
            <h2 className="font-serif-luxury text-3xl font-bold mt-1">
              From Fabric Selection to Royal Fit
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Scissors, title: '1. Customize Design', desc: 'Pick fabric, collar, sleeves, embroidery & upload reference photos.' },
              { icon: Ruler, title: '2. Digital Measurements', desc: 'Enter measurements online or book a Master Tailor home/shop visit.' },
              { icon: CheckCircle2, title: '3. Advance & Confirmation', desc: 'Review transparent pricing, pay 40% advance via UPI/Card & lock order.' },
              { icon: Truck, title: '4. Live 8-Stage Tracking', desc: 'Track cutting, stitching, trial fitting, QC, and pickup in real time.' },
            ].map((step) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6"
              >
                <step.icon className="h-7 w-7 text-[#D4AF37] mb-4" />
                <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF6EE]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#EDE3D2]/70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Clientele</p>
              <h2 className="font-serif-luxury text-3xl font-bold mt-1">Words from Our Patrons</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-[#D4AF37] mb-3">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-sm italic leading-relaxed text-[#EDE3D2]/85">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-[#D4AF37]/15 pt-3">
                  <p className="font-semibold text-sm text-[#FAF6EE]">{rev.customer_name}</p>
                  <p className="text-xs text-[#D4AF37]/80">{rev.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Atelier Map & WhatsApp CTA */}
        <div className="grid gap-6 lg:grid-cols-2 items-center rounded-3xl border border-[#D4AF37]/25 bg-[#141418] p-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Visit Our Atelier</p>
            <h2 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE]">
              Experience Fabrics in Person or Chat on WhatsApp
            </h2>
            <p className="text-sm text-[#EDE3D2]/75">
              3/45, North Street, Keelapoovani, Srivaikundam, Thoothukudi, 628303. Walk-in consultations welcome, or book a home measurement visit.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/appointments"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D]"
              >
                <MapPin className="h-4 w-4" /> Book Shop / Home Visit
              </Link>
              <a
                href="https://wa.me/918508990099"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-5 py-2.5 text-xs font-semibold text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Support
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 h-60 bg-[#0B0B0D]">
            <iframe
              title="Vijay Tailors Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.890%2C8.610%2C77.930%2C8.650&layer=mapnik"
              className="h-full w-full grayscale contrast-125 opacity-85"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
