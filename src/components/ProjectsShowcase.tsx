import { useEffect, useState } from 'react';
import { ArrowUpRight, ImageOff, Maximize2, X } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

type FilterValue = 'All' | ProjectCategory;

const FILTERS: FilterValue[] = [
  'All',
  'Campaigns & Video',
  'Strategy & Case Studies',
  'Community & Writing',
];

function ProjectThumbnail({
  src,
  alt,
  title,
  className = '',
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAE0D5] p-6 text-center ${className}`}
      >
        <ImageOff className="h-5 w-5 text-[#7B6658]" aria-hidden="true" />
        <span className="mt-2 text-xs font-semibold text-[#4E3B30]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-[#D5C5B4] bg-[#EAE0D5] py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8B4E24]">
              Selected Portfolio Works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#231710] sm:text-4xl">
              Campaigns, Research &amp;{' '}
              <span className="italic font-normal text-[#7C431E]">Content</span>
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#CBB8A6] bg-[#DFD2C4] p-1"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#3D2417] text-[#FAF5EF] shadow-xs'
                      : 'text-[#5A463A] hover:text-[#231710]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isFeatured = activeFilter === 'All' && project.featured;
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#D4C3B2] bg-[#FAF5EF] transition-colors duration-150 hover:border-[#A68970] ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative block w-full overflow-hidden border-b border-[#E5D9CC] bg-[#EAE0D5] text-left focus-visible:outline-offset-[-2px]"
                  aria-label={`Inspect ${project.title}`}
                >
                  <div
                    className={`w-full overflow-hidden ${
                      isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectThumbnail
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                      className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#FAF5EF]/95 text-[#3D2417] shadow-xs backdrop-blur-xs transition-colors group-hover:bg-[#3D2417] group-hover:text-[#FAF5EF]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5446]">
                      <span className="font-bold text-[#8B4E24]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">{project.organization}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold leading-snug tracking-tight text-[#231710]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left transition-colors hover:text-[#8B4E24]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E3B30]">
                      {project.summary}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-[#5A463A]">
                      <strong className="font-bold text-[#231710]">Key Outcome:</strong>{' '}
                      {project.outcome}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#EAE0D5] pt-4">
                    <span className="text-xs font-semibold text-[#5A463A] truncate">
                      {project.metrics}
                    </span>
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#8B4E24] whitespace-nowrap shrink-0 hover:underline"
                    >
                      <span>View Link</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110C]/80 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#CBB8A6] bg-[#FAF5EF] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#DDD0C2] bg-[#FAF5EF]/95 px-6 py-4 backdrop-blur-xs">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#8B4E24] truncate">
                  {selectedProject.category} · {selectedProject.organization}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-0.5 text-base font-bold text-[#231710] sm:text-lg truncate"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4C3B2] bg-[#F3ECE4] text-[#231710] hover:bg-[#EAE0D5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="overflow-hidden rounded-xl border border-[#D4C3B2] bg-[#EAE0D5]">
                <ProjectThumbnail
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  title={selectedProject.title}
                  className="mx-auto max-h-[420px] w-full object-contain"
                />
              </div>

              {selectedProject.secondaryImages &&
                selectedProject.secondaryImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {selectedProject.secondaryImages.map((imgSrc, idx) => (
                      <div
                        key={imgSrc}
                        className="overflow-hidden rounded-xl border border-[#D4C3B2] bg-[#EAE0D5]"
                      >
                        <ProjectThumbnail
                          src={imgSrc}
                          alt={`${selectedProject.title} frame ${idx + 2}`}
                          title={selectedProject.title}
                          className="h-52 w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                )}

              <div className="mt-6">
                {selectedProject.metrics && (
                  <p className="font-mono text-xs font-semibold text-[#7C431E]">
                    {selectedProject.metrics}
                  </p>
                )}
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#423127]">
                  {selectedProject.details}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4E3B30]">
                  <strong className="font-bold text-[#231710]">Key Outcome:</strong>{' '}
                  {selectedProject.outcome}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5D9CC] pt-5">
                {selectedProject.additionalLinks ? (
                  selectedProject.additionalLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#3D2417] px-4 py-2 text-xs font-semibold text-[#FAF5EF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#261A14]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))
                ) : (
                  <a
                    href={selectedProject.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#3D2417] px-4 py-2 text-xs font-semibold text-[#FAF5EF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#261A14]"
                  >
                    <span>Open Original Post</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D4C3B2] bg-[#F3ECE4] px-4 py-2 text-xs font-semibold text-[#231710] hover:bg-[#EAE0D5]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
