import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  Phone,
  Search,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DEMO_TIME_SLOTS } from '../data/initialData';
import { useSalon } from '../context/SalonContext';
import { BookingRequest } from '../types/salon';

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidEthiopianPhone(input: string): boolean {
  const cleaned = input.replace(/[\s()-]/g, '');
  return /^(\+251|251|0)?[79]\d{8}$/.test(cleaned);
}

export function BookingPage() {
  const { language, t, services, settings, addBooking, checkBookingByRefAndPhone } =
    useSalon();
  const [searchParams] = useSearchParams();
  const preselectedId = searchParams.get('service');

  const [selectedServiceId, setSelectedServiceId] = useState<string>(() => {
    if (preselectedId && services.some((s) => s.id === preselectedId)) {
      return preselectedId;
    }
    return services[0]?.id || '';
  });

  useEffect(() => {
    if (preselectedId && services.some((s) => s.id === preselectedId)) {
      setSelectedServiceId(preselectedId);
    }
  }, [preselectedId, services]);

  const [date, setDate] = useState<string>(getTodayIsoDate());
  const [timeSlot, setTimeSlot] = useState<string>(DEMO_TIME_SLOTS[1]);
  const [customerName, setCustomerName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [emailInput, setEmailInput] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRequest | null>(
    null
  );

  // Status lookup state
  const [lookupRef, setLookupRef] = useState('');
  const [lookupPhone, setLookupPhone] = useState('');
  const [lookupResult, setLookupResult] = useState<BookingRequest | null>(null);
  const [lookupError, setLookupError] = useState('');

  const selectedService =
    services.find((s) => s.id === selectedServiceId) || services[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedService || !date || !timeSlot || !customerName.trim()) {
      setErrorMsg(t.booking.validationError);
      return;
    }

    if (!isValidEthiopianPhone(phoneNumber.trim())) {
      setErrorMsg(t.booking.phoneError);
      return;
    }

    setSubmitting(true);
    try {
      const created = await addBooking({
        serviceId: selectedService.id,
        serviceNameEn: selectedService.nameEn,
        serviceNameAm: selectedService.nameAm,
        priceEtb: selectedService.priceEtb,
        date,
        timeSlot,
        customerName: customerName.trim(),
        phoneNumber: phoneNumber.trim(),
        email: emailInput.trim(),
        specialRequests: specialRequests.trim(),
      });

      setConfirmedBooking(created);
      setCustomerName('');
      setPhoneNumber('');
      setEmailInput('');
      setSpecialRequests('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);

    if (!lookupRef.trim() || !lookupPhone.trim()) {
      setLookupError('Please enter both your reference code and phone number.');
      return;
    }

    const found = checkBookingByRefAndPhone(lookupRef, lookupPhone);
    if (found) {
      setLookupResult(found);
    } else {
      setLookupError('No matching booking found for this reference code and phone number.');
    }
  };

  return (
    <div className="bg-[#0A0A0B] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
            {t.booking.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#F8F6F2] sm:text-5xl text-balance">
            {t.booking.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A19D94]">
            {t.booking.subtitle}
          </p>
        </div>

        {confirmedBooking ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-10 border border-[#C9A96E]/45 bg-[#121215] p-8 lg:p-12"
          >
            <div className="flex items-start gap-4">
              <CheckCircle2 className="mt-1 h-8 w-8 shrink-0 text-[#C9A96E]" />
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#F8F6F2]">
                  Your booking has been submitted successfully!
                </h2>
                <p className="mt-2 text-sm text-[#A19D94]">
                  Your appointment request has been received and is currently pending review.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs text-[#A19D94]">Reference Code</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#C9A96E] tabular-nums">
                  {confirmedBooking.referenceCode}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A19D94]">Service</p>
                <p className="mt-1 text-sm font-medium text-[#F8F6F2]">
                  {language === 'am'
                    ? confirmedBooking.serviceNameAm
                    : confirmedBooking.serviceNameEn}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A19D94]">Date & Time</p>
                <p className="mt-1 text-sm font-medium text-[#F8F6F2] tabular-nums">
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A19D94]">Price</p>
                <p className="mt-1 text-sm font-semibold text-[#F8F6F2] tabular-nums">
                  {confirmedBooking.priceEtb.toLocaleString()} ETB
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="bg-[#C9A96E] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792] cursor-pointer"
              >
                Make Another Booking
              </button>

              <a
                href={`tel:${settings.phone}`}
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-sm font-medium text-[#F8F6F2] hover:border-[#C9A96E] hover:text-[#C9A96E] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#C9A96E]" />
                <span>{settings.phone}</span>
              </a>

              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-sm font-medium text-[#F8F6F2] hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                <MessageCircle className="h-4 w-4 text-[#C9A96E]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
            noValidate
          >
            {/* Left Form Column */}
            <div className="space-y-8 lg:col-span-7">
              {/* Step 1: Service */}
              <div className="border border-white/10 bg-[#121215] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#F8F6F2]">
                  {t.booking.stepService}
                </h2>
                <div className="mt-5">
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                  >
                    {t.booking.selectServiceLabel}
                  </label>
                  <select
                    id="booking-service"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#C9A96E] focus:outline-none"
                  >
                    {services.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {language === 'am' ? svc.nameAm : svc.nameEn} —{' '}
                        {svc.priceEtb.toLocaleString()} ETB ({svc.durationMin} mins)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 2: Date & Time */}
              <div className="border border-white/10 bg-[#121215] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#F8F6F2]">
                  {t.booking.stepSchedule}
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                    >
                      {t.booking.selectDateLabel}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayIsoDate()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] tabular-nums focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#A19D94] uppercase">
                      {t.booking.selectTimeLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-[#7D7970]">
                      Available time slots
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {DEMO_TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`border px-3 py-2.5 text-xs font-medium transition-colors tabular-nums cursor-pointer ${
                          active
                            ? 'border-[#C9A96E] bg-[#C9A96E] text-[#0A0A0B] font-semibold'
                            : 'border-white/15 bg-[#0A0A0B] text-[#D8D4CC] hover:border-[#C9A96E]/60'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Guest Details */}
              <div className="border border-white/10 bg-[#121215] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#F8F6F2]">
                  {t.booking.stepDetails}
                </h2>

                <div className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                    >
                      {t.booking.nameLabel}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.booking.namePlaceholder}
                      required
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#6E6A63] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                      >
                        {t.booking.phoneLabel}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+251993253633"
                        required
                        className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] tabular-nums focus:border-[#C9A96E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="client@example.com"
                        className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#C9A96E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                    >
                      {t.booking.requestsLabel}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder={t.booking.requestsPlaceholder}
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#6E6A63] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Review Summary Column */}
            <div className="lg:sticky lg:top-24 lg:col-span-5 space-y-6">
              <div className="border border-white/15 bg-[#121215] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#F8F6F2]">
                  {t.booking.summaryTitle}
                </h2>

                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#A19D94]">{t.booking.summaryService}</dt>
                    <dd className="text-right font-medium text-[#F8F6F2]">
                      {selectedService
                        ? language === 'am'
                          ? selectedService.nameAm
                          : selectedService.nameEn
                        : '—'}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#A19D94]">{t.booking.summaryDate}</dt>
                    <dd className="font-medium text-[#F8F6F2] tabular-nums">
                      {date || '—'}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#A19D94]">{t.booking.summaryTime}</dt>
                    <dd className="font-medium text-[#F8F6F2] tabular-nums">
                      {timeSlot}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#A19D94]">{t.booking.summaryLocation}</dt>
                    <dd className="text-right text-[#D8D4CC]">
                      {language === 'am' ? settings.locationAm : settings.locationEn}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <dt className="text-[#A19D94]">{t.booking.summaryPrice}</dt>
                    <dd className="text-lg font-semibold text-[#C9A96E] tabular-nums">
                      {selectedService
                        ? `${selectedService.priceEtb.toLocaleString()} ETB`
                        : '—'}
                    </dd>
                  </div>
                </dl>

                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-5 border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 bg-[#C9A96E] px-6 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792] cursor-pointer disabled:opacity-50"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Booking Request'}</span>
                </button>
              </div>

              {/* Secure Booking Status Tracker */}
              <div className="border border-white/15 bg-[#121215] p-6 sm:p-8">
                <h3 className="font-display text-xl font-semibold text-[#F8F6F2]">
                  Check Appointment Status
                </h3>
                <p className="mt-1 text-xs text-[#A19D94]">
                  Enter your booking reference code and phone number.
                </p>

                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    placeholder="Reference Code (e.g. AH-4029)"
                    value={lookupRef}
                    onChange={(e) => setLookupRef(e.target.value)}
                    className="w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2] uppercase"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={lookupPhone}
                    onChange={(e) => setLookupPhone(e.target.value)}
                    className="w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-xs text-[#F8F6F2] tabular-nums"
                  />
                  {lookupError && (
                    <p className="text-xs text-red-300">{lookupError}</p>
                  )}
                  <button
                    type="button"
                    onClick={handleLookup}
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#C9A96E] bg-[#C9A96E]/10 px-4 py-2 text-xs font-medium text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0A0A0B] cursor-pointer"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Check Status</span>
                  </button>
                </div>

                {lookupResult && (
                  <div className="mt-4 border border-emerald-500/40 bg-emerald-950/20 p-4 text-xs">
                    <p className="font-semibold text-emerald-300">
                      Status: {lookupResult.status.toUpperCase()}
                    </p>
                    <p className="mt-1 text-[#F8F6F2]">
                      {lookupResult.serviceNameEn} · {lookupResult.date} ({lookupResult.timeSlot})
                    </p>
                  </div>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
