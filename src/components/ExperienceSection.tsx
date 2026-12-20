import React, { useState } from 'react';
import { PortfolioContent } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ExperienceSectionProps {
  content: PortfolioContent;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ content }) => {
  const { experiences, labels } = content;
  const [selectedId, setSelectedId] = useState<string>(experiences[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  const selected =
    experiences.find((item) => item.id === selectedId) ?? experiences[0];

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className={`reveal-ready mx-auto max-w-6xl border-t px-5 py-16 sm:px-8 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className="font-mono-meta text-xs"
            style={{ color: 'var(--accent)' }}
          >
            {labels.experience.eyebrow}
          </span>
          <h2
            id="experience-heading"
            className="font-serif-display mt-2 text-4xl font-normal tracking-tight sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            {labels.experience.heading}
          </h2>
        </div>
        <p
          className="max-w-md text-sm leading-relaxed"
          style={{ color: 'var(--ink-muted)' }}
        >
          {labels.experience.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Role index */}
        <div
          role="tablist"
          aria-label={labels.experience.tablistLabel}
          className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {experiences.map((item) => {
            const isActive = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                onClick={() => setSelectedId(item.id)}
                className="flex min-h-[60px] shrink-0 items-center gap-3 rounded-sm border px-4 py-3 text-left transition-colors lg:w-full"
                style={{
                  borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                }}
              >
                {item.logo ? (
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm border p-1 ${
                      item.logoBg === 'dark' ? 'bg-[#111827]' : 'bg-white'
                    }`}
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <img
                      src={item.logo}
                      alt={item.logoAlt ?? `${item.company} logo`}
                      width={32}
                      height={32}
                      loading="lazy"
                      className="h-8 w-8 object-contain"
                    />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="font-mono-meta flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border text-xs font-semibold"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink)',
                    }}
                  >
                    {item.monogram}
                  </span>
                )}
                <span className="flex min-w-0 flex-col">
                  <span
                    className="truncate text-sm font-semibold"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--ink)' }}
                  >
                    {item.company}
                  </span>
                  <span
                    className="mt-0.5 truncate text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {item.role}
                  </span>
                  <span
                    className="font-mono-meta mt-1 text-[11px]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {item.period}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected role details */}
        <div
          role="tabpanel"
          id={`panel-${selected.id}`}
          aria-labelledby={`tab-${selected.id}`}
          className="min-w-0 rounded-sm border p-6 sm:p-8 lg:col-span-8"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-4">
              {selected.logo ? (
                <div
                  className={`flex h-12 w-24 shrink-0 items-center justify-center overflow-hidden rounded-sm border px-2.5 py-1.5 ${
                    selected.logoBg === 'dark' ? 'bg-[#111827]' : 'bg-white'
                  }`}
                  style={{ borderColor: 'var(--border)' }}
                >
                  <img
                    src={selected.logo}
                    alt={selected.logoAlt ?? `${selected.company} logo`}
                    width={84}
                    height={36}
                    loading="lazy"
                    className="max-h-9 w-full object-contain"
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="font-mono-meta flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border text-sm font-semibold"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--ink)',
                  }}
                >
                  {selected.monogram}
                </div>
              )}
              <div>
                <h3
                  className="text-2xl font-semibold tracking-tight"
                  style={{ color: 'var(--ink)' }}
                >
                  {selected.role}
                </h3>
                <p className="mt-1 text-sm" style={{ color: 'var(--ink-muted)' }}>
                  {selected.company}
                  {selected.legalName ? `, ${selected.legalName}` : ''}
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p
                className="font-mono-meta text-xs font-medium"
                style={{ color: 'var(--accent)' }}
              >
                {selected.period}
              </p>
              <p
                className="mt-0.5 text-xs"
                style={{ color: 'var(--ink-muted)' }}
              >
                {selected.engagement}
              </p>
            </div>
          </div>

          <p
            className="mt-5 text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink)' }}
          >
            {selected.summary}
          </p>

          {selected.projects && selected.projects.length > 0 ? (
            <div className="mt-6 space-y-5">
              {selected.projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-sm border p-5"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4
                      className="text-base font-semibold"
                      style={{ color: 'var(--ink)' }}
                    >
                      {project.name}
                    </h4>
                    <span
                      className="text-xs"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {project.context}
                    </span>
                  </div>
                  <ul
                    className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {project.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-meta rounded-sm border px-2.5 py-1 text-[11px]"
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
              ))}
            </div>
          ) : (
            selected.highlights && (
              <ul
                className="mt-6 list-disc space-y-2.5 pl-5 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--ink-muted)' }}
              >
                {selected.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )
          )}

          <div
            className="mt-6 flex flex-wrap gap-2 border-t pt-5"
            style={{ borderColor: 'var(--border)' }}
          >
            {selected.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-meta rounded-sm border px-2.5 py-1 text-xs"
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
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
