import { useState } from "react";

/* §3e — sentence frames as persistent chips above the input.
   At A1 the frames are scaffolding and must survive the whole
   conversation; an adult who has stopped needing them may clear the
   row. Dismissal is SESSION-ONLY — scaffolding decisions belong to
   the syllabus, not to one impatient afternoon. */
export function FrameChips({ frames, onInsert }) {
  const [dismissed, setDismissed] = useState(false);
  if (!frames || !frames.length || dismissed) return null;
  return (
    <div className="frame-chips">
      <div className="frame-chips-row">
        {frames.map((f, i) => (
          <button key={i} className="frame-chip" onClick={() => onInsert(f.frame || f)}>{f.frame || f}</button>
        ))}
      </div>
      <button className="frame-chips-x" onClick={() => setDismissed(true)} aria-label="Hide the sentence frames">&times;</button>
    </div>
  );
}
