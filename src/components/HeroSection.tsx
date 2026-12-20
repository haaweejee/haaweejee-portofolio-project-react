import React from 'react';
import { PortfolioContent } from '../data/portfolioData';

interface HeroSectionProps {
  content: PortfolioContent;
}

const HeroSection: React.FC<HeroSectionProps> = ({ content }) => {
  const { profile, labels } = content;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial column */}
        <div className="min-w-0 lg:col-span-7">
          <p
            className="font-mono-meta text-xs tracking-wide"
            style={{ color: 'var(--ink-muted)' }}
          >
            {profile.location}
          </p>

          <h1
            id="hero-heading"
            className="font-serif-display mt-4 font-normal leading-[1.03] tracking-tight"
            style={{
              fontSize: 'clamp(2.75rem, 6.2vw, 5.25rem)',
              color: 'var(--ink)',
            }}
          >
            {profile.fullName}
          </h1>

          <p
            className="mt-5 text-lg font-medium sm:text-xl"
            style={{ color: 'var(--accent)' }}
          >
            {profile.headline}
          </p>

          <p
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-[17px]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-[46px] items-center justify-center rounded-md px-6 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {labels.hero.viewWork}
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center rounded-md border px-6 text-sm font-semibold transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {labels.hero.readCv}
            </a>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-5 text-sm"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-medium underline-offset-4 hover:underline"
              style={{ color: 'var(--ink)' }}
            >
              github.com/haaweejee
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-medium underline-offset-4 hover:underline"
              style={{ color: 'var(--ink)' }}
            >
              linkedin.com/in/haaweejee
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[44px] items-center font-medium underline-offset-4 hover:underline"
              style={{ color: 'var(--ink)' }}
            >
              {profile.email}
            </a>
          </div>
        </div>

        {/* Right portrait and verified CV ledger */}
        <aside className="min-w-0 lg:col-span-5">
          <div
            className="overflow-hidden rounded-sm border"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="relative aspect-[4/4.3] w-full overflow-hidden">
              <img
                src="/potoprofile.png"
                alt="Portrait of Hendrawan Wibowo"
                width={432}
                height={464}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div
              className="border-t p-5"
              style={{ borderColor: 'var(--border)' }}
            >
              <p
                className="font-mono-meta text-xs"
                style={{ color: 'var(--ink-muted)' }}
              >
                {labels.hero.currentlyAt}
              </p>
              <p
                className="mt-1 text-base font-semibold"
                style={{ color: 'var(--ink)' }}
              >
                {labels.hero.currentCompany}
              </p>
              <p
                className="mt-0.5 text-sm"
                style={{ color: 'var(--ink-muted)' }}
              >
                {labels.hero.currentRole}
              </p>
            </div>
          </div>

          <dl
            className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-sm border sm:grid-cols-3"
            style={{
              backgroundColor: 'var(--border)',
              borderColor: 'var(--border)',
            }}
          >
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4"
                style={{ backgroundColor: 'var(--bg)' }}
              >
                <dt
                  className="font-serif-display text-3xl leading-none"
                  style={{ color: 'var(--ink)' }}
                >
                  {metric.value}
                </dt>
                <dd
                  className="mt-2 text-xs leading-snug"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
};

export default HeroSection;
