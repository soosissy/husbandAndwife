# Task and Rule Authoring Guide

This guide explains how to add and maintain tasks and rules in Husband Slave
Placement.

## Where content lives

Most authored content is in `server/data/`:

- `server/data.ts` combines the normal content pools and the dedicated Host
  Takeover pool.
- `server/data/host_takeover_tasks.ts` contains Host Takeover tasks and rules.
- The other files in `server/data/` contain the normal category pools.

The shared item contract is defined in `shared/schema.ts`. The client renders
the item description through:

- `client/src/components/PaginatedText.tsx`
- `client/src/components/DrawModal.tsx`
- `client/src/components/RuleDetailModal.tsx`

Descriptions are displayed as plain text with preserved line breaks. Markdown
syntax such as `**bold**` is not converted into formatted HTML.

For task and rule content, the description is the Host's spoken dialogue—not
stage directions describing what the Host does. Address the players directly
in the Host's confident, teasing Dom/Bull voice. Make the language bold,
erotic, and specific to the category; vary openings, sentence rhythms, and
challenge formats instead of repeating a stock phrase or template.

### Voice and playable detail

- Give the players a scene they can perform immediately. State who acts, where
  to begin, what to do, in what order, which cues or words to use, and when the
  task is complete. Use a short sequence, a specific count, or a time limit
  when it makes the activity easier to follow.
- Write the Host as a forceful, arousing presenter who directs the scene, not a
  neutral narrator asking the players to invent one. Use vivid, category-fit
  erotic language and confident commands; do not dilute an erotic premise into
  a prop-only substitute or clinical checklist.
- Preserve the source item's erotic premise, power dynamic, and sexual activity.
  If one prop or detail is unsafe, make the narrowest safety substitution and
  keep the rest of the scene intact. For anal insertion, use a purpose-made,
  body-safe toy with a flared base, such as a butt plug; a non-insertable prop
  may remain as a visual or roleplay element when it is safe to do so.
- Make the safe substitute imaginative and specific to the category. Preserve
  the original scene's other mechanics in a safe form—for example, attach a
  pull-string cue to the doll's clothing, never to an inserted toy.
- Avoid vague instructions such as “make it your own,” “do something sexy,” or
  “choose what happens next.” If a variation is needed, give a small set of
  concrete choices with clear actions, rather than requiring improvisation.
- Do not interrupt every beat with “if you are comfortable,” “if you both
  want,” or repeated permission questions. Treat the couple's negotiated
  boundaries and stop signal as established; include a brief, natural safety
  cue only where it is useful, and never frame a stop signal as failure.
- Make the category feel like a connected experience. Let easier draws
  establish its dynamic, later draws intensify or vary it, and capstones deliver
  a clear payoff. Keep each item self-contained enough to play when drawn.
- Keep the Host's spoken lines distinct from player instructions. When exact
  dialogue helps, write the words for them instead of asking players to invent
  a speech or improvise a response.

### Avoid premise-erasing sanitization

**Premise-erasing sanitization** happens when an edit keeps a harmless surface
detail but removes the erotic activity or power dynamic that made the original
task exciting, replacing it with a costume gag, generic prop exercise, or
clinical checklist. That is not a successful safety edit.

For example, `md-t06` (“Tampon Pull-String Doll”) was reduced to tying a ribbon
to an outfit and reciting runway lines. That removed the original lube-and-anal
plug service that connected the doll roleplay to the category. A real tampon
is not designed for rectal insertion, so the better fix is narrow: use a
purpose-made butt plug with a flared base, keep the pull-string cue attached
only to clothing, and retain the wife's tampon as a visual/roleplay cue if it
serves the scene. This keeps the erotic premise while changing only the unsafe
insertable object.

Do not shy away from sexy, kinky adult language when it fits the scene:
commands, service language, teasing, and explicit category terms are part of
the experience, not content to neutralize. Keep safety cues brief and clear,
but do not let them replace the erotic instructions.

## Basic item shape

Every item needs the following fields:

```ts
{
  id: "example-task-01",
  type: "task", // "task" or "rule"
  title: "Example title",
  description: "Instructions shown to the players.",
  category: "Chastity Slave",
  categories: ["Chastity Slave"],
  difficulty: "medium", // "easy", "medium", or "hard"
  points: { "Chastity Slave": 10 },
  prerequisites: [],
  derequisites: [],
  husbandHidden: false,
  wifeHidden: false,
}
```

### Field reference

