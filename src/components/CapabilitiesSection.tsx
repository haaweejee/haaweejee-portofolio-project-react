import React, { useMemo, useState } from 'react';
import { PortfolioContent } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface CapabilitiesSectionProps {
  content: PortfolioContent;
}

const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ content }) => {
  const { skillGroups, education, certifications, labels } = content;
  const [query, setQuery] = useState('');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>();

  const filteredCerts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return certifications;
    return certifications.filter(
      (cert) =>
        cert.title.toLowerCase().includes(normalized) ||
        cert.track.toLowerCase().includes(normalized) ||
        cert.credentialId.toLowerCase().includes(normalized)
    );
  }, [certifications, query]);

  const visibleCerts =
    query.trim() || showAllCerts ? filteredCerts : filteredCerts.slice(0, 5);

  return (
    <section
      id="capabilities"
      ref={ref}
      aria-labelledby="capabilities-heading"
      className={`reveal-ready mx-auto max-w-6xl border-t px-5 py-16 sm:px-8 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mb-10">
        <span
          className="font-mono-meta text-xs"
          style={{ color: 'var(--accent)' }}
        >
          {labels.capabilities.eyebrow}
        </span>
        <h2
          id="capabilities-heading"
          className="font-serif-display mt-2 text-4xl font-normal tracking-tight sm:text-5xl"
          style={{ color: 'var(--ink)' }}
        >
          {labels.capabilities.heading}
        </h2>
      </div>

      {/* Ruled editorial technical matrix */}
      <div className="border-t" style={{ borderColor: 'var(--border)' }}>
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="grid grid-cols-1 gap-3 border-b py-5 md:grid-cols-12 md:items-baseline"
            style={{ borderColor: 'var(--border)' }}
          >
            <h3
              className="text-sm font-semibold md:col-span-4"
              style={{ color: 'var(--ink)' }}
            >
              {group.category}
            </h3>
            <p
              className="text-sm leading-relaxed md:col-span-8"
              style={{ color: 'var(--ink-muted)' }}
            >
              {group.items.join(' · ')}
            </p>
          </div>
        ))}
      </div>

      {/* Education + Searchable Certifications split */}
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <h3
            className="font-serif-display text-3xl font-normal"
            style={{ color: 'var(--ink)' }}
          >
            {labels.capabilities.educationHeading}
          </h3>

          <div className="mt-6 space-y-4">
            {education.map((item) => (
              <div
                key={item.id}
                className="rounded-sm border p-5"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <p
                  className="font-mono-meta text-xs"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.period}
                </p>
                <h4
                  className="mt-1.5 text-base font-semibold"
                  style={{ color: 'var(--ink)' }}
                >
                  {item.institution}
                </h4>
                <p
                  className="mt-1 text-sm"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {item.program}
                </p>
                <p
                  className="font-mono-meta mt-2 text-xs"
                  style={{ color: 'var(--ink)' }}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3
                className="font-serif-display text-3xl font-normal"
                style={{ color: 'var(--ink)' }}
              >
                {labels.capabilities.certificationsHeading}
              </h3>
              <p
                className="mt-1 text-xs"
                style={{ color: 'var(--ink-muted)' }}
              >
                {labels.capabilities.certificationsSub(certifications.length)}
              </p>
            </div>

            <div className="w-full sm:w-64">
              <label
                htmlFor="cert-search"
                className="block text-xs font-medium"
                style={{ color: 'var(--ink-muted)' }}
              >
                {labels.capabilities.filterLabel}
              </label>
              <input
                id="cert-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={labels.capabilities.filterPlaceholder}
                className="mt-1 min-h-[44px] w-full rounded-sm border px-3 text-sm"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              />
            </div>
          </div>

          {visibleCerts.length === 0 ? (
            <div
              className="mt-5 rounded-sm border p-6"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <p
                className="text-sm font-medium"
                style={{ color: 'var(--ink)' }}
              >
                {labels.capabilities.emptyPrefix} &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 inline-flex min-h-[44px] items-center rounded-sm border px-4 text-sm font-medium"
                style={{
                  borderColor: 'var(--ink)',
                  color: 'var(--ink)',
                }}
              >
                {labels.capabilities.clearSearch}
              </button>
            </div>
          ) : (
            <>
              <ul
                className="mt-5 divide-y border-y"
                style={{ borderColor: 'var(--border)' }}
              >
                {visibleCerts.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="min-w-0">
                      <p
                        className="text-sm font-medium"
                        style={{ color: 'var(--ink)' }}
                      >
                        {cert.title}
                      </p>
                      <p
                        className="font-mono-meta mt-0.5 text-xs"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {cert.issuer} · {cert.track} · ID {cert.credentialId}
                      </p>
                    </div>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center text-xs font-semibold underline-offset-4 hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      {labels.capabilities.verifyCredential}
                    </a>
                  </li>
                ))}
              </ul>

              {!query.trim() && filteredCerts.length > 5 && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setShowAllCerts((prev) => !prev)}
                    aria-expanded={showAllCerts}
                    className="inline-flex min-h-[44px] items-center rounded-sm border px-4 text-sm font-medium transition-colors"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                    }}
                  >
                    {showAllCerts
                      ? labels.capabilities.showFewer
                      : labels.capabilities.showAll(filteredCerts.length)}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
