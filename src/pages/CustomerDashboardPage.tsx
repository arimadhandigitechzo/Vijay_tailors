import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Calendar, Heart, Package, Ruler, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CustomerDashboardPage: React.FC = () => {
  const { currentUser, orders, measurements, appointments, designs, wishlist, addReview } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const myOrders = orders.filter((o) => o.customer_id === currentUser.id || o.customer_id === 'cust-1');
  const savedDesigns = designs.filter((d) => wishlist.includes(d.id));

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addReview({
      customer_name: currentUser.full_name,
      service: myOrders[0]?.service_title || 'Bespoke Tailoring',
      rating,
      comment,
    });
    setComment('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#171511] to-[#141418] p-6 sm:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">Customer Portal</p>
          <h1 className="font-serif-luxury text-3xl font-bold text-[#FAF6EE] mt-1">
            Welcome back, {currentUser.full_name}
          </h1>
          <p className="text-xs text-[#EDE3D2]/70 mt-1">
            {currentUser.email} • {currentUser.phone}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#0B0B0D] px-4 py-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[#D4AF37]">
              <Award className="h-4 w-4" />
              <span className="font-serif-luxury text-xl font-bold">{currentUser.loyalty_points}</span>
            </div>
            <p className="text-[11px] text-[#EDE3D2]/65">Loyalty Points</p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#0B0B0D] px-4 py-3">
            <p className="text-[11px] text-[#EDE3D2]/60">Referral Code</p>
            <p className="font-mono text-sm font-bold text-[#E8CC6E]">{currentUser.referral_code}</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5">
          <Package className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="font-serif-luxury text-2xl font-bold">{myOrders.length}</p>
          <p className="text-xs text-[#EDE3D2]/65">Total Orders</p>
        </div>
        <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5">
          <Ruler className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="font-serif-luxury text-2xl font-bold">{measurements.length}</p>
          <p className="text-xs text-[#EDE3D2]/65">Saved Fit Profiles</p>
        </div>
        <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5">
          <Heart className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="font-serif-luxury text-2xl font-bold">{savedDesigns.length}</p>
          <p className="text-xs text-[#EDE3D2]/65">Wishlist Designs</p>
        </div>
        <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-5">
          <Calendar className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="font-serif-luxury text-2xl font-bold">{appointments.length}</p>
          <p className="text-xs text-[#EDE3D2]/65">Appointments</p>
        </div>
      </div>

      {/* Orders */}
      <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-luxury text-xl font-semibold">Your Tailoring Orders</h2>
          <Link to="/designer" className="text-xs font-semibold text-[#D4AF37] hover:underline">
            + New Custom Order
          </Link>
        </div>
        <div className="space-y-3">
          {myOrders.map((ord) => (
            <div
              key={ord.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/15 bg-[#0B0B0D] p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#D4AF37]">#{ord.order_number}</span>
                  <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[11px] text-[#E8CC6E]">
                    {ord.status} (Stage {ord.current_stage}/8)
                  </span>
                </div>
                <p className="font-medium text-sm text-[#FAF6EE] mt-1">{ord.service_title}</p>
                <p className="text-xs text-[#EDE3D2]/60">
                  Delivery: {ord.expected_delivery} • Paid: ₹{ord.advance_paid.toLocaleString('en-IN')} • Balance: ₹{ord.balance_due.toLocaleString('en-IN')}
                </p>
              </div>
              <Link
                to={`/track?order=${ord.order_number}`}
                className="rounded-full border border-[#D4AF37]/40 px-4 py-1.5 text-xs font-semibold text-[#E8CC6E] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition self-start sm:self-center"
              >
                Track & Invoice
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Wishlist + Leave Review */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-4">
          <h2 className="font-serif-luxury text-xl font-semibold">Saved Wishlist</h2>
          {savedDesigns.length === 0 ? (
            <p className="text-xs text-[#EDE3D2]/60">No saved designs yet.</p>
          ) : (
            <div className="space-y-3">
              {savedDesigns.map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded-xl bg-[#0B0B0D] p-3">
                  <div className="flex items-center gap-3">
                    <img src={d.image_url} alt={d.title} className="h-12 w-12 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-medium text-[#FAF6EE]">{d.title}</p>
                      <p className="text-xs text-[#D4AF37]">₹{d.base_price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <Link
                    to={`/designer?design=${d.id}`}
                    className="rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-semibold text-[#0B0B0D]"
                  >
                    Customize
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleReviewSubmit} className="rounded-2xl border border-[#D4AF37]/20 bg-[#141418] p-6 space-y-4">
          <h2 className="font-serif-luxury text-xl font-semibold">Share Your Experience</h2>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button type="button" key={star} onClick={() => setRating(star)}>
                <Star className={`h-5 w-5 ${star <= rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#EDE3D2]/30'}`} />
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="How was the fit, fabric, and stitching quality?"
            className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0D] p-3 text-sm text-[#FAF6EE]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#0B0B0D]"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};
