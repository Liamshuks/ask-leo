# CHANGELOG_COPILOT_WEEK

## 20 November 2026

### Baseline
- Branch: defect-fixes
- Starting commit: e6a79c71bc4c1c38fbee048c186a335305e944d3
- pre-split: e6a79c71bc4c1c38fbee048c186a335305e944d3
- Working tree was clean before this changelog was created.

### F-001 - pronunciationBlock cannot access learner L1
- Status: CONFIRMED, owner-approved for repair.
- Evidence: pronunciationBlock accepts only lvl but interpolates l1 twice. The only relevant l1 declaration found is inside the lesson-planning scope and is therefore inaccessible to pronunciationBlock.
- Impact: generated lesson planning can throw ReferenceError when pronunciationBlock evaluates for a supported level.
- Approved repair: pass the existing lesson-planning l1 value into pronunciationBlock. Do not change prompt wording.
- Verification: pending implementation.
- Commit: pending.
F-001 verification status
Code fix commit: 9e098cc — Fix learner L1 scope in pronunciation planning.
Static verification: PASSED.
Deployed-site availability check: PASSED — ask-leo-puce.vercel.app opened successfully. This does not verify commit 9e098cc.
Live AI lesson-generation test: NOT RUN — live AI generation is not currently enabled/available for testing.
Status: FIXED; live-AI runtime verification pending.
#### TODO — when live AI is enabled/paid for
- [ ] Start a generated Leo lesson.
- [ ] Let lesson planning reach blueprint generation.
- [ ] Confirm there is no `ReferenceError: l1 is not defined`.
- [ ] Confirm the lesson blueprint generates successfully.
- [ ] If blueprint QA causes a retry, confirm the retry also completes without an `l1` scope error.
- [ ] Record the actual result in this changelog.
- [ ] Only then change F-001 from `FIXED; live-AI runtime verification pending` to `VERIFIED`.
### F-002 - External users cannot receive sign-up magic links
- Status: CONFIRMED configuration failure; no code change made.
- Environment: deployed site at ask-leo-puce.vercel.app.
- Reproduction: external tester reached Create your account, entered an apparently valid external email address, and received "Something went wrong. Please try again."
- Browser evidence: Supabase POST /auth/v1/otp returned HTTP 500. Console reported "[Auth] magic link failed Error sending confirmation email".
- Supabase Auth log evidence: Resend returned 550 because testing mode only permits email to liamshuker@protonmail.com. Sending to other recipients requires a verified sending domain and a matching from address.
- Control test: owner email liamshuker@protonmail.com logged in successfully.
- Root cause: Resend testing-mode recipient restriction.
- Code defect: NOT ESTABLISHED.
- Configuration change: DEFERRED. Supabase/email/deployment configuration is protected and was not changed.
- Learner impact: external users currently cannot complete magic-link sign-up.
### F-003 - HeardPage references learner level outside its scope
- Status: CONFIRMED; FIXED in working tree; static verification passed; runtime verification not run.
- Evidence: HeardPage used narrationGuidance(level, "vocab"), but level was not a HeardPage parameter, local binding, or module-level binding.
- Root cause: HeardPage did not derive the learner CEFR level from its existing profile prop before passing level to narrationGuidance.
- Repair: added const level = levelFor(profile); inside HeardPage. No AI prompt wording or AI call was changed.
- Learner impact: source analysis establishes that the undefined level reference could prevent the explanation request from being made and lead to the existing error path. Runtime reproduction was not performed.
- Static verification: PASSED - the new level binding exists inside HeardPage; the existing narrationGuidance(level, "vocab") call remains; git diff --check returned no output.
- Change scope: App.jsx only; 1 insertion. No unexpected files were present at the verification checkpoint.
- Runtime verification: NOT RUN. Local dependencies are not installed and no dependency installation was performed.
- Code fix commit: 8c01263 - Fix learner level scope in HeardPage.
- Owner confirmation recorded on 25 November 2026 (no earlier record exists): the owner confirms that approval was given before the F-003 edit was made.

### F-004 - ReviewPage references learner level outside its scope
- Status: CONFIRMED; FIXED in working tree; static verification passed; runtime verification not run.
- Evidence: ReviewPage receives profile but not level. No local or module-level level binding visible to ReviewPage was found, yet the vocabulary-review generation path called narrationGuidance(level, "vocab"). The same prompt already derived the learner CEFR level with levelFor(profile).
- Learner impact: source analysis establishes that generating a new vocabulary review can reach the undefined level reference before askClaude is called, preventing review generation and leading to the existing failure path. Runtime reproduction was not performed.
- Protected-area review: the affected path contains AI prompt text and an AI call, but neither was modified. Owner explicitly approved the one-line scope repair.
- Repair: added const level = levelFor(profile); immediately inside ReviewPage. No prompt wording, AI call, learner-facing wording, persistence, scoring or other logic was changed.
- Static verification: PASSED - direct comparison showed exactly one inserted source line; git diff for App.jsx shows exactly that insertion; git diff --check returned no output.
- Change scope: App.jsx only at the current verification checkpoint. Temporary transfer artefacts were investigated and removed before continuing.
- Runtime verification: NOT RUN.
- Code fix commit: cebcc78 - Fix learner level scope in ReviewPage.

### F-005 - GrammarSection generated-header plumbing
- Written retrospectively on 25 November 2026 from code commit 30b5b76; no contemporaneous F-005 changelog entry existed.
- Status: CONFIRMED; FIXED; runtime verification pending.
- Evidence: GrammarSection received the existing header value but called GrammarSectionGenerated without passing that value. GrammarSectionGenerated used header in its existing rendering path.
- Repair: passed the existing header prop from GrammarSection to GrammarSectionGenerated and added header to the existing GrammarSectionGenerated parameter list.
- Change scope: App.jsx only; 2 insertions and 2 deletions.
- Learner impact: the repair restores the existing grammar-header value to the generated grammar rendering path. No learner-facing wording, grammar content, AI prompt, scoring or persistence behaviour was changed by commit 30b5b76.
- Verification record: the commit diff has been inspected. No F-005-specific runtime verification was recorded, so runtime verification remains pending.
- Code fix commit: 30b5b76 - Fix grammar generated header plumbing.
- Owner confirmation recorded on 25 November 2026 (no earlier record exists): the owner confirms that approval was given before the F-005 edit was made.

### F-006 - MatchQuestionAnswerExercise Show Me dead end
- Status: CONFIRMED; FIXED; static verification passed; runtime verification not run.
- Evidence: after Show Me, the answer was revealed but there was no continuation route.
- Governing principle: every Show Me path must leave a clear continuation route.
- Repair: the Show Me path now renders Next / Finish practice and records the revealed answer as not-correct for the existing re-queue behaviour.
- Change scope: App.jsx only; 2 insertions and 1 deletion.
- Static verification: PASSED - git diff showed only the approved Show Me changes; git diff --check returned no output.
- Runtime verification: NOT RUN.
- Code fix commit: 31aa2a1 - Fix Show Me continuation in match exercise.
- Owner confirmation recorded on 25 November 2026 (no earlier record exists): the owner confirms that approval was given before the F-006 edit was made.

### Split S-001 - FrameChips moved to lesson-shared.jsx
- Status: COMPLETED; mechanical movement only.
- Branch: split-files.
- Code commit: 1093b86 - Split: move FrameChips to lesson-shared.jsx.
- Movement: FrameChips and its governing comment moved from App.jsx to new root module lesson-shared.jsx.
- Mechanical rule: no behaviour, learner wording, prompt, styling or function-body changes. Only required import/export plumbing was added.
- Movement verification: PASSED - original FrameChips governing comment and function matched the moved block after removing only the required `export` keyword; line endings were restored to LF before the final comparison.
- Parser verification: PASSED - @babel/parser successfully parsed App.jsx and lesson-shared.jsx in the AFTER scratch copy.
- Build verification: PASSED in scratch copies.
  - BEFORE: Vite 5.4.21; 1542 modules transformed; production build succeeded; main JS 1099.59 kB / 337.26 kB gzip.
  - AFTER: Vite 5.4.21; 1543 modules transformed; production build succeeded; main JS 1096.53 kB / 336.57 kB gzip.
  - Both builds produced the existing >500 kB chunk-size warning.
  - Different generated bundle hashes were not treated as a failure.
- Circular-import verification: PASSED - App.jsx imports lesson-shared.jsx; lesson-shared.jsx does not import App.jsx and imports only useState from React.
- git diff --check: PASSED.
- Owner smoke test: PASSED - owner tested an authored speaking activity displaying the "My name is ___." sentence-frame chip; the chip inserted the frame into the reply input and the dismiss control worked.
- AI test scope: USE_MOCK_AI was false; no live-AI generation test was required for this mechanical movement.
- Scratch npm install finding: 2 vulnerabilities reported, 1 moderate and 1 high. No npm audit fix was run and package.json was not changed.
- Unexpected issue during verification: initial scratch archive creation with `git archive | tar` failed on Windows; the failed scratch folder was removed. A subsequent file-based scratch setup was used successfully. The real repository was checked and remained limited to the intended split files throughout verification.

### Split S-002 - useBodyScrollLock moved to lesson-shared.jsx
- Status: COMPLETED; mechanical movement only.
- Branch: split-files.
- Code commit: 253c419 - Split: move useBodyScrollLock to lesson-shared.jsx.
- Movement: useBodyScrollLock and its governing comment moved from App.jsx to the existing lesson-shared.jsx module.
- Mechanical rule: no behaviour, learner wording, prompt, styling or function-body changes. Only required import/export plumbing was added.
- Exact movement verification: PASSED - the original and moved 31-line blocks were both 1423 characters and compared identical after removing only the required export keyword.
- Git EOL verification: PASSED - App.jsx and lesson-shared.jsx were both stored as i/lf.
- BEFORE authentication: PASSED - scratch BEFORE App.jsx SHA-256 exactly matched an independent copy from committed HEAD 36df3ef.
- Parser verification: PASSED - @babel/parser successfully parsed App.jsx and lesson-shared.jsx.
- Build verification: PASSED in authenticated scratch copies.
  - BEFORE: Vite 5.4.21; 1543 modules transformed; 1096.53 kB / 336.57 kB gzip; build succeeded.
  - AFTER: Vite 5.4.21; 1543 modules transformed; 1096.53 kB / 336.55 kB gzip; build succeeded.
  - Both builds produced the existing >500 kB chunk-size warning.
- Import verification: PASSED - App.jsx imports lesson-shared.jsx; lesson-shared.jsx imports React and does not import App.jsx.
- Owner smoke test: PASSED on 25 November 2026.
  - Review the board: owner confirmed the page behind remained fixed while open and returned to the same scroll position when closed.
  - Vocabulary card: owner confirmed the page behind remained fixed while open and returned to the same position with normal scrolling restored when closed.
- Scratch npm finding remained 1 moderate and 1 high vulnerability. No npm audit fix was run and package.json was not changed.

### Split S-003 - ShowMeLink moved to exercise-primitives.jsx
- Status: COMPLETED; mechanical movement only.
- Branch: split-files.
- Code commit: 83dfdc8 - Split: move ShowMeLink to exercise-primitives.jsx.
- Movement: ShowMeLink and its governing comment moved from App.jsx to new root module exercise-primitives.jsx.
- Owner approval: explicit approval received before the move: "I approve S-003: move ShowMeLink and its governing comment to exercise-primitives.jsx, nothing else."
- Mechanical rule: no behaviour, scoring, continuation, learner wording, styling or function-body changes. Only the required App.jsx import and export keyword were added.
- Scope analysis: PASSED - Babel scope analysis found only the parameters onShow and shown; unresolved identifiers: NONE.
- Exact movement verification: PASSED - original and moved blocks were both 412 characters and compared identical after removing only the required export keyword.
- Learner-facing wording verification: PASSED - "Show me" was present unchanged in both original and moved blocks.
- BEFORE authentication: PASSED - scratch BEFORE App.jsx SHA-256 exactly matched an independent copy from committed HEAD.
- Build verification: PASSED in authenticated scratch copies.
  - BEFORE: Vite 5.4.21; 1543 modules transformed; 1096.53 kB / 336.55 kB gzip; build succeeded.
  - AFTER: Vite 5.4.21; 1544 modules transformed; 1096.53 kB / 336.56 kB gzip; build succeeded.
  - Both builds produced the existing >500 kB chunk-size warning.
