"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Users,
} from "lucide-react";
import { TEAM_MEMBERS } from "@/src/data/team";

const AUTO_SCROLL_SPEED_PX_PER_SEC = 65;

const DOT_WAVE_POINTS = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: 10 }, (__, col) => ({
    key: `${row}-${col}`,
    cx: (col * 18 + Math.sin((row + col) * 0.55) * 4).toFixed(2),
    cy: (row * 18 + Math.cos((col - row) * 0.5) * 6 + 10).toFixed(2),
    r: row % 2 === 0 ? "1.8" : "1.3",
    fillOpacity: Math.max(0.14, 0.55 - row * 0.08 - col * 0.02).toFixed(2),
  }))
).flat();

function DotWaveAccent({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 185 110"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {DOT_WAVE_POINTS.map((dot) => (
        <circle
          key={dot.key}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill="#569B00"
          fillOpacity={dot.fillOpacity}
        />
      ))}
    </svg>
  );
}

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function MeetOurTeamSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const stepWidthRef = useRef(0);
  const isPausedRef = useRef(false);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startOffset: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startOffset: 0,
    moved: false,
  });
  const didDragRef = useRef(false);
  const wheelTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const duplicatedMembers = [...TEAM_MEMBERS, ...TEAM_MEMBERS];

  const applyTransform = useCallback((nextOffset: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(-${nextOffset}px, 0, 0)`;
  }, []);

  const measureTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length <= TEAM_MEMBERS.length) return;
    const firstEl = track.children[0] as HTMLElement;
    const secondEl = track.children[1] as HTMLElement | undefined;
    const cloneStartEl = track.children[TEAM_MEMBERS.length] as HTMLElement;

    const singleSetWidth = cloneStartEl.offsetLeft - firstEl.offsetLeft;
    const stepWidth = secondEl
      ? secondEl.offsetLeft - firstEl.offsetLeft
      : singleSetWidth / TEAM_MEMBERS.length;

    singleSetWidthRef.current = singleSetWidth;
    stepWidthRef.current = stepWidth;

    if (singleSetWidth > 0 && offsetRef.current >= singleSetWidth) {
      offsetRef.current %= singleSetWidth;
      applyTransform(offsetRef.current);
    }
  }, [applyTransform]);

  useEffect(() => {
    measureTrack();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(() => {
      measureTrack();
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [measureTrack]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && singleSetWidthRef.current > 0) {
        let next = offsetRef.current + AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
        if (next >= singleSetWidthRef.current) {
          next -= singleSetWidthRef.current;
        }
        offsetRef.current = next;
        applyTransform(next);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform]);

  const normalizeOffset = useCallback((value: number, loopWidth: number) => {
    if (!loopWidth) return 0;
    const mod = value % loopWidth;
    return mod < 0 ? mod + loopWidth : mod;
  }, []);

  const pauseCarousel = useCallback(() => {
    isPausedRef.current = true;
    setIsPaused(true);
  }, []);

  const resumeCarousel = useCallback(() => {
    isPausedRef.current = false;
    setIsPaused(false);
  }, []);

  const stepBy = useCallback(
    (direction: number) => {
      const loopWidth = singleSetWidthRef.current;
      const step = stepWidthRef.current;
      if (!loopWidth || !step) return;

      const next = normalizeOffset(offsetRef.current + direction * step, loopWidth);
      offsetRef.current = next;
      applyTransform(next);
    },
    [applyTransform, normalizeOffset]
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pauseCarousel();
    didDragRef.current = false;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const deltaX = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(deltaX) > 6) {
      drag.moved = true;
      didDragRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch { }
    }

    if (drag.moved && singleSetWidthRef.current > 0) {
      const next = normalizeOffset(
        drag.startOffset - deltaX,
        singleSetWidthRef.current
      );
      offsetRef.current = next;
      applyTransform(next);
    }
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const wasMoved = drag.moved;
    dragStateRef.current.active = false;
    setIsDragging(false);

    if (wasMoved) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch { }
      setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    }

    if (e.pointerType !== "mouse") {
      resumeCarousel();
    }
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) {
      return;
    }
    if (singleSetWidthRef.current <= 0) return;

    pauseCarousel();
    const next = normalizeOffset(
      offsetRef.current + e.deltaX,
      singleSetWidthRef.current
    );
    offsetRef.current = next;
    applyTransform(next);

    if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
    wheelTimeoutRef.current = setTimeout(() => {
      if (!dragStateRef.current.active) {
        resumeCarousel();
      }
    }, 900);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    }
  };

  useEffect(() => {
    return () => {
      if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
    };
  }, []);

  return (
    <section
      id="team"
      aria-labelledby="meet-our-team-heading"
      className="relative w-full scroll-mt-20 overflow-x-clip border-t border-[var(--brand-border)] bg-white py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle decorative corner dot patterns */}
      <DotWaveAccent className="absolute -right-4 top-4 h-28 w-48 opacity-75 sm:right-2 sm:top-6 sm:h-32 sm:w-56" />
      <DotWaveAccent className="absolute -left-6 bottom-2 h-24 w-44 rotate-180 opacity-65 sm:left-2 sm:bottom-4" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-green)]/25 bg-[var(--brand-green-soft)]/55 px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--brand-navy)] shadow-2xs">
              <Users
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--brand-green)]"
              />
              <span>Our Team</span>
            </div>

            <h2
              id="meet-our-team-heading"
              className="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-[var(--brand-navy)] sm:text-4xl lg:text-[2.75rem]"
            >
              Meet the Team Behind{" "}
              <span className="text-[var(--brand-green)]">Adkoma Digital</span>
            </h2>

            <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-[var(--brand-navy)]/72 sm:text-lg">
              A passionate team of developers, marketers, and strategists
              working together to build and grow digital brands.
            </p>
        </div>

        {/* Carousel Viewport — 4 visible on lg+, 2 on sm/md, 1 on mobile */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Adkoma Digital team members"
          tabIndex={0}
          className="relative mt-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-blue)] sm:mt-12"
          onMouseEnter={pauseCarousel}
          onMouseLeave={resumeCarousel}
          onFocusCapture={pauseCarousel}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              resumeCarousel();
            }
          }}
          onKeyDown={handleKeyDown}
          onWheel={handleWheel}
        >
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={(e) => {
              if (didDragRef.current) {
                e.preventDefault();
                e.stopPropagation();
                didDragRef.current = false;
              }
            }}
            className={`touch-pan-y select-none overflow-hidden py-3 ${isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
          >
            <div
              ref={trackRef}
              className="flex gap-4 will-change-transform sm:gap-5 lg:gap-6"
              aria-live="off"
              data-paused={isPaused ? "true" : "false"}
            >
              {duplicatedMembers.map((member, index) => {
                const isClone = index >= TEAM_MEMBERS.length;

                return (
                  <div
                    key={`${member.id}-${index}`}
                    aria-hidden={isClone || undefined}
                    className="w-full shrink-0 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
                  >
                    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/85 bg-white p-2.5 shadow-[0_18px_45px_-22px_rgba(7,31,58,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300/90 hover:shadow-[0_22px_50px_-20px_rgba(7,31,58,0.22)]">
                      {/* Tall Portrait with Soft White Bottom Fade */}
                      <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-t-[1.3rem] rounded-b-none bg-white">
                        {member.photoSrc ? (
                          <Image
                            src={member.photoSrc}
                            alt={isClone ? "" : `${member.name} — ${member.role}`}
                            width={560}
                            height={610}
                            loading="eager"
                            draggable={false}
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                            className={`h-full w-full object-cover transition-transform duration-500  ${member.photoPosition || "object-top"
                              }`}
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[var(--brand-green-soft)]/70 via-white to-[var(--brand-blue-soft)]/60">
                            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--brand-green)]/30 bg-white text-2xl font-bold tracking-tight text-[var(--brand-navy)] shadow-xs">
                              {getInitials(member.name)}
                            </span>
                          </div>
                        )}

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 -bottom-px h-32 bg-gradient-to-t from-white via-white via-15% to-transparent"
                        />

                        {/* Floating Circular LinkedIn Button on Hover */}
                        <div className="pointer-events-auto absolute bottom-10 left-1/2 z-20 -translate-x-1/2 opacity-95 transition-all duration-300 lg:pointer-events-none lg:translate-y-2 lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:pointer-events-auto lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
                          {member.linkedinUrl ? (
                            <a
                              href={member.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isClone ? -1 : undefined}
                              aria-label={`${member.name} LinkedIn profile`}
                              className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_10px_25px_rgba(7,31,58,0.22)] ring-1 ring-black/5 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-blue)]"
                            >
                              <svg
                                viewBox="0 0 16 16"
                                fill="none"
                                aria-hidden="true"
                                className="h-6 w-6"
                              >
                                <path
                                  fill="#0A66C2"
                                  d="M12.225 12.225h-1.778V9.44c0-.664-.012-1.519-.925-1.519-.926 0-1.068.724-1.068 1.47v2.834H6.676V6.498h1.707v.783h.024c.348-.594.996-.95 1.684-.925 1.802 0 2.135 1.185 2.135 2.728l-.001 3.14zM4.67 5.715a1.037 1.037 0 01-1.032-1.031c0-.566.466-1.032 1.032-1.032.566 0 1.031.466 1.032 1.032 0 .566-.466 1.032-1.032 1.032zm.889 6.51h-1.78V6.498h1.78v5.727zM13.11 2H2.885A.88.88 0 002 2.866v10.268a.88.88 0 00.885.866h10.226a.882.882 0 00.889-.866V2.865a.88.88 0 00-.889-.864z"
                                />
                              </svg>
                            </a>
                          ) : (
                            <Link
                              href="/contact"
                              tabIndex={isClone ? -1 : undefined}
                              aria-label={`Connect with ${member.name} at Adkoma Digital`}
                              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--brand-green)] shadow-[0_10px_25px_rgba(7,31,58,0.22)] ring-1 ring-black/5 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-blue)]"
                            >
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-5 w-5"
                              />
                            </Link>
                          )}
                        </div>
                      </div>

                      {/* Centered Name & Designation */}
                      <div className="relative z-10 -mt-6 flex flex-1 flex-col items-center justify-center px-3.5 pb-4 text-center">
                        <h3 className="text-[1.35rem] font-bold leading-snug tracking-tight text-[var(--brand-navy)] transition-colors duration-300 group-hover:text-[var(--brand-green)]">
                          {member.name}
                        </h3>
                        <p className="mt-0.5 text-base font-normal text-[var(--brand-navy)]/68 lg:text-[0.98rem]">
                          {member.role}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex justify-center sm:mt-10">
            <a
              href="https://wa.me/919386936652"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 w-full max-w-[300px] items-center justify-between gap-3 rounded-full bg-gradient-to-r from-[#128C7E] via-[#19b85b] to-[#25D366] px-5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,211,102,0.28)] ring-1 ring-white/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(37,211,102,0.38)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/35"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/25">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Let's Connect</span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
