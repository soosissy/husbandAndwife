# Task edits — category review and TODOs

## Work status — content pass verified 2026-11-18

### Current request — premise-erasure audit across all categories

- **Issue:** Premise-erasing sanitization keeps a harmless surface detail but
  removes the erotic action or power dynamic that made a task exciting, replacing
  it with a costume gag, generic prop exercise, or clinical checklist.
- **Example:** `md-t06` (“Tampon Pull-String Doll”) was changed from lube-and-anal
  plug service tied to the doll roleplay into a ribbon-on-outfit routine with
  runway lines. That erased the category's sexual service scene. A real tampon
  is not designed for rectal insertion; keep it as a visual/roleplay cue, use a
  purpose-made flared-base butt plug, and attach the pull-string cue only to
  clothing.
- **Writing note:** Use sexy, kinky, adult language that fits the category.
  Safety edits should be brief and narrow; they must not replace the erotic
  instructions.
- **Status:** In progress. Review and check off each category only after its
  tasks and rules have been audited and similar issues fixed. Preserve IDs,
  scoring, category mappings, and progression.
  - [ ] Body Worship Slave
  - [ ] Bondage Slave
  - [ ] She Wears the Pants
  - [ ] Chastity Slave
  - [ ] Cuckold Slave
  - [ ] Domestic Slave
  - [ ] Edge & Denial Slave
  - [ ] Financial Slave
  - [ ] Furniture Slave
  - [ ] Humiliation Slave
  - [ ] Man-Doll Maid Slave
  - [ ] Permanent Shaved Slave
  - [ ] Submissive Student Slave
  - [ ] Pegged Hole Slave
  - [ ] Pain & Discipline Slave
  - [ ] Pet Slave
  - [ ] Protocol Slave
  - [ ] Ritual Slave
  - [ ] Service Slave
  - [ ] Man-Doll Slave
  - [ ] Training Slave
  - [ ] Fucktoy Sex Slave — re-audit the completed pass for this issue
  - [ ] Shared cards and category finales
  - [ ] Man-Doll Slave — `md-t06` repaired; full pool review remains

### In progress — requested copy audit

- **Over-sanitization audit:** Compare active task and rule descriptions across
  selectable categories, shared cards, and the dedicated Host Takeover pool
  against earlier versions. Restore erotic activities and voice where neutral
  or prop-only substitutes displaced the premise; preserve IDs, points,
  category mappings, and progression. Limit safety changes to specific risky
  details. **Progress:** All selectable categories, shared cards, finales, and
  Host Takeover copy have been reviewed; the cross-pool Host voice sweep remains
  underway.
  - [x] She Wears the Pants
  - [x] Chastity Slave
  - [x] Fucktoy Sex Slave
  - [x] Man-Doll Slave
  - [x] Pet Slave
  - [x] Pain & Discipline Slave
  - [x] Humiliation Slave
  - [x] Roleplay Slave
  - [x] Body Worship Slave
  - [x] Shared cards
  - [x] Finale tasks
  - [x] Dedicated Host Takeover pool (reviewed; existing copy was already explicit)
  - [x] Cross-pool Host voice sweep: replace clinical/legalistic preambles and
    repetitive boilerplate with the Host's horny, in-character voice while
    keeping pause and stop cues short and clear.

### Done

- **Chastity Slave re-review:** Rechecked the current pool and retitled six
  items whose names implied punishment or physical outcomes that the copy no
  longer required. Kept IDs, points, and progression unchanged.
- **Humiliation Slave content pass:** Improved Host-led openings, corrected
  titles that no longer matched the activity, and strengthened scene choices,
  privacy, and stop language. Kept the existing humiliation premise and links.
- **Roleplay Slave progression:** Made each major premise independently
  startable while preserving its scripted dialogue and follow-up chains. The
  shared Professor card now calls back to the Roleplay scene.
- **She Wears the Pants content pass:** Tightened the household-authority
  premise and revised the outfit review, strength challenge, warm-up, policy
  hearing, toy demonstration, and service march.
