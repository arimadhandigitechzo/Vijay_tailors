import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Home, MapPin, Store } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '01:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];
const SERVICES = [
  'Bespoke Suit / Sherwani Consultation',
  'Bridal Blouse & Saree Matching',
  'Home Measurement Visit',
  'Trial & Baste Fitting',
  'Alterations & Resizing',
];

export const AppointmentsPage: React.FC = () => {
  const { appointments, bookAppointment, currentUser } = useApp();

  const [visitType, setVisitType] = useState<'shop_visit' | 'home_visit'>('shop_visit');
  const [serviceType, setServiceType] = useState(SERVICES[0]);
  const [date, setDate] = useState('2027-01-05');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [customerName, setCustomerName] = useState(currentUser.full_name);
  const [customerPhone, setCustomerPhone] = useState(currentUser.phone);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [bookedId, setBookedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = bookAppointment({
      customer_id: currentUser.id,
      customer_name: customerName,
      customer_phone: customerPhone,
      service_type: serviceType,
      visit_type: visitType,
      appointment_date: date,
      time_slot: timeSlot,
      address: visitType === 'home_visit' ? address : undefined,
      notes,
    });
    setBookedId(created.id);
    setNotes('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Personal Concierge</p>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
          Book a Tailoring Appointment
        </h1>
        <p className="mt-2 text-sm text-[#EDE3D2]/75">
          Visit our Srivaikundam Atelier or request a Master Tailor to visit your home for measurements.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl border border-[#D4AF37]/25 bg-[#141418] p-6 sm:p-8 space-y-6"
        >
          {/* Visit Type */}
          <div className="grid sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setVisitType('shop_visit')}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                visitType === 'shop_visit'
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                  : 'border-[#D4AF37]/20 bg-[#0B0B0D]'
              }`}
            >
              <Store className="h-6 w-6 text-[#D4AF37]" />
              <div>
                <p className="font-semibold text-sm text-[#FAF6EE]">Shop Visit</p>
                <p className="text-xs text-[#EDE3D2]/65">3/45, North Street, Keelapoovani, Srivaikundam</p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setVisitType('home_visit')}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                visitType === 'home_visit'
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                  : 'border-[#D4AF37]/20 bg-[#0B0B0D]'
              }`}
            >
              <Home className="h-6 w-6 text-[#D4AF37]" />
              <div>
                <p className="font-semibold text-sm text-[#FAF6EE]">Home Visit</p>
                <p className="text-xs text-[#EDE3D2]/65">Tailor comes to your doorstep</p>
              </div>
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Your Name</label>
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              />
            </div>
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Phone / WhatsApp</label>
              <input
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Service Type</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              >
                {SERVICES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Preferred Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              />
            </div>
          </div>

          {/* Time Slots */}
          <div>
            <label className="text-xs text-[#EDE3D2]/70 block mb-2">Select Time Slot</label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setTimeSlot(slot)}
                  className={`rounded-xl border py-2 text-xs font-medium transition ${
                    timeSlot === slot
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0D]'
                      : 'border-[#D4AF37]/25 bg-[#0B0B0D] text-[#EDE3D2]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {visitType === 'home_visit' && (
            <div>
              <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Home Visit Address *</label>
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Door no, Street, Area, Landmark"
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#FAF6EE]"
              />
            </div>
          )}

          <div>
            <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">Notes (Optional)</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Number of outfits, fabric samples to bring, etc."
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8CC6E] py-3.5 text-sm font-semibold text-[#0B0B0D] hover:brightness-110 transition"
          >
            Confirm Appointment
          </button>

          {bookedId && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Appointment request submitted! Our concierge will confirm shortly.
            </div>
          )}
        </form>

        {/* Upcoming Appointments */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-serif-luxury text-xl font-semibold text-[#FAF6EE]">
            Scheduled Appointments
          </h2>
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  {apt.visit_type === 'home_visit' ? 'Home Visit' : 'Shop Visit'}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                    apt.status === 'approved'
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : apt.status === 'pending'
                      ? 'bg-amber-500/15 text-amber-300'
                      : 'bg-[#24242C] text-[#EDE3D2]'
                  }`}
                >
                  {apt.status}
                </span>
              </div>
              <p className="font-serif-luxury text-lg font-semibold text-[#FAF6EE]">
                {apt.service_type}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-[#EDE3D2]/75">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> {apt.appointment_date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {apt.time_slot}
                </span>
              </div>
              {apt.address && (
                <p className="text-xs text-[#EDE3D2]/60 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" /> {apt.address}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
