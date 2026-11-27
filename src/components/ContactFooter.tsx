import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback not needed if blocked; mailto remains active
    }
  };

  return (
    <footer id="contact" className="bg-[#261A14] pt-16 pb-12 text-[#FAF5EF] lg:pt-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#E3B282]">
              Contact &amp; Availability
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#FAF5EF] sm:text-4xl">
              Open to Community Engagement, Program Coordination &amp; Marketing Roles
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#D6C7B9]">
              Available for full-time roles and collaborative initiatives in Dhaka and
              remotely. Reach out directly via email, phone, or LinkedIn.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E3B282] px-5 py-2.5 text-sm font-bold text-[#231710] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EECCA7]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#4E382C] bg-[#33231B] px-4 py-2.5 text-sm font-semibold text-[#FAF5EF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8B654E] hover:bg-[#3F2C22]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#E3B282]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#D6C7B9]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.cvPdfPath}
                download="Shajnin_Nishat_Shimmi_CV.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#4E382C] bg-[#33231B] px-4 py-2.5 text-sm font-semibold text-[#FAF5EF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8B654E] hover:bg-[#3F2C22]"
              >
                <Download className="h-4 w-4 text-[#D6C7B9]" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Direct Contact Channels */}
          <div className="rounded-2xl border border-[#473328] bg-[#33231B] p-6 lg:col-span-5">
            <dl className="divide-y divide-[#473328] text-sm">
              <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
                <dt className="inline-flex items-center gap-2 text-[#D6C7B9]">
                  <Phone className="h-4 w-4 text-[#E3B282]" aria-hidden="true" />
                  <span>Phone</span>
                </dt>
                <dd>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="font-mono font-semibold text-[#FAF5EF] tabular-nums hover:text-[#E3B282]"
                  >
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="inline-flex items-center gap-2 text-[#D6C7B9]">
                  <MapPin className="h-4 w-4 text-[#E3B282]" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="font-semibold text-[#FAF5EF]">{PROFILE.location}</dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="inline-flex items-center gap-2 text-[#D6C7B9]">
                  <Linkedin className="h-4 w-4 text-[#E3B282]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </dt>
                <dd>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#E3B282] hover:underline"
                  >
                    <span>shajnin-nishat-shimmi</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
                <dt className="inline-flex items-center gap-2 text-[#D6C7B9]">
                  <Globe className="h-4 w-4 text-[#E3B282]" aria-hidden="true" />
                  <span>Websites</span>
                </dt>
                <dd className="flex flex-wrap items-center justify-end gap-3">
                  <a
                    href={PROFILE.liveWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#E3B282] hover:underline"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="text-[#6B5446]">
                    /
                  </span>
                  <a
                    href={PROFILE.legacyPortfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#FAF5EF] hover:text-[#E3B282] hover:underline"
                  >
                    <span>Archive</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#473328] pt-6 text-xs text-[#C7B6A6] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