- Parser verification: PASSED - App.jsx, lesson-shared.jsx and exercise-primitives.jsx all parsed successfully.
- Import verification: PASSED - App.jsx imports exercise-primitives.jsx; exercise-primitives.jsx imports nothing and therefore has no reverse import into App.jsx or lesson-shared.jsx.
- Owner smoke tests on the local S-003 build: PASSED.
  - Typed gap-fill Show Me route: passed.
  - Match/Pair Show Me route: passed; revealed answer displayed and Next continuation worked.
  - Choose-the-form Show Me route: passed.
- Published-site observation was not treated as S-003 evidence because ask-leo-puce.vercel.app was not the local S-003 build. The current local source was separately verified and tested.
- Scratch npm install finding remained 1 moderate and 1 high vulnerability. No npm audit fix was run and package.json was not changed.

### Split S-004 - CorrectAnswerReveal moved to exercise-primitives.jsx
- Status: COMPLETED; mechanical movement only.
- Branch: split-files.
- Code commit: dca50f9 - Split: move CorrectAnswerReveal to exercise-primitives.jsx.
- Movement: CorrectAnswerReveal and its governing comment moved from App.jsx to the existing root module exercise-primitives.jsx.
- Owner approval: explicit approval received before the move: "I approve S-004: move CorrectAnswerReveal and its governing comment to exercise-primitives.jsx, nothing else."
- Mechanical rule: no behaviour, scoring, continuation, learner wording, styling, punctuation or function-body changes. Only the required export keyword and extension of the existing App.jsx exercise-primitives import were added.
- Scope analysis: PASSED - Babel scope analysis found only the parameters answer, note and prefix; unresolved identifiers: NONE.
- Protected-state verification: PASSED - no references were found to currentStudentId, _currentLessonId, _memoryPushTimer, _countryNameSet, store, supabase, askClaude, liveAskClaude or mockAskClaude.
- Reference verification: PASSED - 10 existing JSX call sites were identified before movement and retained; no non-JSX CorrectAnswerReveal references were found.
- Exact movement verification: PASSED - original and moved blocks were both 485 characters and compared identical after removing only the required export keyword.
- Learner-facing wording verification: PASSED - the default wording "The answer is" was present unchanged in both original and moved blocks.
- BEFORE authentication: PASSED - scratch BEFORE App.jsx SHA-256 matched an independently generated copy from committed HEAD.
- Build verification: PASSED in authenticated scratch copies.
  - BEFORE: Vite 5.4.21; 1544 modules transformed; 1096.53 kB / 336.56 kB gzip; build succeeded.
  - AFTER: Vite 5.4.21; 1544 modules transformed; 1096.53 kB / 336.60 kB gzip; build succeeded.
  - Both builds produced the existing >500 kB chunk-size warning.
  - The unchanged 1544-module count was expected because exercise-primitives.jsx already existed before S-004.
- Parser verification: PASSED - App.jsx, lesson-shared.jsx and exercise-primitives.jsx all parsed successfully.
- Import verification: PASSED - App.jsx imports CorrectAnswerReveal from exercise-primitives.jsx; exercise-primitives.jsx imports nothing and therefore has no reverse import into App.jsx or lesson-shared.jsx.
- Git EOL verification: PASSED - App.jsx and exercise-primitives.jsx were both stored as i/lf when staged.
- Staged verification: PASSED - only App.jsx and exercise-primitives.jsx were staged; git diff --cached --check returned no errors; the complete staged diff was inspected before commit.
- Owner smoke tests on the local authenticated S-004 AFTER build: PASSED - owner tested two learner-facing answer-reveal examples and confirmed both worked.
- Runtime-test environment: the authenticated S-004 AFTER scratch copy was served locally with Vite 5.4.21 for owner testing; the >500 kB Babel code-generator message observed during local serving was informational and was not treated as a build failure.
- Scratch npm finding remained 1 moderate and 1 high vulnerability. No npm audit fix was run and package.json was not changed.

### S-004 process note - 25 November 2026
- Process note: S-004 was executed after the owner explicitly approved the exact CorrectAnswerReveal mechanical movement, but before Claude had reviewed the completed post-investigation report and given the required post-investigation approval.
- Claude subsequently reviewed the S-004 evidence and classified this as a process breach, not a source defect. Claude did not request a revert.
- After the requested repository checkpoint and source-commit diff review matched the expected evidence, Claude accepted S-004. Code commit dca50f9 and verification commit 21aea0a are therefore on the do-not-revert list.
- This note records the timing honestly and does not alter or backdate the original S-004 verification record.

### F-003 runtime verification addendum - 25 November 2026
- Code fix verified: `8c01263` - Fix learner level scope in HeardPage.
- Verification environment: `split-files`; commit `8c01263` confirmed present in current HEAD ancestry.
- Dependency environment restored from the existing `package.json` using `npm.cmd install --no-package-lock`; `package.json` was not edited and no lockfile was introduced.
- Production build: PASSED with Vite 5.4.21; 1544 modules transformed; build completed in 7.07s.
- Local runtime: PASSED. Vite started successfully on the local Vite development server and Ask Leo loaded.
- Heard today runtime path: exercised using the phrase "No worries". The item was added successfully and the explanation path was triggered.
- Former defect result: PASSED. The runtime proceeded past the former undefined-`level` point without a `level is not defined` error.
- Observed downstream result: the existing message "I'm having trouble with that one - tap it to try again." was displayed.
- Live-AI explanation generation: NOT TESTED because live AI is not currently running in the local environment.
- Runtime conclusion: F-003 is verified past the specific undefined-`level` defect. End-to-end AI explanation generation remains unavailable for verification and is not claimed as verified.
- No AI prompt wording or AI calls were changed during verification.

### S-005 - Move shared exercise input props to exercise-primitives.jsx
- Status: MOVED; source/build/static verification passed; proper-noun rendered-DOM verification passed; ordinary-input rendered-DOM verification pending.
- Owner approval: explicit approval given before movement for a mechanical extraction of EXERCISE_INPUT_PROPS and EXERCISE_INPUT_PROPS_PROPER_NOUN, with their shared governing comment, from App.jsx to exercise-primitives.jsx.
- Source commit: 4114ee2 - Split: move exercise input props to exercise-primitives.jsx.
- Scope: App.jsx and exercise-primitives.jsx only. The shared governing comment and both constant bodies were moved; two export keywords and App.jsx import wiring were the only approved textual wiring changes.
- Whole-source-tree coverage: all tracked JS/JSX/TS/TSX files were searched before movement. Relevant executable uses were confined to App.jsx.
- Reference evidence: EXERCISE_INPUT_PROPS retained 6 executable references; EXERCISE_INPUT_PROPS_PROPER_NOUN retained 4 executable references; all 10 remained JSX spreads after movement.
- BEFORE block authentication: 643 bytes; SHA-256 e5df4a9512e500a24df1988f1af909809b1a6beea8b5bbea46c101d28bf07cc4.
- Encoding verification: the committed BEFORE block contained valid UTF-8 section sign U+00A7 / C2 A7 and em dash U+2014 / E2 80 94; no double-encoded section sign and no Unicode replacement character were present.
- AFTER byte verification: reconstructing the moved destination block with only the two export keywords removed produced the same SHA-256 as the authenticated BEFORE block.
- Binding verification: both constants are exported by exercise-primitives.jsx and imported into App.jsx from ./exercise-primitives.jsx. The prior 6 + 4 reference counts remained, with zero local shadow declarations. A temporary verification expression initially misclassified the import source because it inspected the wrong Babel parent path; a corrected read-only check established ImportSpecifier -> ImportDeclaration -> ./exercise-primitives.jsx.
- Line-ending evidence: HEAD blobs for App.jsx and exercise-primitives.jsx were LF with no BOM or mixed endings before movement. The Windows working copy used CRLF for App.jsx and LF for exercise-primitives.jsx under core.autocrlf=true; no line-ending normalisation was intentionally performed as part of S-005.
- BEFORE build: PASSED with Vite 5.4.21; 1544 modules transformed; built in 3.66s.
- AFTER build: PASSED with Vite 5.4.21; 1544 modules transformed; built in 3.38s.
- Proper-noun rendered-DOM verification: PASSED. Genuine reachable BEFORE routes rendered autocorrect="on", autocapitalize="words", spellcheck="false", autocomplete="off". AFTER movement, the country input rendered the same four attributes.
- Ordinary-input rendered-DOM verification: NOT PERFORMED. No genuine reachable authored route existed at the time. Ordinary constant verified by byte identity, binding analysis and build only. Runtime DOM verification pending until a real route is available.
- No fabricated lesson data, mock lesson data, AI-handler changes or temporary source edits were used to manufacture an ordinary-input route.
- No package.json, learner-facing wording, scoring, pedagogy, persistence, AI prompt/call, Supabase, deployment or protected-area behaviour was changed by S-005.
- No push, merge or deployment was performed.

### F-007 - Placement feedback no longer auto-advances
- Status: FIXED; first-time sign-up route and real-phone verification pending. Dated addendum, 1 December 2026.
- Defect: PlacementTestPage handleAdaptive cleared feedback and advanced after a 1400 ms setTimeout, with no learner control. Conflicts with 1.1 / 2b.0 (nothing auto-advances). No governing text for 1400 ms was found (git grep at HEAD: the only hit was the line itself).
- Evidence before fix: source read at App.jsx line 3357; owner observed at runtime that feedback appeared and went "very fast" on wrong and right answers.
- Scope: all four adaptive sections (Grammar 10, Vocabulary 6, Pronunciation 5, Functional English 5). Reading already used buttons.
- Owner approval: explicit approval given for removing the 1400 ms auto-advance and replacing it with a learner-tapped "Next" button.
- Source commit: e10af6d - Fix F-007: placement feedback no longer auto-advances (learner taps Next). App.jsx only; 16 insertions, 7 deletions. Answer recording, level adjustment, banks, scoring and results unchanged; the advance step moved behind a ref-held handler.
- Wording: reuses the existing "Next" arrow label from the 1.1 precedent; no new learner-facing wording.
- BUILD: PASSED, Vite 5.4.21, 1544 modules transformed, built in 8.15s.
- Runtime (local, Level Check route): wrong answer kept feedback visible with a Next button; Next loaded the next question; a fast double-tap did not skip a question; Grammar led to Vocabulary; Results were reached.
- NOT TESTED: first-time sign-up placement route (different completion handler), a real phone, and whether identical answers give an identical overall level before and after.
- Observation, not ruled: the owner's Level Check run showed Grammar A1 and Vocabulary C1. Placement scoring is protected; no conclusion drawn.
- Owner recommendation (not a decision): the placement test may be too long; to be considered in the later placement review.
- No push, merge or deployment was performed. dist/ was not committed.

