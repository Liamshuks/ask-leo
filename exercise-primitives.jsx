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
