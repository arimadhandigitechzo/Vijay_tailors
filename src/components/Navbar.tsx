import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Crown,
  Globe,
  Menu,
  Scissors,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { UserRole } from '../types';

export const Navbar: React.FC = () => {
  const { currentUser, switchDemoRole, language, setLanguage, t, isSupabaseReady } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: t('Home', 'முகப்பு') },
    { to: '/catalogue', label: t('Catalogue', 'வடிவமைப்புகள்') },
    { to: '/designer', label: t('Custom Studio', 'தனிப்பயன் ஸ்டுடியோ') },
    { to: '/measurements', label: t('Measurements', 'அளவீடுகள்') },
    { to: '/appointments', label: t('Book Visit', 'சந்திப்பு') },
    { to: '/track', label: t('Track Order', 'ஆர்டர் நிலை') },
  ];

  const dashboardPath =
    currentUser.role === 'admin'
      ? '/admin'
      : currentUser.role === 'tailor'
      ? '/tailor'
      : '/dashboard';

  const handleRoleSwitch = (role: UserRole) => {
    switchDemoRole(role);
    if (role === 'admin') navigate('/admin');
    else if (role === 'tailor') navigate('/tailor');
    else navigate('/dashboard');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/20 bg-[#0B0B0D]/90 backdrop-blur-xl">
      {/* Top Announcement Ribbon */}
      <div className="bg-gradient-to-r from-[#141418] via-[#1C1A14] to-[#141418] border-b border-[#D4AF37]/15 px-4 py-1.5 text-xs text-[#EDE3D2]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>
              {t(
                'Wedding & Festive Season: Use code ROYAL15 for 15% off bespoke ensembles',
                'திருமண & பண்டிகை சலுகை: ROYAL15 குறியீட்டில் 15% தள்ளுபடி'
              )}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                isSupabaseReady
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-[#D4AF37]/15 text-[#E8CC6E] border border-[#D4AF37]/30'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isSupabaseReady ? 'bg-emerald-400' : 'bg-[#D4AF37]'}`} />
              {isSupabaseReady ? 'Supabase Live' : 'Demo Mode (Supabase Ready)'}
            </span>
            <button
              onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
              className="inline-flex items-center gap-1 rounded border border-[#D4AF37]/30 px-2 py-0.5 text-[11px] text-[#FAF6EE] hover:border-[#D4AF37] transition"
            >
              <Globe className="h-3 w-3 text-[#D4AF37]" />
              {language === 'en' ? 'தமிழ்' : 'English'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#141418] shadow-[0_0_20px_rgba(212,175,55,0.18)] group-hover:border-[#D4AF37] transition">
            <Scissors className="h-5 w-5 text-[#D4AF37] transition-transform duration-300 group-hover:rotate-12" />
          </div>
          <div>
            <span className="font-serif-luxury text-lg font-bold tracking-wide text-[#FAF6EE] sm:text-xl">
              VIJAY <span className="text-[#D4AF37]">TAILORS</span>
            </span>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#EDE3D2]/60">
              Bespoke Tailoring
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#D4AF37] underline decoration-[#D4AF37]/60 underline-offset-8'
                    : 'text-[#EDE3D2]/80 hover:text-[#FAF6EE]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Role Switcher + Dashboard CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          <div className="flex items-center rounded-full border border-[#D4AF37]/25 bg-[#141418] p-0.5 text-xs">
            {(['customer', 'tailor', 'admin'] as UserRole[]).map((role) => (
              <button
                key={role}
                onClick={() => handleRoleSwitch(role)}
                className={`rounded-full px-2.5 py-1 capitalize transition ${
                  currentUser.role === role
                    ? 'bg-[#D4AF37] font-semibold text-[#0B0B0D]'
                    : 'text-[#EDE3D2]/70 hover:text-[#FAF6EE]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <Link
            to={dashboardPath}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E8CC6E] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition"
          >
            {currentUser.role === 'admin' ? (
              <Crown className="h-3.5 w-3.5" />
            ) : currentUser.role === 'tailor' ? (
              <ShieldCheck className="h-3.5 w-3.5" />
            ) : (
              <User className="h-3.5 w-3.5" />
            )}
            <span>{t('Portal', 'போர்டல்')}</span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden rounded-lg border border-[#D4AF37]/30 p-2 text-[#FAF6EE]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/20 bg-[#0F0F13] px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-[#D4AF37]/15 text-[#D4AF37]' : 'text-[#EDE3D2]/85'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to={dashboardPath}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#D4AF37] px-3 py-2 text-center text-sm font-semibold text-[#0B0B0D]"
            >
              Open {currentUser.role.toUpperCase()} Portal
            </Link>
          </div>
          <div className="pt-2 border-t border-[#D4AF37]/15 flex items-center justify-between">
            <span className="text-xs text-[#EDE3D2]/60">Switch Role:</span>
            <div className="flex gap-1.5">
              {(['customer', 'tailor', 'admin'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    handleRoleSwitch(role);
                    setMobileOpen(false);
                  }}
                  className={`rounded-full px-2.5 py-1 text-xs capitalize ${
                    currentUser.role === role
                      ? 'bg-[#D4AF37] text-[#0B0B0D] font-semibold'
                      : 'border border-[#D4AF37]/30 text-[#EDE3D2]'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