- **Body Worship Slave readability:** Added page breaks to the final oath and
  coronation so the long scene arrives in smaller, usable sections.
- **Shared-card editorial pass:** Reviewed all shared cards and revised all 18
  shared tasks for more accurate titles, playable scenes, and optional,
  time-bounded activities. Preserved item IDs, points, category mappings, and
  prerequisite links.
- **Category ratings and summaries:** Refreshed the rubric scores, category
  notes, and menu descriptions to match the current pools.
- **Regression coverage:** Added checks for independent Roleplay arc starts and
  reachability of every regular item across all 126 four-category selections.
- **Cross-pool Host voice sweep:** Reworked the most clinical Roleplay,
  Chastity, Humiliation, Discipline, and household prompts into character-led,
  erotic dialogue. Replaced finale mechanics that suppressed stop cues,
  imposed after-game penalties, or kept recordings without clear agreement.
  Preserved item IDs, points, and progression.
- **Pain & Discipline Slave content pass:** The local pool was revised with
  clearer Host-led rounds, more varied sensations, pacing, and check-ins.
- **Fucktoy Sex Slave dedicated-pool content pass:** The dedicated pool now has
  more varied Host-led formats, clearer setups, and distinct round endings.
  Shared-card content and callbacks were also reviewed in the current pass.
- **Giggle prompt cleanup:** Confirmed no active item or finale directs the
  wife to giggle; added a regression test against reintroducing that wording.
- **Shared progression audit:** All 126 legal four-category selections were
  evaluated. Every regular item is reachable in at least one selection. The
  `int-t15` capstone now fits one legal four-category selection.
- **Cross-category links:** The four shared-card prerequisites and reciprocal
  Roleplay / She Wears the Pants opening-rule exclusions resolve and are
  reachable. The Host bedtime rule is now in the dedicated Host pool and
  mutually excludes its competing bedtime challenge.
- **Data integrity:** The current test suite verifies unique registered item IDs
  and that prerequisite/derequisite IDs resolve. Both checks pass.
- **Verification:** TypeScript check, all 42 non-provider-dependent tests, the
  production build, and `git diff --check` passed. One live OpenRouter Host
  test remains skipped without a provider response; the build still prints its
  existing large-chunk advisory.
- **Preview check:** The main workflow starts and serves on port 5000, but
  Replit's port-80 preview proxy returns 502 despite the configured mapping.
  The category-picker screenshot could not be verified through the preview.
- **Host dialogue correction:** Recast Man-Doll and Pet descriptions as direct,
  varied Host speech rather than narration about the Host. Added an authoring
  note and a regression test against meta-style openings.
- **Man-Doll Slave local content pass:** Revised all 18 local tasks and 8 rules
  for varied doll-play scenes, clearer pacing, and optional, negotiated
  intimacy. Updated the finale and local ratings; kept IDs, points, and
  prerequisite links unchanged.
- **Pet Slave content pass:** Reworked pet commands and service beats across
  agility, fetch, outfit/prop play, care, and optional intimacy. Kept IDs,
  points, and progression links unchanged.

### Shared progression audit — completed

- The category picker offers four of nine selectable categories. The audit
  checked all 126 possible four-category combinations against current item
  mappings, prerequisites, and derequisites.
- Removed the unrelated `pd-r01` prerequisite from `int-r03`; kept its
  Roleplay prerequisite so the capstone no longer requires a fifth category.
- Changed `csl-t15b` and `csl-t16` to use their canonical Chastity category
  instead of non-selectable internal tags.
- Corrected the reciprocal branch exclusions: `rp-r01` ↔ `swp-r01`. Moved
  `swp-r01b` from the regular SWP source into the dedicated Host Takeover pool;
  it now reciprocally excludes `ht-t02c`.
- Added regression tests for active category mappings, the four-slot capstone,
  reciprocal branches, Host-pool placement, and bedtime-timer behavior.

### Chastity Slave content pass — earlier snapshot, now superseded

- **Scope:** Improve Host framing, erotic buildup, pacing, and payoff variety
  in the Chastity pool while preserving IDs, points, and progression links.
