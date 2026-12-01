/* §2b.0 — the "I don't know" path, turned into teaching.
   Reveals the answer styled exactly as the wrong-moment: the answer
   arrives as a gift, not a penalty. Counts as not-correct, and
   re-queues on the same rule as any other miss. */
export function ShowMeLink({ onShow, shown }) {
  if (shown) return null;
  return (
    <button type="button" className="ex-showme" onClick={onShow}>Show me</button>
  );
}

/* §2c.2 — the wrong-moment, as a component so no call site invents its
   own. The correct answer in the teacher's colour, in the place where
   language lives. Leo's note names the rule. */
export function CorrectAnswerReveal({ answer, note, prefix = "The answer is" }) {
  return (
    <p className="ex-reveal text-leo">
      {prefix} <strong className="ex-answer">{answer}</strong>{note ? "." : ""}
      {note ? <span className="ex-reveal-note"> {note}</span> : null}
    </p>
  );
}

/* §2b.2 — product-wide input ruling, made once.
   An A1 student typing "are" and receiving "Are" or "arena" from their
   phone is being marked wrong by their keyboard. Spread onto EVERY
   exercise input. The two deliberate exceptions (Type 7 "your own
   word", and the name exchange) use EXERCISE_INPUT_PROPS_PROPER_NOUN
   instead, where the keyboard genuinely helps. */
export const EXERCISE_INPUT_PROPS = {
  autoCorrect: "off",
  autoCapitalize: "none",
  spellCheck: false,
  autoComplete: "off",
};
export const EXERCISE_INPUT_PROPS_PROPER_NOUN = {
  autoCorrect: "on",
  autoCapitalize: "words",
  spellCheck: false,
  autoComplete: "off",
};

/* §2c.1 — the correct-moment mark. One mark, product-wide: the drawn
   tick at exercise scale. Same paths and same animations as
   StageComplete's tick, in a 24x24 box. NO NEW KEYFRAMES — it reuses
   scRing/scMark, so reduced motion is already handled by the existing
   .sc-tick-ring/.sc-tick-mark media query. */
export function ExerciseTick({ size = 24 }) {
  return (
    <svg viewBox="0 0 52 52" width={size} height={size} className="ex-tick" aria-hidden="true">
      <circle className="sc-tick-ring" cx="26" cy="26" r="23" fill="none" strokeWidth="2.5" />
      <path className="sc-tick-mark" fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" d="M15 27 l7.5 7.5 L38 19" />
    </svg>
  );
}

/* §2c.1 / §2c.2 — the single feedback seat.
   Correct: the drawn tick, inline-left of Leo's rule-naming note.
   Wrong: NO icon at all. An X is a verdict, and the wrong-moment is a
   teaching moment — the correct answer in green is what marks it, not
   a cross against the student's attempt. */
export function LeoFeedback({ ok, children }) {
  return (
    <p className={(ok ? "ok" : "bad") + " text-leo"} aria-live="polite">
      {ok ? <ExerciseTick size={24} /> : null}
      <span className="lf-text">{children}</span>
    </p>
  );
}
