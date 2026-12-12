"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const phrases = [
  "Hello, World!",
  "Building something awesome...",
  "Turning ideas into reality.",
  "Curious? Let's explore.",
  "Got an idea? Let's talk.",
  "Always up for a good challenge.",
];

export function TypingGreeting() {
  const [text, setText] = useState(phrases[0]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;
    let timeoutId: ReturnType<typeof setTimeout>;

    function tick() {
      const phrase = phrases[phraseIndex];

      if (deleting) {
        characterIndex -= 1;
        setText(phrase.slice(0, characterIndex));

        if (characterIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timeoutId = setTimeout(tick, 350);
        } else {
          timeoutId = setTimeout(tick, 45);
        }
        return;
      }

      characterIndex += 1;
      setText(phrase.slice(0, characterIndex));

      if (characterIndex === phrase.length) {
        deleting = true;
        timeoutId = setTimeout(tick, 1200);
      } else {
        timeoutId = setTimeout(tick, 90);
      }
    }

    timeoutId = setTimeout(tick, 1200);
    return () => clearTimeout(timeoutId);
  }, [reduceMotion]);

  return (
    <p className="mb-5 font-mono text-xs tracking-[0.22em] text-accent">
      <span aria-hidden="true">
        &gt; {text}
        <span className="animate-blink motion-reduce:animate-none">_</span>
      </span>
      <span className="sr-only">Hello, World!</span>
    </p>
  );
}
