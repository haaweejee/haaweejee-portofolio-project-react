import React from 'react';
import { PortfolioContent } from '../data/portfolioData';

interface EditorialFooterProps {
  content: PortfolioContent;
}

const EditorialFooter: React.FC<EditorialFooterProps> = ({ content }) => {
  const { profile, labels } = content;

  return (
    <footer
      className="border-t"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              {profile.fullName}
            </p>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              {profile.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-1"
          >
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center text-sm hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              {labels.footer.backToTop}
            </a>
            <a
              href="#experience"
              className="inline-flex min-h-[44px] items-center text-sm hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              {labels.nav.experience}
            </a>
            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center text-sm hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              {labels.nav.work}
            </a>
            <a
              href="#capabilities"
              className="inline-flex min-h-[44px] items-center text-sm hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              {labels.nav.capabilities}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center text-sm hover:underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              {labels.nav.contact}
            </a>
          </nav>
        </div>

        <p
          className="mt-6 border-t pt-5 text-xs leading-relaxed"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          {labels.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
};

export default EditorialFooter;