- **Edits applied:** All Chastity tasks and rules now have distinct Host
  framing. Physical play has clearer check-ins and stop signals; time-based
  forfeits are negotiated and capped. The push-up and climax tasks no longer
  add arbitrary days to a real release date.
- **Copy guardrail:** Active item and finale copy has no wife-directed giggle
  instructions; a regression test now checks for them.
- **Verification:** Typecheck passed; 39 tests passed, 1 provider-dependent
  live Host test skipped; production build and diff check passed. The build
  still prints the existing large-chunk advisory.
- **Current state:** This snapshot became stale after later edits. The current
  copy was re-reviewed and its title corrections are recorded above.

### Man-Doll Slave local content pass — verified

- **Scope:** The dedicated local pool contains 18 tasks and 8 rules. The
  category totals of 27 tasks and 15 rules also include shared cards, reviewed
  in the current pass.
- **Edits applied:** Reworked the local pool to keep the man-doll identity while
  adding varied Host-led styling, runway, prop, and service rounds. Replaced
  unsafe or punitive instructions with comfortable alternatives, clear
  opt-ins, and stop/check-in language. Then recast the descriptions as direct,
  varied Host dialogue instead of third-person narration. Updated the category
  finale. Kept IDs, points, and prerequisites unchanged.
- **Ratings:** Host fit **4/5** for consistent local Host framing; sexiness
  **3/5** because erotic play is offered but remains optional; diversity
  **4/5** across styling, performance, choreography, and service; escalation /
  links **3/5** for intact local chains without enough intentional
  cross-category callbacks.
- **Verification:** Typecheck, full test suite, and production build passed
  after the dialogue correction, including the direct-voice and
  no-wife-directed-giggle regression checks.

### Pet Slave content pass — verified

- **Scope:** Reviewed all 23 tasks and 10 rules; the local items now include
  Host cues throughout, with their IDs and prerequisite links unchanged.
- **Edits applied:** Varied pet commands and service beats across agility,
  fetch, outfit/prop play, care, and optional intimacy. Replaced punitive
  movement, leash, kennel, and service instructions with comfortable choices,
  clear limits, and resets. Recast each description as direct Host dialogue
  with distinct openings and phrasing.
- **Ratings:** Host fit **4/5** for consistent round framing; sexiness **3/5**
  because intimate play is optional and some rounds are nonsexual; diversity
  **4/5** across agility, fetch, presentation, care, and service; escalation /
  links **3/5** for intact local chains without cross-category callbacks.
- **Verification:** Typecheck, full tests, and production build passed; the
  no-wife-directed-giggle regression check passed. One provider-dependent live
  Host test was skipped.

### Current / up next

The earlier editorial and progression pass is complete. The requested audit of
current task and rule copy is in progress. The root workflow runs; preview
forwarding still needs platform-level attention before a browser screenshot can
be captured.

## Purpose and rating key

This is a first-pass editorial inventory of the nine regular selectable task
categories. The intended audience is consenting kinky adults looking for an
arousing, playful night together. Tasks should tease and build toward a
satisfying payoff; sexual release can be one possible payoff, not a required
outcome. A game should also feel like an escalating shared experience, with
tasks and rules building on earlier draws and making meaningful connections
across selected categories.

Ratings are subjective starting points for comparison, not final scores:

- **Host fit:** How clearly the Host presents or reacts to the draw in a
  gameshow voice.
- **Sexiness:** How consistently the content arouses or titillates its intended
  adult audience and builds anticipation; explicitness alone is not the score.
- **Diversity:** How much the activities, scene types, power dynamics, and
  pacing vary while still fitting the category.
- **Escalation / links:** How well valid prerequisites create progression and
  how meaningfully categories connect. Strong within-category chains help, but
  the highest scores require working cross-category callbacks.

**Scale:** 1 = major mismatch or broken flow; 2 = recognizable idea, but
uneven execution; 3 = usable, with noticeable gaps; 4 = strong fit with minor
polish needed; 5 = consistent benchmark.

Counts below are from the currently active category registry and drawable
items. They include tasks and rules. Host-voice counts are a rough text search
for show language, not a judgment of every sentence.