| Field | Purpose |
| --- | --- |
| `id` | Permanent unique identifier. Prerequisites and completion history refer to this value, so do not reuse it. |
| `type` | `task` shows pass/fail controls. `rule` shows the rule acknowledgement control. |
| `title` | Item title shown in the draw modal, history, and commentary. Name placeholders also work here only if the title is passed through the name resolver. |
| `description` | The Host's spoken dialogue to the players. Plain text; supports the special tokens in this document. |
| `category` | The item’s source/display category and the default points key. |
| `categories` | Categories that can draw the item. If this array is empty, the server falls back to `[category]`. |
| `difficulty` | `easy`, `medium`, or `hard`. Used for badges and display. |
| `points` | Points awarded or removed on a normal task verdict. Usually provide a value for the item’s category. |
| `prerequisites` | Item IDs that must already be completed before this item can be drawn. Every listed ID is required. |
| `derequisites` | Item IDs that must not already be completed. If any listed ID is in the completion history, this item is never drawn. |
| `husbandHidden` | Shows a private “husband must look away” screen before the main content is available to the wife. |
| `wifeHidden` | Shows a private “wife must look away” screen before the husband’s private content/main flow. |
| `husbandDescription` | Optional private instructions shown in the `wifeHidden` flow before the normal task page. |
| `images` | Optional array of image URLs or app paths. Images render beside the description and remain mounted while pages, buttons, timers, dice, and private notes change. |
| `timer` | Enables item-level timer metadata. Supported timer types are bedtime and compliment. |
| `timerType` | Currently `"bedtime"` or `"compliment"` when `timer` is true. |
| `metronome` | Enables the floating metronome and the `{metronome_button}` reopen marker. |
| `metronomeMode` | `"bpm"` shows BPM controls, `"time"` shows duration controls, and `"both"` shows both. |
| `metronomeBpm` | Optional starting BPM. The runtime accepts values from 1 through 300. |
| `metronomeDurationSeconds` | Optional starting duration in seconds, from 1 through 3600. |
| `diceroll` | When true, renders the in-task dice roller if `dicetype` is also present. |
| `dicetype` | Dice notation such as `"1d6"` or `"2d20"`. The schema accepts one or more dice and two or more sides. |

## Name placeholders

Use these placeholders anywhere in a description:

```text
{wife_name}
{husband_name}
```

They are replaced with the names entered during setup. If a name is blank,
the fallback text is `Wife` or `Husband`.

Replacement is case-insensitive. The placeholders are resolved when the item
is rendered, so the stored task text should keep the placeholders rather than
hard-coding a player’s name.

## Paginated descriptions

### Manual page breaks: `{next_page}`

Put `{next_page}` on its own line to stop the description and show a Continue
button:

```text
Give the first instruction here.

{next_page}

Show the next instruction only after the players are ready.
```

The page before the token is shown first. The token itself is not displayed.
The player must use Continue before the next page appears.

The task’s success/failure or rule acknowledgement controls remain disabled
until the final page has been reached. A trailing `{next_page}` is treated as
an intentional final transition rather than being silently ignored.

### Automatic page breaks: `{timer_until_next:SECONDS}`

Use a numeric value after the colon to automatically advance after that many
seconds:

```text
Look at the screen and get ready.

{timer_until_next:5}

The next instruction appears automatically after five seconds.
```

Decimal values are supported:

```text
{timer_until_next:0.5}
```

There is no visible countdown built into this token. The page changes
automatically, and the task still cannot be completed until the final page is
reached.

Use `{next_page}` for a player-controlled pause and
`{timer_until_next:N}` for an automatic reveal. Do not use both when the same
page should have only one transition.

## Branching task buttons

### Syntax

Put one button token per line. The rest of that line becomes the visible
button label:

```text
Count the result, then choose the matching outcome.

{button_1} 0 points
{button_2} 1 point
{button_3} 2 or more points

{next_page}

Outcome for the first choice.

{next_page}

Outcome for the second choice.

{next_page}

Outcome for the third choice.

{next_page}

Shared closing instructions.
```

The button tokens are removed from the text and rendered as real buttons.
Clicking a button jumps to the corresponding branch page.

### Branch layout rules

The current renderer maps buttons by their order on the page, not by the
numeric value in the token. The safest pattern is:

1. Put all button lines together on one page.
2. Put `{next_page}` immediately after the button list.
3. Put exactly one branch page per button, in the same order.
4. Put `{next_page}` after the last branch.
5. Put shared closing content after that final transition.

