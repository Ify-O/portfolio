import { useEffect, useState } from "react";

const TYPE_SPEED = 65; // ms per letter typed
const DELETE_SPEED = 30; // ms per letter removed
const HOLD_TIME = 1900; // ms a full phrase stays on screen
const GAP_TIME = 350; // ms pause before the next phrase starts

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Types a phrase, holds it, deletes it, then types the next one.
 * Screen readers get the full list once (in `srText`), not the animation.
 * Visitors can pause it; it starts paused if they prefer reduced motion.
 */
export default function TypedHeadline({ lead, phrases, srText }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  // Start with the first phrase already shown, so the headline appears at
  // once (faster first paint), then the typing loop takes over.
  const [text, setText] = useState(phrases[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const fullPhrase = phrases[phraseIndex];
    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    if (!isDeleting && text === fullPhrase) {
      delay = HOLD_TIME;
    } else if (isDeleting && text === "") {
      delay = GAP_TIME;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === fullPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      } else if (isDeleting) {
        setText(fullPhrase.slice(0, text.length - 1));
      } else {
        setText(fullPhrase.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, isPaused, phraseIndex, phrases]);

  const togglePause = () => {
    if (!isPaused) {
      // Pausing: show the whole current phrase so nothing is cut off.
      setText(phrases[phraseIndex]);
      setIsDeleting(false);
    }

    setIsPaused((paused) => !paused);
  };

  return (
    <>
      <h2 className="hero-headline">
        <span className="sr-only">{srText}</span>

        <span aria-hidden="true">
          <span className="typed-lead">{lead} </span>
          <span className="typed-text">{text}</span>
          <span className="typed-caret"></span>
        </span>
      </h2>

      <button
        type="button"
        className="typed-toggle"
        onClick={togglePause}
        aria-label={
          isPaused ? "Play the headline animation" : "Pause the headline animation"
        }
      >
        <span aria-hidden="true">{isPaused ? "▶" : "❚❚"}</span>
        {isPaused ? "Play" : "Pause"}
      </button>
    </>
  );
}