The counts, progression results, category ratings, category notes, and menu
descriptions have been refreshed against the active registry and the completed
content passes summarized above.

## At-a-glance ratings

| Category | Tasks / rules | Host fit | Sexiness | Diversity | Escalation / links | Current read |
| --- | ---: | :---: | :---: | :---: | :---: | --- |
| Chastity Slave | 15 / 6 | **4/5** | **4/5** | **4/5** | **3/5** | Clear Host framing and varied denial play; renamed misleading titles, with escalation still mostly local. |
| Fucktoy Sex Slave | 38 / 8 | **5/5** | **4/5** | **4/5** | **3/5** | Dedicated scenes and shared cards now have usable pacing and several reachable callbacks; links are still selective. |
| Man-Doll Slave | 27 / 15 | **4/5** | **3/5** | **4/5** | **3/5** | Local doll-play remains varied; shared service and classroom scenes add a few cross-category paths. |
| Pet Slave | 23 / 10 | **4/5** | **3/5** | **4/5** | **3/5** | A clear Host-led pet arc now varies agility, props, care, and optional service; cross-category links remain limited. |
| Pain & Discipline Slave | 26 / 13 | **3/5** | **3/5** | **3/5** | **3/5** | The local pool has clearer Host-led pacing and a broader sensation mix; shared paths work but remain selective. |
| Humiliation Slave | 31 / 15 | **4/5** | **4/5** | **4/5** | **3/5** | Host cues and accurate titles are more consistent; shared progression adds some cross-category links. |
| Roleplay Slave | 18 / 6 | **3/5** | **4/5** | **5/5** | **4/5** | Distinct scripted arcs remain intact, each can start independently, and the Professor scene has a shared-card callback. |
| She Wears the Pants | 23 / 8 | **3/5** | **3/5** | **3/5** | **3/5** | The household-authority premise is clearer and connects to shared report-card play; some local draws still vary in erotic focus. |
| Body Worship Slave | 23 / 6 | **4/5** | **4/5** | **3/5** | **3/5** | Strong Host voice and focused erotic premise; long scenes now page cleanly, but repeated challenge structure remains. |

## Category selection descriptions

These are the descriptions shown when a player hovers over or previews a category
during category selection.

| Category | Menu description |
| --- | --- |
| Chastity Slave | The Host turns chastity into a private game of teasing, patient service, and almost-rewards. Any device, key agreement, and playtime stay comfortable, negotiated, and easy to end. |
| Fucktoy Sex Slave | The Host turns eager service into the main event: preparation rituals, sensory games, playful denial, toy care, and spotlight performances. Each round has its own rhythm, with the couple choosing what happens next. |
| Man-Doll Slave | Under the Host's spotlight, he becomes her living doll: dressed, posed, and sent through increasingly intimate demonstrations of obedience. Can this perfect little display stay composed as the rounds heat up? |
| Pet Slave | The Host calls her devoted pet to the floor for playful obedience, eager service, and affectionate rewards. Each round deepens their owner-and-pet dynamic and tests how quickly he responds. |
| Pain & Discipline Slave | The Host tests his composure with controlled discipline and sensation. The rounds build in intensity while the couple stays within their agreed limits, turning every reaction into part of the show. |
| Humiliation Slave | The Host puts the spotlight on blushes, silly reveals, and private performance. Costume, voice, and service challenges build playful embarrassment without carrying rules beyond the scene. |
| Roleplay Slave | Choose a premise and step into character. The Host introduces the scene, then guided dialogue and follow-up draws let each short story develop before the couple chooses its ending. |
| She Wears the Pants | The Host hands her the household authority. Uniforms, small service tasks, and flirtatious challenges keep the power shift focused on her decisions, with no real chores or duties beyond the game. |
| Body Worship Slave | The Host puts her at the center of the show. Permission-led worship moves through sensory attention, specific praise, teasing, and service while she chooses the pace and what feels welcome. |

## Category notes

### Chastity Slave — 4/5

- **Current state:** 15 drawable tasks and 6 rules. The current copy has been
  re-reviewed; misleading titles now match the fictional calendar, composure,
  and check-in activities.
