import { useState } from 'react';
import { ArrowUpRight, Globe, Linkedin, Mail, MapPin } from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/portfolioData';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="border-b border-[#DDD0C2] bg-[#F3ECE4]">
      <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-14 sm:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#8B4E24]">
                Community Engagement · Program Coordination · Stakeholder Communication
              </p>

              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#231710] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                Shajnin Nishat{' '}
                <span className="italic font-medium text-[#7C431E]">Shimmi</span>
              </h1>

              <p className="mt-5 max-w-[62ch] text-base leading-[1.72] text-[#4E3B30] sm:text-[17px]">
                {PROFILE.bio}
              </p>

              {/* Highlighted Quick Facts */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#DDD0C2] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-[#8B4E24]">Current Academic Track</p>
                  <p className="mt-0.5 text-sm font-bold text-[#231710]">
                    MBA (From 2025 · Dec 2026) — UAP
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#8B4E24]">Base &amp; Availability</p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-bold text-[#231710]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B4E24]" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#3D2417] px-5 py-2.5 text-sm font-semibold text-[#FAF5EF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#261A14]"
              >
                Explore Selected Work
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#CBB8A6] bg-[#FAF5EF] px-5 py-2.5 text-sm font-semibold text-[#231710] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8B4E24] hover:bg-[#EFE6DC]"
              >
                <Mail className="h-4 w-4 text-[#8B4E24]" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <a
                href={PROFILE.liveWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#5A463A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#8B4E24]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>Live Website</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#5A463A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#8B4E24]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Framed Studio Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#CBB8A6] bg-[#E5D9CC] p-2 sm:min-h-[420px]">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#D8C7B6]">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt="Portrait of Shajnin Nishat Shimmi"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-[#E5D9CC] p-8 text-center">
                    <span className="font-serif text-3xl font-semibold text-[#231710]">
                      {PROFILE.name}
                    </span>
                    <span className="mt-2 text-sm text-[#5A463A]">Dhaka, Bangladesh</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Espresso Impact Strip below Hero Split */}
        <div className="mt-12 rounded-2xl bg-[#261A14] px-6 py-8 text-[#FAF5EF] sm:px-8">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="font-mono text-2xl font-medium tracking-tight text-[#E3B282] tabular-nums sm:text-3xl">
                  {metric.value}
                </span>
                <span className="mt-1.5 text-sm font-bold text-[#FAF5EF]">
                  {metric.label}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-[#D6C7B9]">
                  {metric.context}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
