import React, { useState } from 'react';
import { PortfolioContent } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  content: PortfolioContent;
}

const ContactSection: React.FC<ContactSectionProps> = ({ content }) => {
  const { profile, labels } = content;
  const [copied, setCopied] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`reveal-ready mx-auto max-w-6xl border-t px-5 py-16 sm:px-8 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
      style={{ borderColor: 'var(--border)' }}
    >
      <div
        className="grid grid-cols-1 gap-8 rounded-sm border p-6 sm:p-10 lg:grid-cols-12 lg:items-end"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="min-w-0 lg:col-span-7">
          <span
            className="font-mono-meta text-xs"
            style={{ color: 'var(--accent)' }}
          >
            {labels.contact.eyebrow}
          </span>
          <h2
            id="contact-heading"
            className="font-serif-display mt-2 text-4xl font-normal leading-tight tracking-tight sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            {labels.contact.heading}
          </h2>
          <p
            className="mt-4 max-w-xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-muted)' }}
          >
            {labels.contact.body}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[46px] items-center justify-center rounded-md px-6 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {labels.contact.emailCta}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[46px] items-center justify-center rounded-md border px-5 text-sm font-semibold transition-colors"
              style={{
                borderColor: 'var(--ink)',
                backgroundColor: 'var(--bg)',
                color: 'var(--ink)',
              }}
            >
              {copied ? labels.contact.emailCopied : labels.contact.copyEmail}
            </button>
          </div>
          <p
            role="status"
            aria-live="polite"
            className="font-mono-meta mt-3 min-h-[1.25rem] text-xs"
            style={{ color: 'var(--accent)' }}
          >
            {copied ? labels.contact.copiedStatus(profile.email) : ''}
          </p>
        </div>

        <div
          className="min-w-0 space-y-2 border-t pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          style={{ borderColor: 'var(--border)' }}
        >
          <p
            className="font-mono-meta text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            {labels.contact.directChannels}
          </p>
          <ul className="divide-y" style={{ borderColor: 'var(--border)' }}>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="flex min-h-[44px] items-center justify-between gap-4 py-2 text-sm font-medium hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <span>Email</span>
                <span
                  className="font-mono-meta text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {profile.email}
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between gap-4 py-2 text-sm font-medium hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <span>WhatsApp</span>
                <span
                  className="font-mono-meta text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {profile.phoneDisplay}
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between gap-4 py-2 text-sm font-medium hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <span>LinkedIn</span>
                <span
                  className="font-mono-meta text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  /in/haaweejee
                </span>
              </a>
            </li>
            <li>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between gap-4 py-2 text-sm font-medium hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <span>GitHub</span>
                <span
                  className="font-mono-meta text-xs"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  github.com/haaweejee
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
