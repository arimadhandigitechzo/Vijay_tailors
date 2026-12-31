import React, { useState } from 'react';
import {
  Calendar,
  IndianRupee,
  Layers,
  Package,
  Plus,
  Scissors,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ORDER_STAGES } from '../data/mockData';

export const AdminDashboardPage: React.FC = () => {
  const {
    orders,
    users,
    addTailor,
    appointments,
    fabrics,
    designs,
    materialRequests,
    assignTailor,
    updateOrderStage,
    updateAppointmentStatus,
    updateFabricStock,
    addFabric,
    deleteDesign,
    updateMaterialRequestStatus,
    placeOrder,
  } = useApp();

  const [tab, setTab] = useState<'orders' | 'staff' | 'appointments' | 'fabrics' | 'designs'>('orders');
  const [tailorName, setTailorName] = useState('');
  const [tailorEmail, setTailorEmail] = useState('');
  const [tailorPhone, setTailorPhone] = useState('');
  const [tailorSpecialty, setTailorSpecialty] = useState('Shirts & Trousers');
  const [walkInCustomer, setWalkInCustomer] = useState('');
  const [walkInService, setWalkInService] = useState('Custom Cotton Shirt');
  const [walkInPrice, setWalkInPrice] = useState(1200);

  const [newFabName, setNewFabName] = useState('');
  const [newFabPrice, setNewFabPrice] = useState(900);

  const tailors = users.filter((u) => u.role === 'tailor');
  const totalRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0);
  const pendingOrders = orders.filter((o) => o.current_stage < 8).length;
  const completedOrders = orders.filter((o) => o.current_stage === 8).length;

  const handleWalkInOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkInCustomer.trim()) return;
    placeOrder({
      customer_id: 'walk-in',
      customer_name: walkInCustomer,
      customer_phone: 'Walk-in Counter',
      order_type: 'walk_in',
      service_title: walkInService,
      is_urgent: false,
      subtotal: walkInPrice,
      discount_amount: 0,
      urgent_fee: 0,
      total_amount: walkInPrice,
      advance_paid: Math.round(walkInPrice * 0.5),
      balance_due: walkInPrice - Math.round(walkInPrice * 0.5),
      payment_status: 'advance_paid',
      payment_method: 'Shop Cash',
      expected_delivery: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10),
    });
    setWalkInCustomer('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Owner Command Center</p>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
          Vijay Tailors — Business Management
        </h1>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-5">
          <div className="flex items-center justify-between text-[#D4AF37] mb-2">
            <IndianRupee className="h-5 w-5" />
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="font-serif-luxury text-2xl font-bold text-[#FAF6EE]">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-[#EDE3D2]/60">Total Order Value</p>
        </div>
        <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-5">
          <Package className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="font-serif-luxury text-2xl font-bold text-[#FAF6EE]">{orders.length}</p>
          <p className="text-xs text-[#EDE3D2]/60">Total Orders</p>
        </div>
        <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-5">
          <Scissors className="h-5 w-5 text-amber-400 mb-2" />
          <p className="font-serif-luxury text-2xl font-bold text-[#FAF6EE]">{pendingOrders}</p>
          <p className="text-xs text-[#EDE3D2]/60">Active / In Stitching</p>
        </div>
        <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-5">
          <Calendar className="h-5 w-5 text-emerald-400 mb-2" />
          <p className="font-serif-luxury text-2xl font-bold text-[#FAF6EE]">{completedOrders}</p>
          <p className="text-xs text-[#EDE3D2]/60">Ready / Delivered</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#D4AF37]/20 pb-3">
        {(
          [
            ['orders', 'Orders & Assignments'],
            ['staff', 'Staff & Tailors'],
            ['appointments', 'Appointments'],
            ['fabrics', 'Fabric Stock & Requests'],
            ['designs', 'Design Catalogue'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === key
                ? 'bg-[#D4AF37] text-[#0B0B0D]'
                : 'border border-[#D4AF37]/25 text-[#EDE3D2] hover:border-[#D4AF37]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ORDERS TAB */}
      {tab === 'orders' && (
        <div className="space-y-6">
          {/* Quick Walk-in Order */}
          <form
            onSubmit={handleWalkInOrder}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-5 flex flex-wrap items-end gap-3"
          >
            <div className="flex-1 min-w-[180px]">
              <label className="text-[11px] text-[#EDE3D2]/65 block mb-1">Walk-in Customer Name</label>
              <input
                required
                value={walkInCustomer}
                onChange={(e) => setWalkInCustomer(e.target.value)}
                placeholder="Customer Name"
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
              />
            </div>
            <div className="flex-1 min-w-[180px]">
              <label className="text-[11px] text-[#EDE3D2]/65 block mb-1">Garment / Service</label>
              <input
                value={walkInService}
                onChange={(e) => setWalkInService(e.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
              />
            </div>
            <div className="w-32">
              <label className="text-[11px] text-[#EDE3D2]/65 block mb-1">Total (₹)</label>
              <input
                type="number"
                value={walkInPrice}
                onChange={(e) => setWalkInPrice(Number(e.target.value))}
                className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#0B0B0D]"
            >
              <Plus className="h-4 w-4" /> Add Walk-in Order
            </button>
          </form>

          {/* Orders Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#D4AF37]/20 bg-[#141418]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4AF37]/20 bg-[#0E0E12] text-[#D4AF37]">
                <tr>
                  <th className="p-4">Order</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Assign Tailor</th>
                  <th className="p-4">Stage</th>
                  <th className="p-4">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4AF37]/10">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#1A1A22]">
                    <td className="p-4 font-mono font-bold text-[#D4AF37]">
                      #{ord.order_number}
                      <span className="block text-[10px] font-sans font-normal text-[#EDE3D2]/50 uppercase">
                        {ord.order_type}
                      </span>
                    </td>
                    <td className="p-4 text-[#FAF6EE]">{ord.customer_name}</td>
                    <td className="p-4 text-[#EDE3D2]/85">{ord.service_title}</td>
                    <td className="p-4">
                      <select
                        value={ord.tailor_id || ''}
                        onChange={(e) => assignTailor(ord.id, e.target.value)}
                        className="rounded-lg border border-[#D4AF37]/25 bg-[#0B0B0D] px-2.5 py-1.5 text-xs text-[#FAF6EE]"
                      >
                        <option value="">Unassigned</option>
                        {tailors.map((tl) => (
                          <option key={tl.id} value={tl.id}>
                            {tl.full_name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4">
                      <select
                        value={ord.current_stage}
                        onChange={(e) => updateOrderStage(ord.id, Number(e.target.value))}
                        className="rounded-lg border border-[#D4AF37]/25 bg-[#0B0B0D] px-2.5 py-1.5 text-xs text-[#FAF6EE]"
                      >
                        {ORDER_STAGES.map((st) => (
                          <option key={st.stage} value={st.stage}>
                            {st.stage}. {st.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4 font-semibold text-[#FAF6EE]">
                      ₹{ord.total_amount.toLocaleString('en-IN')}
                      <span className="block text-[10px] font-normal text-[#EDE3D2]/60">
                        Bal: ₹{ord.balance_due}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STAFF & TAILORS TAB */}
      {tab === 'staff' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!tailorName.trim() || !tailorEmail.trim()) return;
              addTailor({
                full_name: tailorName,
                email: tailorEmail,
                phone: tailorPhone || '+91 98400 00000',
                specialty: tailorSpecialty,
              });
              setTailorName('');
              setTailorEmail('');
              setTailorPhone('');
            }}
            className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-6 space-y-4"
          >
            <h2 className="font-serif-luxury text-xl font-semibold text-[#FAF6EE]">
              Add New Tailor
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                required
                value={tailorName}
                onChange={(e) => setTailorName(e.target.value)}
                placeholder="Full Name (e.g. Master Murugan)"
                className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
              />
              <input
                required
                type="email"
                value={tailorEmail}
                onChange={(e) => setTailorEmail(e.target.value)}
                placeholder="Email (e.g. murugan@vijaytailors.in)"
                className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
              />
              <input
                value={tailorPhone}
                onChange={(e) => setTailorPhone(e.target.value)}
                placeholder="Phone (+91 ...)"
                className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
              />
              <input
                value={tailorSpecialty}
                onChange={(e) => setTailorSpecialty(e.target.value)}
                placeholder="Specialty (e.g. Bridal Blouses)"
                className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#0B0B0D]"
            >
              <Plus className="h-4 w-4" /> Add Tailor to Staff
            </button>
          </form>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tailors.map((tl) => {
              const activeCount = orders.filter((o) => o.tailor_id === tl.id && o.current_stage < 8).length;
              const doneCount = orders.filter((o) => o.tailor_id === tl.id && o.current_stage === 8).length;
              return (
                <div key={tl.id} className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF6EE]">{tl.full_name}</h3>
                    <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[11px] text-[#E8CC6E]">
                      Tailor
                    </span>
                  </div>
                  <p className="text-xs text-[#D4AF37]">{tl.specialty || 'Bespoke Tailoring'}</p>
                  <p className="text-xs text-[#EDE3D2]/65">{tl.email} • {tl.phone}</p>
                  <div className="flex gap-4 border-t border-[#D4AF37]/15 pt-3 text-xs text-[#EDE3D2]/80">
                    <span>Active Orders: <strong className="text-[#FAF6EE]">{activeCount}</strong></span>
                    <span>Completed: <strong className="text-emerald-400">{doneCount}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* APPOINTMENTS TAB */}
      {tab === 'appointments' && (
        <div className="grid gap-4 md:grid-cols-2">
          {appointments.map((apt) => (
            <div key={apt.id} className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-serif-luxury text-lg font-semibold text-[#FAF6EE]">{apt.customer_name}</p>
                  <p className="text-xs text-[#D4AF37]">{apt.service_type}</p>
                  <p className="text-xs text-[#EDE3D2]/65 mt-1">
                    {apt.appointment_date} at {apt.time_slot} ({apt.visit_type.replace('_', ' ')})
                  </p>
                </div>
                <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[11px] capitalize text-[#E8CC6E]">
                  {apt.status}
                </span>
              </div>
              <div className="flex gap-2">
                {(['approved', 'rescheduled', 'completed'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => updateAppointmentStatus(apt.id, st)}
                    className="rounded-full border border-[#D4AF37]/30 px-3 py-1 text-[11px] capitalize hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FABRICS TAB */}
      {tab === 'fabrics' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fabrics.map((fab) => (
              <div key={fab.id} className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-full border border-[#D4AF37]/50" style={{ backgroundColor: fab.color_hex }} />
                  <div>
                    <p className="font-semibold text-sm text-[#FAF6EE]">{fab.name}</p>
                    <p className="text-xs text-[#EDE3D2]/60">₹{fab.price_per_meter}/m • {fab.material_type}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#D4AF37]/15 pt-3 text-xs">
                  <span>Stock: <strong className="text-[#D4AF37]">{fab.stock_meters}m</strong></span>
                  <div className="flex gap-1.5">
                    <button onClick={() => updateFabricStock(fab.id, -5)} className="rounded border border-[#D4AF37]/30 px-2 py-0.5">-5m</button>
                    <button onClick={() => updateFabricStock(fab.id, 10)} className="rounded border border-[#D4AF37]/30 px-2 py-0.5">+10m</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Fabric */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newFabName.trim()) return;
              addFabric({
                name: newFabName,
                material_type: 'Cotton',
                color_name: 'Ivory',
                color_hex: '#EDE3D2',
                price_per_meter: newFabPrice,
                stock_meters: 50,
              });
              setNewFabName('');
            }}
            className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5 flex flex-wrap gap-3 items-center"
          >
            <Layers className="h-5 w-5 text-[#D4AF37]" />
            <input
              value={newFabName}
              onChange={(e) => setNewFabName(e.target.value)}
              placeholder="New fabric name..."
              className="flex-1 rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
            />
            <input
              type="number"
              value={newFabPrice}
              onChange={(e) => setNewFabPrice(Number(e.target.value))}
              className="w-28 rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
            />
            <button type="submit" className="rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#0B0B0D]">
              Add Fabric
            </button>
          </form>

          {/* Material Requests */}
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5 space-y-3">
            <h3 className="font-serif-luxury text-lg font-semibold">Tailor Material Requests</h3>
            {materialRequests.map((mr) => (
              <div key={mr.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0B0B0D] p-3 text-xs">
                <div>
                  <p className="font-semibold text-[#FAF6EE]">{mr.tailor_name} — #{mr.order_number}</p>
                  <p className="text-[#EDE3D2]/65">{mr.fabric_name} ({mr.meters_needed}m)</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#D4AF37] capitalize">{mr.status}</span>
                  <button
                    onClick={() => updateMaterialRequestStatus(mr.id, 'issued')}
                    className="rounded-full border border-emerald-500/40 px-3 py-1 text-emerald-300"
                  >
                    Issue Fabric
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DESIGNS TAB */}
      {tab === 'designs' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((d) => (
            <div key={d.id} className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-4">
              <div className="flex items-center gap-3">
                <img src={d.image_url} alt={d.title} className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <p className="text-sm font-semibold text-[#FAF6EE]">{d.title}</p>
                  <p className="text-xs text-[#D4AF37]">₹{d.base_price.toLocaleString('en-IN')}</p>
                </div>
              </div>
              <button
                onClick={() => deleteDesign(d.id)}
                className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10"
                title="Delete design"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