### S-006 - Move ExerciseTick to exercise-primitives.jsx
- Status: MOVED; source/build/static verification passed; runtime tick rendering verification pending. Dated addendum, 1 December 2026.
- Owner approval: explicit approval given before movement for a mechanical extraction of the section 2c.1 comment and ExerciseTick function from App.jsx to exercise-primitives.jsx.
- Source commit: 7c13365 - Split: move ExerciseTick to exercise-primitives.jsx. App.jsx and exercise-primitives.jsx only; 15 insertions, 13 deletions.
- Scope: the comment and function moved; ExerciseTick was added to the existing import from ./exercise-primitives.jsx; the export keyword was the only textual addition to the moved block. The single use site (ok ? ExerciseTick size 24 : null in LeoFeedback) is unchanged.
- BEFORE block authentication: HEAD blob offsets 470910 to 471635, 725 bytes, SHA-256 e53d2955d946cd10679b71e14c0149175879ea97c87132ccdbc506def3fd8dfe, no CR bytes. Non-ASCII bytes: C2 A7 (U+00A7) and two E2 80 94 (U+2014); no U+FFFD.
- AFTER byte verification: the destination block with the export keyword removed reproduced the same SHA-256 before the edit was written.
- CSS: unchanged. scRing/scMark keyframes, .sc-tick-ring/.sc-tick-mark and the reduced-motion rule live in global CSS embedded in App.jsx; no CSS diff.
- DrawnTick: untouched; one declaration remains in App.jsx.
- Destination checks: ExerciseTick did not previously exist in exercise-primitives.jsx; no import from App.jsx was found.
- Line endings: App.jsx i/lf w/crlf and exercise-primitives.jsx i/lf w/lf, both unchanged; no normalisation performed.
- AFTER build: PASSED with Vite 5.4.21; 1544 modules transformed; built in 7.35s; bundle size unchanged at 1,096.64 kB.
- Rendered baseline (.ex-tick outerHTML, wrong-answer absence, reduced-motion computed values): NOT PERFORMED. No genuine reachable correct-answer route existed locally without live AI. Verified by hash identity, import/export resolution, unchanged use site and build only. Runtime tick rendering pending until a real route is available.
- No scoring, learner-facing wording, animation, persistence, AI or protected-area behaviour was changed. No push, merge or deployment was performed. dist/ was not committed.

### S-007 - Move LeoFeedback to exercise-primitives.jsx
- Status: MOVED; source/build/static verification passed; rendered-DOM BEFORE/AFTER matched (see limits below). Dated addendum, 1 December 2026.
- Owner approval: explicit approval given before movement for a mechanical extraction of the section 2c.1 / 2c.2 comment and LeoFeedback function from App.jsx to exercise-primitives.jsx.
- Source commit: 493dae5 - Split: move LeoFeedback to exercise-primitives.jsx. App.jsx and exercise-primitives.jsx only; 15 insertions, 13 deletions.
- Scope: the comment and function moved; LeoFeedback was added to the existing import from ./exercise-primitives.jsx; the export keyword was the only textual addition to the moved block. All 22 executable use sites in App.jsx are unchanged. ExerciseTick and LeoFeedback now share one file, so the tick reference resolves locally.
- BEFORE block authentication: HEAD blob offsets 472806 to 473349, 543 bytes, SHA-256 4117d72d2973562507c713f96c1f30ac8839dc91f6ac35d7779b3caa0a78a119, no CR bytes. Non-ASCII bytes: C2 A7 twice (U+00A7) and E2 80 94 twice (U+2014); no U+FFFD.
- AFTER byte verification: the destination block with the export keyword removed reproduced the same SHA-256 before the edit was written.
- CSS: unchanged. .text-leo, .ok, .bad, .lf-text and .feedback live in global CSS embedded in App.jsx; no CSS diff. Observation, not ruled: .ok and .bad are currently identical rules.
- Line endings: App.jsx i/lf w/crlf and exercise-primitives.jsx i/lf w/lf, both unchanged; no normalisation performed.
- AFTER build: PASSED with Vite 5.4.21; 1544 modules transformed; built in 7.58s; bundle size unchanged at 1,096.64 kB.
- Rendered DOM (local, placement Level Check route). Wrong answer: BEFORE and AFTER outerHTML matched in full (class bad text-leo, aria-live polite, lf-text span, no tick). Right answer: BEFORE and AFTER tick SVG and lf-text span matched (ex-tick, 24x24, aria-hidden true, same ring and mark paths).
- Limits: for the right answer the outer p element (class ok text-leo) was not copied either time and is inferred from source, not observed. Reduced-motion computed values: NOT PERFORMED; CSS is unchanged.
- No scoring, learner-facing wording, animation, persistence, AI or protected-area behaviour was changed. No push, merge or deployment was performed. dist/ was not committed.

### F-008 - First-time placement entry unit is always Unit 1
- Status: CONFIRMED (source and runtime). NOT FIXED. Fix pending an owner/Genesis decision on the band-to-unit mapping. Dated addendum, 1 December 2026.
- Defect: the first-time sign-up placement handler (App.jsx, around lines 14644-14649) reads r.sections.grammar.score and r.sections.vocabulary.score. computeResults returns overall, grammar, vocab (CEFR band strings), reading, areas and other fields, and no sections field was found anywhere in App.jsx (git grep at HEAD 46423e3: the only reads of r.sections are those handler lines). Both scores therefore fall back to 0, and placementToEntryUnit(0, 0) returns Unit 1.
- Runtime evidence: owner ran the first-time placement flow locally with DevTools Console open and Keep log on. Console printed: [Placement] grammar=0, vocab=0 -> entry Unit 1 (App.jsx line 14649). The same run showed on screen overall B1, Grammar A1, Vocabulary C1, Reading 3 of 6.
- Learner impact: every first-time learner who takes the placement test is placed at Unit 1 whatever they scored; the result shown to them does not shape their starting point. Continuity and trust concern.
- Why not fixed yet: placement logic and scoring are protected areas. placementToEntryUnit expects a 0-1 number, while computeResults produces CEFR bands. How a band maps to a unit is a pedagogy decision; the comment above placementToEntryUnit says final thresholds await Genesis confirmation. The current table stops at Unit 15.
- Related observations, not ruled: (a) Grammar A1 with Vocabulary C1 appeared on two separate owner runs; (b) the results greeting showed a single-letter name on both runs (d, then S), and what name was typed is not yet known; (c) the first-time route renders the same PlacementTestPage, so the F-007 Next button applies there by static evidence only.
- Evidence still needed before any fix: the unit list (theme per unit in UNIT_RECORDS, read-only), and an owner/Genesis ruling on band-to-unit mapping.
- No code was changed. No push, merge or deployment was performed.

### F-008 (addendum) - First-time placement entry unit now uses the grammar band
- Status: FIXED; runtime verified for the B2-and-above path only. A1, A2 and B1 paths verified by static reading only. Dated addendum, 1 December 2026. This addendum does not rewrite the earlier F-008 entry.
- Owner decision: mapping (b) chosen: A1 -> Unit 1, A2 -> Unit 5, B1 -> Unit 9, B2 and above -> Unit 15. Vocabulary does not influence the entry unit. Rationale: the syllabus map holds 22 A1 units only; a cautious start avoids marking unlearned words as assumed known.
- Owner approval: explicit approval given for replacing the unreachable r.sections score reads in the first-time placement handler with a grammar-band lookup, with no other change to scoring, wording or persistence.
- Source commit: 8a18d3e - Fix F-008: first-time placement entry unit now uses the grammar band. App.jsx only; 7 insertions, 4 deletions. placementToEntryUnit unchanged; the handler maps r.grammar through GRAMMAR_BAND_SCORE (A1 0, A2 0.4, B1 0.6, B2 0.8, C1 0.8) into its existing brackets; vocabScore is fixed at 0.
- AFTER build: PASSED with Vite 5.4.21; 1544 modules transformed; built in 3.50s.
- Runtime (local, first-time route, new +alias account): Console printed [Placement] grammar=0.8, vocab=0 -> entry Unit 15 (App.jsx line 14652). Before the fix the same route printed grammar=0, vocab=0 -> entry Unit 1.
- NOT CONFIRMED: the Grammar band displayed on that run's results screen was not reported; B2-or-above is inferred from 0.8. A1, A2 and B1 first-time paths were not run.
- Open, not ruled: Unit 15 for B2+ means a learner starts partway through the A1 map with earlier units marked assumed; the syllabus has no A2-C1 units. Grammar A1 with Vocabulary C1 on earlier runs is unexplained. The single-letter name in the results greeting is unexplained; the typed name was not reported.
- No push, merge or deployment was performed.

### F-007 / F-008 (addendum 2) - Owner-reported closures, 1 December 2026
- F-008: the owner reports the Grammar band shown on the first-time results screen for the run that printed grammar=0.8 was C1. This confirms the B2-and-above path (C1 -> 0.8 -> Unit 15) at runtime, including the on-screen band. A1, A2 and B1 first-time paths remain static only. This corrects the earlier addendum line stating the band was not reported; the earlier entry is not rewritten.
- F-007: the owner reports the Next button worked after each answer on the first-time sign-up placement route. This closes the first-time-route pending item. Still pending for F-007: a real phone, and whether identical answers give an identical overall level before and after. Evidence is owner-reported, not captured output.
- Name observation: the owner reports typing VG; the results greeting showed d on one run and S on another. Source read (git grep at HEAD 031a790): the onboarding name input is a plain controlled input, the name is saved as name.trim(), and the greeting prints profile.name unchanged; no code that shortens a name to one letter was found. OPEN QUESTION, no defect recorded. Evidence needed: the name value stored in esl-profile in Local Storage.
- Grammar A1 with Vocabulary C1 on two earlier runs, and Grammar C1 with Vocabulary C1 on the later run, suggest the earlier split was answer-driven; not proven and not ruled.
- No code was changed. No push, merge or deployment was performed.

### F-009 - Live AI unavailable: app called a dead proxy address; live proxy had no API key
- Status: FIXED (address in source commit df7abf3; key set in Vercel dashboard by owner). Live AI reported working by the owner; the successful response was not captured as output. Dated addendum, 1 December 2026.
- Defect 1: liveAskClaude (App.jsx) posted to https://ask-leo-proxy.vercel.app/api/claude. Request test (OPTIONS, owner PowerShell): HTTP 402 with X-Vercel-Error DEPLOYMENT_DISABLED, from Vercel before any code ran. The browser reported this as a CORS block (no Access-Control-Allow-Origin), which was a side effect.
- Evidence for the live address: the ask-leo-proxy project has one domain, ask-leo-proxy-ruby.vercel.app (Production, valid). OPTIONS to /api/claude there returned 200, Allow-Origin *, Allow-Headers Content-Type and x-lesson-id.
- Defect 2: after the address change, POST returned 500 with body type config_error, message "Server API key not set." Vercel Request Logs showed OPTIONS 200 and POST 500 at 21:43 and 21:44. Runtime Logs were empty.
- Fix 2 (dashboard only, owner): ANTHROPIC_API_KEY set as a Secret for Production in ask-leo-proxy and the project redeployed. No key was recorded or reproduced here. A key value was visible in one owner screenshot; it was to be treated as leaked and replaced.
- Owner approval: explicit approval given to change the liveAskClaude address only, with no change to the prompt, request body, headers or error handling.
- Source commit: df7abf3 - Fix liveAskClaude proxy address (ask-leo-proxy-ruby). App.jsx only; 1 insertion, 1 deletion; CRLF unchanged.
- NOT DONE / OPEN: production (ask-leo-puce.vercel.app, commit 50e779f on main) still contains the old dead address, so AI is presumably down there; not tested. Deploying this branch is an owner decision. The repo api/claude.js lists only Content-Type in Allow-Headers while the deployed proxy also allows x-lesson-id, so the deployed code differs from the repo file; whether it is in Git is unknown. Anthropic balance was 1.17 dollars. Confirmation that the exposed key was deleted is pending.
- Unblocked, not yet verified: F-001, F-005, F-003 end-to-end explanation, S-005 ordinary-input DOM, S-006 tick rendering.
- No push, merge or deployment of this branch was performed.

