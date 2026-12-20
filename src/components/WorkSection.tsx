import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PortfolioContent, WorkItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

type FilterType = 'All' | 'Production' | 'Personal';

const FILTERS: FilterType[] = ['All', 'Production', 'Personal'];

interface WorkSectionProps {
  content: PortfolioContent;
}

const WorkSection: React.FC<WorkSectionProps> = ({ content }) => {
  const { workItems, labels } = content;
  const [filter, setFilter] = useState<FilterType>('All');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const activeProject: WorkItem | null = activeProjectId
    ? workItems.find((item) => item.id === activeProjectId) ?? null
    : null;

  const filteredItems =
    filter === 'All'
      ? workItems
      : workItems.filter((item) => item.category === filter);

  useEffect(() => {
    if (!activeProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProjectId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const featuredItems = filteredItems.filter((item) => item.featured);
  const otherItems = filteredItems.filter((item) => !item.featured);

  return (
    <section
      id="work"
      ref={ref}
      aria-labelledby="work-heading"
      className={`reveal-ready mx-auto max-w-6xl border-t px-5 py-16 sm:px-8 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span
            className="font-mono-meta text-xs"
            style={{ color: 'var(--accent)' }}
          >
            {labels.work.eyebrow}
          </span>
          <h2
            id="work-heading"
            className="font-serif-display mt-2 text-4xl font-normal tracking-tight sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            {labels.work.heading}
          </h2>
        </div>

        <div
          role="group"
          aria-label={labels.work.filterLabel}
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((category) => {
            const isActive = filter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(category)}
                className="min-h-[44px] rounded-sm border px-4 text-sm font-medium transition-colors"
                style={{
                  borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: isActive ? 'var(--accent)' : 'var(--surface)',
                  color: isActive ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                {labels.work.filters[category]}
              </button>
            );
          })}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div
          className="rounded-sm border p-8 text-center"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface)',
          }}
        >
          <p className="text-base font-medium" style={{ color: 'var(--ink)' }}>
            {labels.work.emptyMessage}
          </p>
          <button
            type="button"
            onClick={() => setFilter('All')}
            className="mt-4 min-h-[44px] rounded-sm border px-4 text-sm font-medium"
            style={{
              borderColor: 'var(--ink)',
              color: 'var(--ink)',
            }}
          >
            {labels.work.showAll}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Flagship featured case study (Dunia Games) */}
          {featuredItems.length > 0 && (
            <div className="space-y-6">
              {featuredItems.map((project, index) => (
                <article
                  key={project.id}
                  className="grid grid-cols-1 gap-6 rounded-sm border p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <div className="min-w-0 lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="font-mono-meta text-xs"
                        style={{ color: 'var(--accent)' }}
                      >
                        0{index + 1} / {labels.work.categoryLabel[project.category]}
                      </span>
                      <span
                        className="font-mono-meta text-xs"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {project.year}
                      </span>
                    </div>

                    <h3
                      className="font-serif-display mt-3 text-3xl font-normal tracking-tight sm:text-4xl"
                      style={{ color: 'var(--ink)' }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {project.organization} ({project.role})
                    </p>

                    <p
                      className="mt-4 text-sm leading-relaxed sm:text-base"
                      style={{ color: 'var(--ink)' }}
                    >
                      {project.summary}
                    </p>

                    <ul
                      className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {project.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="flex min-w-0 flex-col justify-between gap-5 border-t pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {project.logo && (
                      <div
                        className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-sm border p-2"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <img
                          src={project.logo}
                          alt={project.logoAlt ?? project.title}
                          width={80}
                          height={80}
                          loading="lazy"
                          className="h-20 w-20 object-contain"
                        />
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-meta rounded-sm border px-2.5 py-1 text-[11px]"
                          style={{
                            borderColor: 'var(--border)',
                            backgroundColor: 'var(--bg)',
                            color: 'var(--ink)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProjectId(project.id)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border px-4 text-sm font-semibold transition-colors"
                      style={{
                        borderColor: 'var(--ink)',
                        color: 'var(--ink)',
                      }}
                    >
                      {labels.work.inspectArchitecture}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Secondary projects in a clean 2-column responsive grid */}
          {otherItems.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherItems.map((project) => (
                <article
                  key={project.id}
                  className="flex min-w-0 flex-col justify-between rounded-sm border p-6"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg)',
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className="font-mono-meta text-xs"
                          style={{ color: 'var(--accent)' }}
                        >
                          {labels.work.categoryLabel[project.category]} /{' '}
                          {project.year}
                        </span>
                        <h3
                          className="mt-2 text-xl font-semibold tracking-tight"
                          style={{ color: 'var(--ink)' }}
                        >
                          {project.title}
                        </h3>
                        <p
                          className="mt-0.5 text-xs"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {project.organization}
                        </p>
                      </div>

                      {project.logo && (
                        <div
                          className={`flex shrink-0 items-center justify-center overflow-hidden rounded-sm border ${
                            project.logoWide ? 'h-12 w-28 px-2.5 py-1.5' : 'h-14 w-14 p-1.5'
                          } ${
                            project.logoBg === 'dark'
                              ? 'bg-[#111827]'
                              : project.logoBg === 'light'
                                ? 'bg-white'
                                : ''
                          }`}
                          style={{
                            backgroundColor:
                              project.logoBg === 'dark' || project.logoBg === 'light'
                                ? undefined
                                : 'var(--surface)',
                            borderColor: 'var(--border)',
                          }}
                        >
                          <img
                            src={project.logo}
                            alt={project.logoAlt ?? project.title}
                            width={project.logoWide ? 96 : 44}
                            height={project.logoWide ? 32 : 44}
                            loading="lazy"
                            className={
                              project.logoWide
                                ? 'max-h-8 w-full object-contain'
                                : 'h-11 w-11 object-contain'
                            }
                          />
                        </div>
                      )}
                    </div>

                    <p
                      className="mt-4 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-meta rounded-sm border px-2 py-0.5 text-[11px]"
                          style={{
                            borderColor: 'var(--border)',
                            color: 'var(--ink)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-6 flex flex-wrap items-center gap-3 border-t pt-4"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProjectId(project.id)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-sm border px-4 text-sm font-medium transition-colors"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--surface)',
                        color: 'var(--ink)',
                      }}
                    >
                      {labels.work.readDetails}
                    </button>

                    {project.externalUrl && project.externalLabel && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold underline-offset-4 hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        {project.externalLabel}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Accessible Case Study Modal mounted via Portal to document.body */}
      {activeProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ backgroundColor: 'rgba(15, 20, 30, 0.72)' }}
            onClick={() => setActiveProjectId(null)}
          >
            <div
              className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-sm border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-modal)',
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <div
                className="flex items-start justify-between gap-4 border-b pb-4"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <p
                    className="font-mono-meta text-xs"
                    style={{ color: 'var(--accent)' }}
                  >
                    {labels.work.categoryLabel[activeProject.category]} /{' '}
                    {activeProject.year}
                  </p>
                  <h3
                    id="modal-project-title"
                    className="font-serif-display mt-1 text-3xl font-normal"
                    style={{ color: 'var(--ink)' }}
                  >
                    {activeProject.title}
                  </h3>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {activeProject.organization} ({activeProject.role})
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveProjectId(null)}
                  aria-label="Close project details"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border px-3 text-sm font-medium"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                >
                  {labels.work.closeModal}
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4
                    className="font-mono-meta text-xs font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {labels.work.modalContext}
                  </h4>
                  <p
                    className="mt-2 text-sm leading-relaxed sm:text-base"
                    style={{ color: 'var(--ink)' }}
                  >
                    {activeProject.problem}
                  </p>
                </div>

                <div>
                  <h4
                    className="font-mono-meta text-xs font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {labels.work.modalOutcomes}
                  </h4>
                  <ul
                    className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed sm:text-base"
                    style={{ color: 'var(--ink)' }}
                  >
                    {activeProject.outcomes.map((outcome) => (
                      <li key={outcome}>{outcome}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4
                    className="font-mono-meta text-xs font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {labels.work.modalStack}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-meta rounded-sm border px-2.5 py-1 text-xs"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--surface)',
                          color: 'var(--ink)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {activeProject.externalUrl && activeProject.externalLabel && (
                  <div className="pt-2">
                    <a
                      href={activeProject.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center rounded-md px-5 text-sm font-semibold"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      {activeProject.externalLabel}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default WorkSection;
