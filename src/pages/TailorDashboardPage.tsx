import React, { useState } from 'react';
import { CheckCircle2, ClipboardList, PackagePlus, Ruler, Scissors } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ORDER_STAGES } from '../data/mockData';

export const TailorDashboardPage: React.FC = () => {
  const {
    currentUser,
    orders,
    measurements,
    materialRequests,
    updateOrderStage,
    verifyMeasurement,
    createMaterialRequest,
  } = useApp();

  const [reqOrder, setReqOrder] = useState(orders[0]?.order_number || 'VT1024');
  const [reqFabric, setReqFabric] = useState('Raymond Super 120s Wool');
  const [reqMeters, setReqMeters] = useState(2.5);

  const assignedOrders = orders.filter(
    (o) => !o.tailor_id || o.tailor_id === currentUser.id || currentUser.role !== 'tailor'
  );

  const handleMaterialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMaterialRequest({
      tailor_name: currentUser.full_name,
      order_number: reqOrder,
      fabric_name: reqFabric,
      meters_needed: reqMeters,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#141418] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Master Tailor Workbench</p>
          <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] mt-1">
            {currentUser.full_name}
          </h1>
          <p className="text-xs text-[#EDE3D2]/70 mt-1">
            Specialty: {currentUser.specialty || 'Bespoke Tailoring'} • Active Tasks: {assignedOrders.length}
          </p>
        </div>
        <div className="flex gap-3 text-center">
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-4 py-2.5">
            <p className="font-serif-luxury text-xl font-bold text-[#D4AF37]">
              {assignedOrders.filter((o) => o.current_stage < 8).length}
            </p>
            <p className="text-[11px] text-[#EDE3D2]/60">In Progress</p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-4 py-2.5">
            <p className="font-serif-luxury text-xl font-bold text-emerald-400">
              {assignedOrders.filter((o) => o.current_stage === 8).length}
            </p>
            <p className="text-[11px] text-[#EDE3D2]/60">Completed</p>
          </div>
        </div>
      </div>

      {/* Assigned Orders */}
      <div className="space-y-4">
        <h2 className="font-serif-luxury text-xl font-semibold flex items-center gap-2">
          <Scissors className="h-5 w-5 text-[#D4AF37]" /> Assigned Stitching Queue
        </h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {assignedOrders.map((ord) => {
            const meas = measurements.find((m) => m.id === ord.measurement_id);
            return (
              <div
                key={ord.id}
                className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-5 space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#D4AF37]">#{ord.order_number}</span>
                    <h3 className="font-serif-luxury text-lg font-semibold text-[#FAF6EE]">
                      {ord.service_title}
                    </h3>
                    <p className="text-xs text-[#EDE3D2]/65">
                      Client: {ord.customer_name} • Due: <strong className="text-[#E8CC6E]">{ord.expected_delivery}</strong>
                    </p>
                  </div>
                  {ord.is_urgent && (
                    <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                      Urgent
                    </span>
                  )}
                </div>

                {meas && (
                  <div className="rounded-xl bg-[#0B0B0D] p-3 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#D4AF37] flex items-center gap-1">
                        <Ruler className="h-3.5 w-3.5" /> Measurements ({meas.profile_name})
                      </span>
                      {!meas.verified_by_tailor ? (
                        <button
                          onClick={() => verifyMeasurement(meas.id)}
                          className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] text-emerald-300 hover:bg-emerald-500/30"
                        >
                          Mark Verified
                        </button>
                      ) : (
                        <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> Verified
                        </span>
                      )}
                    </div>
                    <p className="text-[#EDE3D2]/80">
                      Chest {meas.chest}&quot; • Waist {meas.waist}&quot; • Shoulder {meas.shoulder}&quot; • Sleeve {meas.sleeve_length}&quot; • Len {meas.shirt_length}&quot;
                    </p>
                  </div>
                )}

                <div>
                  <label className="text-xs text-[#EDE3D2]/70 block mb-1.5">
                    Update Work Stage
                  </label>
                  <select
                    value={ord.current_stage}
                    onChange={(e) => updateOrderStage(ord.id, Number(e.target.value))}
                    className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#0B0B0D] px-3 py-2 text-xs text-[#FAF6EE]"
                  >
                    {ORDER_STAGES.map((st) => (
                      <option key={st.stage} value={st.stage}>
                        Stage {st.stage}: {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Material Requests */}
      <div className="grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleMaterialSubmit}
          className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-4"
        >
          <h2 className="font-serif-luxury text-xl font-semibold flex items-center gap-2">
            <PackagePlus className="h-5 w-5 text-[#D4AF37]" /> Request Fabric / Materials
          </h2>
          <div className="grid sm:grid-cols-3 gap-3">
            <input
              value={reqOrder}
              onChange={(e) => setReqOrder(e.target.value)}
              placeholder="Order #"
              className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
            />
            <input
              value={reqFabric}
              onChange={(e) => setReqFabric(e.target.value)}
              placeholder="Fabric Name"
              className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
            />
            <input
              type="number"
              step="0.5"
              value={reqMeters}
              onChange={(e) => setReqMeters(Number(e.target.value))}
              placeholder="Meters"
              className="rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-3 py-2 text-sm text-[#FAF6EE]"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#0B0B0D]"
          >
            Submit Material Request
          </button>
        </form>

        <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-3">
          <h2 className="font-serif-luxury text-xl font-semibold flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-[#D4AF37]" /> Recent Material Requests
          </h2>
          {materialRequests.map((mr) => (
            <div key={mr.id} className="flex items-center justify-between rounded-xl bg-[#0B0B0D] p-3 text-xs">
              <div>
                <p className="font-semibold text-[#FAF6EE]">
                  #{mr.order_number} — {mr.fabric_name}
                </p>
                <p className="text-[#EDE3D2]/60">{mr.meters_needed} meters • {mr.created_at}</p>
              </div>
              <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 capitalize text-[#E8CC6E]">
                {mr.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
