import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  ImagePlus,
  Ruler,
  Scissors,
  Sparkles,
  Tag,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { CustomizationConfig } from '../types';

const GARMENTS: Array<{ name: CustomizationConfig['garment']; basePrice: number; meters: number }> = [
  { name: 'Shirt', basePrice: 650, meters: 2.2 },
  { name: 'Kurta', basePrice: 950, meters: 2.8 },
  { name: '3-Piece Suit', basePrice: 6500, meters: 3.5 },
  { name: 'Bridal Blouse', basePrice: 1800, meters: 1.2 },
];

const COLLARS = ['Classic Spread', 'Mandarin', 'Cutaway', 'Peak Lapel', 'Boat Neck'];
const SLEEVES = ['Full Sleeve', 'Half Sleeve', 'Elbow Sleeve', 'Sleeveless'];
const BUTTONS = ['Mother of Pearl', 'Antique Brass', 'Matte Obsidian', 'Gold Filigree'];
const FITTINGS: CustomizationConfig['fitting'][] = ['Slim Fit', 'Regular Fit', 'Tailored Comfort'];

export const DesignerPage: React.FC = () => {
  const { fabrics, designs, measurements, coupons, currentUser, placeOrder, showToast } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const preselectedDesign = designs.find((d) => d.id === searchParams.get('design'));

  const [garment, setGarment] = useState<CustomizationConfig['garment']>(
    preselectedDesign?.title.includes('Blouse')
      ? 'Bridal Blouse'
      : preselectedDesign?.title.includes('Tuxedo')
      ? '3-Piece Suit'
      : preselectedDesign?.title.includes('Kurta') || preselectedDesign?.title.includes('Sherwani')
      ? 'Kurta'
      : 'Shirt'
  );
  const [selectedFabricId, setSelectedFabricId] = useState(fabrics[0]?.id || 'fab-1');
  const [collarType, setCollarType] = useState(COLLARS[0]);
  const [sleeveType, setSleeveType] = useState(SLEEVES[0]);
  const [buttonStyle, setButtonStyle] = useState(BUTTONS[0]);
  const [fitting, setFitting] = useState<CustomizationConfig['fitting']>('Regular Fit');
  const [embroidery, setEmbroidery] = useState(false);
  const [monogram, setMonogram] = useState('');
  const [urgentStitching, setUrgentStitching] = useState(false);
  const [referenceImageUrl, setReferenceImageUrl] = useState<string>('');
  const [selectedMeasurementId, setSelectedMeasurementId] = useState(measurements[0]?.id || '');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);
  const [payOption, setPayOption] = useState<'advance' | 'full'>('advance');
  const [paymentMethod, setPaymentMethod] = useState('Razorpay UPI');

  const activeFabric = fabrics.find((f) => f.id === selectedFabricId) || fabrics[0];
  const garmentMeta = GARMENTS.find((g) => g.name === garment) || GARMENTS[0];

  const pricing = useMemo(() => {
    const stitchingBase = garmentMeta.basePrice;
    const fabricCost = Math.round((activeFabric?.price_per_meter || 0) * garmentMeta.meters * 0.45);
    const embroideryFee = embroidery ? 150 : 0;
    const urgentFee = urgentStitching ? 350 : 0;
    const subtotal = stitchingBase + fabricCost + embroideryFee;

    let discount = 0;
    if (appliedCouponCode) {
      const c = coupons.find((cp) => cp.code === appliedCouponCode && cp.is_active);
      if (c && subtotal >= c.min_order) {
        discount =
          c.discount_type === 'percent'
            ? Math.round((subtotal * c.discount_value) / 100)
            : c.discount_value;
      }
    }
    const total = Math.max(0, subtotal + urgentFee - discount);
    const advanceAmount = Math.round(total * 0.4);
    return { stitchingBase, fabricCost, embroideryFee, urgentFee, subtotal, discount, total, advanceAmount };
  }, [garmentMeta, activeFabric, embroidery, urgentStitching, appliedCouponCode, coupons]);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    const match = coupons.find((c) => c.code === code && c.is_active);
    if (!match) {
      showToast('Invalid or expired coupon code');
      return;
    }
    if (pricing.subtotal < match.min_order) {
      showToast(`Minimum order ₹${match.min_order} required for ${code}`);
      return;
    }
    setAppliedCouponCode(code);
    showToast(`Coupon ${code} applied!`);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceImageUrl(reader.result);
        showToast('Reference design image attached');
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePlaceOrder = () => {
    const paidNow = payOption === 'full' ? pricing.total : pricing.advanceAmount;
    const balance = pricing.total - paidNow;
    const deliveryDays = urgentStitching ? 2 : garment === '3-Piece Suit' ? 10 : 5;
    const deliveryDate = new Date(Date.now() + deliveryDays * 86400000).toISOString().slice(0, 10);

    const created = placeOrder({
      customer_id: currentUser.id,
      customer_name: currentUser.full_name,
      customer_phone: currentUser.phone,
      measurement_id: selectedMeasurementId || undefined,
      order_type: 'online',
      service_title: `Custom ${garment} — ${activeFabric.name}`,
      customization: {
        garment,
        fabricId: activeFabric.id,
        fabricName: activeFabric.name,
        colorName: activeFabric.color_name,
        colorHex: activeFabric.color_hex,
        collarType,
        sleeveType,
        buttonStyle,
        fitting,
        embroidery,
        monogram,
        urgentStitching,
        referenceImageUrl: referenceImageUrl || undefined,
      },
      reference_image_url: referenceImageUrl || undefined,
      is_urgent: urgentStitching,
      subtotal: pricing.subtotal,
      discount_amount: pricing.discount,
      urgent_fee: pricing.urgentFee,
      total_amount: pricing.total,
      advance_paid: paidNow,
      balance_due: balance,
      payment_status: balance === 0 ? 'paid' : 'advance_paid',
      payment_method: paymentMethod,
      expected_delivery: deliveryDate,
    });

    navigate(`/track?order=${created.order_number}`);
  };

  const buttonDotColor =
    buttonStyle === 'Gold Filigree' || buttonStyle === 'Antique Brass'
      ? '#D4AF37'
      : buttonStyle === 'Matte Obsidian'
      ? '#111115'
      : '#FAF6EE';

  const isLightFabric =
    activeFabric?.color_hex.toLowerCase() === '#f5efe6' ||
    activeFabric?.color_hex.toLowerCase() === '#d8c7ae' ||
    activeFabric?.color_hex.toLowerCase() === '#d4af37';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Signature Studio</p>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
          Interactive Custom Clothing Designer
        </h1>
        <p className="mt-2 text-sm text-[#EDE3D2]/75">
          Customize every detail live. Your garment preview and estimated price update automatically.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* LEFT: LIVE GARMENT PREVIEW */}
        <div className="lg:col-span-5 space-y-5">
          <div className="sticky top-24 rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#17171D] to-[#0E0E12] p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#D4AF37]">
                  Live Atelier Preview
                </span>
                <h2 className="font-serif-luxury text-xl font-semibold text-[#FAF6EE]">
                  {garment} • {fitting}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#EDE3D2]/60">Estimated Price</span>
                <p className="font-serif-luxury text-2xl font-bold text-[#D4AF37]">
                  ₹{pricing.total.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            {/* Dynamic SVG Garment Canvas */}
            <div className="relative flex h-80 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-[#0B0B0D] overflow-hidden">
              <svg viewBox="0 0 260 280" className="h-72 w-72 drop-shadow-[0_12px_30px_rgba(0,0,0,0.7)]">
                {/* Sleeves */}
                {sleeveType !== 'Sleeveless' && (
                  <>
                    <path
                      d={
                        sleeveType === 'Half Sleeve'
                          ? 'M72 64 L32 104 L52 124 L76 98 Z'
                          : sleeveType === 'Elbow Sleeve'
                          ? 'M72 64 L26 135 L48 148 L76 98 Z'
                          : 'M72 64 L18 188 L42 198 L78 98 Z'
                      }
                      fill={activeFabric.color_hex}
                      stroke="#D4AF37"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <path
                      d={
                        sleeveType === 'Half Sleeve'
                          ? 'M188 64 L228 104 L208 124 L184 98 Z'
                          : sleeveType === 'Elbow Sleeve'
                          ? 'M188 64 L234 135 L212 148 L184 98 Z'
                          : 'M188 64 L242 188 L218 198 L182 98 Z'
                      }
                      fill={activeFabric.color_hex}
                      stroke="#D4AF37"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </>
                )}

                {/* Main Torso */}
                <path
                  d={
                    garment === 'Bridal Blouse'
                      ? 'M74 62 L186 62 L176 175 L84 175 Z'
                      : garment === 'Kurta'
                      ? 'M72 62 L188 62 L196 258 L64 258 Z'
                      : fitting === 'Slim Fit'
                      ? 'M72 62 L188 62 L174 232 L86 232 Z'
                      : 'M70 62 L190 62 L184 234 L76 234 Z'
                  }
                  fill={activeFabric.color_hex}
                  stroke="#D4AF37"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />

                {/* Collar / Neckline */}
                {collarType === 'Mandarin' ? (
                  <path
                    d="M106 54 Q130 68 154 54 L154 66 Q130 78 106 66 Z"
                    fill={activeFabric.color_hex}
                    stroke="#D4AF37"
                    strokeWidth="1.4"
                  />
                ) : collarType === 'Boat Neck' ? (
                  <path
                    d="M96 62 Q130 88 164 62"
                    fill="#0B0B0D"
                    stroke="#D4AF37"
                    strokeWidth="1.5"
                  />
                ) : collarType === 'Peak Lapel' ? (
                  <>
                    <polygon points="104,62 130,130 92,102" fill={activeFabric.color_hex} stroke="#D4AF37" strokeWidth="1.3" />
                    <polygon points="156,62 130,130 168,102" fill={activeFabric.color_hex} stroke="#D4AF37" strokeWidth="1.3" />
                  </>
                ) : (
                  <>
                    <polygon points="104,58 130,84 96,86" fill={activeFabric.color_hex} stroke="#D4AF37" strokeWidth="1.2" />
                    <polygon points="156,58 130,84 164,86" fill={activeFabric.color_hex} stroke="#D4AF37" strokeWidth="1.2" />
                  </>
                )}

                {/* Placket & Buttons */}
                <line
                  x1="130"
                  y1="82"
                  x2="130"
                  y2={garment === 'Bridal Blouse' ? 172 : 225}
                  stroke={isLightFabric ? '#8B7332' : '#D4AF37'}
                  strokeOpacity="0.45"
                  strokeDasharray="4 3"
                />
                {[98, 122, 146, 170, 194].map((y) =>
                  garment === 'Bridal Blouse' && y > 160 ? null : (
                    <circle
                      key={y}
                      cx="130"
                      cy={y}
                      r="3.2"
                      fill={buttonDotColor}
                      stroke="#D4AF37"
                      strokeWidth="0.7"
                    />
                  )
                )}

                {/* Gold Embroidery Accent */}
                {embroidery && (
                  <g>
                    <path
                      d="M150 96 Q162 86 172 96 Q162 108 150 96 Z"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="1.6"
                    />
                    <circle cx="161" cy="96" r="2.2" fill="#E8CC6E" />
                    {garment === 'Bridal Blouse' && (
                      <path
                        d="M86 168 Q130 156 174 168"
                        fill="none"
                        stroke="#D4AF37"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                    )}
                  </g>
                )}

                {/* Monogram */}
                {monogram.trim() && (
                  <text
                    x="160"
                    y="120"
                    textAnchor="middle"
                    fill="#D4AF37"
                    fontSize="10"
                    fontFamily="Georgia, serif"
                    fontStyle="italic"
                  >
                    {monogram.slice(0, 4).toUpperCase()}
                  </text>
                )}
              </svg>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-[#EDE3D2]/75 bg-[#141418]/90 px-3 py-1.5 rounded-lg border border-[#D4AF37]/20">
                <span>Fabric: {activeFabric.name}</span>
                <span>{collarType} • {sleeveType}</span>
              </div>
            </div>

            {referenceImageUrl && (
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] p-2.5">
                <img src={referenceImageUrl} alt="Reference" className="h-12 w-12 rounded-lg object-cover" />
                <div className="text-xs">
                  <p className="font-medium text-[#FAF6EE]">Reference Photo Attached</p>
                  <button
                    onClick={() => setReferenceImageUrl('')}
                    className="text-rose-400 hover:underline mt-0.5"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: CUSTOMIZATION CONTROLS & CHECKOUT */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Garment Type */}
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-4">
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF6EE] flex items-center gap-2">
              <Scissors className="h-4 w-4 text-[#D4AF37]" /> 1. Select Garment
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {GARMENTS.map((g) => (
                <button
                  key={g.name}
                  onClick={() => setGarment(g.name)}
                  className={`rounded-xl border p-3 text-left transition ${
                    garment === g.name
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#FAF6EE]'
                      : 'border-[#D4AF37]/20 bg-[#0B0B0D] text-[#EDE3D2]/75 hover:border-[#D4AF37]/50'
                  }`}
                >
                  <p className="font-semibold text-sm">{g.name}</p>
                  <p className="text-xs text-[#D4AF37] mt-0.5">Base ₹{g.basePrice}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Fabric & Colour */}
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-4">
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF6EE]">
              2. Fabric & Colour
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {fabrics.map((fab) => (
                <button
                  key={fab.id}
                  onClick={() => setSelectedFabricId(fab.id)}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                    selectedFabricId === fab.id
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                      : 'border-[#D4AF37]/20 bg-[#0B0B0D] hover:border-[#D4AF37]/45'
                  }`}
                >
                  <span
                    className="h-9 w-9 shrink-0 rounded-full border border-[#D4AF37]/50 shadow-inner"
                    style={{ backgroundColor: fab.color_hex }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#FAF6EE] truncate">{fab.name}</p>
                    <p className="text-xs text-[#EDE3D2]/60">
                      {fab.material_type} • {fab.color_name} • ₹{fab.price_per_meter}/m
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Collar, Sleeve, Button, Fit */}
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-5">
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF6EE]">
              3. Tailoring Specifications
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Collar / Neck Design</label>
                <select
                  value={collarType}
                  onChange={(e) => setCollarType(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
                >
                  {COLLARS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Sleeve Type</label>
                <select
                  value={sleeveType}
                  onChange={(e) => setSleeveType(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
                >
                  {SLEEVES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Button Style</label>
                <select
                  value={buttonStyle}
                  onChange={(e) => setButtonStyle(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
                >
                  {BUTTONS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Fitting</label>
                <select
                  value={fitting}
                  onChange={(e) => setFitting(e.target.value as CustomizationConfig['fitting'])}
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
                >
                  {FITTINGS.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Extras */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <label className="flex items-center justify-between rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] p-3.5 cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                  <div>
                    <p className="text-sm font-medium text-[#FAF6EE]">Add Embroidery</p>
                    <p className="text-xs text-[#D4AF37]">+₹150</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={embroidery}
                  onChange={(e) => setEmbroidery(e.target.checked)}
                  className="h-4 w-4 accent-[#D4AF37]"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] p-3.5 cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Zap className="h-4 w-4 text-amber-400" />
                  <div>
                    <p className="text-sm font-medium text-[#FAF6EE]">Urgent 48h Stitching</p>
                    <p className="text-xs text-[#D4AF37]">+₹350</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={urgentStitching}
                  onChange={(e) => setUrgentStitching(e.target.checked)}
                  className="h-4 w-4 accent-[#D4AF37]"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">
                  Custom Initials / Monogram (Optional)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value)}
                  placeholder="e.g. AK"
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
                />
              </div>
              <div>
                <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">
                  Upload Reference Dress Image
                </label>
                <label className="flex items-center gap-2 rounded-xl border border-dashed border-[#D4AF37]/40 bg-[#0B0B0D] px-3 py-2.5 text-xs text-[#EDE3D2]/80 cursor-pointer hover:border-[#D4AF37]">
                  <ImagePlus className="h-4 w-4 text-[#D4AF37]" />
                  <span>Choose photo...</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          {/* 4. Measurements, Coupon & Checkout */}
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#141418] p-6 space-y-5">
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF6EE] flex items-center gap-2">
              <Ruler className="h-4 w-4 text-[#D4AF37]" /> 4. Measurements & Payment
            </h3>

            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">
                Select Saved Measurement Profile
              </label>
              <select
                value={selectedMeasurementId}
                onChange={(e) => setSelectedMeasurementId(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              >
                {measurements.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.profile_name} ({m.gender} — Chest {m.chest}&quot;, Waist {m.waist}&quot;)
                  </option>
                ))}
                <option value="">Measure at Shop / Home Visit later</option>
              </select>
            </div>

            {/* Coupon */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-3 h-4 w-4 text-[#D4AF37]" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Promo code (e.g. ROYAL15, PONGAL500)"
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] py-2.5 pl-9 pr-3 text-sm text-[#FAF6EE]"
                />
              </div>
              <button
                onClick={handleApplyCoupon}
                className="rounded-xl border border-[#D4AF37]/50 px-4 text-xs font-semibold text-[#E8CC6E] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
              >
                Apply
              </button>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 rounded-xl bg-[#0B0B0D] p-4 text-sm">
              <div className="flex justify-between text-[#EDE3D2]/75">
                <span>Tailoring Base ({garment})</span>
                <span>₹{pricing.stitchingBase}</span>
              </div>
              <div className="flex justify-between text-[#EDE3D2]/75">
                <span>Fabric ({activeFabric.name})</span>
                <span>₹{pricing.fabricCost}</span>
              </div>
              {pricing.embroideryFee > 0 && (
                <div className="flex justify-between text-[#EDE3D2]/75">
                  <span>Embroidery Detailing</span>
                  <span>+₹{pricing.embroideryFee}</span>
                </div>
              )}
              {pricing.urgentFee > 0 && (
                <div className="flex justify-between text-amber-300">
                  <span>Express 48h Stitching</span>
                  <span>+₹{pricing.urgentFee}</span>
                </div>
              )}
              {pricing.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount ({appliedCouponCode})</span>
                  <span>-₹{pricing.discount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#D4AF37]/20 pt-2 font-serif-luxury text-lg font-bold text-[#D4AF37]">
                <span>Total Estimate</span>
                <span>₹{pricing.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Payment Option */}
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                onClick={() => setPayOption('advance')}
                className={`rounded-xl border p-3 text-left ${
                  payOption === 'advance'
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                    : 'border-[#D4AF37]/20 bg-[#0B0B0D]'
                }`}
              >
                <p className="text-sm font-semibold text-[#FAF6EE]">Pay 40% Advance</p>
                <p className="text-xs text-[#D4AF37]">
                  ₹{pricing.advanceAmount.toLocaleString('en-IN')} now • Balance on delivery
                </p>
              </button>
              <button
                onClick={() => setPayOption('full')}
                className={`rounded-xl border p-3 text-left ${
                  payOption === 'full'
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                    : 'border-[#D4AF37]/20 bg-[#0B0B0D]'
                }`}
              >
                <p className="text-sm font-semibold text-[#FAF6EE]">Pay Full Amount</p>
                <p className="text-xs text-[#D4AF37]">
                  ₹{pricing.total.toLocaleString('en-IN')} • Zero balance due
                </p>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-xs text-[#FAF6EE]"
              >
                <option>Razorpay UPI</option>
                <option>Razorpay Card</option>
                <option>Net Banking</option>
                <option>Pay at Shop (Cash / UPI)</option>
              </select>

              <button
                onClick={handlePlaceOrder}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8CC6E] px-7 py-3 text-sm font-semibold text-[#0B0B0D] shadow-[0_8px_25px_rgba(212,175,55,0.3)] hover:brightness-110 transition"
              >
                <CreditCard className="h-4 w-4" />
                Confirm & Place Order
                <CheckCircle2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
