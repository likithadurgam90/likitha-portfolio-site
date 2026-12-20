import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCE[0]?.id ?? null);

  return (
    <section
      id="experience"
      className="border-t border-[#1C1816]/8 bg-[#F2EDE5] py-24 text-[#1C1816] md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Education strip */}
        <div className="mb-20 border-b border-[#1C1816]/12 pb-12">
          <p className="text-xs font-medium tracking-wide text-[#BA5525]">Education</p>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="flex flex-col justify-between gap-2">
                <h3 className="font-display text-xl font-medium leading-snug text-[#1C1816] md:text-2xl">
                  {edu.degree}
                </h3>
                <p className="text-sm text-[#463F3A]">
                  <span>{edu.institution}</span>
                  <span className="mx-2 text-[#5C534C]/60" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#5C534C] tabular-nums">{edu.status}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#BA5525]">Industrial Training</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.08] tracking-tight text-[#1C1816] text-balance">
              Where I’ve trained
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C534C]">
            Hands-on corporate exposure complementing academic computer science foundations.
          </p>
        </div>

        {/* Expandable training rows */}
        <div className="mt-12 divide-y divide-[#1C1816]/15 border-y border-[#1C1816]/15">
          {EXPERIENCE.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article key={item.id} className="py-8 md:py-10">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-3">
                    <p className="font-mono text-sm font-medium text-[#5C534C] tabular-nums">
                      {item.duration}
                    </p>
                    <p className="mt-1 text-xs text-[#5C534C]">{item.location}</p>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="font-display text-2xl font-medium text-[#1C1816] md:text-[1.75rem]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#BA5525]">{item.organization}</p>
                    <p className="mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#463F3A]">
                      {item.summary}
                    </p>

                    {isExpanded && (
                      <div className="mt-6 space-y-5">
                        <ul className="space-y-2.5 text-sm leading-[1.65] text-[#463F3A]">
                          {item.highlights.map((bullet, idx) => (
                            <li key={idx} className="flex gap-3">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BA5525]"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs text-[#5C534C]">
                          {item.focusAreas.join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex lg:col-span-2 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#1C1816] transition-colors hover:text-[#BA5525] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