- **Content ratings:** Host fit **4/5** for consistent round framing; sexiness
  **4/5** for adult teasing and service options; diversity **4/5** across
  mantras, attention, fitness, and optional intimacy; escalation / links **3/5**
  for working local progression without a strong cross-category arc.
- **What works:** Negotiated play, accessible keys, time-bounded challenges, and
  clear endings keep the chastity premise playful rather than consequential.
- **Edit TODOs:** Re-review complete; preserve the fictional-only timer and
  release language in future edits.

### Fucktoy Sex Slave — 5/5

- **Current state:** 38 drawable tasks and 8 rules, including shared-category
  items. The dedicated pool contains 29 tasks and 5 rules; every entry now has
  Host framing, clearer pacing, and a distinct setup or close. The older
  missing-reference report is stale: current prerequisite targets resolve.
- **Content ratings:** Host fit **5/5** for consistent gameshow framing;
  sexiness **4/5** for teasing adult roleplay that builds anticipation without
  requiring a particular payoff; diversity **4/5** across preparation, sensory
  play, performance, toy care, and service rituals; escalation / links **3/5**
  for verified shared-card reachability and a reachable four-category capstone,
  with cross-category callbacks remaining selective.
- **What works:** Rounds use varied formats instead of repeating the same
  command sequence, and the Host guides the scene without burying the couple's
  choices or signals.
- **Edit TODOs:** The dedicated-pool content pass is complete. Review shared-card
  prerequisites and category callbacks as part of the progression map; keep
  escalation/link work open until those paths are confirmed reachable.

### Man-Doll Slave — 4/5

- **Current state:** 27 drawable tasks and 15 rules, including shared-category
  cards. The local pool contains 18 tasks and 8 rules; all were revised with
  distinct Host setups and clear, manageable instructions. The finale now
  offers a flexible runway showcase. IDs and local progression links were
  preserved, and the registry's prerequisite targets resolve.
- **Content ratings:** Host fit **4/5** for consistent Host framing in the local
  pool; sexiness **3/5** because intimate play is offered but optional;
  diversity **4/5** across styling, display, choreography, and service;
  escalation / links **3/5** for intact local sequences and selective
  cross-category callbacks. Shared-card editorial fit was reviewed in the
  completed shared-card pass.
- **What works:** The doll identity is clear, and rounds now vary between
  fashion, performance, props, choreography, and optional intimacy.
- **Edit TODOs:** Local content, finale, and shared-card editorial passes are
  complete. Add future cross-category callbacks only where they strengthen a
  selected-category arc.

### Pet Slave — 4/5

- **Current state:** 23 tasks and 10 rules. The pet framing is easy to recognize,
  and each task and rule now has a distinct Host cue or reaction. The revised
  rounds vary commands, movement, props, care, and optional intimate service.
  All local prerequisite targets resolve; links remain within this category.
- **Content ratings:** Host fit **4/5** for consistent round framing; sexiness
  **3/5** because intimate play is optional and some rounds are nonsexual;
  diversity **4/5** across agility, fetch, presentation, care, and service;
  escalation / links **3/5** for working local chains without cross-category
  callbacks.
- **What works:** The pet identity stays clear while each cue has a concrete
  action, a manageable duration, and an easy way to reset or stop.
- **Edit TODOs:** Local content and shared-card review are complete. Add
  cross-category links only where they deepen the selected-category arc.

### Pain & Discipline Slave — 3/5

- **Current state:** 26 drawable tasks and 13 rules: 23 tasks and 11 rules in
  the dedicated category file, plus shared-category cards. The local tasks now
  use clearer Host-led rounds, a wider mix of impact, posture, pressure,
  texture, and temperature play, and consistent pauses and check-ins. All
  local prerequisite targets resolve within the category.
- **Content ratings:** Sexiness **3/5** because several entries still emphasize
  sensation over erotic buildup; diversity **3/5** for the expanded range of
  activities; escalation / links **3/5** for valid local chains and verified
  shared-card reachability, with cross-category links remaining selective.
