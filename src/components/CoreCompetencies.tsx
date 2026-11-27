import { COMPETENCY_GROUPS, INTERESTS } from '../data/portfolioData';

export function CoreCompetencies() {
  return (
    <section
      id="competencies"
      className="border-b border-[#D5C5B4] bg-[#EAE0D5] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8B4E24]">
              Key Strengths &amp; Capabilities
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#231710] sm:text-4xl">
              Core <span className="italic font-normal text-[#7C431E]">Competencies</span>
            </h2>
          </div>

          <p className="max-w-[46ch] text-sm font-medium leading-relaxed text-[#5A463A]">
            Multidisciplinary strengths across community outreach, stakeholder
            communication, program coordination, and digital storytelling.
          </p>
        </div>

        {/* 3-Column Bolded Competency Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {COMPETENCY_GROUPS.map((group, index) => (
            <div
              key={group.title}
              className="flex flex-col justify-between rounded-2xl border border-[#D4C3B2] bg-[#FAF5EF] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 border-b border-[#EAE0D5] pb-4">
                  <h3 className="font-serif text-xl font-semibold tracking-tight text-[#231710]">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#8B4E24] tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-3 text-[15px] font-bold leading-snug text-[#231710]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B4E24]"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Interests Line */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4C3B2] bg-[#FAF5EF] px-6 py-4 text-sm">
          <span className="font-bold text-[#231710]">Hobbies &amp; Interests</span>
          <span className="font-semibold text-[#5A463A]">
            {INTERESTS.join(' · ')}
          </span>
        </div>
      </div>
    </section>
  );
}
