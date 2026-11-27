import { ArrowUpRight } from 'lucide-react';
import { AWARDS } from '../data/portfolioData';

export function CredentialsSection() {
  return (
    <section
      id="awards"
      className="border-b border-[#DDD0C2] bg-[#F3ECE4] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 Columns */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#8B4E24]">
              Recognition &amp; Proof
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#231710] sm:text-4xl">
              Awards &amp;{' '}
              <span className="italic font-normal text-[#7C431E]">Certifications</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4E3B30]">
              Competitive distinctions across national case studies, SDG impact
              showcases, and presentation excellence—each linked to verifiable
              certificates.
            </p>
          </div>

          {/* Right 8 Columns */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#EAE0D5] rounded-2xl border border-[#D4C3B2] bg-[#FAF5EF] px-6 sm:px-8">
              {AWARDS.map((award) => (
                <div
                  key={award.id}
                  className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A463A]">
                      <span className="font-mono font-semibold tabular-nums">
                        {award.date}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-[#8B4E24]">
                        {award.distinction}
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#231710]">
                      {award.title}
                    </h3>
                  </div>

                  <a
                    href={award.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4C3B2] bg-[#F3ECE4] px-3.5 py-1.5 text-xs font-semibold text-[#231710] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8B4E24] hover:bg-[#3D2417] hover:text-[#FAF5EF]"
                  >
                    <span>Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
