import React, { useState } from "react";
import { X } from "lucide-react";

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
      <button className="frame-chips-x" onClick={() => setDismissed(true)} aria-label="Hide the sentence frames"><X size={20} aria-hidden="true" /></button>
    </div>
  );
}

/* Bug fix (Leo's live walkthrough, 2nd pass): "Review the board" did not
   return the student to their place on close, contrary to §2a.5's
   spec ("closes onto exactly where they were"). Root cause: the sheet's
   fixed-position overlay has no body-scroll lock, which on real phones
   lets the background page's scroll position drift while the sheet is
   open — closing it then drops the student somewhere other than where
   they tapped from. This is the SAME overlay mechanism VocabCardSheet
   uses, so both sheets get the fix; a shared bug in a shared mechanism
   left half-fixed is still the bug.
   The lock captures the exact scroll position on open and explicitly
   restores it on close — a guarantee, not a hope. */
export function useBodyScrollLock(active) {
  const savedY = React.useRef(0);
  React.useEffect(() => {
    if (!active || typeof document === "undefined") return;
    savedY.current = window.scrollY || window.pageYOffset || 0;
    const body = document.body;
    const prevPosition = body.style.position;
    const prevTop = body.style.top;
    const prevWidth = body.style.width;
    body.style.position = "fixed";
    body.style.top = "-" + savedY.current + "px";
    body.style.width = "100%";
    return () => {
      body.style.position = prevPosition;
      body.style.top = prevTop;
      body.style.width = prevWidth;
      window.scrollTo(0, savedY.current);
    };
  }, [active]);
}
