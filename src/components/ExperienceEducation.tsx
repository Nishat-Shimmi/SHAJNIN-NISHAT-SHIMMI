import { useState } from 'react';
import {
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  TOOLS_AND_PLATFORMS,
} from '../data/portfolioData';

export function ExperienceEducation() {
  const [activeRoleId, setActiveRoleId] = useState<string>(EXPERIENCES[0].id);

  const handleSelectRole = (id: string) => {
    setActiveRoleId(id);
    const el = document.getElementById(`exp-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="experience"
      className="border-b border-[#DDD0C2] bg-[#F3ECE4] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Part 1: Premium Sticky Editorial Work Experience Showcase */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Column: Narrative & Role Index */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-wide text-[#8B4E24]">
                Career Trajectory
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#231710] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
                Work <span className="italic font-normal text-[#7C431E]">Experience</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4E3B30]">
                Hands-on progression across influencer marketing, bilingual content
                production, client communication, and institutional partnership
                coordination.
              </p>

              {/* Interactive Role Index */}
              <nav
                aria-label="Work experience roles"
                className="mt-7 hidden border-t border-[#D4C3B2] pt-5 lg:block"
              >
                <p className="mb-3 text-xs font-semibold text-[#7B6658]">
                  Career Milestones
                </p>
                <ul className="space-y-1">
                  {EXPERIENCES.map((exp) => {
                    const isActive = activeRoleId === exp.id;
                    return (
                      <li key={exp.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectRole(exp.id)}
                          className={`flex w-full items-baseline justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-150 ${
                            isActive
                              ? 'bg-[#3D2417] text-[#FAF5EF]'
                              : 'text-[#4E3B30] hover:bg-[#DFD2C4] hover:text-[#231710]'
                          }`}
                        >
                          <span className="truncate text-xs font-semibold">
                            <span
                              className={`mr-2 font-mono tabular-nums ${
                                isActive ? 'text-[#E3B282]' : 'text-[#8B4E24]'
                              }`}
                            >
                              {exp.index}
                            </span>
                            {exp.company}
                          </span>
                          <span
                            className={`font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0 ${
                              isActive ? 'text-[#D6C7B9]' : 'text-[#7B6658]'
                            }`}
                          >
                            {exp.period.split('–')[0].trim()}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>

          {/* Right 8 Columns: Elevated Experience Cards */}
          <div className="space-y-6 lg:col-span-8">
            {EXPERIENCES.map((exp) => (
              <article
                id={`exp-${exp.id}`}
                key={exp.id}
                onMouseEnter={() => setActiveRoleId(exp.id)}
                className="group rounded-2xl border border-[#D4C3B2] bg-[#FAF5EF] p-6 transition-colors duration-200 hover:border-[#9E7B5D] sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D5] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="font-mono font-semibold text-[#8B4E24] tabular-nums">
                        {exp.index}
                      </span>
                      <span aria-hidden="true" className="text-[#CBB8A6]">
                        /
                      </span>
                      <span className="font-mono font-medium text-[#5A463A] tabular-nums">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold tracking-tight text-[#231710] sm:text-2xl">
                      {exp.role}
                    </h3>

                    <p className="mt-1 text-sm">
                      <span className="font-bold text-[#7C431E]">{exp.company}</span>
                      {exp.companyNote ? (
                        <span className="font-medium text-[#5A463A]">
                          {' '}
                          · {exp.companyNote}
                        </span>
                      ) : null}
                    </p>
                  </div>

                  {/* Unboxed Focal Metric Callout */}
                  <div className="shrink-0 sm:text-right">
                    <p className="font-serif text-2xl font-semibold tracking-tight text-[#3D2417] tabular-nums sm:text-3xl">
                      {exp.headlineMetric.value}
                    </p>
                    <p className="text-xs font-semibold text-[#7B6658]">
                      {exp.headlineMetric.label}
                    </p>
                  </div>
                </div>

                {/* Bolded Scannable Achievements */}
                <ul className="mt-5 space-y-3 text-[15px] leading-[1.68] text-[#423127]">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B4E24]"
                      />
                      <span>
                        <strong className="font-bold text-[#231710]">
                          {bullet.lead}
                        </strong>{' '}
                        {bullet.detail}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Quiet Focus Metadata Footer */}
                <div className="mt-6 border-t border-[#EAE0D5] pt-4 text-xs font-medium text-[#6B5446]">
                  <span className="font-bold text-[#3D2417]">Core Focus:</span>{' '}
                  {exp.focus}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2: Academic Background, Languages & Platforms */}
        <div
          id="education"
          className="mt-16 border-t border-[#CBB8A6] pt-14 lg:mt-20 lg:pt-16"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#8B4E24]">
                Academic Foundation
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#231710] sm:text-4xl">
                Education &amp; <span className="italic font-normal text-[#7C431E]">Proficiencies</span>
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Education Cards (8 columns, 2x2 grid) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#D4C3B2] bg-[#FAF5EF] p-6"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#7C431E] tabular-nums">
                        {edu.period}
                      </span>
                      {edu.status && (
                        <span className="text-xs font-bold text-[#8B4E24]">
                          {edu.status}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#231710]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#5A463A]">
                      {edu.institution}
                    </p>
                  </div>
                  {edu.detail && (
                    <p className="mt-4 border-t border-[#EAE0D5] pt-3 text-xs font-bold text-[#3D2417]">
                      {edu.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Languages & Platforms Card (4 columns) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#D4C3B2] bg-[#FAF5EF] p-6 lg:col-span-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#231710]">
                  Languages
                </h3>
                <dl className="mt-3 divide-y divide-[#EAE0D5]">
                  {LANGUAGES.map((item) => (
                    <div
                      key={item.language}
                      className="flex items-baseline justify-between gap-4 py-3 first:pt-0 text-sm"
                    >
                      <dt className="font-bold text-[#231710]">{item.language}</dt>
                      <dd className="text-xs font-medium text-[#5A463A]">{item.level}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 border-t border-[#EAE0D5] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#231710]">
                  Tools &amp; Platforms
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#4E3B30]">
                  {TOOLS_AND_PLATFORMS.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