For the example above:

- `button_1` opens the first branch.
- `button_2` opens the second branch.
- `button_3` opens the third branch.
- Continuing from any selected branch skips the other branch pages and opens
  the shared closing page.

Use contiguous button numbers (`button_1`, `button_2`, `button_3`, etc.) even
though the renderer uses their order for navigation. A button group should be
one page; multiple independent choice groups in the same description are not a
supported authoring pattern.

## Dice rolls

Add both fields to render the Host dice panel:

```ts
{
  // ...
  diceroll: true,
  dicetype: "2d6",
}
```

Supported notation is:

```text
COUNTdSIDES
```

Examples:

- `1d6` — one six-sided die
- `2d20` — two twenty-sided dice
- `3d10` — three ten-sided dice

The UI presents two local rolls:

1. **Where to mark** — the first roll must be completed first.
2. **What to mark** — the second roll becomes available afterward.

The dice values and totals are generated in the browser and are not sent to
the server as part of task completion. The UI caps the displayed roll at eight
dice and one hundred sides per die. Do not use dice notation to drive
server-side branching; write the interpretation of the result in the task
instructions.

## Private task screens

The hidden flags control who should look away before reading:

### Husband-hidden flow

```ts
{
  husbandHidden: true,
  wifeHidden: false,
}
```

The app displays a full-screen prompt telling the husband to look away. The
wife confirms when it is safe, then reads the main task.

### Wife-hidden flow

```ts
{
  wifeHidden: true,
  husbandHidden: false,
  husbandDescription: "Optional private instructions for the husband.",
}
```

The app displays a prompt telling the wife to look away. If
`husbandDescription` is present, the husband receives a private reading step
before the normal task page is shown.

Keep private content in `husbandDescription` only when it must be separated
from the normal shared task. Do not rely on hiding text with whitespace.

## Task images

Images are optional and independent from the description text:

```ts
{
  // ...
  images: [
    "/images/tasks/example-overview.webp",
    "/images/tasks/example-detail.jpg",
  ],
}
```

Put authored static files under `public/images/tasks/` and reference them with
`/images/tasks/<filename>`. Fully qualified `https://` image URLs also work.
Images are rendered in a separate gallery, so they do not change pagination or
need special tokens in `description`.

On larger screens, the gallery stays in a sticky side column while the
description is paginated in the adjacent column. On smaller screens, it stacks
above the description. In both layouts, the image component is outside
`PaginatedText`, so `{next_page}`, `{timer_until_next:N}`, choice buttons,
dice rolls, and private modifier notes do not remove or reload it.

The same optional images are shown when an active rule is reopened. If an
image cannot load, the gallery shows an explicit load error without affecting
the task text or completion controls.

## Tasks versus rules

### Tasks

For a normal task:

1. The server draws the item.
2. The item is added to `completedItemIds` immediately so it is not drawn
   again during the same run.
3. The wife chooses **Succeeded** or **Failed** after the final description
   page.
4. A successful normal task adds its point value; a failed task removes its
   point value, with the score clamped at zero.
5. The optional performance adjustment can change the final award.

The completion request uses:

```json
{
  "taskId": "example-task-01",
  "wifeInput": "pass",
  "category": "Chastity Slave",
  "tip": 0
}
```

The client sends `wifeInput: "pass"` for success and `"fail"` for failure.

### Rules

For a rule:

1. The server draws the item.
2. The rule is immediately added to `activeRules`.
3. The item is also marked in `completedItemIds`, so it is not drawn again.
4. After the final description page, the player selects **Acknowledge &
   Enact Rule**.
5. The rule remains visible in the active-rules area until manually removed.

Removing a rule only removes it from `activeRules`; it does not remove the
item from `completedItemIds`, so the same rule will not be drawn again during
that run.

## Prerequisites and draw eligibility

Use item IDs in `prerequisites` to create an ordered sequence:

```ts
{
  id: "sequence-step-02",
  // ...
  prerequisites: ["sequence-step-01"],
}
```

An item is eligible only when all of these are true:

- It belongs to at least one selected category.
- None of its categories is disabled.
- Its ID is not already in `completedItemIds`.
- Its ID is not already an active rule.
- Every prerequisite ID is in `completedItemIds`.
- None of its listed derequisite IDs is in `completedItemIds`.

Completion is recorded when an item is drawn, not only when the player marks a
task successful. A failed normal task therefore still unlocks later
prerequisites.

