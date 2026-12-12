import React, { useState } from 'react';
import {
  BarChart3,
  Calendar,
  Check,
  Clock,
  Code,
  ImageIcon,
  Layers,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Settings as SettingsIcon,
  Trash2,
  Users,
} from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import {
  BookingStatus,
  GalleryCategory,
  SalonService,
  SalonSettings,
  ServiceCategory,
} from '../types/salon';
import { ResilientImage } from '../components/ResilientImage';
import { STUDIO_ASSETS } from '../data/initialData';

type AdminTab =
  | 'overview'
  | 'bookings'
  | 'services'
  | 'gallery'
  | 'availability'
  | 'customers'
  | 'settings'
  | 'developer';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Modern Fades',
  'Classic Cuts',
  'Beard Styles',
  'Afro Hairstyles',
  'Professional Looks',
  'Trending Hairstyles',
];

const STUDIO_IMAGE_OPTIONS = [
  { label: 'Skin Fade Portrait', value: STUDIO_ASSETS.skinFade },
  { label: 'Afro Classic Taper', value: STUDIO_ASSETS.afroStyle },
  { label: 'Beard Hot Towel', value: STUDIO_ASSETS.beardHotTowel },
  { label: 'Facial Skincare', value: STUDIO_ASSETS.facialSkincare },
  { label: 'Salon Interior', value: STUDIO_ASSETS.heroSalon },
];

