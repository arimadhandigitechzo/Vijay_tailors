import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone, Scissors } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { t } = useApp();

  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#08080A] text-[#EDE3D2]/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#141418]">
                <Scissors className="h-4 w-4 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-lg font-bold text-[#FAF6EE]">
                  VIJAY <span className="text-[#D4AF37]">TAILORS</span>
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/80">
                  Bespoke Tailoring
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#EDE3D2]/65">
              {t(
                'Bespoke tailoring for Men, Women & Kids. Precision craftsmanship meets modern digital convenience.',
                'ஆண்கள், பெண்கள் மற்றும் குழந்தைகளுக்கான நேர்த்தியான தனிப்பயன் தையல்.'
              )}
            </p>
            <a
              href="https://wa.me/918508990099?text=Hello%20Vijay%20Tailors%2C%20I%20would%20like%20to%20enquire%20about%20custom%20tailoring."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600/20 border border-emerald-500/40 px-4 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-600/30 transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Concierge
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif-luxury text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-4">
              {t('Explore', 'பயணிக்க')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/catalogue" className="hover:text-[#D4AF37] transition">Design Catalogue</Link></li>
              <li><Link to="/designer" className="hover:text-[#D4AF37] transition">Custom Clothing Studio</Link></li>
              <li><Link to="/measurements" className="hover:text-[#D4AF37] transition">Digital Measurements</Link></li>
              <li><Link to="/appointments" className="hover:text-[#D4AF37] transition">Book Shop / Home Visit</Link></li>
              <li><Link to="/track" className="hover:text-[#D4AF37] transition">Live Order Tracking</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif-luxury text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-4">
              {t('Services', 'சேவைகள்')}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EDE3D2]/70">
              <li>Men&apos;s Bespoke Suits & Shirts</li>
              <li>Bridal Silk Blouses & Lehengas</li>
              <li>Kids&apos; Festive & Uniform Wear</li>
              <li>Wedding Trousseau & Sherwanis</li>
              <li>Express Urgent Stitching (48h)</li>
            </ul>
          </div>

          {/* Atelier Location */}
          <div className="space-y-3 text-sm">
            <h4 className="font-serif-luxury text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-4">
              {t('Atelier & Hours', 'கடை முகவரி')}
            </h4>
            <p className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37] mt-0.5" />
              <span>3/45, North Street, Keelapoovani, Srivaikundam, Thoothukudi, 628303</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              <span>+91 85089 90099 / +91 97884 99601</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#D4AF37] mt-0.5" />
              <span>Mon–Sat: 9:30 AM – 8:30 PM<br />Sun: 10:30 AM – 5:00 PM</span>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-[#D4AF37]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDE3D2]/50">
          <p>© {new Date().getFullYear()} Vijay Tailors. Crafted with precision.</p>
          <p>Powered by React, Tailwind CSS & Supabase</p>
        </div>
      </div>
    </footer>
  );
};
