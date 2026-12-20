import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ASSETS, PROFILE } from '../data/portfolio';

type AvatarFrame = 'idle' | 'open' | 'mid' | 'blink';

const INTRO_SEGMENTS = [
  {
    text: 'Hi, I’m Likitha Durgam,',
    durationMs: 2200,
  },
  {
    text: 'an aspiring software developer and Computer Science student.',
    durationMs: 3600,
  },
  {
    text: 'I’m passionate about Python, problem-solving, and building meaningful applications.',
    durationMs: 4600,
  },
  {
    text: 'Welcome to my portfolio. Let’s explore my journey!',
    durationMs: 3200,
  },
];

// Natural speech syllable rhythm for lip-sync animation
const MOUTH_CYCLE: Exclude<AvatarFrame, 'blink'>[] = [
  'open',
  'mid',
  'open',
  'idle',
  'open',
  'mid',
  'idle',
  'open',
  'open',
  'mid',
  'idle',
];

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [introRunning, setIntroRunning] = useState(true);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [sequenceRunId, setSequenceRunId] = useState(0);
  const [mouthFrame, setMouthFrame] = useState<Exclude<AvatarFrame, 'blink'>>('idle');
  const [isBlinking, setIsBlinking] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const hasSpokenOnceRef = useRef(false);
  const mutedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Preload all avatar frames immediately for zero-flicker lip sync
  useEffect(() => {
    [ASSETS.heroStudio, ASSETS.heroTalkOpen, ASSETS.heroTalkMid, ASSETS.heroBlink].forEach(
      (src) => {
        const img = new Image();
        img.src = src;
      },
    );
  }, []);

  const clearSegmentTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runCaptionSequence = useCallback(() => {
    clearSegmentTimers();
    setIntroRunning(true);
    setSegmentIndex(0);
    setSequenceRunId((n) => n + 1);

    let elapsed = 0;
    INTRO_SEGMENTS.forEach((_, idx) => {
      if (idx === 0) return;
      elapsed += INTRO_SEGMENTS[idx - 1].durationMs;
      const timerId = window.setTimeout(() => {
        setSegmentIndex(idx);
      }, elapsed);
      timersRef.current.push(timerId);
    });

    const totalMs = INTRO_SEGMENTS.reduce((sum, seg) => sum + seg.durationMs, 0);
    const doneTimer = window.setTimeout(() => {
      setIntroRunning(false);
    }, totalMs);
    timersRef.current.push(doneTimer);
  }, [clearSegmentTimers]);

  const speakDirectIntro = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;

    try {
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(PROFILE.voiceIntro);
      utterance.rate = 0.96;
      utterance.pitch = 1.04;

      const voices = synth.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('en-IN')) ||
        voices.find(
          (v) => v.lang.startsWith('en') && /female|samantha|aria|zira|heera/i.test(v.name),
        ) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onstart = () => {
        hasSpokenOnceRef.current = true;
        setSpeaking(true);
        runCaptionSequence();
      };
      utterance.onboundary = () => {
        if (!prefersReducedMotion) {
          setMouthFrame((prev) => (prev === 'open' ? 'mid' : 'open'));
        }
      };
      utterance.onend = () => {
        setSpeaking(false);
        setIntroRunning(false);
        setMouthFrame('idle');
        setSegmentIndex(INTRO_SEGMENTS.length - 1);
      };
      utterance.onerror = () => {
        setSpeaking(false);
      };

      synth.speak(utterance);
    } catch {
      setSpeaking(false);
    }
  }, [prefersReducedMotion, runCaptionSequence]);

  useEffect(() => {
    const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    setCanSpeak(supported);
    runCaptionSequence();

    if (!supported) {
      return () => clearSegmentTimers();
    }

    const synth = window.speechSynthesis;

    // Attempt automatic spoken intro immediately on load
    const bootTimer = window.setTimeout(() => {
      if (!mutedRef.current && !hasSpokenOnceRef.current) {
        speakDirectIntro();
      }
    }, 280);

    // Retry once voices finish loading lazily
    const handleVoicesChanged = () => {
      if (!mutedRef.current && !hasSpokenOnceRef.current) {
        speakDirectIntro();
      }
    };
    synth.addEventListener?.('voiceschanged', handleVoicesChanged);

    // Fallback unlock: if browser autoplay policy holds sound initially, start seamlessly on first touch/click
    const unlockOnGesture = () => {
      if (!mutedRef.current && !hasSpokenOnceRef.current && !synth.speaking) {
        speakDirectIntro();
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });

    return () => {
      window.clearTimeout(bootTimer);
      clearSegmentTimers();
      synth.removeEventListener?.('voiceschanged', handleVoicesChanged);
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      synth.cancel();
    };
  }, [clearSegmentTimers, runCaptionSequence, speakDirectIntro]);

  // Continuous natural lip-sync animation while intro or speech is active
  const isAnimating = introRunning || speaking;

  useEffect(() => {
    if (!isAnimating || prefersReducedMotion) {
      setMouthFrame('idle');
      return;
    }

    let step = 0;
    let active = true;
    let timerId = 0;

    const tick = () => {
      if (!active) return;
      setMouthFrame(MOUTH_CYCLE[step % MOUTH_CYCLE.length]);
      step += 1;
      // Slightly organic syllable timing between 120ms and 220ms
      const nextDelay = 125 + ((step * 37) % 95);
      timerId = window.setTimeout(tick, nextDelay);
    };

    timerId = window.setTimeout(tick, 120);
    return () => {
      active = false;
      window.clearTimeout(timerId);
    };
  }, [isAnimating, prefersReducedMotion]);

  // Natural periodic eye blinking (works both while speaking and when smiling idle)
  useEffect(() => {
    if (prefersReducedMotion) return;
    let active = true;
    let blinkTimer = 0;
    let reopenTimer = 0;

    const scheduleBlink = () => {
      const delay = 3100 + Math.random() * 2400;
      blinkTimer = window.setTimeout(() => {
        if (!active) return;
        setIsBlinking(true);
        reopenTimer = window.setTimeout(() => {
          if (!active) return;
          setIsBlinking(false);
          scheduleBlink();
        }, 150);
      }, delay);
    };

    scheduleBlink();
    return () => {
      active = false;
      window.clearTimeout(blinkTimer);
      window.clearTimeout(reopenTimer);
    };
  }, [prefersReducedMotion]);

  const handleReplayOrMute = () => {
    if (!canSpeak) {
      runCaptionSequence();
      return;
    }

    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      mutedRef.current = true;
      return;
    }

    mutedRef.current = false;
    hasSpokenOnceRef.current = false;
    runCaptionSequence();
    speakDirectIntro();
  };

  const activeSegment = INTRO_SEGMENTS[segmentIndex] ?? INTRO_SEGMENTS[0];
  const activeWords = activeSegment.text.split(' ');
  const activeAvatarFrame: AvatarFrame = isBlinking ? 'blink' : mouthFrame;

  return (
    <section
      id="top"
      className="hero-canvas relative flex min-h-[100svh] flex-col justify-between overflow-hidden text-[#FAF8F4]"
    >
      {/* Main hero split */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pt-24 pb-8 lg:px-10 lg:pt-28 lg:pb-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Automatic animated intro + display headline */}
          <div className="relative z-10 flex flex-col items-start lg:col-span-6">
            <p
              className="hero-enter mb-4 text-sm font-medium tracking-wide text-[#FFE9D6]"
              style={{ animationDelay: '0.04s' }}
            >
              {PROFILE.role}
            </p>

            <h1
              className="hero-enter font-display text-[clamp(3.4rem,7.6vw,6.5rem)] font-medium leading-[0.94] tracking-tight text-[#FAF8F4]"
              style={{ animationDelay: '0.1s' }}
            >
              {PROFILE.firstName}
            </h1>

            <p
              className="hero-enter font-display mt-5 max-w-xl text-[clamp(1.75rem,3.1vw,2.65rem)] font-normal leading-[1.15] tracking-tight text-[#FAF8F4] text-balance"
              style={{ animationDelay: '0.18s' }}
            >
              Building <em className="italic font-normal text-[#FFE6D1]">reliable</em> software and
              the workflows that power them.
            </p>

            {/* Automatic word-by-word animated intro transcript synced with talking character */}
            <div
              className="hero-enter mt-7 w-full max-w-xl border-t border-[#FAF8F4]/25 pt-5"
              style={{ animationDelay: '0.26s' }}
              aria-live="polite"
            >
              <div className="flex min-h-[3.5rem] items-start gap-3">
                <span
                  className="mt-1.5 inline-flex h-4 shrink-0 items-end gap-[2.5px]"
                  aria-hidden="true"
                >
                  {[0, 0.16, 0.32, 0.48].map((delay, i) => (
                    <span
                      key={i}
                      className={`w-[2px] rounded-full bg-[#FFE6D1] transition-opacity duration-200 ${
                        isAnimating ? 'voice-bar h-4 opacity-95' : 'h-2 opacity-40'
                      }`}
                      style={isAnimating ? { animationDelay: `${delay}s` } : undefined}
                    />
                  ))}
                </span>

                <p
                  key={`${sequenceRunId}-${segmentIndex}`}
                  className="phrase-reveal text-[15px] leading-[1.6] text-[#FFF4EA] md:text-[17px]"
                >
                  {activeWords.map((word, idx) => (
                    <span
                      key={`${idx}-${word}`}
                      className="word-reveal mr-[0.3em]"
                      style={{ animationDelay: `${Math.min(idx * 0.055, 0.65)}s` }}
                    >
                      {word}
                    </span>
                  ))}
                </p>
              </div>

              {/* Progress rail across all 4 intro phrases */}
              <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden="true">
                {INTRO_SEGMENTS.map((seg, idx) => {
                  const isPast = idx < segmentIndex || (!introRunning && !speaking);
                  const isCurrent = idx === segmentIndex && isAnimating;
                  return (
                    <div
                      key={seg.text}
                      className="h-[2px] w-full overflow-hidden rounded-full bg-[#FAF8F4]/20"
                    >
                      {isPast ? (
                        <div className="h-full w-full bg-[#FFE6D1]" />
                      ) : isCurrent ? (
                        <div
                          key={`${sequenceRunId}-bar-${idx}`}
                          className="caption-progress h-full w-full bg-[#FFE6D1]"
                          style={{ animationDuration: `${seg.durationMs}ms` }}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean primary action row */}
            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-6"
              style={{ animationDelay: '0.34s' }}
            >
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#FAF8F4] px-6 py-2.5 text-sm font-medium text-[#1C1816] transition-transform duration-150 hover:bg-[#F2EDE5] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center border-b border-[#FAF8F4]/45 pb-0.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:border-[#FAF8F4] whitespace-nowrap shrink-0"
              >
                About Me
              </a>
            </div>
          </div>

          {/* Right column: Talking, blinking pixel-locked 3D developer desk character */}
          <div
            className="hero-enter relative flex items-center justify-center lg:col-span-6 lg:justify-end"
            style={{ animationDelay: '0.16s' }}
          >
            {!imageError ? (
              <div className="hero-presenter relative w-full max-w-[680px]">
                {/* Base idle frame */}
                <img
                  src={ASSETS.heroStudio}
                  alt="Animated 3D character of Likitha Durgam speaking beside a wooden desk with dual monitors"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="hero-figure-mask mx-auto block h-auto w-full object-contain select-none"
                />

                {/* Pixel-locked talking & blinking overlay frames */}
                <img
                  src={ASSETS.heroTalkOpen}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`hero-figure-mask pointer-events-none absolute inset-0 h-full w-full object-contain select-none transition-opacity duration-75 ${
                    activeAvatarFrame === 'open' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <img
                  src={ASSETS.heroTalkMid}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`hero-figure-mask pointer-events-none absolute inset-0 h-full w-full object-contain select-none transition-opacity duration-75 ${
                    activeAvatarFrame === 'mid' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <img
                  src={ASSETS.heroBlink}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`hero-figure-mask pointer-events-none absolute inset-0 h-full w-full object-contain select-none transition-opacity duration-75 ${
                    activeAvatarFrame === 'blink' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full max-w-[540px] flex-col items-center justify-center rounded-xl border border-[#FAF8F4]/20 bg-[#9D431A]/40 p-10 text-center">
                <p className="font-display text-4xl text-[#FAF8F4]">{PROFILE.fullName}</p>
                <p className="mt-2 text-sm text-[#FAF8F4]/80">{PROFILE.tagline}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom unboxed metadata bar with quiet replay/mute toggle */}
      <div className="mx-auto w-full max-w-7xl px-6 pb-7 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF8F4]/20 pt-5 text-xs tracking-wide text-[#FAF8F4]/90 md:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.availability}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.stage}</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handleReplayOrMute}
              aria-label={speaking ? 'Mute intro audio' : 'Replay intro'}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-[#FAF8F4]/85 transition-colors hover:text-[#FAF8F4] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {speaking ? (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Mute</span>
                </>
              ) : canSpeak ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>Replay intro</span>
                </>
              ) : (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay intro</span>
                </>
              )}
            </button>

            <a
              href="#about"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-[#FAF8F4]/85 transition-colors hover:text-[#FAF8F4] whitespace-nowrap shrink-0"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
