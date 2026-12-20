import { useState } from 'react';
import { ASSETS, PROFILE, SKILL_GROUPS } from '../data/portfolio';

type SkillTab = 'technical' | 'strengths' | 'certifications';

const TABS: { id: SkillTab; label: string }[] = [
  { id: 'technical', label: 'Technical Skills' },
  { id: 'strengths', label: 'Personal Strengths' },
  { id: 'certifications', label: 'Certifications' },
];

export default function AboutSection() {
  const [portraitError, setPortraitError] = useState(false);
  const [activeTab, setActiveTab] = useState<SkillTab>('technical');

  const visibleGroups = SKILL_GROUPS.filter((g) => g.category === activeTab);

  return (
    <section id="about" className="bg-[#FAF8F4] py-24 text-[#1C1816] md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top split: Portrait + Editorial bio */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {!portraitError ? (
              <div className="overflow-hidden rounded-xl border border-[#1C1816]/10 bg-white">
                <img
                  src={ASSETS.portrait}
                  alt="Portrait of Likitha Durgam"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-xl bg-[#EAE4DA] p-8 text-center">
                <p className="font-display text-3xl text-[#1C1816]">{PROFILE.fullName}</p>
                <p className="mt-2 text-sm text-[#5C534C]">{PROFILE.role}</p>
              </div>
            )}
            <p className="mt-3 text-xs text-[#5C534C]">
              {PROFILE.fullName} · {PROFILE.stage}
            </p>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7 lg:pt-4">
            <p className="text-xs font-medium tracking-wide text-[#BA5525]">About</p>

            <h2 className="font-display mt-4 max-w-2xl text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.12] tracking-tight text-[#1C1816] text-balance">
              I care about the details — from clean <em className="italic text-[#BA5525]">Python</em>{' '}
              logic to thoughtful prompt design.
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-[15px] leading-[1.75] text-[#463F3A] md:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Interactive skills / strengths / certifications ledger */}
            <div className="mt-12 border-t border-[#1C1816]/12 pt-8">
              <div
                role="tablist"
                aria-label="Capabilities overview"
                className="flex flex-wrap items-center gap-6 border-b border-[#1C1816]/10"
              >
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`-mb-px min-h-[44px] border-b-2 pb-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'border-[#BA5525] text-[#1C1816]'
                          : 'border-transparent text-[#5C534C] hover:text-[#1C1816]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 divide-y divide-[#1C1816]/10" role="tabpanel">
                {visibleGroups.map((group) => (
                  <div
                    key={group.id}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <h3 className="text-sm font-semibold text-[#1C1816] sm:col-span-4">
                      {group.label}
                    </h3>
                    <div className="sm:col-span-8">
                      <p className="text-sm font-medium text-[#1C1816]">
                        {group.items.join(' · ')}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#5C534C]">{group.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
