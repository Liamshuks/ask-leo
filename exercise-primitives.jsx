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