export function AdminPage() {
  const {
    language,
    t,
    services,
    gallery,
    bookings,
    settings,
    currentUser,
    isAdmin,
    adminLoginError,
    loginAdmin,
    logoutAdmin,
    addService,
    updateService,
    deleteService,
    addGalleryItem,
    deleteGalleryItem,
    updateBookingStatus,
    deleteBooking,
    updateSettings,
  } = useSalon();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Login form state
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Bookings filtering & search
  const [bookingSearch, setBookingSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Add service form
  const [newSvcNameEn, setNewSvcNameEn] = useState('');
  const [newSvcNameAm, setNewSvcNameAm] = useState('');
  const [newSvcCategory, setNewSvcCategory] = useState<ServiceCategory>('haircuts');
  const [newSvcPrice, setNewSvcPrice] = useState('750');
  const [newSvcDuration, setNewSvcDuration] = useState('45');
  const [newSvcDescEn, setNewSvcDescEn] = useState('');
  const [newSvcDescAm, setNewSvcDescAm] = useState('');
  const [newSvcImage, setNewSvcImage] = useState<string>(STUDIO_ASSETS.skinFade);

  // Edit service
  const [editingService, setEditingService] = useState<SalonService | null>(null);

  // Add gallery form
  const [newGalTitleEn, setNewGalTitleEn] = useState('');
  const [newGalTitleAm, setNewGalTitleAm] = useState('');
  const [newGalCategory, setNewGalCategory] = useState<GalleryCategory>('Modern Fades');
  const [newGalCaptionEn, setNewGalCaptionEn] = useState('');
  const [newGalImage, setNewGalImage] = useState<string>(STUDIO_ASSETS.skinFade);

  // Settings draft
  const [settingsDraft, setSettingsDraft] = useState<SalonSettings>(settings);
  const [settingsSavedBanner, setSettingsSavedBanner] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    await loginAdmin(emailInput.trim(), passwordInput);
    setLoginLoading(false);
  };

  if (!isAdmin) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-[#0A0A0B] px-6 py-16">
        <div className="w-full max-w-md border border-white/15 bg-[#121215] p-8 sm:p-10 shadow-2xl">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C9A96E]/50 text-[#C9A96E]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-semibold text-[#F8F6F2]">
              AURA HABESHA Admin Portal
            </h1>
            <p className="mt-1.5 text-xs text-[#A19D94]">
              Secure authentication for authorized studio management
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="block text-xs font-medium text-[#A19D94] uppercase">
                Administrator Email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
                className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#C9A96E] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#A19D94] uppercase">
                Administrator Password
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
                className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#C9A96E] focus:outline-none"
              />
            </div>

            {adminLoginError && (
              <p
                role="alert"
                className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200"
              >
                {adminLoginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-[#C9A96E] py-3.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792] cursor-pointer disabled:opacity-50"
            >
              {loginLoading ? 'Authenticating...' : 'Secure Administrator Login'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard Statistics
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending').length;
  const approvedBookings = bookings.filter((b) => b.status === 'approved').length;
  const todayDateStr = new Date().toISOString().split('T')[0];
  const todaysAppointments = bookings.filter(
    (b) => b.date === todayDateStr && b.status === 'approved'
  ).length;

  const uniqueCustomersMap = new Map();
  bookings.forEach((b) => {
    if (!uniqueCustomersMap.has(b.phoneNumber)) {
      uniqueCustomersMap.set(b.phoneNumber, {
        name: b.customerName,
        phone: b.phoneNumber,
        totalBookings: 1,
        lastDate: b.date,
      });
    } else {
      const existing = uniqueCustomersMap.get(b.phoneNumber);
      existing.totalBookings += 1;
    }
  });
  const customersList = Array.from(uniqueCustomersMap.values());

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus =
      statusFilter === 'all' || b.status === statusFilter;
    const q = bookingSearch.toLowerCase();
    const matchesSearch =
      b.customerName.toLowerCase().includes(q) ||
      b.phoneNumber.includes(q) ||
      b.referenceCode.toLowerCase().includes(q) ||
      b.serviceNameEn.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="bg-[#0A0A0B] min-h-[90vh]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Admin Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 border border-white/10 bg-[#121215] p-5">
              <div className="border-b border-white/10 pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#C9A96E] uppercase">
                  AURA HABESHA
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#F8F6F2]">
                  Admin Dashboard
                </p>
                <p className="mt-1 text-xs text-[#A19D94] truncate">
                  {currentUser?.email || 'admin@aurahabesha.et'}
                </p>
              </div>

              <nav className="mt-6 space-y-1.5" aria-label="Admin Navigation">
                {[
                  ['overview', 'Overview', BarChart3],
                  ['bookings', `Bookings (${pendingBookings} pending)`, Calendar],
                  ['services', 'Services & Prices', Layers],
                  ['gallery', 'Gallery Manager', ImageIcon],
                  ['availability', 'Availability', Clock],
                  ['customers', `Customers (${customersList.length})`, Users],
                  ['settings', 'Business Settings', SettingsIcon],
                  ['developer', 'Developer Information', Code],
                ].map(([key, label, IconComp]: any) => {
                  const active = activeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTab(key as AdminTab)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C9A96E] text-[#0A0A0B] font-semibold'
                          : 'text-[#D8D4CC] hover:bg-white/5 hover:text-[#F8F6F2]'
                      }`}
                    >
                      <IconComp className="h-4 w-4 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}

                <div className="border-t border-white/10 pt-4 mt-4">
                  <button
                    type="button"
                    onClick={() => logoutAdmin()}
                    className="flex w-full items-center gap-3 px-4 py-3 text-xs font-medium text-red-300 hover:bg-red-950/30 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4 shrink-0" />
                    <span>Logout</span>
                  </button>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Admin Content Area */}
          <main className="lg:col-span-9 space-y-8">
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                      Studio Overview
                    </h1>
                    <p className="text-xs text-[#A19D94]">
                      Real-time appointment metrics and business activity
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className="bg-[#C9A96E] px-4 py-2 text-xs font-semibold text-[#0A0A0B] hover:bg-[#E2C792]"
                  >
                    Manage Bookings ({pendingBookings} Pending)
                  </button>
                </div>

                {/* KPI Cards Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="border border-white/10 bg-[#121215] p-6">
                    <p className="text-xs text-[#A19D94]">Total Bookings</p>
                    <p className="mt-2 font-display text-3xl font-semibold text-[#F8F6F2] tabular-nums">
                      {totalBookings}
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#121215] p-6">
                    <p className="text-xs text-[#A19D94]">Pending Requests</p>
                    <p className="mt-2 font-display text-3xl font-semibold text-[#C9A96E] tabular-nums">
                      {pendingBookings}
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#121215] p-6">
                    <p className="text-xs text-[#A19D94]">Approved Appointments</p>
                    <p className="mt-2 font-display text-3xl font-semibold text-emerald-400 tabular-nums">
                      {approvedBookings}
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#121215] p-6">
                    <p className="text-xs text-[#A19D94]">Today&apos;s Schedule</p>
                    <p className="mt-2 font-display text-3xl font-semibold text-[#F8F6F2] tabular-nums">
                      {todaysAppointments}
                    </p>
                  </div>
                </div>

                {/* Recent Booking Activity */}
                <div className="border border-white/10 bg-[#121215] p-6">
                  <h2 className="font-display text-xl font-semibold text-[#F8F6F2]">
                    Recent Booking Activity
                  </h2>
                  {bookings.length === 0 ? (
                    <p className="mt-4 text-xs text-[#A19D94]">No bookings recorded yet.</p>
                  ) : (
                    <div className="mt-4 divide-y divide-white/10">
                      {bookings.slice(0, 5).map((bk) => (
                        <div key={bk.id} className="flex items-center justify-between py-3">
                          <div>
                            <span className="font-mono text-xs text-[#C9A96E] tabular-nums">
                              {bk.referenceCode}
                            </span>
                            <p className="text-sm font-medium text-[#F8F6F2]">
                              {bk.customerName} — {language === 'am' ? bk.serviceNameAm : bk.serviceNameEn}
                            </p>
                          </div>
                          <div className="text-right">
                            <span
                              className={`inline-block px-2.5 py-1 text-[11px] font-medium uppercase ${
                                bk.status === 'approved'
                                  ? 'bg-emerald-950/60 text-emerald-300'
                                  : bk.status === 'pending'
                                  ? 'bg-amber-950/60 text-amber-300'
                                  : 'bg-red-950/60 text-red-300'
                              }`}
                            >
                              {bk.status}
                            </span>
                            <p className="mt-1 text-xs text-[#7D7970] tabular-nums">
                              {bk.date} · {bk.timeSlot}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. BOOKINGS TAB */}
            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                      Appointment Bookings
                    </h1>
                    <p className="text-xs text-[#A19D94]">
                      Review, approve, decline or update customer grooming appointments
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-[#A19D94]" />
                      <input
                        type="text"
                        placeholder="Search name, phone..."
                        value={bookingSearch}
                        onChange={(e) => setBookingSearch(e.target.value)}
                        className="border border-white/15 bg-[#0A0A0B] pl-9 pr-4 py-2 text-xs text-[#F8F6F2] focus:border-[#C9A96E]"
                      />
                    </div>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3 py-2 text-xs text-[#F8F6F2]"
                    >
                      <option value="all">All Statuses</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="declined">Declined</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                {filteredBookings.length === 0 ? (
                  <div className="border border-white/10 bg-[#121215] p-12 text-center text-xs text-[#A19D94]">
                    No bookings match your filter.
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-white/10 bg-[#121215]">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-white/10 bg-[#0E0E11] text-xs text-[#A19D94] uppercase">
                        <tr>
                          <th className="px-5 py-3.5">Ref</th>
                          <th className="px-5 py-3.5">Customer</th>
                          <th className="px-5 py-3.5">Service</th>
                          <th className="px-5 py-3.5">Schedule</th>
                          <th className="px-5 py-3.5">Status</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {filteredBookings.map((bk) => (
                          <tr key={bk.id} className="hover:bg-white/[0.02]">
                            <td className="px-5 py-4 font-mono text-xs text-[#C9A96E] tabular-nums">
                              {bk.referenceCode}
                            </td>
                            <td className="px-5 py-4">
                              <p className="font-medium text-[#F8F6F2]">
                                {bk.customerName}
                              </p>
                              <p className="text-xs text-[#A19D94] tabular-nums">
                                {bk.phoneNumber}
                              </p>
                            </td>
                            <td className="px-5 py-4 text-[#D8D4CC]">
                              <p>{language === 'am' ? bk.serviceNameAm : bk.serviceNameEn}</p>
                              <p className="text-xs text-[#8E8A81] tabular-nums">
                                {bk.priceEtb.toLocaleString()} ETB
                              </p>
                            </td>
                            <td className="px-5 py-4 text-xs text-[#D8D4CC] tabular-nums">
                              {bk.date} · {bk.timeSlot}
                            </td>
                            <td className="px-5 py-4">
                              <select
                                aria-label={`Status for ${bk.referenceCode}`}
                                value={bk.status}
                                onChange={(e) =>
                                  updateBookingStatus(bk.id, e.target.value as BookingStatus)
                                }
                                className={`border px-3 py-1.5 text-xs font-medium ${
                                  bk.status === 'approved'
                                    ? 'border-emerald-500/50 bg-emerald-950/40 text-emerald-200'
                                    : bk.status === 'pending'
                                    ? 'border-amber-500/50 bg-amber-950/40 text-amber-200'
                                    : 'border-red-500/50 bg-red-950/40 text-red-200'
                                }`}
                              >
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="declined">Declined</option>
                                <option value="cancelled">Cancelled</option>
                                <option value="completed">Completed</option>
                              </select>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => updateBookingStatus(bk.id, 'approved')}
                                  aria-label={`Approve ${bk.referenceCode}`}
                                  className="border border-emerald-500/40 p-1.5 text-emerald-300 hover:bg-emerald-950/50 cursor-pointer"
                                  title="Approve"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteBooking(bk.id)}
                                  aria-label={`Delete ${bk.referenceCode}`}
                                  className="border border-white/15 p-1.5 text-[#D8D4CC] hover:border-red-400 hover:text-red-300 cursor-pointer"
                                  title="Delete"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 3. SERVICES TAB */}
            {activeTab === 'services' && (
              <div className="space-y-8">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                    Services & Pricing Catalog
                  </h1>
                  <p className="text-xs text-[#A19D94]">
                    Manage salon services, pricing in ETB, categories and active status
                  </p>
                </div>

                {/* Add Service Form */}
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!newSvcNameEn.trim()) return;
                    await addService({
                      category: newSvcCategory,
                      nameEn: newSvcNameEn.trim(),
                      nameAm: newSvcNameAm.trim() || newSvcNameEn.trim(),
                      descriptionEn: newSvcDescEn.trim() || 'Professional luxury service.',
                      descriptionAm: newSvcDescAm.trim() || 'ልዩ የወንዶች የውበት እንክብካቤ።',
                      priceEtb: Number(newSvcPrice) || 750,
                      durationMin: Number(newSvcDuration) || 45,
                      featured: true,
                      imageUrl: newSvcImage,
                    });
                    setNewSvcNameEn('');
                    setNewSvcNameAm('');
                    setNewSvcDescEn('');
                    setNewSvcDescAm('');
                  }}
                  className="border border-white/10 bg-[#121215] p-6 sm:p-8"
                >
                  <h2 className="font-display text-xl font-semibold text-[#F8F6F2]">
                    Add New Grooming Service
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <input
                      type="text"
                      placeholder="Service Name (English) *"
                      value={newSvcNameEn}
                      onChange={(e) => setNewSvcNameEn(e.target.value)}
                      required
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                    <input
                      type="text"
                      placeholder="Service Name (Amharic)"
                      value={newSvcNameAm}
                      onChange={(e) => setNewSvcNameAm(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                    <select
                      value={newSvcCategory}
                      onChange={(e) => setNewSvcCategory(e.target.value as ServiceCategory)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    >
                      <option value="haircuts">Haircuts</option>
                      <option value="beard">Beard Care</option>
                      <option value="facial">Facial Treatments</option>
                      <option value="grooming">Hair Styling & Grooming</option>
                    </select>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        placeholder="ETB"
                        value={newSvcPrice}
                        onChange={(e) => setNewSvcPrice(e.target.value)}
                        className="border border-white/15 bg-[#0A0A0B] px-3 py-2.5 text-xs text-[#F8F6F2] tabular-nums"
                      />
                      <input
                        type="number"
                        placeholder="Mins"
                        value={newSvcDuration}
                        onChange={(e) => setNewSvcDuration(e.target.value)}
                        className="border border-white/15 bg-[#0A0A0B] px-3 py-2.5 text-xs text-[#F8F6F2] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Description (English)"
                      value={newSvcDescEn}
                      onChange={(e) => setNewSvcDescEn(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                    <input
                      type="text"
                      placeholder="Description (Amharic)"
                      value={newSvcDescAm}
                      onChange={(e) => setNewSvcDescAm(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                    <select
                      value={newSvcImage}
                      onChange={(e) => setNewSvcImage(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    >
                      {STUDIO_IMAGE_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-5 inline-flex items-center gap-2 bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold text-[#0A0A0B] hover:bg-[#E2C792]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Service to Catalog</span>
                  </button>
                </form>

                {/* Edit Service Panel */}
                {editingService && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await updateService(editingService);
                      setEditingService(null);
                    }}
                    className="border border-[#C9A96E]/50 bg-[#18181C] p-6"
                  >
                    <h3 className="font-display text-xl font-semibold text-[#C9A96E]">
                      Edit Service: {editingService.nameEn}
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <input
                        type="text"
                        value={editingService.nameEn}
                        onChange={(e) =>
                          setEditingService({ ...editingService, nameEn: e.target.value })
                        }
                        className="border border-white/15 bg-[#0A0A0B] px-3 py-2 text-xs text-[#F8F6F2]"
                      />
                      <input
                        type="text"
                        value={editingService.nameAm}
                        onChange={(e) =>
                          setEditingService({ ...editingService, nameAm: e.target.value })
                        }
                        className="border border-white/15 bg-[#0A0A0B] px-3 py-2 text-xs text-[#F8F6F2]"
                      />
                      <input
                        type="number"
                        value={editingService.priceEtb}
                        onChange={(e) =>
                          setEditingService({
                            ...editingService,
                            priceEtb: Number(e.target.value) || 0,
                          })
                        }
                        className="border border-white/15 bg-[#0A0A0B] px-3 py-2 text-xs text-[#F8F6F2] tabular-nums"
                      />
                      <input
                        type="number"
                        value={editingService.durationMin}
                        onChange={(e) =>
                          setEditingService({
                            ...editingService,
                            durationMin: Number(e.target.value) || 30,
                          })
                        }
                        className="border border-white/15 bg-[#0A0A0B] px-3 py-2 text-xs text-[#F8F6F2] tabular-nums"
                      />
                    </div>
                    <div className="mt-4 flex gap-3">
                      <button
                        type="submit"
                        className="bg-[#C9A96E] px-4 py-2 text-xs font-semibold text-[#0A0A0B]"
                      >
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingService(null)}
                        className="border border-white/20 px-4 py-2 text-xs text-[#D8D4CC]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* Services Table */}
                <div className="overflow-x-auto border border-white/10 bg-[#121215]">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-white/10 bg-[#0E0E11] text-xs text-[#A19D94] uppercase">
                      <tr>
                        <th className="px-5 py-3.5">Service Name</th>
                        <th className="px-5 py-3.5">Category</th>
                        <th className="px-5 py-3.5">Duration</th>
                        <th className="px-5 py-3.5">Price</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {services.map((svc) => (
                        <tr key={svc.id} className="hover:bg-white/[0.02]">
                          <td className="px-5 py-3.5 font-medium text-[#F8F6F2]">
                            {svc.nameEn}
                            <span className="block text-xs text-[#C9A96E]">
                              {svc.nameAm}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-[#A19D94] capitalize">
                            {svc.category}
                          </td>
                          <td className="px-5 py-3.5 text-[#A19D94] tabular-nums">
                            {svc.durationMin} mins
                          </td>
                          <td className="px-5 py-3.5 font-semibold text-[#C9A96E] tabular-nums">
                            {svc.priceEtb.toLocaleString()} ETB
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingService(svc)}
                                className="border border-white/15 p-1.5 text-[#D8D4CC] hover:border-[#C9A96E] hover:text-[#C9A96E]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteService(svc.id)}
                                className="border border-white/15 p-1.5 text-[#D8D4CC] hover:border-red-400 hover:text-red-300"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 4. GALLERY TAB */}
            {activeTab === 'gallery' && (
              <div className="space-y-8">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                    Gallery & Lookbook Manager
                  </h1>
                  <p className="text-xs text-[#A19D94]">
                    Add and curate hairstyle photographs displayed on the public website
                  </p>
                </div>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!newGalTitleEn.trim()) return;
                    await addGalleryItem({
                      titleEn: newGalTitleEn.trim(),
                      titleAm: newGalTitleAm.trim() || newGalTitleEn.trim(),
                      category: newGalCategory,
                      captionEn: newGalCaptionEn.trim() || 'AURA HABESHA signature cut.',
                      captionAm: 'የአውራ ሀበሻ ልዩ የፀጉር ስታይል ቅርፅ።',
                      imageUrl: newGalImage,
                      imageFocus: 'object-top',
                      aspectClass: 'tall',
                    });
                    setNewGalTitleEn('');
                    setNewGalTitleAm('');
                    setNewGalCaptionEn('');
                  }}
                  className="border border-white/10 bg-[#121215] p-6 sm:p-8"
                >
                  <h2 className="font-display text-xl font-semibold text-[#F8F6F2]">
                    Add Gallery Photograph
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Title (English) *"
                      value={newGalTitleEn}
                      onChange={(e) => setNewGalTitleEn(e.target.value)}
                      required
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                    <input
                      type="text"
                      placeholder="Title (Amharic)"
                      value={newGalTitleAm}
                      onChange={(e) => setNewGalTitleAm(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                    <select
                      value={newGalCategory}
                      onChange={(e) => setNewGalCategory(e.target.value as GalleryCategory)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    >
                      {GALLERY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Caption / Description"
                      value={newGalCaptionEn}
                      onChange={(e) => setNewGalCaptionEn(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                    <select
                      value={newGalImage}
                      onChange={(e) => setNewGalImage(e.target.value)}
                      className="border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    >
                      {STUDIO_IMAGE_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-5 inline-flex items-center gap-2 bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold text-[#0A0A0B] hover:bg-[#E2C792]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Photograph</span>
                  </button>
                </form>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {gallery.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between border border-white/10 bg-[#121215]"
                    >
                      <div className="aspect-[4/3] overflow-hidden border-b border-white/10">
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.titleEn}
                          fallbackTitle={item.titleEn}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-4 p-4">
                        <div>
                          <p className="text-xs text-[#C9A96E]">{item.category}</p>
                          <p className="mt-0.5 text-sm font-medium text-[#F8F6F2]">
                            {item.titleEn}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteGalleryItem(item.id)}
                          className="border border-white/15 p-2 text-[#D8D4CC] hover:border-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. AVAILABILITY TAB */}
            {activeTab === 'availability' && (
              <div className="space-y-6 border border-white/10 bg-[#121215] p-8">
                <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                  Appointment Availability & Schedule
                </h1>
                <p className="text-xs text-[#A19D94]">
                  Configure salon opening times, slot intervals and operational rules.
                </p>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-4">
                  <div className="border border-white/15 bg-[#0A0A0B] p-5">
                    <p className="text-xs text-[#A19D94] uppercase">Default Slot Interval</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#C9A96E]">
                      30 / 45 Minutes
                    </p>
                    <p className="mt-2 text-xs text-[#7D7970]">
                      Prevents overlapping appointments and ensures unhurried care.
                    </p>
                  </div>
                  <div className="border border-white/15 bg-[#0A0A0B] p-5">
                    <p className="text-xs text-[#A19D94] uppercase">Double Booking Protection</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-emerald-400">
                      Active (Firestore Validated)
                    </p>
                    <p className="mt-2 text-xs text-[#7D7970]">
                      Slots are strictly validated against approved appointments.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 6. CUSTOMERS TAB */}
            {activeTab === 'customers' && (
              <div className="space-y-6">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                    Customer Directory
                  </h1>
                  <p className="text-xs text-[#A19D94]">
                    Unique clients who have scheduled appointments at AURA HABESHA
                  </p>
                </div>

                {customersList.length === 0 ? (
                  <div className="border border-white/10 bg-[#121215] p-12 text-center text-xs text-[#A19D94]">
                    No customer records yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-white/10 bg-[#121215]">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-white/10 bg-[#0E0E11] text-xs text-[#A19D94] uppercase">
                        <tr>
                          <th className="px-5 py-3.5">Customer Name</th>
                          <th className="px-5 py-3.5">Phone Number</th>
                          <th className="px-5 py-3.5">Total Appointments</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {customersList.map((cust) => (
                          <tr key={cust.phone} className="hover:bg-white/[0.02]">
                            <td className="px-5 py-3.5 font-medium text-[#F8F6F2]">
                              {cust.name}
                            </td>
                            <td className="px-5 py-3.5 text-[#C9A96E] tabular-nums">
                              {cust.phone}
                            </td>
                            <td className="px-5 py-3.5 text-[#D8D4CC] tabular-nums">
                              {cust.totalBookings}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 7. BUSINESS SETTINGS TAB */}
            {activeTab === 'settings' && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await updateSettings(settingsDraft);
                  setSettingsSavedBanner(true);
                  setTimeout(() => setSettingsSavedBanner(false), 3000);
                }}
                className="space-y-6 border border-white/10 bg-[#121215] p-8"
              >
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                    Business Settings
                  </h1>
                  <p className="text-xs text-[#A19D94]">
                    Update official salon details, phone (+251993253633), location and hours
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-[#A19D94] uppercase">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.businessName}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, businessName: e.target.value })
                      }
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A19D94] uppercase">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.phone}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, phone: e.target.value })
                      }
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A19D94] uppercase">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.whatsappNumber}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                      }
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A19D94] uppercase">
                      Location (Addis Ababa)
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.locationEn}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, locationEn: e.target.value })
                      }
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <button
                    type="submit"
                    className="bg-[#C9A96E] px-6 py-3 text-xs font-semibold text-[#0A0A0B] hover:bg-[#E2C792]"
                  >
                    Save Business Settings
                  </button>
                  {settingsSavedBanner && (
                    <span className="text-xs text-[#C9A96E]">Saved successfully!</span>
                  )}
                </div>
              </form>
            )}

            {/* 8. DEVELOPER INFORMATION TAB */}
            {activeTab === 'developer' && (
              <div className="border border-white/10 bg-[#121215] p-8 space-y-6">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                    Developer Information
                  </h1>
                  <p className="text-xs text-[#A19D94]">
                    Professional engineering attribution for AURA HABESHA
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6 space-y-4">
                  <div>
                    <p className="text-xs text-[#A19D94] uppercase">Developer Name</p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#F8F6F2]">
                      Nahom Debebe
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A19D94] uppercase">Technology Brand</p>
                    <p className="mt-1 font-semibold text-[#C9A96E]">
                      RAMODA TECHNOLOGIES
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A19D94] uppercase">Portfolio</p>
                    <a
                      href="https://nahomdebebe.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm text-[#C9A96E] hover:underline"
                    >
                      https://nahomdebebe.vercel.app/
                    </a>
                  </div>
                  <div>
                    <p className="text-xs text-[#A19D94] uppercase">Email</p>
                    <p className="mt-1 text-sm text-[#F8F6F2]">nahomdebebe2026@gmail.com</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A19D94] uppercase">Phone</p>
                    <p className="mt-1 text-sm text-[#F8F6F2] tabular-nums">+251993253633</p>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <p className="text-xs text-[#A19D94] uppercase">Professional Bio</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#D8D4CC]">
                      &ldquo;Designed and developed by Nahom Debebe, a full-stack web developer specializing in modern web applications, responsive interfaces and practical digital solutions.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
