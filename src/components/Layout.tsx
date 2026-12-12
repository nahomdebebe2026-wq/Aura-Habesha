import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, Lock, Menu, Phone, X } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { BrandLogo } from './BrandLogo';

export function Layout({ children }: { children: React.ReactNode }) {
  const { language, toggleLanguage, t, settings, isAdmin } = useSalon();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/services', label: t.nav.services },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
    { to: '/admin', label: t.nav.admin, icon: Lock },
  ];

  const closeMenu = () => setMobileOpen(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0B] text-[#F8F6F2]">
      {/* Slim Utility Strip */}
      <div className="border-b border-white/10 bg-[#0E0E11] text-xs text-[#A19D94]">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3 truncate">
            <span className="truncate">
              {language === 'am' ? settings.locationAm : settings.locationEn}
            </span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <a
              href={`tel:${settings.phone}`}
              className="inline-flex items-center gap-1.5 text-[#C9A96E] hover:text-[#E2C792] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-3 w-3" />
              <span>{settings.phone}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language between English and Amharic"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F6F2] hover:text-[#C9A96E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#C9A96E]" />
            <span>{t.nav.switchLabel}</span>
          </button>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0B]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <Link
            to="/"
            onClick={closeMenu}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A96E]"
          >
            <BrandLogo compact />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const IconComp = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative inline-flex items-center gap-1.5 py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A96E] ${
                      isActive
                        ? 'text-[#C9A96E] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-[#C9A96E]'
                        : 'text-[#D8D4CC] hover:text-[#F8F6F2]'
                    }`
                  }
                >
                  {IconComp && <IconComp className="h-3.5 w-3.5 text-[#C9A96E]" />}
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/booking"
              className="hidden sm:inline-flex items-center justify-center bg-[#C9A96E] px-4 py-2 text-xs font-semibold tracking-wide text-[#0A0A0B] transition-colors hover:bg-[#E2C792] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] whitespace-nowrap shrink-0"
            >
              {t.nav.bookNow}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F8F6F2] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0E0E11] px-6 py-5 md:hidden">
            <nav className="flex flex-col gap-3">
              <NavLink
                to="/"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `py-2 text-base font-medium ${
                    isActive ? 'text-[#C9A96E]' : 'text-[#F8F6F2]'
                  }`
                }
              >
                {t.nav.home}
              </NavLink>
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `py-2 text-base font-medium ${
                      isActive ? 'text-[#C9A96E]' : 'text-[#F8F6F2]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/booking"
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center bg-[#C9A96E] px-5 py-3 text-sm font-semibold text-[#0A0A0B]"
              >
                {t.nav.bookNow}
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#070708] text-sm text-[#A19D94]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandLogo showAmharic />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A19D94]">
                {t.brand.tagline}
              </p>
              <p className="mt-2 text-xs text-[#7D7970]">{t.brand.category}</p>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-[#F8F6F2] uppercase">
                {t.footer.navigation}
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link to="/" className="hover:text-[#C9A96E] transition-colors">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#C9A96E] transition-colors">
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#C9A96E] transition-colors">
                    {t.nav.gallery}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#C9A96E] transition-colors">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link to="/booking" className="hover:text-[#C9A96E] transition-colors">
                    {t.nav.bookNow}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#C9A96E] transition-colors">
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-[#F8F6F2] uppercase">
                {t.footer.contactTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  {language === 'am' ? settings.locationAm : settings.locationEn}
                </li>
                <li>
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-[#C9A96E] hover:text-[#E2C792] tabular-nums"
                  >
                    {settings.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F8F6F2] transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-[#F8F6F2] transition-colors flex items-center gap-1">
                    <Lock className="h-3 w-3 text-[#C9A96E]" />
                    <span>{t.nav.admin}</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.16em] text-[#F8F6F2] uppercase">
                {t.footer.hoursTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {settings.openingHours.map((row) => (
                  <li key={row.id} className="flex flex-col text-xs">
                    <span className="text-[#D8D4CC]">
                      {language === 'am' ? row.daysAm : row.daysEn}
                    </span>
                    <span className="text-[#8E8A81] tabular-nums">
                      {language === 'am' ? row.hoursAm : row.hoursEn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <p className="text-xs text-[#7D7970]">{t.footer.rights}</p>
            <p className="text-xs font-medium tracking-wide text-[#C9A96E]">
              <a
                href="https://nahomdebebe.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E2C792] transition-colors"
              >
                Developed by Nahom Debebe | RAMODA TECHNOLOGIES
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
