# CHANGELOG_COPILOT_WEEK

## 20 November 2026

### Baseline
- Branch: defect-fixes
- Starting commit: e6a79c71bc4c1c38fbee048c186a335305e944d3
- pre-split: e6a79c71bc4c1c38fbee048c186a335305e944d3
- Working tree was clean before this changelog was created.

### F-001 — pronunciationBlock cannot access learner L1
- Status: CONFIRMED, owner-approved for repair.
- Evidence: pronunciationBlock accepts only lvl but interpolates l1 twice. The only relevant l1 declaration found is inside the lesson-planning scope and is therefore inaccessible to pronunciationBlock.
- Impact: generated lesson planning can throw ReferenceError when pronunciationBlock evaluates for a supported level.
- Approved repair: pass the existing lesson-planning l1 value into pronunciationBlock. Do not change prompt wording.
- Verification: pending implementation.
- Commit: pending.
