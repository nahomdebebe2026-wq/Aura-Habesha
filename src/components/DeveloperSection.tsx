import React from 'react';
import { ArrowUpRight, Code2, Github, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_ASSETS } from '../data/initialData';
import { useSalon } from '../context/SalonContext';
import { ResilientImage } from './ResilientImage';

const TECH_EXPERTISE = [
  'React & TypeScript',
  'Next.js & Vite Architecture',
  'Tailwind CSS & Framer Motion',
  'Node.js & REST / GraphQL APIs',
  'Luxury Brand UI Systems',
  'Responsive Bilingual Localization',
];

export function DeveloperSection() {
  const { t, settings } = useSalon();

  return (
    <section
      id="developer"
      className="border-t border-white/10 bg-[#0E0E11] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[360px] overflow-hidden border border-white/10 bg-[#141418]">
              <ResilientImage
                src={STUDIO_ASSETS.developerPortrait}
                alt="Nahom Debebe — Full-Stack Web Developer, RAMODA TECHNOLOGIES"
                fallbackTitle="Nahom Debebe"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs tracking-[0.18em] text-[#C9A96E] uppercase">
                  {t.developer.brand}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#F8F6F2]">
                  {t.developer.title}
                </p>
                <p className="text-sm text-[#A19D94]">{t.developer.role}</p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio & Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border border-white/10 bg-[#121215] p-8 lg:col-span-7 lg:p-10"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A96E] uppercase">
                {t.developer.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#F8F6F2] sm:text-4xl text-balance">
                {t.developer.title}
              </h2>
              <p className="mt-2 text-sm text-[#C9A96E]">
                {t.developer.role} · {t.developer.brand}
              </p>

              <p className="mt-6 text-base leading-relaxed text-[#D8D4CC] max-w-2xl">
                {t.developer.intro}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#A19D94] uppercase">
                  <Code2 className="h-4 w-4 text-[#C9A96E]" />
                  <span>{t.developer.expertiseLabel}</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {TECH_EXPERTISE.map((skill, idx) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 text-sm text-[#F8F6F2]"
                    >
                      <span className="font-mono text-xs text-[#C9A96E] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <a
                href="https://nahomdebebe.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C9A96E] px-5 py-2.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C792] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] whitespace-nowrap shrink-0"
              >
                <span>{t.developer.portfolioBtn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={settings.developerGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-transparent px-4 py-2.5 text-sm font-medium text-[#F8F6F2] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" />
                <span>{t.developer.githubBtn}</span>
              </a>

              <a
                href={`mailto:${settings.developerEmail}`}
                className="inline-flex items-center gap-2 border border-white/15 bg-transparent px-4 py-2.5 text-sm font-medium text-[#F8F6F2] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" />
                <span>{t.developer.emailBtn}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
