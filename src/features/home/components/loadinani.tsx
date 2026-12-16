'use client';

import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import { Nunito } from 'next/font/google';
import styles from './loading.module.css';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['800'],
  display: 'swap',
});

export default function Loading() {
  const stageRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const badgeSlotRef = useRef<HTMLSpanElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const lockup = lockupRef.current;
    const badgeSlot = badgeSlotRef.current;
    const cube = cubeRef.current;

    if (!stage || !lockup || !badgeSlot || !cube) return;

    const updateTarget = () => {
      const lockupWidth = lockup.offsetWidth;
      const lockupHeight = lockup.offsetHeight;
      const badgeCenterX = badgeSlot.offsetLeft + badgeSlot.offsetWidth / 2;
      const badgeCenterY = badgeSlot.offsetTop + badgeSlot.offsetHeight / 2;

      const targetX = badgeCenterX - lockupWidth / 2;
      const targetY = badgeCenterY - lockupHeight / 2;
      const targetScale = badgeSlot.offsetWidth / cube.offsetWidth;

      stage.style.setProperty('--target-x', `${targetX}px`);
      stage.style.setProperty('--target-y', `${targetY}px`);
      stage.style.setProperty('--target-scale', `${targetScale}`);
    };

    updateTarget();

    const observer = new ResizeObserver(updateTarget);
    observer.observe(lockup);
    document.fonts?.ready.then(updateTarget);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={styles.overlay}
      role="status"
      aria-live="polite"
      aria-label="Loading content"
    >
      <div
        ref={stageRef}
        className={styles.stage}
        style={
          {
            '--target-x': '-170px',
            '--target-y': '0px',
            '--target-scale': '0.16',
          } as CSSProperties
        }
      >
        {/* Speed lines trailing behind the character as it slides in */}
        <div className={styles.speedLines} aria-hidden="true">
          <span className={styles.speedLineTop} />
          <span className={styles.speedLineBottom} />
        </div>

        {/* Wordmark lockup */}
        <div ref={lockupRef} className={styles.lockup} aria-hidden="true">
          {/* Invisible spacer that defines the exact final position of the #ffc933 dot */}
          <span ref={badgeSlotRef} className={styles.badgeSlot} />
          <span className={`${styles.wordmark} ${nunito.className}`}>
            ola_the_saxophonist
          </span>
        </div>

        {/* White character that shrinks and turns into the #ffc933 dot */}
        <div ref={cubeRef} className={styles.tofuCube} aria-hidden="true">
          <svg className={styles.face} viewBox="0 0 110 110" fill="none">
            {/* Sleepy / relaxed eyes */}
            <g className={styles.sleepyEyes}>
              <path
                d="M 28 49 Q 35 53 42 49"
                stroke="#000000"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M 68 49 Q 75 53 82 49"
                stroke="#000000"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </g>

            {/* Wide cute eyes with catchlights */}
            <g className={styles.wideEyes}>
              <circle cx="35" cy="49" r="5.8" fill="#000000" />
              <circle cx="33" cy="46.8" r="1.8" fill="#FFFFFF" />
              <circle cx="75" cy="49" r="5.8" fill="#000000" />
              <circle cx="73" cy="46.8" r="1.8" fill="#FFFFFF" />
            </g>

            {/* Smile */}
            <path
              d="M 46 61 Q 55 69 64 61"
              stroke="#000000"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <span className={styles.srOnly}>Loading...</span>
    </div>
  );
}