import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useSalon } from '../context/SalonContext';

export function ContactPage() {
  const { language, t, settings, addContactSubmission } = useSalon();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError(t.booking.validationError);
      return;
    }

    addContactSubmission({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#0A0A0B] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
            {t.contact.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#F8F6F2] sm:text-5xl text-balance">
            {t.contact.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A19D94]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details & Hours */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-white/10 bg-[#121215] p-7">
              <h2 className="font-display text-2xl font-semibold text-[#F8F6F2]">
                {t.contact.infoTitle}
              </h2>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                  <div>
                    <p className="text-xs text-[#A19D94]">
                      {t.contact.locationLabel}
                    </p>
                    <p className="mt-0.5 font-medium text-[#F8F6F2]">
                      {language === 'am'
                        ? settings.locationAm
                        : settings.locationEn}
                    </p>
                    <p className="mt-1 text-xs text-[#7D7970]">
                      {t.contact.locationNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                  <div>
                    <p className="text-xs text-[#A19D94]">
                      {t.contact.phoneLabel}
                    </p>
                    <a
                      href={`tel:${settings.phone}`}
                      className="mt-0.5 block font-semibold text-[#C9A96E] hover:text-[#E2C792] tabular-nums"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                  <div>
                    <p className="text-xs text-[#A19D94]">
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-0.5 block text-[#F8F6F2] hover:text-[#C9A96E]"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <a
                  href={`https://wa.me/${settings.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 bg-[#C9A96E] px-5 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Configurable Opening Hours */}
            <div className="border border-white/10 bg-[#121215] p-7">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#C9A96E]" />
                <h2 className="font-display text-2xl font-semibold text-[#F8F6F2]">
                  {t.contact.hoursTitle}
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#7D7970]">{t.contact.hoursNote}</p>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm">
                {settings.openingHours.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-4"
                  >
                    <dt className="text-[#D8D4CC]">
                      {language === 'am' ? row.daysAm : row.daysEn}
                    </dt>
                    <dd className="text-right text-[#A19D94] tabular-nums">
                      {language === 'am' ? row.hoursAm : row.hoursEn}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#121215] p-7 sm:p-9">
              <h2 className="font-display text-2xl font-semibold text-[#F8F6F2]">
                {t.contact.formTitle}
              </h2>

              {submitted ? (
                <div className="mt-6 border border-[#C9A96E]/40 bg-[#0A0A0B] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A96E]" />
                    <div>
                      <p className="font-display text-xl font-semibold text-[#F8F6F2]">
                        {t.contact.formSuccessTitle}
                      </p>
                      <p className="mt-2 text-sm text-[#A19D94]">
                        {t.contact.formSuccessBody}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-4 text-xs font-medium text-[#C9A96E] hover:underline cursor-pointer"
                      >
                        {t.contact.formSubmit}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                      >
                        {t.contact.formName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#C9A96E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                      >
                        {t.contact.formPhone}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        placeholder="+251993253633"
                        className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] tabular-nums focus:border-[#C9A96E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                    >
                      {t.contact.formEmail}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium tracking-wide text-[#A19D94] uppercase"
                    >
                      {t.contact.formMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="mt-2 w-full border border-white/15 bg-[#0A0A0B] px-4 py-3 text-sm text-[#F8F6F2] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#C9A96E] px-6 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.contact.formSubmit}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Google Maps Location Area (Addis Ababa) */}
            <div className="mt-8 border border-white/10 bg-[#121215] p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#F8F6F2]">
                    {t.contact.mapTitle}
                  </h2>
                  <p className="text-xs text-[#A19D94]">
                    {language === 'am' ? settings.locationAm : settings.locationEn}
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=Addis+Ababa,+Ethiopia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A96E] hover:text-[#E2C792]"
                >
                  <span>{t.contact.mapOpenLink}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#0A0A0B]">
                <iframe
                  title="Addis Ababa, Ethiopia Location Map"
                  src="https://maps.google.com/maps?q=Addis%20Ababa,%20Ethiopia&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full grayscale-[60%] invert-[92%] contrast-[90%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
