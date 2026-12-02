"use client";

import { useEffect, useState } from "react";

const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/";
const ETHIOPIC = "ሀለሐመሠረሰሸቀበተቸኀነኘአከኸወዐዘዠየደጀገጠጨጰጸፀፈፐ";

/** Cycles through words with a terminal-style "decode" effect. */
export default function ScrambleText({
  words,
  interval = 2800,
  className = "",
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pool = /[ሀ-፿]/.test(words.join("")) ? ETHIOPIC : LATIN;
    let index = 0;
    let raf = 0;

    const decode = () => {
      index = (index + 1) % words.length;
      const target = words[index];
      const total = 26;
      let frame = 0;
      const step = () => {
        frame++;
        const solved = Math.floor((frame / total) * target.length);
        let out = "";
        for (let k = 0; k < target.length; k++) {
          out += k < solved || target[k] === " " ? target[k] : pool[Math.floor(Math.random() * pool.length)];
        }
        setText(out);
        if (frame < total) raf = requestAnimationFrame(step);
        else setText(target);
      };
      raf = requestAnimationFrame(step);
    };

    const timer = setInterval(decode, interval);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(raf);
    };
  }, [words, interval]);

  return (
    <span className={className} aria-live="off">
      {text}
    </span>
  );
}