- **What works:** The rounds give the Host a clear role, state the action and
  pace, and close with a check-in or cool-down.
- **Progression review:** Shared-category reachability was confirmed in the
  four-category audit. Add future links only when they strengthen this
  category's sensation-and-discipline premise.

### Humiliation Slave — 4/5

- **Current state:** 31 drawable tasks and 15 rules, including shared-category
  items. The pool now has more direct Host framing, accurate task titles, and
  clearer options around costumes, props, intimate service, and privacy.
  Prerequisite targets resolve.
- **Content ratings:** Sexiness **4/5** for its range of erotic humiliation
  setups; diversity **4/5** across reveal, presentation, embarrassment, and
  service scenarios; escalation / links **3/5** for reachable shared paths and
  workable local sequences, with few callbacks between distinct arcs.
- **What works:** Secret reveals, costume performance, and silly service
  challenges support the humiliation premise without making embarrassment a
  real-world consequence.
- **Edit TODOs:** Content pass complete. Keep intimate contact optional and
  retain the privacy check before any recording.
- **Data cleanup:** The duplicate `hs-t02` report is stale; the current
  registry has unique IDs and no unresolved prerequisite targets.

### Roleplay Slave — 4/5

- **Current state:** 18 tasks and 6 rules. This pool has the strongest scene
  writing after Body Worship: task descriptions average about 1,816 characters,
  and 10 of 18 tasks use page breaks. The Babysitter, Professor, Boss, Piggy,
  Doctor, Landlady, Trainer, Photographer, and Princess premises can each start
  independently, with their follow-up links preserved.
- **Content ratings:** Sexiness **4/5** for sustained adult scenarios and
  anticipation; diversity **5/5** across distinct character roles and scene
  types; escalation / links **4/5** for clear internal arcs and a shared
  Professor callback.
- **What works:** The scenes provide roles, dialogue, and progression; use of
  participant-name placeholders and page breaks supports a guided experience.
- **Edit TODOs:** Content and progression pass complete. Preserve scripted
  character dialogue and premise variety when adding future callbacks.

### She Wears the Pants — 3/5

- **Current state:** 23 drawable tasks and 8 rules. The central power-reversal premise
  appears throughout the revised copy, with household authority, outfit review,
  small service scenes, and playful policy decisions. The Roleplay opening-rule
  exclusion and shared report-card callback resolve.
- **Content ratings:** Host fit **3/5** for improved but not yet uniform
  presenter cues; sexiness **3/5** for flirtatious power exchange mixed with
  practical scenes; diversity **3/5** for a more coherent household focus;
  escalation / links **3/5** for the branch exclusion and shared callback.
- **What works:** The household boss sets the ruling, while tasks stay within
  the game instead of becoming real chores or ongoing duties.
- **Edit TODOs:** The scope and progression pass is complete; continue adding
  erotic payoff without weakening the category’s household-authority premise.
- **Data cleanup:** The older duplicate `swp-t05` report is stale; the current
  integrity tests find unique registered IDs.

### Body Worship Slave — 4/5

- **Current state:** 23 drawable tasks and 6 rules. Host, contestant, challenge,
  and studio language remains consistent, and every item uses participant-name
  placeholders. Added page breaks to the final oath and multi-stage coronation
  so their instructions arrive in smaller sections. All references resolve.
- **Content ratings:** Sexiness **4/5** for its focused worship and anticipation;
  diversity **3/5** because body-area variations are strong but the host intro
  and challenge structure repeat; escalation / links **3/5** for valid
  internal buildup without references to other categories.
- **What works:** The voice is recognizable, the category premise is focused,
  and most tasks include a clear instruction sequence.
- **Edit TODOs:** Readability pass complete. Keep the page breaks in long
  sequences and vary challenge structures in future expansions.

## Progression and reference issues

The current item registry contains 304 entries, including the dedicated Host
Takeover pool, plus 9 finale entries. The integrity checks verify unique IDs
and resolved prerequisite/derequisite targets.

