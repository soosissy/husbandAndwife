import { Item } from "@shared/schema";

export const items: Item[] = [
  // ── MAN-DOLL SLAVE — RULES ─────────────────────────────────────────────────

  {
    id: "md-r01",
    type: "rule",
    title: "Dollies Have Accessories",
    description:
      "A man-doll is never quite finished without one signature accessory. {husband_name}, choose a clip, ribbon, headband, or bright bow, then let {wife_name} place it where it feels secure. Give the judges a slow turn so they can admire the look. You can remove it whenever you want; I’m scoring style, not discomfort.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "md-r01b",
    type: "rule",
    title: "Valentine’s Day Upgrade",
    description:
      "Valentine’s special, contestants! Pick a washable face color or a heart-shaped accessory, then let {husband_name} choose where it goes—a cheek, a shirt, or a paper heart pinned to the outfit. Check the design in the mirror before the reveal; any change is fair game. Finish with a pose and one compliment worthy of the holiday.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "md-r02",
    type: "rule",
    title: "Tailored Silhouette",
    description:
      "Doll, give me that tailored silhouette—if you both want the look. Choose a properly fitted fashion corset or soft waist belt and follow its instructions; you should breathe and move easily, never tighten it to change your measurements. Strike a comfortable pose and say, “This man-doll is dressed for the spotlight.” This rule lasts only tonight, and the garment comes off if it pinches, hurts, or affects your breathing.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-r03",
    type: "rule",
    title: "Soft-Fill Silhouette",
    description:
      "Ready for a new silhouette? If {husband_name} wants, add a soft bra over a shirt with light fabric padding. Keep the straps comfortable and leave breathing and movement unrestricted. Hold a favorite pose for thirty seconds, then give the judges a slow turn. I want one detail from each of you: what shape or color makes this look work?",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-r04",
    type: "rule",
    title: "Flawless Nail Rule",
    description:
      "Hands on display, doll! Choose polish, press-ons, or removable stickers together, then give them the proper time to dry. For the rest of the game, show off those polished hands with one slow doll gesture whenever I call “hands on display.” A smudge is just a live makeover; change or remove the look whenever you like.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-r05",
    type: "rule",
    title: "No-Pockets Handbag Rule",
    description:
      "No pockets on this runway, darling—just a light handbag and a few harmless essentials. Agree where it can be set down, then listen for my “bag check” cue. {husband_name}, present one item with a dramatic introduction as if it belongs in the season’s collection. Forget the cue? Reset and give me another take; no penalty.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-r07",
    type: "rule",
    title: "Smooth-Front Costume",
    description:
      "For this look, I want a smooth front and one clever costume detail: a soft fabric panel, a bow on clothing, or something else removable. Nothing gets attached to skin or a device. If you already use a chastity device, stick to its agreed fit and access plan, and skip anything that could snag. When I say “front and center,” {husband_name}, give us a brief reveal. This rule ends with the game.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 14 },
    prerequisites: ["md-r05"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-r08",
    type: "rule",
    title: "Optional Service Cue",
    description:
      "Man-doll, when {wife_name} says “doll service,” kneel between her thighs and give her one minute of slow oral worship. Start with kisses along her inner thighs, then follow her cues—“softer,” “steady,” or “hold”—as you focus your tongue where she directs. Keep the agreed stop signal available; when it is used, stop at once.\n\nWhen she says “runway,” lift your head, kiss her hand, and return to your doll pose. The request is the cue; your attention is the service.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── MAN-DOLL SLAVE — TASKS ─────────────────────────────────────────────────

  {
    id: "md-t01",
    type: "task",
    title: "Panties Inspection",
    description:
      "Wardrobe inspection, doll. Choose the panties or costume layer you’re comfortable showing; wear it over your clothes or change in private. Hold a relaxed pose for twenty seconds and tell the judges, “This man-doll is ready for the runway.” {wife_name}, name one detail you like. If either of you wants a different look, swap it or skip the reveal.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "easy",
    points: { "Man-Doll Slave": 8 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t02",
    type: "task",
    title: "Quick Doll Outfit Pick",
    description:
      "Ninety seconds on the clock! Pick two or three outfit options and build your favorite man-doll look. {husband_name}, give us a runway turn and announce, “This man-doll chose a look for the spotlight.” {wife_name}, name one detail you’d keep and one playful change. If the outfit misses, swap a single item for a second reveal—we’re styling together, not chasing a perfect score.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t03",
    type: "task",
    title: "Blush Circle Rush",
    description:
      "Makeup rush, doll: ninety seconds for two rosy cheek circles with washable, skin-safe color. Go sweet and symmetrical or make the look deliciously over-the-top. When the timer ends, check the mirror and let the judges score color, balance, and commitment. If your skin objects, wash it off and use stickers or paper hearts instead. No repeat is required.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 14 },
    prerequisites: ["md-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t04",
    type: "task",
    title: "Living Doll Display",
    description:
      "Contestants, our living doll is ready for a very private display. {husband_name}, wear the doll outfit or underwear, then stand with your hands behind your back and your chin lifted. {wife_name}, circle him slowly, stroke his chest and thighs, and press a teasing kiss to his stomach while he holds the pose.\n\nAfter thirty seconds, say “turn” and let him show you his back; then say “showtime” and pull him into a kiss. Keep the round under ninety seconds. My audience wants a doll who can hold still while his owner takes her time.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 14 },
    prerequisites: ["md-t02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t05",
    type: "task",
    title: "Provocative Pose Show",
    description:
      "Five poses, no photographs—this runway is all for the two of you. Pick stable, comfortable positions and name each one: “porcelain prince,” “display model,” or something much naughtier. Hold each for a few seconds, then let {husband_name} choose the finale pose and declare, “This man-doll is ready for the spotlight.” I’m scoring variety and nerve.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-t04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t06",
    type: "task",
    title: "Tampon Pull-String Doll",
    description:
      "Listen up, my pretty little doll. Tonight you're dressed for display and plugged for your owner's pleasure. {husband_name}, set out lube and a clean, flared-base butt plug. Coat the plug and your entrance, then ease it in slowly, keeping the base outside. Put the wife's tampon beside the mirror as the teasing accessory that inspired this routine; it stays outside your body. Tie a ribbon to the back of your outfit only—never to the plug.\n\n{wife_name}, give three light pulls on the ribbon. On each pull, he freezes, turns to show his doll's figure, and says in order: “Your plugged doll is ready, Ma’am.” “Admire your obedient doll.” “One more pull, Goddess.” Hold each pose for five breaths, then finish with a slow turn and bow. Use your agreed stop signal; pain means the plug comes out and the scene ends.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 14 },
    prerequisites: ["md-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t07",
    type: "task",
    title: "Display Composure Test",
    description:
      "Let’s test that display composure. Choose a steady standing or seated pose and hold your polished doll expression for ten seconds. Between rounds, relax, stretch, and decide whether to continue. A blank stare is lovely, but a dramatic pout or pageant smile may steal the show. Three quick rounds, then name your favorite pose.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-t06"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t08",
    type: "task",
    title: "Handbag Fetch Drill",
    description:
      "Bag check! Pack the light handbag with four small, harmless items. I’ll name them one at a time; {husband_name}, you have fifteen seconds to find each one and present it with a doll-like flourish. Wrong item? Put it back and take another look. I’m judging that pretty presentation every bit as much as your speed.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 10 },
    prerequisites: ["md-r05"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t09",
    type: "task",
    title: "Stagehand Errand",
    description:
      "Stagehand, we need this set ready in sixty seconds. Gather five soft items or fold one small towel, keeping that graceful doll posture without a corset or restricted movement. At the halfway cue, freeze for a pose and announce, “This man-doll keeps the set in order.” Finish with a tidy space and a little flourish for the judges.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t10",
    type: "task",
    title: "Doll Runway",
    description:
      "Own this runway, doll. Walk the clear, level path at a comfortable pace for up to one minute, then give me a turn and a curtsy. Flats or bare feet are perfect; heels and tiptoes are optional only if you feel steady. Finish with, “This man-doll owns the runway,” and tell the judges which detail deserves their attention.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t11",
    type: "task",
    title: "Glossy Nail Touch-Up",
    description:
      "Time for a glossy-hands touch-up. Choose polish, press-ons, or stickers and work seated at a steady table. Let the product dry as directed, then present both hands with three slow doll gestures. Smudge something? That’s a live makeover—fix it or switch to stickers. No restart; just give me your prettiest hands.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "easy",
    points: { "Man-Doll Slave": 8 },
    prerequisites: ["md-r04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t12",
    type: "task",
    title: "Mini Doll Gauntlet",
    description:
      "Two-minute doll calibration! Thirty seconds for an accessory, thirty to fetch one item from the handbag, thirty for a runway turn, and thirty for your signature pose. Swap any step or ask for one reset. At the buzzer, say, “This man-doll is ready for the spotlight.” I’m scoring variety, not perfection.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 14 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t13",
    type: "task",
    title: "Every good doll has moving parts",
    description:
      "Every doll needs a signature move. {wife_name}, show him one simple dance step or a three-move sequence, then tap the air like you’ve pressed his imaginary button. {husband_name}, give it a try; you may ask for one replay. Name the move and perform it together once for the judges. There’s your new feature!",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t14",
    type: "task",
    title: "Optional Intimate Doll Service",
    description:
      "Doll, your mouth is part of the show. In your doll outfit, kneel between {wife_name}'s thighs and give her one minute of slow oral service: kiss each inner thigh, then use your tongue where she directs. She gives the cues “softer,” “steady,” and “hold”; obey each one at once and keep your eyes on her when she calls “look.”\n\nThe agreed stop signal ends the scene immediately. Otherwise, finish when she says “runway,” kiss her hand, and strike your signature doll pose. Serve her with focus, not a hurried little performance.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "medium",
    points: { "Man-Doll Slave": 12 },
    prerequisites: ["md-r08"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t15",
    type: "task",
    title: "Toy Showcase",
    description:
      "Bring out the star accessory, my plugged little doll. {husband_name}, lay out a clean, flared-base butt plug and lube. Coat the toy and your entrance, then ease it in at your own pace; keep the base outside. Stand in your doll outfit, hands behind your back, and give {wife_name} a slow turn so she can admire the silhouette.\n\nShe gives three cues—“front,” “back,” and “pose”—and you answer each with a deliberate turn or still pose. Hold the final pose for five breaths, then bow and say, “This man-doll is dressed and plugged for your pleasure, Ma’am.” No size target; stop for pain.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 14 },
    prerequisites: ["md-t06", "md-t14"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t16",
    type: "task",
    title: "Anticipation Drill",
    description:
      "Three beats, doll. First, kneel beside the bed while {wife_name} uses her vibrator; keep your hands behind your back and praise her in a low voice. Second, give her one minute of the oral service from your rule, following her “softer,” “steady,” and “hold” cues. Third, rise, turn slowly in your doll outfit, and present your decorated cage or panties for her inspection.\n\nPause between beats and keep your agreed stop signal available. Finish on your knees with your eyes lifted to her. Build the anticipation; her pleasure is the show.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 14 },
    prerequisites: ["md-t14"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t17",
    type: "task",
    title: "Doll’s Reward Request",
    description:
      "After all that posing, your doll gets one reward—and {wife_name} chooses it. {husband_name}, kneel, lift your chin, and ask, “What reward has your man-doll earned, Ma’am?” She chooses one: a slow kiss, thirty seconds of stroking while she watches, or one minute of praise as he holds his best doll pose.\n\nHe accepts her choice with “Thank you, Ma’am,” then performs it exactly as directed. Keep any toy within your agreed limits and use the stop signal if needed. No bargaining for a second prize; the anticipation is part of the reward.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 16 },
    prerequisites: ["md-r07", "md-t16"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "md-t18",
    type: "task",
    title: "Full Doll Service Gauntlet",
    description:
      "Final showcase, contestants: three acts, each one minute. First, {husband_name} kneels between {wife_name}'s thighs and gives her slow oral service. Second, he lies on his side with knees bent, coats the agreed flared-base butt plug with lube, and eases it in while she gives the cues “more,” “hold,” and “stop.” Third, he kneels beside her as she uses her vibrator and presents his doll outfit for her inspection.\n\nPause between acts and keep the agreed stop signal available. When she is finished, he bows and says, “Your doll served beautifully, Ma’am.” One Goddess, one plugged-in performance, a proper curtain call.",
    category: "Man-Doll Slave",
    categories: [],
    difficulty: "hard",
    points: { "Man-Doll Slave": 1000 },
    prerequisites: ["md-t15", "md-t16"],
    husbandHidden: false,
    wifeHidden: false,
  },
];
