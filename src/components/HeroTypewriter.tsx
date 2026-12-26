"use client";

import { useEffect, useState } from "react";
import styles from "./HeroSection.module.css";

const prefix = "Software Built Around The Way Your ";
const phrases = [
  "Business Operations",
  "Startups & SaaS",
  "E-Commerce & B2B",
  "Service Companies",
  "Global Teams & Brands",
];
const suffix = " Actually Run.";
const timing = { hold: 4200, erase: 20, gap: 160, type: 35 };

export default function HeroTypewriter({ playing }: { playing: boolean }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(phrases[0].length);
  const [erasing, setErasing] = useState(false);
  const phrase = phrases[index];
  const complete = count === phrase.length;

  useEffect(() => {
    if (!playing) return;
    if (complete && !erasing) {
      const hold = window.setTimeout(() => setErasing(true), timing.hold);
      return () => window.clearTimeout(hold);
    }

    if (count === 0 && erasing) {
      const gap = window.setTimeout(() => {
        setIndex((current) => (current + 1) % phrases.length);
        setErasing(false);
      }, timing.gap);
      return () => window.clearTimeout(gap);
    }

    const step = window.setTimeout(() => {
      setCount((current) => current + (erasing ? -1 : 1));
    }, erasing ? timing.erase : timing.type);
    return () => window.clearTimeout(step);
  }, [playing, complete, erasing, count]);

  const visible = playing ? count : phrase.length;
  return (
    <h1
      className="grid text-[length:var(--text-display)] tracking-[var(--tracking-display)] leading-[1.08] font-display font-extrabold text-ink"
      aria-label={prefix + phrase + suffix}
    >
      {/* Reserve the tallest wrapping at each viewport size, including after fonts load. */}
      {phrases.map((text) => (
        <span key={text} aria-hidden="true" className={styles.measure} data-copy={prefix + text + suffix} />
      ))}
      <span aria-hidden="true" className="[grid-area:1/1]">
        {prefix}
        <span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-4">
          {phrase.slice(0, visible)}
        </span>
        {playing && !complete && <span className={styles.cursor} />}
        <span className="invisible select-none">{phrase.slice(visible)}</span>
        {suffix}
        {playing && complete && <span className={styles.cursor} />}
      </span>
    </h1>
  );
}