All 290 regular items are reachable in at least one of the 126 legal
four-category selections. The four cross-category prerequisite links and the
reciprocal Roleplay / She Wears the Pants branch are covered by the reachability
test:

- `int-r03` requires `rp-t05` from Roleplay Slave.
- `int-r10` requires `int-r08`, shared by Body Worship and Fucktoy Sex Slave.
- `int-t09` requires `swp-t04` from She Wears the Pants.
- `int-t15` requires `int-t13`, shared by Body Worship and Fucktoy Sex Slave.
  Its complete path is reachable with Man-Doll, Fucktoy, Body Worship, and
  Roleplay selected.
- `swp-r01` and `rp-r01` now mutually exclude one another as alternate
  opening rules.
- The shared Professor card names the Roleplay classroom scene; the report-card
  task calls back to both the Professor rule and household inspection.

The Host Takeover bedtime path is separate from these cross-category edges:
`swp-r01b` and `ht-t02c` now mutually exclude one another within the dedicated
Host pool.

## Cross-category review outcomes

1. Host framing is direct and category-aware; Roleplay keeps its character
   dialogue inside the scene.
2. Existing shared prerequisite links were checked across every legal
   four-category selection. Shared descriptions now name the Roleplay and
   She-Wears-the-Pants callbacks they depend on.
3. Scene instructions use a Host setup, actionable steps, optional pacing, and
   a clear close where those elements fit the category.
4. Shared-card copy emphasizes teasing and character play instead of mandatory
   endurance or future obligations.
5. Roleplay premises can start independently; their follow-up chains remain
   intact.
6. Long Body Worship scenes now use page breaks to keep instructions readable.
7. She Wears the Pants keeps household authority as its core, without real
   chore schedules or service obligations.

## Refinement handoff checklist

Track this list as the category content is revised. Leave an item unchecked
until its content and progression have both been reviewed.

**Voice target:** Use sexy, direct adult language—including words like *cock*
and *tits* when they fit—while keeping the Host playful, provocative, and
distinct across categories. The game remains consensual adult roleplay with
negotiated limits; build anticipation and escalation without forcing a specific
sexual payoff.

- [x] Chastity Slave — re-review the current worktree copy and correct titles that did not match their activities.
- [x] Fucktoy Sex Slave — revise the dedicated pool for round variety, Host framing, pacing, and clearer setups and endings.
- [x] Fucktoy Sex Slave — review shared-card prerequisites and cross-category progression/reachability.
- [x] Man-Doll Slave local pool — retain its doll identity, improve Host framing, and verify local references.
- [x] Pet Slave — vary commands and service beats while building a clearer Host-led arc.
- [x] Pain & Discipline Slave — broaden the activity and sensation mix; improve pacing and consistent limits language.
- [x] Humiliation Slave — vary the scenarios and improve Host delivery; current IDs are unique.
- [x] Roleplay Slave — preserve scene variety while connecting arcs to other selected categories.
- [x] She Wears the Pants — tighten the category promise, improve erotic focus, and review its cross-category link.
- [x] Body Worship Slave — keep its strong Host voice while varying repeated openings and challenge structure.
- [x] Review shared-card category fit and content in `server/data/new_tasks.ts`; preserve IDs, points, categories, and prerequisite links.
- [x] Validate current prerequisite/derequisite IDs and legal four-category reachability.
- [x] Improve within-category progression and shared callbacks where they strengthen selected-category arcs.
- [x] Recheck all task IDs for uniqueness and repair references affected by any ID changes.
- [x] Remove wife-directed giggle prompts from active item and finale copy.
- [x] Update the ratings and category summaries using the same rubric; explain any score that does not improve.
- [x] Run the progression/data-integrity tests and production build; one provider-dependent live Host test remains skipped.
- [x] Audit all active category, shared-card, finale, and Host Takeover task/rule copy for over-sanitization; restore displaced erotic intent while preserving IDs, points, progression, and narrow safety boundaries.

## Scope note

The active registry currently contains nine regular selectable categories.
Host Takeover is a separate dedicated progression pool, so it is not scored
above. The inventory is an editorial first pass; it does not claim every task
has been individually play-tested.