Host Takeover uses a separate dedicated pool from
`server/data/host_takeover_tasks.ts`. Those items are not drawn through the
normal selected-category pool.

## Categories and points

### Normal categories

For a normal item, use matching values:

```ts
category: "Pet Slave",
categories: ["Pet Slave"],
points: { "Pet Slave": 12 },
```

An item can be available from multiple categories:

```ts
category: "Body Worship Slave",
categories: ["Body Worship Slave", "Humiliation Slave"],
points: { "Body Worship Slave": 10 },
```

When a cross-category item is drawn from a selected category, the server
normalizes the returned display category and points bucket to the category
that was selected.

### Host Takeover items

Use the dedicated category consistently:

```ts
category: "Host Takeover",
categories: ["Host Takeover"],
points: { "Host Takeover": 16 },
```

Host Takeover items are progression objectives. Their point value is displayed
as a sequence objective while Host Control Mode is active rather than being
added to normal category points.

## Timers and timer types

Item-level timers are optional metadata. The supported timer types are:

```ts
timer: true,
timerType: "bedtime", // or "compliment"
```

When the first eligible bedtime rule is drawn, the server creates a seven-day
bedtime timer starting at 10:00 PM. The floating Bedtime Control widget then
provides:

- **Boob perv** — lowers the bedtime by 15 minutes and increments the
  corresponding count.
- **Ass perv** — lowers the bedtime by 15 minutes and increments the
  corresponding count.
- **Bedtime broken** — extends the timer by seven days and marks a full
  spanking as due.

The timer is stored in `gameState.bedtimeTimer`. It expires automatically
when `expiresAt` is reached. Do not invent another `timerType` without also
adding server and client handling.

### Compliment timer

Use the compliment timer for rules that expect recurring praise:

```ts
{
  timer: true,
  timerType: "compliment",
}
```

It renders a two-minute countdown and an expected-compliments counter. The
countdown updates once per second. When it reaches the end of its interval, the
counter increases by one and the countdown restarts at `02:00`. The timer is
rendered outside `PaginatedText`, so it remains visible while the description
changes pages. It is also shown when the active rule is reopened.

This item-level bedtime timer is separate from
`{timer_until_next:N}`, which only controls pagination inside one description.

## Host Takeover behavior

Host Takeover tasks and rules are selected through the dedicated
`/api/draw/host-takeover` route once Host Control Mode is accepted.

Important behavior:

- The dedicated pool respects `prerequisites`, completed IDs, and active rules.
- Host items do not award normal category points.
- The active progression category is retained in `hostTakeoverCategory`.
- `ht-t10` is the Host Finale and is the Host victory gate.
- A failed Host Finale is removed from completion history so it can be
  attempted again.

To add a regular Host Takeover step, add it to
`server/data/host_takeover_tasks.ts` with `category: "Host Takeover"`.
Prerequisites should reference IDs from the same pool when the sequence must
be ordered.

## Common authoring checklist

Before adding or changing an item:

- Use a new stable `id`.
- Set `type`, `category`, `categories`, `difficulty`, and `points`.
- Keep name placeholders as `{wife_name}` and `{husband_name}`.
- Use `{next_page}` for intentional pauses.
- Use `{timer_until_next:N}` only for automatic page changes.
- For buttons, keep labels on their token lines and place branch pages in
  button order.
- If using prerequisites, confirm every referenced ID exists.
- If using private content, test who should be looking away at each step.
- If using `diceroll`, provide valid `dicetype` notation.
- If using `timer`, use only the supported bedtime timer metadata.
- Remember that `**text**` is displayed literally; use plain-text labels and
  line breaks.

## Useful endpoints

These endpoints are useful when checking authored content:

| Endpoint | Purpose |
| --- | --- |
| `GET /api/items` | Returns the normal item catalog, including authored metadata and descriptions. |
| `GET /api/categories` | Returns the selectable normal categories. |
| `GET /api/draw/:category` | Draws an eligible normal task or rule. |
| `GET /api/draw/host-takeover` | Draws an eligible Host Takeover item after Host Control Mode is accepted. |
| `POST /api/task/complete` | Records a task pass/fail and applies normal scoring or Host Finale progression. |
| `POST /api/state` | Updates validated game state fields used by the client. |
| `POST /api/bedtime/infraction` | Records a `boob` or `ass` bedtime infraction. |
| `POST /api/bedtime/broken` | Extends an active bedtime timer and marks the spanking flag. |
