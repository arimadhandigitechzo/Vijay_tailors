import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Plus, Ruler, ShieldCheck, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MeasurementsPage: React.FC = () => {
  const { measurements, addMeasurement, currentUser } = useApp();
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    profile_name: '',
    relation: 'Self',
    gender: 'Men' as 'Men' | 'Women' | 'Kids',
    chest: 38,
    waist: 32,
    hips: 38,
    shoulder: 17,
    sleeve_length: 24,
    shirt_length: 28,
    neck: 15,
    trouser_length: 40,
    inseam: 30,
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.profile_name.trim()) return;
    addMeasurement({
      ...form,
      customer_id: currentUser.id,
    });
    setForm({ ...form, profile_name: '', notes: '' });
    setShowForm(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Digital Fit Vault</p>
          <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
            Body Measurement Profiles
          </h1>
          <p className="mt-2 text-sm text-[#EDE3D2]/75">
            Save measurements for yourself and family members once, and reuse them for every future order.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] hover:brightness-110 transition self-start"
        >
          <Plus className="h-4 w-4" />
          {showForm ? 'Close Form' : 'Add Family Profile'}
        </button>
      </div>

      {/* Add Measurement Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#D4AF37]/35 bg-[#141418] p-6 sm:p-8 space-y-6"
        >
          <h2 className="font-serif-luxury text-xl font-semibold text-[#FAF6EE] flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-[#D4AF37]" /> New Measurement Profile (in Inches)
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1">Profile Name *</label>
              <input
                required
                value={form.profile_name}
                onChange={(e) => setForm({ ...form, profile_name: e.target.value })}
                placeholder="e.g. Arjun (Son)"
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              />
            </div>
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1">Relation</label>
              <input
                value={form.relation}
                onChange={(e) => setForm({ ...form, relation: e.target.value })}
                placeholder="Self, Spouse, Son..."
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              />
            </div>
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1">Category</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value as 'Men' | 'Women' | 'Kids' })}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              >
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {(
              [
                ['chest', 'Chest'],
                ['waist', 'Waist'],
                ['hips', 'Hips'],
                ['shoulder', 'Shoulder'],
                ['sleeve_length', 'Sleeve'],
                ['shirt_length', 'Length'],
                ['neck', 'Neck'],
                ['trouser_length', 'Trouser Len'],
                ['inseam', 'Inseam'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="text-xs text-[#EDE3D2]/70 block mb-1">{label} (&quot;)</label>
                <input
                  type="number"
                  step="0.5"
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: Number(e.target.value) })}
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="text-xs text-[#EDE3D2]/70 block mb-1">Fit Preferences / Notes</label>
            <input
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="e.g. Slight taper at ankle, comfortable armhole"
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#0B0B0D]"
          >
            Save Measurement Profile
          </button>
        </form>
      )}

      {/* Saved Profiles */}
      <div className="grid gap-6 md:grid-cols-2">
        {measurements.map((m) => (
          <div
            key={m.id}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-6 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-[#D4AF37]" />
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#FAF6EE]">
                    {m.profile_name}
                  </h3>
                </div>
                <p className="text-xs text-[#EDE3D2]/60 mt-0.5">
                  {m.gender} • {m.relation} • Updated {m.updated_at}
                </p>
              </div>
              {m.verified_by_tailor ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> Tailor Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 px-2.5 py-1 text-[11px] font-medium text-[#E8CC6E]">
                  Self-Entered
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5 rounded-xl bg-[#0B0B0D] p-4 text-xs">
              <div><span className="text-[#EDE3D2]/55">Chest:</span> <strong className="text-[#FAF6EE]">{m.chest}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Waist:</span> <strong className="text-[#FAF6EE]">{m.waist}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Hips:</span> <strong className="text-[#FAF6EE]">{m.hips}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Shoulder:</span> <strong className="text-[#FAF6EE]">{m.shoulder}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Sleeve:</span> <strong className="text-[#FAF6EE]">{m.sleeve_length}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Neck:</span> <strong className="text-[#FAF6EE]">{m.neck}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Length:</span> <strong className="text-[#FAF6EE]">{m.shirt_length}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Trouser:</span> <strong className="text-[#FAF6EE]">{m.trouser_length}&quot;</strong></div>
              <div><span className="text-[#EDE3D2]/55">Inseam:</span> <strong className="text-[#FAF6EE]">{m.inseam}&quot;</strong></div>
            </div>

            {m.notes && (
              <p className="text-xs text-[#EDE3D2]/75 italic">Note: {m.notes}</p>
            )}
          </div>
        ))}
      </div>

      {/* Measurement Guide */}
      <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#141418] p-6 sm:p-8">
        <h2 className="font-serif-luxury text-xl font-semibold text-[#FAF6EE] flex items-center gap-2 mb-4">
          <HelpCircle className="h-5 w-5 text-[#D4AF37]" /> How to Measure Accurately at Home
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs text-[#EDE3D2]/80">
          <div className="rounded-xl bg-[#0B0B0D] p-4 space-y-1">
            <p className="font-semibold text-[#D4AF37] flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Chest / Bust</p>
            <p>Measure horizontally around the fullest part of your chest, keeping one finger behind the tape.</p>
          </div>
          <div className="rounded-xl bg-[#0B0B0D] p-4 space-y-1">
            <p className="font-semibold text-[#D4AF37] flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Shoulder</p>
            <p>Measure across the back from the edge of one shoulder bone to the other.</p>
          </div>
          <div className="rounded-xl bg-[#0B0B0D] p-4 space-y-1">
            <p className="font-semibold text-[#D4AF37] flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Sleeve Length</p>
            <p>With arm relaxed slightly bent, measure from shoulder tip down to the wrist bone.</p>
          </div>
          <div className="rounded-xl bg-[#0B0B0D] p-4 space-y-1">
            <p className="font-semibold text-[#D4AF37] flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Waist & Trouser</p>
            <p>Measure waist where you normally wear trousers; measure outseam from waistband to heel.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
