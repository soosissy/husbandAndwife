import { Item } from "@shared/schema";

export const items: Item[] = [
  // ── INTERMEDIATE DEPENDENT — RULES (11) ─────────────────────────────────────
  // These chain directly off existing Man-Doll Slave, Humiliation Slave, Sexual Service,
  // Pain & Discipline, Fucktoy Sex Slave, and now Pegging Size Queen progression.
  // Shared cross-category rules and tasks; scene consequences end with play.

  {
    id: "int-r01",
    type: "rule",
    title: "Man-Doll Maid Uniform Lock-In",
    description:
      "Contestants, the man-doll maid gets a uniform for this scene. Choose a comfortable outfit or one accessory together—an apron, robe, skirt, or name tag. He may call {wife_name} “Mistress Maid” or “Professor” while the rule is active.\n\nA missed title earns a playful reminder, not a penalty. He can change or remove the outfit whenever he wants; the dress code ends with tonight’s game.",
    category: "Man-Doll Maid Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 22, "Humiliation Slave": 15 },
    prerequisites: ["md-r01", "md-t02", "md-t05"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r02",
    type: "rule",
    title: "Smooth-Look Grooming Option",
    description:
      "For this scene, {husband_name} may choose a smooth-look costume or optional grooming on a comfortable, non-sensitive area. No one has to shave, undress, use another person’s razor, or continue a grooming routine after the game.\n\nIf he chooses to groom, use his own clean tools and stop if anything feels uncomfortable. A missed patch earns no penalty; the Professor can award a paper “smoothest student” badge instead.",
    category: "Permanent Shaved Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 25, "Humiliation Slave": 18 },
    prerequisites: ["md-r01", "md-t02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r03",
    type: "rule",
    title: "Professor's Classroom Authority",
    description:
      "Contestants, the Professor's classroom is back in session. If you have already played the Professor's Disciplinary Meeting in Roleplay, this rule brings that character into tonight's shared-card round. {wife_name} is “Professor”; {husband_name} is her eager adult student.\n\nBefore a pretend lesson, he may ask, “What will you teach me today, Professor?” He can answer, “Thank you for the lesson,” or improvise. A forgotten title earns a teasing reminder, never a penalty. The role ends with the game.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pain & Discipline Slave": 20, "Man-Doll Slave": 12 },
    prerequisites: ["rp-t05"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r04",
    type: "rule",
    title: "Maid Service Scene",
    description:
      "Contestants, the Professor wants her man-doll maid on display. {husband_name}, choose a maid accessory or lingerie, then bring {wife_name} a drink, arrange her costume, or fold one towel while she watches from her chair.\n\nWhen you finish, kneel at her feet and report, “Your man-doll maid has completed her duties, Professor.” She can reward your service with a teasing inspection or a short kiss-and-foot-worship round. Give her a pretty presentation and make her ask for an encore.",
    category: "Man-Doll Maid Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 28, "Humiliation Slave": 20 },
    prerequisites: ["int-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r05",
    type: "rule",
    title: "Smooth-Look Inspection Scene",
    description:
      "The Professor likes her student smooth and pretty for a private inspection. {husband_name}, choose one area to present—your legs, chest, or underarms—and let her give you a slow, teasing review. If you want to shave, use your own clean razor and take your time; she may admire the result, not demand a redo.\n\nStand or kneel for your grade, Professor. A missed spot earns a dramatic “revise and resubmit,” not a punishment.",
    category: "Permanent Shaved Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 16, "Humiliation Slave": 14 },
    prerequisites: ["int-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r07",
    type: "rule",
    title: "The Professor's Voice Lesson Rule",
    description:
      "The Professor's “throat lesson” is a private oral-play scene, not a daily rule. When she gives the cue, {husband_name} may kneel and practice taking the tip of her dildo or strap-on into his mouth, kissing and licking it while she coaches him.\n\nNever push past his comfort or into his throat, and do not restrict breathing. He can pause or pull away at any time; the lesson ends with tonight's game.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "hard",
    points: { "Fucktoy Sex Slave": 22 },
    prerequisites: ["sss-t03", "sss-t06"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r08",
    type: "rule",
    title: "Pleasing a Woman Lab Rule",
    description:
      "Mmm, Professor, may your eager student practice pleasing you? {husband_name} asks, and {wife_name} chooses: mouth, fingers, or a toy. She gives him the instructions, tells him where she wants him, and lets him know exactly how well he is doing.\n\nIf she wants to change the lesson, she tells him; if he needs a pause, he says so. Class ends when the Professor dismisses her student.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 20, "Fucktoy Sex Slave": 15 },
    prerequisites: ["bw-r01", "sss-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r09",
    type: "rule",
    title: "Maid + Student Hybrid Posture",
    description:
      "For this scene, the maid may choose a comfortable “student pose”—sitting upright, standing at ease, or kneeling on a cushion. The Professor can give a verbal cue, and the student can change position whenever needed.\n\nNo slaps, planks, or posture rules carry into chores or later sessions. Award the point for a graceful pose and a clear check-in.",
    category: "Man-Doll Maid Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 19, "Pain & Discipline Slave": 12 },
    prerequisites: ["int-r01", "int-r03"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r10",
    type: "rule",
    title: "Triple Progression Showcase",
    description:
      "When the maid, smooth-look, and student storylines are complete, the Professor may combine their titles for one final scene. {husband_name} chooses a comfortable outfit, a pretend lesson, and one short service task.\n\nThis is a fictional showcase, not a permanent rule: no shaving routine, daily chores, or required title continues after the scene. Either player can change or end the roleplay at any time.",
    category: "Permanent Shaved Slave",
    categories: [],
    difficulty: "hard",
    points: {
      "Man-Doll Slave": 35,
      "Humiliation Slave": 25,
      "Submissive Student Slave": 30,
    },
    prerequisites: ["int-r04", "int-r05", "int-r08"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-r11",
    type: "rule",
    title: "Size Queen Prop Showcase",
    description:
      "The Size Queen chooses a familiar, body-safe anal toy or strap-on for tonight's scene. Use plenty of lube and let the wearer control any insertion, pace, and depth; a flared base is required for anal toys. Size is a fantasy, not a goal, and there is no need to size up.\n\nNo hourly reports, punishment, or weekly practice. Stop for discomfort and put the toy away when the game ends.",
    category: "Pegged Hole Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pegged Hole Slave": 20, "Fucktoy Sex Slave": 15 },
    prerequisites: ["sss-t16", "sss-t14"],
    husbandHidden: false, // Anal prep + basic pegging
    wifeHidden: false,
  },

  // ── INTERMEDIATE DEPENDENT — TASKS (20) ─────────────────────────────────────
  // Original 15 + 5 new Size Queen tasks integrated at the end

  {
    id: "int-t01",
    type: "task",
    title: "Man-Doll Maid House Service Drill",
    description:
      "Contestants, the maid has a five-minute service showcase. Choose one safe, in-room task—fold a towel, arrange a few props, or present a drink—while the Professor watches from her chair.\n\nThe outfit is optional and can be changed at any time. Give a curtsy or a polished report when the task is done; a stumble earns a playful redo only if both want one. I’m scoring character and presentation, not chores or endurance.",
    category: "Man-Doll Maid Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 15, "Humiliation Slave": 10 },
    prerequisites: ["int-r01", "md-t04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t02",
    type: "task",
    title: "Smooth-Look Portrait",
    description:
      "The Professor is preparing a smooth-look portrait. Choose a comfortable outfit, a removable accessory, or—only if already planned and wanted—a small grooming detail using your own clean tools. No one has to undress or shave for the game.\n\nPose for an imaginary portrait, then offer the Professor a confident line: “The look is complete, and the student is ready for review.” She may award a paper badge for style. Either player can change the plan or stop at any time.",
    category: "Permanent Shaved Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 18, "Humiliation Slave": 12 },
    prerequisites: ["int-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t03",
    type: "task",
    title: "The Final Smooth-Look Reveal",
    description:
      "The second portrait is ready, but the student chooses the look. Pick a comfortable outfit or accessory and present two details for the Professor's review. If you both already planned a grooming detail, keep it optional, use personal clean tools, and skip any area that feels sensitive.\n\nThe camera stays off unless both give a fresh yes, and no image is required. Close with, “Thank you for appreciating my presentation, Professor.” The look ends with tonight's scene.",
    category: "Permanent Shaved Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 22, "Humiliation Slave": 15 },
    prerequisites: ["int-t02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t04",
    type: "task",
    title: "Professor's Spanking Lesson",
    description:
      "The Professor has prepared a lesson in composure. First agree whether any spanking is welcome, what level feels comfortable, and which signal pauses the scene. If either of you would rather skip impact, use a cushion, a hand-clap, or a spoken count as the prop.\n\nThe student may count up to five agreed, gentle taps over clothing, then choose a line from the lesson: “I heard the Professor, and I’m ready to try again.” No extra strokes for a reaction. Close with a check-in.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pain & Discipline Slave": 18, "Man-Doll Maid Slave": 12 },
    prerequisites: ["int-r03", "pd-t01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t05",
    type: "task",
    title: "The Professor's Voice Lesson",
    description:
      "Class is in session, contestants. If both want oral play, the student kneels and takes the tip of the Professor's dildo or strap-on into his mouth, kissing and licking it while she gives him a teasing grade.\n\nKeep the toy out of his throat and let him pull away or pause for breath whenever he wants. The Professor may ask for one playful encore, or switch to a spoken line. End with a check-in and her final grade.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "hard",
    points: { "Fucktoy Sex Slave": 20 },
    prerequisites: ["int-r07", "sss-t03"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t07",
    type: "task",
    title: "Pleasing a Woman Lab Practical",
    description:
      "Contestants, the lab practical measures how well the student attends to his Professor. {wife_name} chooses a short service scene—mouth, fingers, or a toy—and tells {husband_name} exactly where and how she likes to be touched.\n\nHe follows her cues, asks before changing activities, and may pause at any time. The Professor can offer one adjustment, then invite him to try it. No clamps or repeat are required; close by naming one detail that felt good.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 22, "Fucktoy Sex Slave": 18 },
    prerequisites: ["int-r08", "bw-t06"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t08",
    type: "task",
    title: "The Man-Doll Maid's Prop Parade",
    description:
      "The Professor calls for a prop parade. Choose one comfortable accessory and carry a tray, folded towel, or toy prop across a clear room at an easy pace. The maid may stop to present it with a curtsy or a line from the scene.\n\nNo toy is inserted or pulled, and no clothing or body change is required. The Professor awards style points for the reveal; a dropped prop gets a laugh and an optional second take.",
    category: "Man-Doll Maid Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 20, "Fucktoy Sex Slave": 15 },
    prerequisites: ["int-r01", "int-r02", "sss-t18"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t09",
    type: "task",
    title: "Professor's Househusband Report Card",
    description:
      "Contestants, the Professor has received a househusband inspection report. If you have played both the Professor's classroom rule and the She Wears the Pants inspection, call back one favorite moment from each.\n\nWrite or improvise three report-card notes: one household skill, one moment of flirtatious obedience, and one compliment for the head of the house. The student may sit, dictate, or shorten the list. The Professor gives a teasing grade and one optional encore—no spelling penalties or physical correction.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "medium",
    points: { "Humiliation Slave": 16, "Pain & Discipline Slave": 12 },
    prerequisites: ["int-r03", "swp-t04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t10",
    type: "task",
    title: "The Smooth-Look Maid Encore",
    description:
      "The Professor has paired the smooth-look portrait with a short maid encore. Pick a comfortable outfit or accessory, then complete one tiny prop task—fold a towel, arrange the tray, or return the costume pieces.\n\nAny grooming is optional and stays within the couple's prior agreement; there is no weekly routine, permanent dress code, or extra work after the game. The Professor gives a playful review, and the maid chooses the closing pose.",
    category: "Permanent Shaved Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 25, "Man-Doll Maid Slave": 18 },
    prerequisites: ["int-r02", "int-t03"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t12",
    type: "task",
    title: "Full Man-Doll Maid Student Inspection",
    description:
      "The Professor's inspection combines the student and man-doll maid roles. Choose an outfit detail, a comfortable pose, and one short line to present; the Professor may ask about the costume or request a theatrical turn.\n\nNo body inspection, insertion, forced posture, or correction is part of the round. The student can change clothes, sit down, or skip any prompt. End with a report on which role felt most fun.",
    category: "Man-Doll Maid Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 26, "Submissive Student Slave": 22 },
    prerequisites: ["int-r09", "int-r05"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t13",
    type: "task",
    title: "Pleasing Lab Endurance Test",
    description:
      "The lab is ready for its final practical. The Professor chooses up to three short beats of service: oral attention, finger play, or a toy she enjoys. {husband_name} follows her directions and checks in before moving to the next beat; she can savor the attention and tell him what to change.\n\nPause or stop whenever either player wants. There is no stillness test, punishment, or restart—only the Professor's verdict on how attentive her student was.",
    category: "Submissive Student Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 24, "Fucktoy Sex Slave": 18 },
    prerequisites: ["int-t07"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t14",
    type: "task",
    title: "The Maid's Curtain Call",
    description:
      "The Professor calls her maid for one final, five-minute curtain call. {husband_name} brings her a drink or arranges her accessories, then kneels at her feet in his chosen maid outfit and gives a neat little report.\n\nIf the Professor accepts his work, she may reward him with a kiss, foot worship, or a few minutes of oral service. He can ask for a pause, and when she dismisses him the uniform comes off and class is over.",
    category: "Man-Doll Maid Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 30, "Humiliation Slave": 18 },
    prerequisites: ["int-r04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t15",
    type: "task",
    title: "The Triple-Role Showcase",
    description:
      "Contestants, the maid, student, and smooth-look storylines meet for one optional showcase. Choose a comfortable costume detail, a brief classroom line, and one short service task from earlier draws. The couple decides the order and may replace any stage with a compliment or a pose.\n\nKeep the whole scene to ten minutes or less, with pauses whenever needed. No grooming, sexual activity, or repeated attempt is required. The Professor awards the badge for creativity and communication; the roles end when the show does.",
    category: "Permanent Shaved Slave",
    categories: [],
    difficulty: "hard",
    points: {
      "Man-Doll Slave": 40,
      "Submissive Student Slave": 35,
      "Humiliation Slave": 25,
    },
    prerequisites: ["int-r10", "int-t10", "int-t12", "int-t13"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── PEGGING SIZE QUEEN TASKS (integrated) ───────────────────────────────────

  {
    id: "int-t16",
    type: "task",
    title: "Size Queen's First Showcase",
    description:
      "The Size Queen's first showcase is an anal-play scene, not a size contest. Choose a familiar flared-base plug or strap-on, use plenty of lube, and let {husband_name} control insertion, pace, and depth. {wife_name} can watch, tease, or wear the harness if you both want pegging.\n\nNo size increase or fixed duration is required. Stop if anything hurts, then finish with a check-in and put the toy away together.",
    category: "Pegged Hole Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pegged Hole Slave": 18, "Fucktoy Sex Slave": 12 },
    prerequisites: ["int-r11"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t17",
    type: "task",
    title: "The Size Queen's Review",
    description:
      "The Size Queen has returned to judge the showcase. Choose a comfortable toy prop or an imaginary catalog, then describe three qualities you would look for: color, shape, or a dramatic name.\n\nIf both players want intimate play, they choose the activity and pace together before beginning; there is no requirement to insert or increase size. A pause ends the round without penalty. Close with the contestant's mock review.",
    category: "Pegged Hole Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pegged Hole Slave": 20, "Fucktoy Sex Slave": 14 },
    prerequisites: ["int-t16"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t18",
    type: "task",
    title: "Two-Prop Spotlight",
    description:
      "The Size Queen presents two props: a familiar flared-base plug and her strap-on. Choose one for intimate play and keep the other as a teasing prop; use plenty of lube and let {husband_name} set the pace and depth.\n\nNo fisting, simultaneous insertion, or size challenge. Either player can pause or switch to a verbal scene, and the Queen announces which toy earned the best review.",
    category: "Pegged Hole Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pegged Hole Slave": 22, "Pain & Discipline Slave": 16 },
    prerequisites: ["int-t17", "sss-t20"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t19",
    type: "task",
    title: "The Grand Catalog Presentation",
    description:
      "The final catalog is open. The Size Queen chooses a toy prop, a comfortable outfit detail, or an imaginary item and directs a short, in-character presentation. The contestant may hold the prop, describe it, or give a mock demonstration without using it on the body.\n\nKeep the path clear and hands free; no restraints, size targets, or endurance test. Either player can pause, change the idea, or end the scene. Award the round for an inventive pitch.",
    category: "Pegged Hole Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pegged Hole Slave": 25, "Fucktoy Sex Slave": 18 },
    prerequisites: ["int-t18"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "int-t20",
    type: "task",
    title: "The Size Queen's Grand Finale",
    description:
      "Contestants, the Size Queen's arc closes with her favorite anal-play scene. Choose a body-safe strap-on or prostate toy with a flared base, add plenty of lube, and let {husband_name} guide the pace while {wife_name} takes the lead and teases him about being her willing toy.\n\nKeep the scene comfortable and stop for pain or numbness. No orgasm rule, recording, or future training is involved; finish with aftercare and a relaxed check-in.",
    category: "Pegged Hole Slave",
    categories: [],
    difficulty: "hard",
    points: {
      "Pegged Hole Slave": 30,
      "Humiliation Slave": 20,
      "Body Worship Slave": 15,
    },
    prerequisites: ["int-t19", "sss-t14"],
    husbandHidden: false,
    wifeHidden: false,
  },
];
