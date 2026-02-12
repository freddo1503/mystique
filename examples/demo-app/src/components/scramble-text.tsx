'use client';

import { useEffect, useState, useRef, useCallback } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Delay in milliseconds before animation starts */
  delayMs?: number;
  /** Duration of the scramble animation in milliseconds */
  duration?: number;
}

interface ScrambleTextOnHoverProps {
  text: string;
  className?: string;
  /** Duration of the scramble animation in milliseconds */
  duration?: number;
  /** Element type to render */
  as?: 'span' | 'div';
}

const GLYPHS = '!@#$%^&*()_+-=<>?/\\[]{}|~01';

/** Build lock order from center outward — symmetric pairs per step */
function centerOutOrder(length: number): number[] {
  const order: number[] = [];
  let left = Math.ceil(length / 2) - 1;
  let right = Math.floor(length / 2);
  while (left >= 0 || right < length) {
    if (left >= 0) order.push(left);
    if (right < length && right !== left) order.push(right);
    left--;
    right++;
  }
  return order;
}


/** Scramble animation using requestAnimationFrame.
 *  Characters lock one at a time, center-out or edges-in. */
function runScrambleAnimation(
  text: string,
  durationMs: number,
  setDisplayText: (text: string) => void,
  onComplete?: () => void,
): () => void {
  const lockedIndices = new Set<number>();
  const finalChars = text.split('');
  const totalChars = finalChars.length;
  const startTime = performance.now();
  const charsPerStep = 2;
  const totalSteps = Math.ceil(totalChars / charsPerStep);
  const intervalMs = durationMs / totalSteps;
  let rafId: number;
  let lastLockedCount = 0;

  const lockOrder = centerOutOrder(totalChars);

  function tick(now: number) {
    const elapsed = now - startTime;
    const step = Math.min(Math.floor(elapsed / intervalMs) + 1, totalSteps);
    const numLocked = Math.min(step * charsPerStep, totalChars);

    for (let i = lastLockedCount; i < numLocked; i++) {
      lockedIndices.add(lockOrder[i]);
    }
    lastLockedCount = numLocked;

    const newDisplay = finalChars
      .map((char, i) => {
        if (lockedIndices.has(i)) return char;
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      })
      .join('');

    setDisplayText(newDisplay);

    if (numLocked < totalChars) {
      rafId = requestAnimationFrame(tick);
    } else {
      setDisplayText(text);
      onComplete?.();
    }
  }

  rafId = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(rafId);
}

/**
 * Scramble text animation — animates on mount.
 * Characters cycle through random glyphs, locking center-out or edges-in.
 */
export function ScrambleText({
  text,
  className,
  delayMs = 0,
  duration = 3000,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const isAnimating = useRef(false);
  const cancelRef = useRef<(() => void) | null>(null);

  // Animate on mount
  useEffect(() => {
    if (!text) return;

    const scrambledStart = text
      .split('')
      .map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
      .join('');
    setDisplayText(scrambledStart);
    isAnimating.current = true;

    const timeout = setTimeout(() => {
      cancelRef.current = runScrambleAnimation(text, duration, setDisplayText, () => {
        isAnimating.current = false;
      });
    }, delayMs);

    return () => {
      clearTimeout(timeout);
      cancelRef.current?.();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Re-trigger on hover
  const handleMouseEnter = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    cancelRef.current?.();

    const scrambledStart = text
      .split('')
      .map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
      .join('');
    setDisplayText(scrambledStart);

    cancelRef.current = runScrambleAnimation(text, duration, setDisplayText, () => {
      isAnimating.current = false;
    });
  }, [text, duration]);

  useEffect(() => {
    return () => {
      cancelRef.current?.();
    };
  }, []);

  return (
    <span className={className} onMouseEnter={handleMouseEnter} aria-label={text}>
      {displayText || text}
    </span>
  );
}

/**
 * Scramble text animation — animates on hover.
 */
export function ScrambleTextOnHover({
  text,
  className,
  duration = 1200,
  as: Component = 'span',
}: ScrambleTextOnHoverProps) {
  const [displayText, setDisplayText] = useState(text);
  const isAnimating = useRef(false);
  const cancelRef = useRef<(() => void) | null>(null);

  const handleMouseEnter = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    if (cancelRef.current) cancelRef.current();

    const scrambledStart = text
      .split('')
      .map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
      .join('');
    setDisplayText(scrambledStart);

    cancelRef.current = runScrambleAnimation(text, duration, setDisplayText, () => {
      isAnimating.current = false;
    });
  }, [text, duration]);

  useEffect(() => {
    if (!isAnimating.current) {
      setDisplayText(text);
    }
  }, [text]);

  useEffect(() => {
    return () => {
      cancelRef.current?.();
    };
  }, []);

  return (
    <Component className={className} onMouseEnter={handleMouseEnter} aria-label={text}>
      {displayText}
    </Component>
  );
}
