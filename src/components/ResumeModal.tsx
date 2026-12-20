import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  RESUME_PDF_URL,
  SHOWCASE_ITEMS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [view, setView] = useState<'summary' | 'pdf'>('summary');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const techSkills = SKILL_GROUPS.filter((g) => g.category === 'technical');
  const certifications = SKILL_GROUPS.filter((g) => g.category === 'certifications');
  const rakshak = SHOWCASE_ITEMS[0];
  const tata = EXPERIENCE[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#1C1816]/15 bg-[#FAF8F4] text-[#1C1816] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1816]/12 px-6 py-4 md:px-8">
          <div>
            <h3 id="resume-modal-title" className="font-display text-xl font-medium md:text-2xl">
              {PROFILE.fullName} — Resume
            </h3>
            <p className="text-xs text-[#5C534C]">{PROFILE.tagline}</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_PDF_URL}
              download="Likitha_Durgam_Resume.pdf"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#1C1816] px-4 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-[#BA5525] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1C1816]/15 text-[#1C1816] transition-colors hover:bg-[#1C1816]/5 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* View switcher */}
        <div className="flex items-center gap-6 border-b border-[#1C1816]/10 px-6 md:px-8">
          <button
            type="button"
            onClick={() => setView('summary')}
            className={`-mb-px min-h-[42px] border-b-2 text-sm font-medium transition-colors cursor-pointer ${
              view === 'summary'
                ? 'border-[#BA5525] text-[#1C1816]'
                : 'border-transparent text-[#5C534C] hover:text-[#1C1816]'
            }`}
          >
            Formatted View
          </button>
          <button
            type="button"
            onClick={() => setView('pdf')}
            className={`-mb-px min-h-[42px] border-b-2 text-sm font-medium transition-colors cursor-pointer ${
              view === 'pdf'
                ? 'border-[#BA5525] text-[#1C1816]'
                : 'border-transparent text-[#5C534C] hover:text-[#1C1816]'
            }`}
          >
            Original PDF Preview
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#FAF8F4]">
          {view === 'summary' ? (
            <div className="space-y-8 p-6 md:p-8">
              <div className="border-b border-[#1C1816]/12 pb-5">
                <p className="text-sm font-medium text-[#1C1816]">
                  {PROFILE.phone} · {PROFILE.email}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#BA5525] hover:underline"
                  >
                    {PROFILE.linkedinLabel}
                  </a>
                  <span className="text-[#5C534C]" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#BA5525] hover:underline"
                  >
                    {PROFILE.githubLabel}
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#BA5525]">
                  Technical Skills
                </h4>
                <div className="mt-3 divide-y divide-[#1C1816]/10">
                  {techSkills.map((s) => (
                    <div
                      key={s.id}
                      className="grid grid-cols-1 gap-1 py-2.5 text-sm sm:grid-cols-12"
                    >
                      <span className="font-medium text-[#1C1816] sm:col-span-4">{s.label}</span>
                      <span className="text-[#463F3A] sm:col-span-8">{s.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#BA5525]">Project</h4>
                <div className="mt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-lg font-medium text-[#1C1816]">
                      {rakshak.title} — {rakshak.subtitle}
                    </p>
                    {rakshak.repoUrl && (
                      <a
                        href={rakshak.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#BA5525] hover:underline"
                      >
                        {rakshak.repoLabel ?? 'View on GitHub'}
                      </a>
                    )}
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#463F3A]">
                    {rakshak.details.map((d, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#BA5525]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#BA5525]">
                  Industrial Training
                </h4>
                <div className="mt-2">
                  <p className="font-display text-lg font-medium text-[#1C1816]">{tata.role}</p>
                  <p className="text-sm text-[#5C534C]">
                    {tata.organization} · {tata.location} · {tata.duration}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#463F3A]">
                    {tata.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#BA5525]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#1C1816]/12 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#BA5525]">Education</h4>
                  <ul className="mt-2 space-y-3 text-sm">
                    {EDUCATION.map((e) => (
                      <li key={e.degree}>
                        <p className="font-medium text-[#1C1816]">{e.degree}</p>
                        <p className="text-xs text-[#5C534C]">
                          {e.institution} · {e.status}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#BA5525]">
                    Certifications
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm text-[#463F3A]">
                    {certifications.map((c) => (
                      <li key={c.id} className="font-medium text-[#1C1816]">
                        {c.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-[68vh] w-full bg-[#E6DFD3]">
              <iframe
                src={RESUME_PDF_URL}
                title="Likitha Durgam Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
