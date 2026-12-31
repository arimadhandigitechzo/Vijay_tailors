import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  FileText,
  Printer,
  QrCode,
  Search,
  Scissors,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ORDER_STAGES } from '../data/mockData';

export const TrackOrderPage: React.FC = () => {
  const { orders, recordBalancePayment } = useApp();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('order') || orders[0]?.order_number || 'VT1024';

  const [query, setQuery] = useState(initialQuery);
  const [showInvoice, setShowInvoice] = useState(false);

  const matchedOrder =
    orders.find((o) => o.order_number.toLowerCase() === query.trim().toLowerCase()) ||
    orders[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Real-Time Atelier Feed</p>
        <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] sm:text-4xl mt-1">
          Live Order Tracking
        </h1>
      </div>

      {/* Search Bar + Quick Order Pills */}
      <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-5 space-y-3">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#D4AF37]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. VT1024, VT1025)..."
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] py-2.5 pl-10 pr-4 text-sm text-[#FAF6EE]"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#EDE3D2]/60">Recent Orders:</span>
          {orders.slice(0, 5).map((o) => (
            <button
              key={o.id}
              onClick={() => setQuery(o.order_number)}
              className={`rounded-full px-3 py-1 border transition ${
                matchedOrder?.id === o.id
                  ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0D] font-semibold'
                  : 'border-[#D4AF37]/30 text-[#EDE3D2] hover:border-[#D4AF37]'
              }`}
            >
              #{o.order_number}
            </button>
          ))}
        </div>
      </div>

      {matchedOrder && (
        <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#141418] p-6 sm:p-8 space-y-8">
          {/* Header Summary */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#D4AF37]/20 px-3 py-1 font-mono text-xs font-bold text-[#D4AF37]">
                  #{matchedOrder.order_number}
                </span>
                {matchedOrder.is_urgent && (
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    Express 48h
                  </span>
                )}
              </div>
              <h2 className="font-serif-luxury text-2xl font-bold text-[#FAF6EE] mt-2">
                {matchedOrder.service_title}
              </h2>
              <p className="text-xs text-[#EDE3D2]/70 mt-1">
                Customer: {matchedOrder.customer_name} • Tailor:{' '}
                <span className="text-[#E8CC6E]">
                  {matchedOrder.tailor_name || 'Assigning Master Tailor'}
                </span>{' '}
                • Expected Delivery: <strong>{matchedOrder.expected_delivery}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowInvoice(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 px-4 py-2 text-xs font-semibold text-[#E8CC6E] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
              >
                <FileText className="h-3.5 w-3.5" /> View Invoice
              </button>
              {matchedOrder.balance_due > 0 && (
                <button
                  onClick={() => recordBalancePayment(matchedOrder.id, 'Razorpay UPI')}
                  className="rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#0B0B0D] hover:brightness-110"
                >
                  Pay Balance ₹{matchedOrder.balance_due.toLocaleString('en-IN')}
                </button>
              )}
            </div>
          </div>

          {/* 8-Stage Stepper */}
          <div className="space-y-4">
            {ORDER_STAGES.map((st) => {
              const completed = st.stage < matchedOrder.current_stage;
              const current = st.stage === matchedOrder.current_stage;
              return (
                <div
                  key={st.stage}
                  className={`flex items-start gap-4 rounded-2xl border p-4 transition ${
                    current
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                      : completed
                      ? 'border-emerald-500/25 bg-[#0B0B0D]/70'
                      : 'border-[#D4AF37]/10 bg-[#0B0B0D]/40 opacity-55'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      completed
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : current
                        ? 'bg-[#D4AF37] text-[#0B0B0D]'
                        : 'bg-[#202028] text-[#EDE3D2]/50'
                    }`}
                  >
                    {completed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : current ? (
                      <Scissors className="h-4 w-4" />
                    ) : (
                      <Clock className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-sm text-[#FAF6EE]">
                        {st.stage}. {st.label}
                      </h3>
                      {current && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                          Current Stage
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#EDE3D2]/70 mt-0.5">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Printable Invoice Modal */}
      {showInvoice && matchedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowInvoice(false)}
        >
          <div
            className="max-w-lg w-full rounded-3xl border border-[#D4AF37]/40 bg-[#FAF6EE] p-8 text-[#0B0B0D] space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-black/15 pb-4">
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold">VIJAY TAILORS</h3>
                <p className="text-xs text-black/60">Bespoke Tailoring • Srivaikundam, Thoothukudi</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm font-bold">#{matchedOrder.order_number}</p>
                <p className="text-xs text-black/60">{matchedOrder.created_at}</p>
              </div>
            </div>

            <div className="text-sm space-y-1">
              <p><strong>Billed To:</strong> {matchedOrder.customer_name}</p>
              <p><strong>Garment:</strong> {matchedOrder.service_title}</p>
              <p><strong>Payment Method:</strong> {matchedOrder.payment_method}</p>
            </div>

            <div className="border-y border-black/15 py-3 text-sm space-y-1.5">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{matchedOrder.subtotal.toLocaleString('en-IN')}</span>
              </div>
              {matchedOrder.urgent_fee > 0 && (
                <div className="flex justify-between">
                  <span>Urgent Stitching Fee</span>
                  <span>₹{matchedOrder.urgent_fee}</span>
                </div>
              )}
              {matchedOrder.discount_amount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>-₹{matchedOrder.discount_amount}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base pt-1 border-t border-black/10">
                <span>Total Amount</span>
                <span>₹{matchedOrder.total_amount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs text-black/70">
                <span>Paid</span>
                <span>₹{matchedOrder.advance_paid.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs font-semibold">
                <span>Balance Due</span>
                <span>₹{matchedOrder.balance_due.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-black/60">
                <QrCode className="h-8 w-8 text-black" />
                <span>Scan at pickup counter</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0D] px-4 py-2 text-xs font-semibold text-[#FAF6EE]"
                >
                  <Printer className="h-3.5 w-3.5" /> Print / PDF
                </button>
                <button
                  onClick={() => setShowInvoice(false)}
                  className="rounded-full border border-black/25 px-4 py-2 text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
