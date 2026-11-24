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