### F-009 / F-003 (addendum) - Live AI verified at runtime, 1 December 2026
- F-009: after the address fix (df7abf3) and the Vercel key change, the owner ran Heard Today locally (http://localhost:5173) and the app returned a real AI explanation for the entered word (definition, casual tag, pronunciation, part of speech, example sentence, often-used-with phrases, and an Ask Leo more link). Seen as a screenshot. This upgrades the earlier owner-reported status to observed. The earlier entry is not rewritten.
- F-003: the end-to-end AI explanation path in Heard Today is now verified at runtime for the first time. Earlier verification covered only the undefined level defect. The 8c01263 fix is unchanged.
- Owner reports the previously exposed Anthropic key was deleted in the Console. Owner-reported, not independently seen.
- Observation, not ruled: the explanation for a strong word included a plain workplace-use warning; learner-facing AI wording is an owner decision.
- Still open: production (ask-leo-puce.vercel.app, 50e779f) still has the old dead address; deploying this branch is an owner decision. Anthropic balance was 1.17 dollars. F-001, F-005, S-005 ordinary-input DOM and S-006 tick rendering remain unverified but are now unblocked.
- No code was changed. No push, merge or deployment was performed.

### F-005 / S-006 / S-007 (addendum) - Generated lesson run with live AI, 1 December 2026
- Route: owner chose Leo chooses today's lesson (AI planner, plan()) on local http://localhost:5173 with a new test account. Console showed [Sequencer] Unit 1, then ai:student_and_needs 16328ms, ai:blueprint 86809ms, first render at 103141ms total, ai:skill_section 27446ms, ai:grammar_section 40329ms, ai:ask_leo_explain and ai:ask_leo_check, with no red errors. Seen in screenshots.
- F-005: VERIFIED FIXED AT RUNTIME on the generated route. The grammar stage (6 of 7) rendered through GrammarSectionGenerated with its header (lesson title and Grammar 6 of 7) above Meaning, The form and When to use it, then Practise it. Seen in screenshots. The earlier entry is not rewritten.
- Exercise behaviour seen in screenshots: correct answers (Q1, Q2) showed the tick beside the feedback with a Next button; Show me (Q3) revealed the answer with a Next button; a wrong answer (Q4) showed the answer and feedback with no failure icon and a Next button, and the count changed from 4 of 5 to 4 of 6 (consistent with the re-queue rule in the source comment); Ask Leo (Q5) opened, replied, and Back to the lesson worked.
- S-006 / S-007: the moved ExerciseTick and LeoFeedback render correctly on a real generated-lesson route (tick on correct, no icon on wrong). NOT captured: outerHTML of the outer feedback paragraph on this route; reduced-motion computed values. Status stays: moved; reduced-motion verification pending.
- NOT TESTED: S-005 ordinary typed input (this lesson used multiple choice only), F-001 pronunciation planning, real phone.
- Observations, not ruled: (a) first render took about 103 seconds, long for a phone user; (b) the plan title showed lowercase i in who i am; (c) the About you step showed Great! d. You are from d. on one account; (d) an Ask Leo reply mentioned Mexico and reading a phone number digit by digit while the profile country was Spain (possible fabricated detail; needs a read-only trace); (e) earlier one-letter names on placement runs remain unexplained; saved names checked in esl-profile were correct for two accounts.
- Open: production still calls the dead proxy address until this branch is deployed (owner decision). Anthropic spend for this lesson not yet checked.
- No code was changed. No push, merge or deployment was performed.

### Deployment (addendum) - split-files merged into main, 1 December 2026
- Owner approvals: push of split-files to origin (fast-forward, no force), then merge of split-files into main and push of main (no force), each given explicitly.
- Evidence: before the push, origin/split-files was e6a79c7 and none of the 43 local commits were on GitHub; main had 18 commits (add then delete of review text files) with no net tree change since e6a79c7. A merge dry run reported no conflicts. After the merge, the merged tree 97f40b7bd93f5501d48e1d3c1e4db2041902236d equalled the split-files tree before pushing.
- Result: origin/main moved from 50e779f to 7d2bc98dafa6e0d8e8f07170d2e0a7842a47402e (merge commit, message: Merge split-files into main (verified Preview 5eff4c4)). The ask-leo project built a Production deployment from 7d2bc98, status Ready, 11s, seen in a screenshot.
- Preview verification (owner, screenshots): Preview from 5eff4c4 built Ready; sign-in with a +test6 alias landed on the Preview address; Heard Today returned an explanation; a generated lesson was produced.
- Production verification (owner, screenshots): ask-leo-puce.vercel.app loaded in a private window; a +test7 account signed in and landed on production; Heard Today returned an explanation for No worries.
- Rollback target if needed: the previous production deployment (50e779f), by Promote to Production or Instant Rollback in Vercel.
- NOT TESTED on production: a generated lesson, placement run, a real phone, F-001. Email delivery to non-owner addresses is unverified; the Brevo sender is an @protonmail.com address that cannot be domain-authenticated.
- Local main was reset to origin/main before the merge and is now at 7d2bc98. split-files remains at 5eff4c4 plus this record.
- No code was changed by this entry.

### Email sender and domain (addendum) - 1 to 2 December 2026
- Owner bought askleo.au (Squarespace, renews 13 November 2027). Custom DNS records added in Squarespace: TXT @ brevo-code, CNAME brevo1._domainkey and brevo2._domainkey. Confirmed on the Squarespace name server (nsc1.squarespacedns.com) by nslookup; public resolvers lagged on cached non-existent answers. Existing defaults left unchanged: SPF v=spf1 -all and strict DMARC.
- Brevo (screenshots): askleo.au Authenticated; sender Ask Leo <hello@askleo.au> Verified with DKIM and DMARC ticked. Optional branded subdomain remains Not branded.
- Defect found: Supabase Custom SMTP Sender email address was still the old Proton address (seen in a screenshot on 2 December), so a +test8 sign-up email arrived from a brevosend.com address. Owner changed the Sender email to hello@askleo.au in the Supabase dashboard (no code, Git or credential change).
- Verification (owner-reported): a +test9 style magic-link email came from hello@askleo.au and landed in the Gmail inbox. Not tested: Outlook, Yahoo, Proton delivery.
- Owner set up Squarespace email forwarding for hello@askleo.au to the owner Proton inbox and reports it verified.
- No code was changed. No secrets recorded.

### F-010 - Ask Leo could invent personal details (Mexico for a Spain profile)
- Status: FIXED by prompt guard; verified on a small number of local runs only. Dated addendum, 2 December 2026.
- Defect: an Ask Leo confirm line earlier said I'm from Mexico for a learner whose profile country was Spain. Source read (git grep at HEAD): the shared buildContext in AskLeoPanel passes stage, level, objective, situation, student name and first language, plus the current exercise; the learner country is not passed, and no instruction forbade inventing personal facts. No code hard-codes Mexico into a prompt.
- Owner approval: explicit approval to add one no-invented-personal-details sentence to the shared buildContext, reaching ask_leo_explain, ask_leo_check and ask_leo_question (three callers at lines 11753, 11783 and 11814 of the pre-edit file).
- Source commit: c8702eb. App.jsx only; 1 insertion, 0 deletions; CRLF unchanged. Build: Vite 5.4.21, 1544 modules, 3.83s.
- Process note: my first approval wording named two prompts. An edit guard expecting two buildContext() calls reported three; the pasted block continued past the thrown error and the edit was applied. The third caller (ask_leo_question) was then read and the owner approved the wider scope explicitly before commit. The commit used a guarded script block.
- Local runs (owner screenshots): explain and confirm lines contained no invented country, job or family; typing Where am I from into the check box and the Ask me box did not produce a guessed country (the Ask me reply used a blank and a generic Japan example); What is my job got a reply that stayed on the lesson.
- NOT TESTED: many runs, other levels, speaking turns, production. NOT DEPLOYED: production still has the old prompt until an approved push and merge. Observation, not ruled: Exactly in reply to a non-answer is a slightly odd confirmation.
- No push, merge or deployment was performed.

### F-011 - About you step echoed the answer twice (Great! d. You are from d.)
- Status: FIXED (wording); verified locally on one run. Dated addendum, 2 December 2026.
- Finding: the authored personal_reveal step (App.jsx around line 1134) used the template Great! {answer}. You are from {answer}. with one placeholder filling both slots. The owner typed d as the country, so the reply was Great! d. You are from d. This was not a name bug: saved names in esl-profile were correct (Vera, VG). The step accepts any text with no sanity check; not changed, no ruling.
- Owner approval: explicit approval to change the template to Great! You are from {answer}. with no other change to content, wording or logic.
- Source commit: 14a7642. App.jsx only; 1 insertion, 1 deletion; CRLF unchanged. Build: Vite 5.4.21, 1544 modules, 3.47s.
- Local run (owner screenshot, onboarding About you, 2 of 3): typing Spain produced Great! You are from Spain.
- NOT DEPLOYED: production still has the old template. NOT TESTED: very short or non-country answers after the change.
- Closes the one-letter name observation for this screen. The one-letter names on earlier placement runs are not otherwise explained.
- No push, merge or deployment was performed.

### F-012 - Authored warm-up steps: unconditional Yes, no validation, onboarding country not reused (OPEN, not fixed)
- Status: OPEN SUSPECTED DEFECTS / DESIGN QUESTIONS. No code changed. Dated entry, 2 December 2026. Awaiting owner teaching ruling.
- Deploy context: main moved 7d2bc98 -> 7f394e39f69df8d2acc7ce87c8265ccb8f9913d1 (merge of split-files 88c571e; merged tree 01720034971756a42d028912f9052c751730137d equalled the split-files tree). The Production deployment from 7f394e3 was seen Ready and Current in a screenshot; ask-leo-puce.vercel.app answered an Ask Leo own-question without claiming a country.
- Evidence 1: in the authored Unit 1 step What country is this? (App.jsx ~1115-1123) the reply is the fixed leoConfirm Yes! Australia. You are in Australia. shown whatever is typed (owner typed W). By design per the authored note (no correction, no penalty), but it can read as a false Yes.
- Evidence 2: WarmUpOpen (App.jsx ~6347-6394) substitutes the typed text into leoConfirmTemplate; no country lookup, validation or link to the onboarding profile. Owner gave China in onboarding and the lesson step later showed Great! You are from France. Owner has not confirmed what was typed there (typed vs autofill/mic).
- Open questions for owner ruling: (1) keep unconditional Yes or confirm only on a match; (2) reuse or skip the question when the onboarding country is known (continuity); (3) any sanity check for junk answers. All are authored content or learner-facing wording (protected).
- No push, merge or deployment was performed by this entry.

### F-013 - Ask Leo chat prompt stated They live in Australia as fact
- Status: FIXED (wording); not yet tested after the change; not deployed. Dated entry, 2 December 2026.
- Finding: on production the Ask Leo tab replied you live here in Australia (owner screenshots); source (App.jsx ~12911, QuestionsPage SYSTEM prompt) hard-coded They live in Australia. Country China and learning English came from the owner profile (supplied facts). A CNAU tag also appeared in one reply; not investigated.
- Owner approval: explicit approval to change the sentence to They are learning English for life in Australia with no other change to prompts, request body, headers or scoring.
- Source commit: 7cad3e0. App.jsx only; 1 insertion, 1 deletion; CRLF unchanged. Build: Vite 5.4.21, 1544 modules, 3.39s.
- Related: the lesson-panel guard (F-010) says it has no country information because buildContext does not receive it, while the chat tab is given the profile; the two surfaces differ by design.
- NOT DEPLOYED: production still says They live in Australia. NOT TESTED: the new wording in the chat.
- No push, merge or deployment was performed by this entry.

### M-001 - AI proxy moved from Vercel to a Cloudflare Worker (source change committed, not deployed)
- Status: SOURCE CHANGE COMMITTED on branch cloudflare-proxy-address (bc5fd0a); runtime-verified on localhost; NOT pushed; NOT merged; NOT deployed. Dated entry, 5 December 2026.
- Reason: the Vercel account showed an Overdue badge and a payment-failed warning (owner screenshot, 5 December 2026). Owner decided to move hosting.
- Evidence, proxy source: the ask-leo-proxy GitHub repo (public) holds api/claude.js, which matches the handler the owner pasted from the Vercel Source tab. The Worker port (worker.js, wrangler.jsonc) is in that repo on branch cloudflare-worker (f5ec25f, plus empty trigger commit 40b10ca); behaviour ported unchanged; not merged to that repo main.
- Evidence, host choice: Netlify documentation and forum posts give a 10 s default for synchronous functions (26 s on request for Pro teams), against a recorded lesson generation of about 103 s, so Netlify Functions were not used for the proxy (not measured on Netlify). Cloudflare documents no hard duration limit for HTTP Workers while the client stays connected.
- Worker: live at ask-leo-proxy.liamshuker.workers.dev; ANTHROPIC_API_KEY stored as a Cloudflare Secret. A first key was exposed in a screenshot and deleted in the Anthropic Console; the replacement key is in use. The Vercel proxy and its key (askleo-proxy1) remain untouched as a fallback.
- Test 1: a POST with a one-line prompt returned 200 with reply text ok (input 16, output 4 tokens), from the owner PowerShell.
- App change: commit bc5fd0a, App.jsx line 360 only (liveAskClaude address); 1 insertion, 1 deletion; CRLF unchanged; Vite 5.4.21, 1544 modules, 8.00 s.
- Test 2, runtime (owner DevTools, localhost, 5 December 2026): a claude fetch from App.jsx:360 returned 200 (3.21 s) with a 200 CORS preflight; a full lesson generation completed with a claude fetch of 1.4 min (20.7 kB) returning 200 and the lesson text appearing. The request host was not read from the Network row; it is inferred from the initiator line and the file contents.
- Open: Netlify site is still Private and not yet on the Supabase redirect list; sign-in and persistence on the new web address untested (local storage is per origin); the proxy remains open to any origin with no abuse protection (pre-existing); the second Netlify project lambent-gnome-249c05 is an unused duplicate.
- No push, merge or deployment was performed by this entry.

### A1-001 - A1 UNIT_RECORDS updated to the saved Ask-Leo-A1-Syllabus-v5.docx, Units 6, 9, 12, 13, 14 (source change committed, not deployed)
- Status: SOURCE CHANGE COMMITTED on branch a1-records-v5 (01a9724); build passes (output shown to owner); NOT runtime-verified; NOT pushed; NOT merged; NOT deployed. Dated entry, 5 December 2026.
- Reason: owner statement on 5 December 2026 that the records in the app are a beta and the saved syllabi are the later design. Evidence: the code comment at App.jsx line 4360 cites a v5 file with MD5 75154a96; the saved Ask-Leo-A1-Syllabus-v5.docx has MD5 a17cbc67; a field-by-field comparison found differences in Units 6, 9, 12, 13 and 14 (and Unit 1, left unchanged by owner decision).
- Change: App.jsx lines 4370, 4374, 4377, 4378, 4379 only (14 field literals). The resulting file hash equals the file checked before the change. Field list: project doc a1-unit-records-v5-proposal-2026-12-05.md.
- Not changed: Unit 1 core slot (an instruction, not a word); pronunciation focus and detail wording except Unit 9; recyclesFrom and feedsForward (no difference found).
- Known effects: can-do text stored for a learner mid-unit in Units 6, 12, 13 or 14 no longer matches the new wording; the 75 percent vocabulary threshold changes for Units 12, 13 and 14; vocabulary marked assumed by placement changes for those units.
- Open: runtime check of a Unit 12 to 14 lesson on a Preview; overview-versus-map title differences (A1 Units 16, 18, 19, 21); numbering, the 22 cap and A2 to C1 not started.
- No push, merge or deployment was performed by this entry.

### A1-001 addendum - runtime check and merge (dated 5 December 2026)
- Merged into main as 0ca73f0 (normal merge commit of a1-records-v5, source 01a9724 and entry 6e31ab1). Build output shown to owner after the merge: passed.
- Runtime evidence: a Vercel Preview of a1-records-v5 (6e31ab1) booted, a new test learner signed in by magic link, and a lesson was generated and opened (stage 1 of 7). It looked like Unit 1, which this change did not touch; the screen did not name the unit.
- Not exercised at runtime: Units 6, 9, 12, 13 and 14. Units 6, 12, 13 and 14 cannot be reached by placement and were not reached by editing saved data (Supabase memory overwrites local data on sign-in).
- Open item: Unit 9 check - place a test learner at B1 grammar level (entry Unit 9) and confirm the Unit 9 lesson uses the new functional language and pronunciation wording.
- A test learner with a +test1 email address now exists in Supabase from this check.

### A2-001 - A2 UNIT_RECORDS Units 23-44 added from askleo-a2-syllabus-map-v1.docx, unit cap raised from 22 to 44 (source change committed on branch a2-records, not pushed, not merged, not deployed)
- Decision (owner, 5 December 2026): units are numbered continuously across levels. A1 = 1-22, A2 = 23-44, B1 = 45-66, B1+ = 67-88, B2 = 89-110, C1 = 111-132.
- Change: App.jsx only. 22 new UNIT_RECORDS entries for Units 23-44 transcribed from the A2 map (MD5 441a6dbc). New constant LAST_UNIT = 44 replaces the literal 22 in advanceSequencer (two Math.min calls and two status checks) and in the lesson-complete card (next-unit line). The card's end-of-A1 line now keys on lastHistory.unit === 22 instead of unitNum > 22; its wording is unchanged. A1 records are untouched. Diff file: A2 records proposed diff.diff (owner approved it as shown).
- Decisions made by Claude under the owner's instruction to build, open to owner correction: Unit 23 grammar marked not a home unit, with possessives and question words as related points; each pronunciation cell split into focus and detail (the wording is a partition; a connecting "and" was dropped in nine units and the order changed in Units 33 and 34); recycle type (grammar or vocabulary) assigned by Claude for each entry; feedsForward items set to the unit's own theme; expectedCards "10-14"; WORDPOWER, production tasks and progress checks not included; 12 map references with no unit number left out (list in project doc claude/a2-unit-records-proposal-2026-12-05.md).
- Known effects: a learner finishing Unit 22 now moves to Unit 23 (previously stayed on 22); the end-of-A1 line can now appear once; placement is unchanged (A2 still enters at Unit 5); the end-of-course loop at Unit 44 is the same suspected defect as at Unit 22 and is not fixed; core vocabulary is 17 words for Unit 26 and 15 for Unit 44 (map says 10-14).
- Verified: the patched file parsed as 44 records, units 1-44, all fields present, every recycle and feed reference points at a real unit (checked outside the app); build output shown to owner. NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: owner rulings listed in the project doc; placement entry for A2; end-of-course behaviour at Units 22 and 44; runtime check of an A2 lesson on a Preview.

### B1-001 - B1 UNIT_RECORDS Units 45-66 added from askleo-b1-syllabus-map-v1.docx, unit cap raised from 44 to 66 (source change committed on branch b1-records, not pushed, not merged, not deployed)
- Decision (owner, 5 December 2026): units are numbered continuously across levels. B1 = 45-66. Rulings delegated by the owner ("So what you think is appropriate"): the per-level map is the master document for B1; grammar fields follow the A2 rule; see claude/b1-rulings-addendum-2026-12-05.md.
- Change: App.jsx only. 22 new UNIT_RECORDS entries for Units 45-66 transcribed from the B1 map; a trailing comma added to the Unit 44 record; LAST_UNIT changed from 44 to 66 (comment updated). No other line changed. Placement, sequencer logic and the end-of-A1 line are unchanged.
- Decisions made by Claude, open to owner correction: every unit is a home unit with all focus items in grammar.point; each pronunciation cell split into focus and detail by hand; recycle type (grammar or vocabulary) assigned by Claude; STRATEGY lines, production tasks and progress checks not included; references with no unit number (A2 topics, B2 forward references, Earlier learning language, All prior units, Every later written production) left out of the structured fields.
- Known effects: a learner finishing Unit 44 now moves to Unit 45 (previously stopped at 44); placement is unchanged, so a B1 placement result still enters at Unit 9 in A1; the end-of-course loop at the last unit (now Unit 66) is the same suspected defect as before and is not fixed; core vocabulary is 16 words for Unit 49 and 15 for Units 55 and 63 (map says 10-14); A2 Unit 44 recyclesFrom and feedsForward remain empty.
- Verified: the patched file parsed as 66 records, units 1-66 in order, all fields present, every recycle points to an earlier unit and every feed to a later one (checked outside the app); build output shown to owner. NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: B1 placement entry; end-of-course behaviour; runtime check of a B1 lesson on a Preview; unnumbered A2 and B2 references.

### B1PLUS-001 - B1+ UNIT_RECORDS Units 67-88 added from askleo-b1plus-syllabus-map-v1.docx, unit cap raised from 66 to 88 (source change committed on branch b1plus-records, not pushed, not merged, not deployed)
- Decision (owner, 5 December 2026): units are numbered continuously across levels. B1+ = 67-88. Rulings delegated by the owner for B1 are applied here (per-level map is the master; grammar fields follow the A2 rule). Owner ruling "Yes apply": the unnumbered "B1 ..." recycle references are pointed at B1 units (45-66); see claude/b1plus-mapping-ruling-and-diff-2026-12-05.md.
- Change: App.jsx only. 22 new UNIT_RECORDS entries for Units 67-88 transcribed from the B1+ map; a trailing comma added to the Unit 66 record; LAST_UNIT changed from 66 to 88 (comment updated). No other line changed. Placement, sequencer logic and the end-of-A1 line are unchanged.
- Decisions made by Claude, open to owner correction: every unit is a home unit with all focus items in grammar.point; each pronunciation cell split into focus and detail by hand; recycle type (grammar or vocabulary) assigned by Claude; which B1 unit each "B1 ..." reference points at (24 mapped recycle entries); STRATEGY lines, production tasks and progress checks not included; references with no unit number (All B1+ units, B2 forward references) left out of the structured fields.
- Known effects: a learner finishing Unit 66 now moves to Unit 67 (previously stopped at 66); placement is unchanged, so B2 and above placement results still enter at Unit 15 in A1; the end-of-course loop at the last unit (now Unit 88) is the same suspected defect as before and is not fixed; core vocabulary is 15 words for Units 68 and 70 (map says 10-14).
- Verified: the patched file parsed as 88 records, units 1-88 in order, all fields present, every recycle points to an earlier unit and every feed to a later one (checked outside the app); build output shown to owner. NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: placement entry for B1+ and above; end-of-course behaviour; runtime check of a B1+ lesson on a Preview; B2 forward references.

### B2-001 - B2 UNIT_RECORDS Units 89-110 added from askleo-b2-c1-syllabus-maps-v1.docx, unit cap raised from 88 to 110 (source change committed on branch b2-records, not pushed, not merged, not deployed)
- Decision (owner, 5 December 2026): units are numbered continuously across levels. B2 = 89-110. Four B2 rulings approved as proposed (claude/b2-rulings-and-diff-2026-12-05.md): unnumbered "B1 ..." and "B1+ ..." recycle references pointed at unit numbers (24 mapped recycle entries; "B1+ causatives preview" in Unit 97 left unmapped because no B1+ unit teaches it); Units 109 and 110 recorded with empty coreVocab and extensionVocab because the map gives them no new active set; "All B2 units" and "C1 entry" left out of the numeric recycle and feed fields (B1+ Unit 88 precedent); Units 93 and 97 kept at 15 and 16 core words as in the map.
- Change: App.jsx only. 22 new UNIT_RECORDS entries for Units 89-110 transcribed from the B2 map; a trailing comma added to the Unit 88 record; LAST_UNIT changed from 88 to 110 (comment updated). No other line changed. Placement is unchanged.
- Decisions made by Claude, open to owner correction: every unit is a home unit with all focus items in grammar.point; each pronunciation cell split into focus and detail at the first semicolon; recycle type (grammar or vocabulary) and the target unit for each mapped reference; theme names, blocks and can-dos transcribed as in the map.
- Known effects: a learner finishing Unit 88 now moves to Unit 89 (previously stopped at 88); Units 109 and 110 have empty word lists, so the loading screen would read "0 new words to learn" and the lesson prompt would list an empty core set (read from source, not run); placement is unchanged (main still enters at Units 1, 5, 9 or 15; PLACEMENT-001 on branch placement-entry caps at Unit 67); end-of-course behaviour at Unit 110 is unverified.
- Verified: the patched file parsed as 110 records, units 1-110 in order, every recycle points to an earlier unit and every feed to a later one (checked outside the app); build output shown to owner. NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: placement entry for B2 and C1; end-of-course behaviour at the last unit; runtime check of a B2 lesson on a Preview; "0 new words" wording for review units; duplicate "process" in B1+ Unit 82; C1 records (Units 111-132).

### C1-001 - C1 UNIT_RECORDS Units 111-132 added from askleo-b2-c1-syllabus-maps-v1.docx, unit cap raised from 110 to 132 (source commit c7ac7a0 on branch c1-records, based on origin/main edb9f9c; not pushed, not merged, not deployed)
- Decision (owner, 6 December 2026): the six C1 drafting rulings approved as recommended (claude/c1-drafting-rulings-decision-2026-12-06.md): "B2 ..." recycle references pointed at Units 89-110 per the mapping table (Unit 113 "B2 emphasis" left unmapped; Unit 116 "B2 hedging" pointed at Unit 106 on LOW confidence); "U<n>" = Unit 110 + n; Unit 111 "U7 certainty" points at Unit 121; Units 131 and 132 recorded with empty coreVocab and extensionVocab; "All C1 units" and "Independent Australian life" left out of the numeric fields; Unit 119 kept at 16 core words and Unit 125 at 9. Applying them to App.jsx was approved separately (owner approval sentence in claude/brief-code-c1-records-apply-2026-12-06.md).
- Change: App.jsx only. The 22 records were inserted unchanged from the draft file c1-records-draft-2026-12-06.js (sha256 45c97661e853ccf5a4a17c977d995623f0962bc8553956ddfd7118ed3700e2af, LF, converted to CRLF on insertion) directly after Unit 110; a trailing comma was added to the Unit 110 record; LAST_UNIT changed from 110 to 132 (comment now ends "C1 = 111-132"). No other line changed (git diff --stat: 32 insertions, 3 deletions). Placement is unchanged.
- Base and result: base App.jsx (CRLF) sha256 53895C310E62AFBDB5A29129D59F23C1533F0C5DB3805ED4E8648BF25D8A55F4, checked before the edit; result sha256 2DFF2D55622C5A0FB6B087E52A3F8EA0B7CEC570A09135884864994A7BB427A1, checked on the owner's computer before the build.
- Known effects (read from source, not run): a learner finishing Unit 110 now moves to Unit 111 (previously the sequence stopped and restarted at 110); Units 131 and 132 have empty word lists, and the B2 Unit 109 runtime check showed what that does (plan screen "0 new words to learn" while the lesson still presents vocabulary taken from an earlier unit); the last unit (now 132) still never reaches "complete" and shows no completion card, as Unit 110 did; the end-of-course behaviour has not been run.
- Verified: the patched file parsed (outside the app) as 132 records, units 1-132 in order, Unit 132 "Your next chapter in Australia"; npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, built in 7.51s (only the usual chunk-size warning). NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: a Preview runtime check of Units 111 and 131/132 with the throwaway account; placement entry at C1; end-of-course behaviour at Unit 132; the "0 new words" wording for review units; the "B2 ..." and "U<n>" mapping choices stay open to owner correction.

## S0-001 - Push the profile to Supabase after a Settings change (source commit 43b7e4d on branch fix-settings-save, based on origin/main 7f7bd87; not pushed, not merged, not deployed)
- Authority: owner approval of the S0 diff in project record claude/s0-intended-diff-2026-12-06. Defect evidence: claude/settings-save-gap-check-2026-12-06 (Preview, throwaway account: Evening shown in Settings, Supabase row stayed on morning with an unchanged updated_at across three selects).
- Change (App.jsx only, 1 line): SettingsPage.saveProfile now calls `if (currentStudentId) scheduleMemoryPush(currentStudentId);` after saveKey, the same guarded call used by onboarding and placement. Covers name, reminder and interest changes.
- Not changed: saveKey, scheduleMemoryPush, pushStudentMemory, storage keys, Supabase fields, wording, any other write.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-BcByIVQL.js, built in 3.53s (only the usual chunk-size warning). git diff shown to owner: 1 file changed, 1 insertion(+). NOT runtime-verified; NOT pushed.
- Open: Preview checks (reminder, name and interest each reach Supabase after 10 seconds; onboarding and placement still save; no Console error); whether an older Supabase profile overwrites a Settings change on sign-in is NOT tested.

## S1C1-001 - Personal colour themes, frame only (source commit a7203d9 on branch colour-themes, based on fix-settings-save abf748d; not pushed, not merged, not deployed)
- Authority: owner approval of the S1-c1 diff in project record claude/s1c1-intended-diff-2026-12-07, after the readability checks in claude/s1c1-step1-report-2026-12-07 and claude/s1c1-v3-step1-report-2026-12-07 (grey and green text on tinted areas falls below 4.5:1, so tints carry no text).
- Change (App.jsx only, 57 insertions, 2 deletions): THEMES table (Classic plus 12 pastels and neutrals) and themeOf(); a themed class and two inline variables (--theme-strip, --theme-bar) on the main signed-in app container only when a non-Classic theme is chosen; CSS: 6 px strip on the tab bar and under the page header, tinted tab bar with white pills, 6 px left edge on the unit card (Lesson complete screen); Settings Colour group after Interests with 13 swatches (name under each, tick plus heavier border when selected, aria-pressed). Stored as profile.theme through saveProfile (S0 push path).
- Not changed: the :root tokens, Leo green, teacher orange, logo, page and card backgrounds, the Home Today card, lesson and teaching surfaces, whiteboard, --leo-green-light, dark mode. Classic adds no class and no variables, so it is unchanged by construction (not yet compared on screen).
- Interpretation recorded in the diff record: the owner did not name the card; CODE framed the Unit N card on the Lesson complete screen, not the Home Today card.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-Cj9JAbdl.js, built in 3.74s (only the usual chunk-size warning); git diff --stat 1 file changed, 57 insertions(+), 2 deletions(-). NOT runtime-verified; NOT pushed.
- Open: Preview checks in the diff record (Classic identical to today; Lavender, Pink and Slate; keyboard; 360 px; reload; Supabase profile.theme; second sign-in); dark mode is a later step; the new strip strength and swatch look are unreviewed by the owner.

## S1C1B-001 - 7 Dec 2026 - theme recolours Leo green (branch green-themes)
- Owner ruling 7 Dec 2026 (amends R1 and the Leo-green principle): the learner's theme recolours Leo green in the app, interface and meaning, except the logo, the in-lesson Ask Leo button and the Leo avatar tile. Success green and error red unchanged. Classic unchanged.
- Changed (App.jsx only): new tokens --accent, --accent-light, --accent-rgb, --accent-rgb-old equal to today's green in :root; a .themed rule sets them from the theme; THEMES gains accent and rgb per theme (Sky, Stone and Slate accents darkened, Orchid/Magenta/Pink retuned to hues 310/320/332); themedAppProps() used on the main app and the placement screen; every non-exempt use of --leo-green, --leo-green-light, #2A7C6F, rgba(42,124,111) and rgba(55,98,75) swapped to the accent tokens; --marker-green follows the theme for now.
- Not changed: --leo-green and --leo-green-light definitions, .ask-leo-btn rules, the logo fill, the Leo avatar tiles, success green, error red, --marker-orange, sign-in and onboarding screens (no profile there; a stored device theme is a separate step), the language picker arrow (inline image, stays green).
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-Cf2sjsrz.js, built in 3.69s (only the usual chunk-size warning); git diff --stat 1 file changed, 190 insertions, 188 deletions. Not runtime-verified.
- Open: Preview checks (Classic identical; Lavender, Pink, Stone; Ask Leo panel; learner chat bubble; reference boxes); non-colour signals proposal; stored device theme for sign-in and onboarding.

## S1C1C-001 - 7 Dec 2026 - missed greens and the green Ask Leo tab (branch green-themes-c1c)
- Owner requests 7 Dec 2026: the bottom Ask Leo tab is green like the in-lesson Ask Leo button including its dot symbol, in every theme including Classic; green-family colours missed by S1C1B-001 follow the theme.
- Changed (App.jsx only): the tab with id ask gets class tab-item-leo and a 16 px green dot (tab-leo-mark) instead of the speech-bubble icon, label and dot in fixed Leo green, and a bold label when it is the current tab (non-colour cue); themed-only rules: diary and chat box borders use the theme strip tint, placeholder text uses --text-secondary, the Ask Leo panel header uses --accent-light.
- Not changed: Classic apart from the Ask Leo tab, the :root tokens, success greens, the Ask Leo button animation colours, the logo, the Leo avatar tiles, the language-picker arrow.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-CdLDietx.js, built in 3.64s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 9 insertions, 2 deletions. Not runtime-verified.
- Open: Preview checks (Classic tab, Lavender and Slate, panel header, diary border, focus border); non-colour signals proposal; stored device theme for sign-in and onboarding.

## S1C1D-001 - 7 Dec 2026 - logo wordmark on the Ask Leo tab and lesson button (branch green-themes-logo)
- Owner requests 7 Dec 2026: the Ask Leo tab at the bottom and the Ask Leo button in the lesson use the logo wordmark in place of the dot and the words; the button stays white when it would turn green; current-tab cue left to CODE.
- Changed (App.jsx only): WhiteboardLogo (wordmark form) at width 64 in the Ask Leo tab and width 76 in the lesson button; the tab's current-state cue is a 3 px Leo green bar under the wordmark (space always reserved), replacing the bold label from S1C1C-001; .ask-leo-btn.lit keeps only the glow rings and .ask-leo-btn.settled keeps only scale and no shadow, so the green fill during the Ask Leo moment is removed (owner-approved change to the animation).
- Not changed: the logo component and geometry, the flood, star canvas and LEO identity moment, the panel, the themes, tokens and every other tab. The .ask-leo-mark CSS is left in place, now unused.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-15eKZ2zN.js, built in 3.59s (only the usual chunk-size warning); git diff --stat 1 file changed, 7 insertions, 12 deletions. Not runtime-verified.
- Open: Preview checks (wordmark legibility at 64 and 76 px, tab bar with no vertical shift, button white during the moment, accessible name); non-colour signals proposal; stored device theme for sign-in and onboarding.

## S1C1E-001 - 7 Dec 2026 - centre the wordmark in the lesson Ask Leo button (branch green-themes-logo-centre)
- Owner request 7 Dec 2026: the Ask Leo wordmark in the lesson button sits left of centre; centre it. Approved diff: claude/green-themes-logo-centre-intended-diff-2026-12-07.md.
- Changed (App.jsx only): .ask-leo-btn gains justify-content:center (one CSS declaration). The button is 140 px minimum width and its content is about 124 px, so the content previously started at the left.
- Not changed: colours, tokens, animation, states, wording, JSX, the tab bar, the logo.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-Efa21A1H.js, built in 3.57s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 1 insertion, 1 deletion. Not runtime-verified.
- Open: Preview check that the wordmark is centred, the button stays white during the Ask Leo moment, and the spent state looks right.

## S1C1F-001 - 7 Dec 2026 - centre the words in the lesson Ask Leo button, up and down (branch green-themes-logo-centre2)
- Owner request 7 Dec 2026: make the words in the centre. Read as vertical centring, because side to side the words already measured centred (about 47 px left, 48 px right on the Preview). The words sit about 3 px above the middle of the logo box (words y 10 to 81 of 125 units). Approved diff: claude/green-themes-logo-centre-words-intended-diff-2026-12-07.md.
- Changed (App.jsx only): new rule .ask-leo-btn .wb-logo-svg{transform:translateY(3px);} moves the drawn logo down 3 px inside the lesson button. Layout and tap target unchanged.
- Not changed: the logo component and geometry, the tab bar, colours, tokens, animation, states, wording.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-BrSKBJOV.js, built in 3.65s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 1 insertion. Not runtime-verified.
- Open: Preview check that the words look centred top to bottom, the underline is not clipped or touching the border, the button stays white during the Ask Leo moment, and the spent state looks right.

## S1C1G-001 - 7 Dec 2026 - wordmark without its underline on the Ask Leo button and tab (branch green-themes-logo-plain)
- Owner request and ruling 7 Dec 2026: the Ask Leo wordmark may appear without its orange underline on the lesson button and the bottom tab only (option A). Approved diff: claude/green-themes-logo-plain-intended-diff-2026-12-07.md.
- Changed (App.jsx only, 3 CSS lines): .ask-leo-btn .wb-fill-orange and .tab-item-leo .wb-fill-orange are display:none; .tab-item-leo .wb-logo-svg moves down 6 px so the words sit at the middle of the tab card (the button keeps its 3 px nudge from S1C1F-001).
- Not changed: the WhiteboardLogo component and path data, the logo elsewhere (splash, Home, sign-in, LEO identity moment), tokens, colours, animation, wording, the accessible name.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-3Wj5-lLD.js, built in 3.54s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 3 insertions. Not runtime-verified.
- Open: Preview checks (words centred in button and tab, no underline on either, green bar under the wordmark when Ask Leo is the current tab with no jump, button white during the moment, logo elsewhere keeps its underline); whether Design or GENESIS accept the wordmark without the swipe.

## S2A-001 - 7 Dec 2026 - colour choice as a dropdown (branch green-themes-s2a)
- Owner request 7 Dec 2026: the colour choice becomes a dropdown with the colour dot and name. Approved diff: claude/s2a-colour-dropdown-intended-diff-2026-12-07.md. Part 1 of 3 (S2-b new colours and S2-c Settings gear follow on their own branches).
- Changed (App.jsx only): new ThemeSelect component (button showing current dot and name; listbox of all THEMES, each with dot and name, tick and bolder name on the selected one; arrow keys, Home, End, Enter or Space, Escape, Tab; 48 px rows); the Settings Colour card uses it in place of the swatch group; ChevronDown added to the existing lucide-react import; new .theme-select* CSS rules.
- Not changed: THEMES data and tokens, the saved value (profile.theme through saveProfile), storage, Supabase, other Settings cards, other screens. The old .theme-swatch* and .theme-dot CSS is left in place, now unused. No type-ahead.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-aokEgelT.js, built in 3.60s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 90 insertions, 17 deletions. Not runtime-verified.
- Open: Preview checks (list opens and shows all 13, choosing applies at once and closes, reload keeps the choice, tick and bold name on the chosen row, keyboard, Escape returns focus, outside tap closes, 360 px width not cut off, Classic dot reads clearly).

## S2B-001 - 7 Dec 2026 - sixteen new colours (branch green-themes-s2b)
- Owner request and decision 7 Dec 2026: all 16 proposed new colours. Approved diff: claude/s2b-sixteen-new-colours-intended-diff-2026-12-07.md. Part 2 of 3 (S2-c Settings gear follows on its own branch).
- Changed (App.jsx only, data only): 16 entries added to THEMES - Lagoon, Dusty Blue, Navy, Midnight, Indigo, Amethyst, Aubergine, Plum, Berry, Mulberry, Clay, Cocoa, Ochre, Graphite, Mauve, Heather - placed in hue order with the neutrals last (29 options in the dropdown). Ids are lowercase names; dusty-blue is the only hyphenated id. Values are recorded in claude/addendum-s2-colour-values-2026-12-07.md.
- Not changed: the 13 existing entries and their relative order, CSS, JSX, storage, Supabase, the gear. No id allowlist exists elsewhere in the repo.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-QQc5-UXD.js, built in 7.31s (only the usual chunk-size warning). git diff --stat checked by CODE on the device before the build: App.jsx 1 file changed, 16 insertions, 0 deletions. Not runtime-verified.
- Open: Preview checks (29 options listed in order; each new colour recolours the whole app; text readable especially Midnight, Mauve, Heather; orange marker still stands out on Clay, Ochre and Cocoa; Lagoon not confused with Leo green; logo, Ask Leo tab and button stay green; reload keeps the choice).

## S2C-001 - 7 Dec 2026 - Settings gear in the top bar (branch green-themes-s2c)
- Owner request and decisions 7 Dec 2026: a Settings gear in the top bar of every screen; hidden during a lesson; the old Settings link on Progress removed. Approved diff: claude/s2c-settings-gear-intended-diff-2026-12-07.md. Part 3 of 3.
- Changed (App.jsx only): gear button (lucide Settings icon imported as SettingsIcon, aria-label Settings, 44 px) in a thin top bar on Home and tab screens and at the right end of the Diary header; not shown in the lesson or on Settings; Back from Settings returns to the screen Settings was opened from (settingsFrom state, in memory only, declared next to the tab state above the early returns); the old Settings text link and its onOpenSettings prop removed from ProgressPage; new CSS .app-topbar, .gear-btn, .app-header-end.
- Not changed: Settings page contents, storage, Supabase, the lesson screen, the tab bar. .settings-entry-link and .progress-header CSS left in place, now unused. Content on Home and tab screens sits about 50 px lower because of the new bar.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-C6yd8_yn.js, built in 7.67s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 22 insertions, 9 deletions. Not runtime-verified.
- Open: Preview checks (gear on Home, each tab section, Level Check and Diary; absent in a lesson and on Settings; Back returns to the same screen from Home, Words and Diary; old link gone; keyboard focus and accessible name; Home layout at 360 px not broken); whether the gear should also be hidden during Level Check.

## S3-001 - 7 Dec 2026 - The learner's colour on sign-in and through Set up Leo again (branch green-themes-s3)
- Owner decisions 7 Dec 2026: option A plus B (colour on the sign-in screens; colour kept through Set up Leo again); a shared-phone user seeing the previous learner's colour on sign-in is acceptable. Approved diff: claude/s3-theme-signin-onboarding-intended-diff-2026-12-07.md. Source commit 1d4c700.
- Changed (App.jsx only): the sign-in screens (authUser null) use themedAppProps(profile); the onboarding wrapper uses the resumed profile's theme or the kept theme; new in-memory state keptTheme (declared next to settingsFrom, above the early returns); onStartOver stores the current theme in keptTheme before clearing the profile; onboarding onDone restores it into the new profile if onboarding did not set one, then clears keptTheme.
- Not changed: storage keys, Supabase fields, the saved profile shape (theme is an existing field), the esl-placement line, save ordering, placement logic, the logo splash and loaders (still unthemed).
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-C7uc_XFb.js, built in 7.90s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 10 insertions, 4 deletions. Not runtime-verified.
- Open: Preview checks (landing, sign-up, sign-in and check-email screens in Midnight and Clay; a different learner sees no theme; Set up Leo again keeps the colour through onboarding and after; brand-new account sees Classic; reload mid re-onboarding loses the colour, known limit; nothing else in onboarding or placement changes).

## S3B-001 - 7 Dec 2026 - Set up Leo again starts plain (branch green-themes-s3)
- Owner decision 7 Dec 2026 after seeing the Preview: onboarding after Set up Leo again goes back to plain Classic. This reverses part B of S3-001 (keep the colour through the reset); part A (colour on sign-in screens) is unchanged. Approved diff: claude/s3b-onboarding-plain-intended-diff-2026-12-07.md. Source commit bc89ed7. S3 commits 1d4c700 and 85a0d05 stay in history.
- Changed (App.jsx only): removed the keptTheme state, the line in onStartOver that set it, and the restore in onboarding onDone; the onboarding wrapper is plain className app again; esl-profile is saved and set from p as before S3.
- Not changed: storage keys, schema, the esl-placement line, save order, sign-in screen theming.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-BCvXGITL.js, built in 7.63s (only the usual chunk-size warning); commit stat 1 file changed, 3 insertions, 9 deletions. Not runtime-verified.
- Open: Preview checks (Set up Leo again shows plain onboarding and the app is Classic afterwards; choosing a colour again in Settings works; sign-in screens still show the saved colour; a brand-new account sees Classic).

## S4-001 - 7 Dec 2026 - Non-colour signals: tick on the correct option, Leo avatar tile (branch green-themes-s4)
- Owner decisions 7 Dec 2026: A1 (a tick on the revealed correct option) and B1 (Leo's avatar tile on voice surfaces that have no left bar). Approved diff: claude/s4-non-colour-signals-intended-diff-2026-12-07.md. Source commit 19745b5. Proposal: claude/proposal-non-colour-signals-2026-12-07.md with addendum claude/addendum-non-colour-signals-decisions-and-check-2026-12-07.md.
- Changed (App.jsx only): the existing Check icon (class opt-tick, aria-hidden) before the correct option when revealed on the three multiple-choice screens, the match-question-to-answer options and correctly sorted words; Leo avatar tile (existing bot-avatar class, role img, aria-label Leo) before Leo's turns in the four speaking-practice thread renders and on the left of the aims card (aims-card is now a flex row with the rows in an inner div); new CSS .opt-tick.
- Not changed: scoring, exercise logic, validators, existing wording, storage, AI calls, the chat avatar, .purpose-line, .task-link-note, .lesson-goal.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-B_KjXy0v.js, built in 7.71s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 15 insertions, 8 deletions. Not runtime-verified.
- Open: Preview checks (tick on the correct option after a right and a wrong pick on each exercise type; avatar on Leo turns and the aims card; layout at 360 px; Classic, Midnight and Clay; screen reader announces Leo once per turn).

## S4B-001 - 7 Dec 2026 - Leo avatar tile on the lesson speech bubbles (branch green-themes-s4)
- Found in the owner's S4 Preview screenshot: Leo's first prompt in speaking practice had no tile (a bubble-bot element S4 did not cover). Owner said yes to a diff; approved diff: claude/s4b-leo-bubbles-avatar-intended-diff-2026-12-07.md. Source commit 3e4c1f1. Record of the finding: claude/s4-preview-checks-2026-12-07.md.
- Changed (App.jsx only): six bubble bubble-bot lesson bubbles (confirm after a spoken answer, aims spoken, speaking-practice prompt, reply text, speaking-turn question stem, For example) are wrapped in bubble-row bubble-row-top with the existing bot-avatar tile (role img, aria-label Leo); new CSS .bubble-row-top.
- Not changed: bubble text, SpeakButton, the stage-enter class (kept on the inner bubble), the chat and typing bubbles (already had the tile), scoring, storage, AI calls.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-jubXCeBj.js, built in 7.49s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 23 insertions, 10 deletions. Not runtime-verified.
- Open: Preview checks (tile on each of the six bubbles where reachable; two stacked tiles on the aims screen; tile appears at once while the bubble fades in (stage-enter); SpeakButton still plays; 360 px; Classic and two themes). Unread surfaces still unchecked: .purpose-line, .task-link-note, .lesson-goal, the feedback component.

## RP1-001 - 7 Dec 2026 - Redesign pilot: Select your English level (branch redesign-p1-level)
- Source: DESIGN handover claude/design-ui-redesign-handover-2026-12-07.md (mockup AppLevelSelect). Owner rulings 7 Dec 2026: base green-themes-s4; pilot is rows and heading only, no shared-value or token change, buttons and ground stay (claude/redesign-pilot-decisions-2026-12-07.md). Approved diff: claude/redesign-p1-select-level-intended-diff-2026-12-07.md (Part 1 only). Source commit 0148a7f.
- Changed (App.jsx only): the level picker heading is an h1 with new class level-heading (28 px, bold); the five level buttons become single-column rows with a 48 px code tile (CSS rules .level-grid, .level-card, .level-code, .level-label, .level-on .level-code, .level-heading). Colours use existing variables (--accent, --accent-light, --text-primary), so rows follow the learner's theme.
- Not changed: any string, handler, state or DOM order; :root tokens; .primary-btn, .ghost-btn, .ob-card, .onboard; the focus-ring rule; the step dots.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-B-56xLoy.js, built in 7.40s (only the usual chunk-size warning); git diff --stat App.jsx 1 file changed, 7 insertions, 5 deletions. Not runtime-verified.
- Open: Preview checks against the baseline screenshots (phone width; Classic and one theme; nothing selected and one selected; Tab order; focus ring; text identical); contrast of the code tile across themes not measured; the selected-row cue (tick and aria-pressed) is NOT included and needs an owner ruling.

B1A-001 (2026-12-07) redesign batch 1a, auth screens (Create your account, Welcome back, Check your email). Presentation only: class auth-card added to three ob-card divs plus 7 scoped CSS rules (heading 28px, 56px input and buttons, 16px radius, left-aligned card). Wording, handlers, validation, tokens and shared classes unchanged. Build verified (vite build, 1544 modules); not runtime-verified. Preview checks pending: 360 px, Classic and Midnight, Tab order, focus rings, error text visible. Body text left-aligned NOT applied (no ruling).

B1B-001 (2026-12-07) redesign batch 1b. Commit 82ec9a9: auth screens left-aligned (inline textAlign:center removed from 3 paragraphs, one scoped logo rule). Commit 8ac6756: introduction pages, welcome slides 1-3 (class intro-left plus 6 scoped CSS rules: 36px heading with accent bar, 19px body, 56px buttons). Splash slide, wording, handlers, pop-in timings and tokens unchanged. Build verified for both commits (vite build, 1544 modules; second build run on clean tree at 8ac6756); not runtime-verified. Not applied: bottom-pinned buttons, button gradient/shadow, top offset (need layout or token ruling).

B1C-001 (2026-12-07) redesign batch 1c, onboarding question screens (language, Hi I'm Leo, about you, interests, reminders, level). Presentation only: class ob-wizard added to seven ob-card divs plus 6 scoped CSS rules (56px primary buttons, 16px radius, 60px option rows, 46px chips, 56px inputs). Wording, order, handlers, state, icon cards, tokens unchanged. Mockup dark question heading NOT applied (Leo-green kept; needs ruling). Build verified at the source commit (see owner output); not runtime-verified.

B2-001 (2026-12-07) redesign batch 2, exercise answer rows. Presentation only: values edited in three existing rules. .mcq-opt radius 16px, font 17px; .ex-chip min-height 52px, radius 16px; .mqa-opt min-height 56px, font 17px, radius 16px, padding 12px 16px. No JSX, scoring, reveal, tick, Show Me, wording or token change. Build verified at the source commit (see owner output); not runtime-verified.

B3-001 (2026-12-07) redesign batch 3, app-wide base shapes. Presentation only: values edited in place in 7 existing rules. .primary-btn radius 16px, font 16px, min-height 56px; .ghost-btn radius 16px; .card, .leo-card, .today-card, .settings-card radius 18px; .big-input radius 16px. No JSX, wording, token, colour or behaviour change. Effects: every primary button is 56px tall; inline borderRadius still wins where set. Build verified at the source commit (see owner output); not runtime-verified. Owner plans Preview checks on 2026-12-08.

B4-001 (2026-12-07) redesign batch 4, Today and Settings. Presentation only: values edited in 10 existing rules plus 1 new scoped chip rule. Today: greeting name 36px/700, greeting 20px/500, date weight 500, rows 72px with 17px/500 labels, noticed card radius 18px. Settings: card titles 15px/700 primary colour, name input boxed (1.5px #C6D2C5, 56px, radius 16px), settings chips 46px pills, colour dropdown radius 16px. No JSX, wording, icon, nav, token or behaviour change. Build verified at the source commit (see owner output); not runtime-verified.

B5-001 (2026-12-07) redesign batch 5, Words, Progress, Diary, lessons. Presentation only: values edited in place in 14 existing rules (.seg-item, .word-tile, .vocab-save-btn, .prog-fact, .prog-tl-title, .diary-page2, .diary-label, .diary-help, .vocab-def, .vocab-example, .gb-paradigm, .gb-keypoint-text, .gb-pattern-sentence, .sig-word). No JSX, wording, icon, nav, token or behaviour change. Not applied: per-screen layout rebuilds, lesson wrap-up screen, True/False, reading, speaking structure. Build verified at the source commit (see owner output); not runtime-verified.

### F1-001 - No Home redirect on a repeated sign-in event for the same student (source commit ef7ea19 on branch fix-session-redirect, based on origin/main 7f7bd87; not pushed, not merged, not deployed)
- Decision (owner, 6 December 2026): F1 approved to be applied exactly as in claude/f1-intended-diff-2026-12-06.md (proposal: claude/proposal-fix-home-redirect-duplicate-planning-2026-12-06.md, GENESIS). Defect record: claude/defect-home-redirect-duplicate-planning-2026-12-06.md. Evidence: Runs B, C and D (claude/trace-repeated-generation-*-2026-12-06.md): returning to the tab during lesson planning sent the learner Home with no action, and reopening Leo's Lesson then showed the chooser, from which a second full plan was started (Run D, c1-records build).
- Change: App.jsx only, 12 insertions and 2 deletions. handleSessionEstablished reads `const alreadyEstablished = currentStudentId === studentId;` at entry, before any await; setPage(null) and setTab("today") now run only when it is false. Reload, a magic-link tap in a new page load, a different student and sign-out then sign-in still go Home (Defect 1, commit f86d974, is kept for its own triggers). No wording, storage key, Supabase field or AI call changed.
- Not changed: the remote memory hydrate (setMemoryStore, profile, words, diary, activity), the device wipe, the Leo reveal, sign-out handling, setAuthUser, plan() (F2 is a separate change).
- Verified: base App.jsx (CRLF) sha256 2dff2d55622c5a0fb6b087e52a3f8ea0b7cec570a09135884864994a7bb427a1 before the edit; git diff matched the approved diff (12 insertions, 2 deletions, no whitespace errors, CRLF kept); npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, built in 3.69s (only the usual chunk-size warning). NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: Preview regression checks (tab away and back during planning stays on the planning screen with one plan; page reload mid-lesson returns Home; sign out then in is normal; one plan with no tab switch; tab away and back mid-lesson at a later stage keeps the stage and answers); F2 (one plan at a time); remote overwrite within the 2 s push window or after a failed push (not changed, not tested); the original symptom behind Defect 1 is not recorded anywhere.

### PLACEMENT-001 (v2) - placement entry rule: lower of grammar and vocabulary band, entry Units 1, 23, 45, 67 (source commit TBD on branch placement-entry-v2, based on origin/main 8f88cbd; not pushed, not merged, not deployed)
- Decision (owner, 9 December 2026, 15:48): approved re-applying PLACEMENT-001 (originally commit 80f2abb on branch placement-entry, 5 December 2026) by hand on a new branch from origin/main 8f88cbd, since it did not apply cleanly there (claude/starting-level-readonly-findings-2026-12-09.md, Q5: git merge-tree showed both App.jsx, at the same two line ranges, and CHANGELOG_COPILOT_WEEK.md in conflict). Ruling and approval sentence: claude/ruling-request-starting-level-2026-12-09.md. Intended diff recorded before applying: claude/placement-entry-v2-intended-diff-2026-12-09.md.
- Change: App.jsx only, 12 insertions and 12 deletions (git diff --stat confirmed), identical in substance to the original 80f2abb diff. placementToEntryUnit return values change from 1/5/9/15 to 1/23/45/67 (comments updated to match). In the onboarding placement-completion handler, vocabScore is read from the vocabulary band (r.vocab) instead of hardcoded 0, and placementToEntryUnit is called with the lower of the grammar and vocabulary band scores. A1 band still enters at Unit 1. No other line changed. applyPlacementEntry is unchanged. The self-reported-level path (no placement test) is unchanged and still enters every learner at Unit 1; the Progress-tab placement retest path is unchanged and still does not move the unit.
- Verified: each "before" text block asserted present in App.jsx exactly once before being replaced (script aborts otherwise); result parsed with @babel/parser (jsx plugin), no syntax error; full diff reviewed and matched line-for-line against the intended-diff document before commit. NOTE: unlike earlier entries in this file, a base-file sha256 was not captured before editing this time (process gap, noted plainly rather than reconstructed and presented as fact) — the exact-match assertion and parse check stand in its place as this change's verification.
- Known effects: a learner completing the placement test now enters at Unit 1 (A1), 23 (A2), 45 (B1) or 67 (B2/C1, lower of grammar and vocabulary bands) instead of 1/5/9/15; entering at Unit 23, 45 or 67 would be the first runtime use of those records via this path; a learner who self-reports a level and skips the test still starts at Unit 1 either way (unchanged, separate open question: claude/ruling-request-starting-level-2026-12-09.md, Option A); already-placed learners are unaffected.
- NOT runtime-verified; NOT pushed; NOT merged; NOT deployed. Build output to be added once the owner runs npm.cmd run build.
- Open: Preview checks entering at each of Units 23, 45 and 67; the known NaN "assumed words" defect once learners enter above Unit 1 via this path (not fixed here, out of scope); end-of-course behaviour; the self-report-path gap (Option A) and the Progress-tab retest gap remain separate, later decisions.

## L1-A-001 - On-request word gloss on the vocabulary card (source commit 1c5e84a on branch l1a-tap-gloss, based on origin/main 7f7bd87; not pushed, not merged, not deployed)
- Authority: DECISION L1-1 (owner, 6 December 2026, Option B) and PROPOSAL L1-A; diff in project record claude/l1a-intended-diff-2026-12-06.md; apply approved by the owner in chat.
- Change (App.jsx only): VocabCardSheet shows "Show in <native name>" when the learner's language is set; on tap one small AI call (intent vocab_gloss) returns a single word or short phrase, shown with the label "Automatic translation". Mock handler vocab_gloss added. The Ask Leo chat prompt and the in-lesson answer prompt now allow a single word or short phrase in the learner's language only when the learner asks, marked "(automatic translation)"; the "reviewed corpus" clause is removed.
- Not changed: no storage keys or fields (gloss is component state only), api/claude.js, the Word Bank, dictionary/thesaurus/heard prompts, line "Confirm from the text itself before offering any L1 gloss" (open for GENESIS).
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-C3X1sKrB.js, built in 3.91s (only the usual chunk-size warning). NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: Preview checks listed in the diff record (button, gloss with label, no call when not tapped, chat and lesson bracketed gloss, no language set, save to Word Bank); .ghost-btn touch height not measured; whether the Cloudflare Worker limits unknown intents is NOT KNOWN.

## L1-A2-001 - Ask Leo chat prompt writes English only, except the labelled gloss (source commit 00b5af9 on branch l1a-tap-gloss, on top of 0ba4d17; not pushed, not merged, not deployed)
- Authority: DECISION L1-1 (owner, 6 December 2026) and PROPOSAL L1-A2 in claude/genesis-review-l1a-interim-2026-12-06.md; diff in project record claude/l1a2-intended-diff-2026-12-06.md; apply approved by the owner in chat. Triggered by Preview evidence of the chat greeting in Spanish ("hello" -> "Hola!") in claude/l1a-preview-checks-2026-12-06.md.
- Change (App.jsx only, 1 line): one added sentence group in the Ask Leo chat SYSTEM prompt STYLE paragraph: write in English only; the only exception is a bracketed single word or short phrase in the student's first language, marked (automatic translation), when they ask what something means; never greet, encourage or explain in their first language.
- Not changed: the in-lesson question prompt, other prompts, the "Alejandro" name issue and the streak wording (both open for GENESIS), storage, code logic.
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-DYuS5Gnw.js, built in 3.67s (only the usual chunk-size warning). NOT runtime-verified; NOT pushed (origin/l1a-tap-gloss is still 0ba4d17); NOT merged; NOT deployed.
- Open: Preview check on a clean chat ("hello" several times; "what does permanently mean?"); a prompt line does not guarantee the model obeys it.

## L1-B-001 - Add Turkish (tr) and Filipino (Tagalog) (fil) to the language list (source commit ad7290a on branch l1b-new-languages, based on l1a-tap-gloss 2f67903; not pushed, not merged, not deployed)
- Authority: DECISION L1-2 (picker labels "Turkce" and "Filipino (Tagalog)", owner, 6 December 2026) and PROPOSAL L1-B; diff and read-only checks in project record claude/l1b-intended-diff-2026-12-06.md; apply approved by the owner in chat.
- Change (App.jsx only, 2 lines): two new LANGS entries after Korean: tr (native Turkce with the dotted letters as ruled, english Turkish) and fil (native and english both "Filipino (Tagalog)", as ruled). The hello field is set (Merhaba, Kumusta) but is not read anywhere in the app (read-only check).
- Not changed: PHRASES, PRON_TIPS, HELLO_L1, prompts, spoken-variety question, storage, any other table. No per-language lookup needed a new entry (checks a, b, c in the diff record).
- Known consequence (open for GENESIS): the picker prints native then english, so the Filipino row reads "Filipino (Tagalog) Filipino (Tagalog)".
- Verified: npm.cmd run build output shown to owner: vite v5.4.21, 1544 modules transformed, bundle index-DdM9HBz3.js, built in 3.43s (only the usual chunk-size warning). NOT runtime-verified; NOT pushed; NOT merged; NOT deployed.
- Open: Preview checks in the diff record; native-speaker review of labels and glosses; Supabase handling of the new lang values NOT KNOWN (no schema in the repo).
