import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/scroll';

const HERO_VIDEOS = [
  '/videos/ne-green-hills.mp4',
  '/videos/Video2.mp4',
  '/videos/video3.mp4',
  '/videos/video4.mp4',
] as const;

const HOLD_DURATION_MS = 6500;
const CROSSFADE_SECONDS = 1.25;

interface HeroVideoLoopProps {
  paused: boolean;
}

/**
 * Desktop-only dual-buffer hero background video loop.
 * Holds each clip equally for 6.5s and crossfades cleanly over 1.25s via GSAP autoAlpha.
 */
export function HeroVideoLoop({ paused }: HeroVideoLoopProps) {
  const slotARef = useRef<HTMLVideoElement | null>(null);
  const slotBRef = useRef<HTMLVideoElement | null>(null);
  const activeSlotRef = useRef<0 | 1>(0);
  const activeIdxRef = useRef<number>(0);
  const queuedIdxRef = useRef<number>(1);
  const failedSrcsRef = useRef<Set<string>>(new Set());
  const isTransitioningRef = useRef<boolean>(false);

  const findNextAvailableIdx = (fromIdx: number, excludeIdx: number): number | null => {
    for (let offset = 1; offset <= HERO_VIDEOS.length; offset++) {
      const candidate = (fromIdx + offset) % HERO_VIDEOS.length;
      if (candidate !== excludeIdx && !failedSrcsRef.current.has(HERO_VIDEOS[candidate])) {
        return candidate;
      }
    }
    return null;
  };

  // Initialize slot A and preload slot B only on desktop (>= 768px)
  useEffect(() => {
    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches;
    const slotA = slotARef.current;
    const slotB = slotBRef.current;
    if (!isDesktop || !slotA || !slotB) return;

    activeIdxRef.current = 0;
    queuedIdxRef.current = 1;
    slotA.src = HERO_VIDEOS[0];
    slotB.src = HERO_VIDEOS[1];
    slotA.load();
    slotB.load();

    gsap.set(slotA, { autoAlpha: 1, zIndex: 1 });
    gsap.set(slotB, { autoAlpha: 0, zIndex: 0 });

    if (!paused) {
      slotA.play().catch(() => {});
    }

    return () => {
      gsap.killTweensOf([slotA, slotB]);
      slotA.pause();
      slotB.pause();
    };
    // Initial setup runs once; play/pause state is handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync play/pause and equal-interval crossfade schedule
  useEffect(() => {
    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches;
    const slotA = slotARef.current;
    const slotB = slotBRef.current;
    if (!isDesktop || !slotA || !slotB) return;

    const getActiveVideo = () => (activeSlotRef.current === 0 ? slotA : slotB);
    const getIdleVideo = () => (activeSlotRef.current === 0 ? slotB : slotA);

    if (paused) {
      slotA.pause();
      slotB.pause();
      return;
    }

    getActiveVideo().play().catch(() => {});

    let timeoutId: number | undefined;
    let cancelled = false;

    const scheduleNext = () => {
      timeoutId = window.setTimeout(attemptCrossfade, HOLD_DURATION_MS);
    };

    const runCrossfade = () => {
      if (cancelled || isTransitioningRef.current) return;
      const current = getActiveVideo();
      const next = getIdleVideo();
      const nextIdx = queuedIdxRef.current;

      isTransitioningRef.current = true;
      next.currentTime = 0;
      next.play().catch(() => {});

      gsap.set(next, { zIndex: 2 });
      gsap.set(current, { zIndex: 1 });

      gsap.fromTo(
        next,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: CROSSFADE_SECONDS,
          ease: 'power2.inOut',
          overwrite: true,
          onComplete: () => {
            if (cancelled) return;
            current.pause();
            gsap.set(current, { autoAlpha: 0, zIndex: 0 });
            gsap.set(next, { zIndex: 1 });

            activeSlotRef.current = activeSlotRef.current === 0 ? 1 : 0;
            activeIdxRef.current = nextIdx;

            const upcomingIdx = findNextAvailableIdx(nextIdx, nextIdx);
            if (upcomingIdx !== null) {
              queuedIdxRef.current = upcomingIdx;
              current.src = HERO_VIDEOS[upcomingIdx];
              current.load();
              isTransitioningRef.current = false;
              scheduleNext();
            } else {
              isTransitioningRef.current = false;
            }
          },
        }
      );
    };

    const attemptCrossfade = () => {
      if (cancelled) return;
      const next = getIdleVideo();
      if (next.readyState >= 2) {
        runCrossfade();
        return;
      }

      const cleanupListeners = () => {
        next.removeEventListener('canplay', onCanPlay);
        next.removeEventListener('error', onError);
      };

      const onCanPlay = () => {
        cleanupListeners();
        runCrossfade();
      };

      const onError = () => {
        cleanupListeners();
        if (cancelled) return;
        const failedIdx = queuedIdxRef.current;
        failedSrcsRef.current.add(HERO_VIDEOS[failedIdx]);
        const fallbackIdx = findNextAvailableIdx(failedIdx, activeIdxRef.current);
        if (fallbackIdx !== null) {
          queuedIdxRef.current = fallbackIdx;
          next.src = HERO_VIDEOS[fallbackIdx];
          next.load();
          attemptCrossfade();
        }
      };

      next.addEventListener('canplay', onCanPlay);
      next.addEventListener('error', onError);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      isTransitioningRef.current = false;
      gsap.killTweensOf([slotA, slotB]);
    };
  }, [paused]);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
      <video
        ref={slotARef}
        muted
        loop
        playsInline
        preload="auto"
        className="hero-mountain-media absolute inset-0 h-full w-full object-cover"
      />
      <video
        ref={slotBRef}
        muted
        loop
        playsInline
        preload="auto"
        className="hero-mountain-media absolute inset-0 h-full w-full object-cover opacity-0"
      />
    </div>
  );
}
