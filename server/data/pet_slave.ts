import { Item } from "@shared/schema";

export const items: Item[] = [
  // ── PET SLAVE — RULES ──────────────────────────────────────────────────────

  {
    id: "ps-r01",
    type: "rule",
    title: "Puppy Movement Cues",
    description:
      "All right, puppy—Goddess is ready to train you. For this scene, {wife_name} can give short cues while you choose how to answer: crawl, kneel, or walk on all fours. Show me that eager pet attitude, but stay comfortable.\n\n{next_page}\n\nContestants, clear a soft path and choose a pause signal before the first command. Stand, stretch, or step out of the role whenever you need. I’m scoring commitment and character, not how long you stay low.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 12 },
    prerequisites: [],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-r02",
    type: "rule",
    title: "Puppy Identity Lock",
    description:
      "A nameless puppy? Not on my stage. Roll the die or choose your favorite: Daisy, Biscuit, Fifi, Peanut, Princess Buttercup, or Nibbles. {wife_name}, give him the name with a little flourish; {husband_name}, answer with a proud bark and a wag. The name is yours for this scene. Forget it? Just try again—no penalty, no fuss.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 10 },
    prerequisites: ["ps-r01"],
    husbandHidden: true,
    wifeHidden: false,
    diceroll: true,
    dicetype: "1d6",
  },

  {
    id: "ps-r03",
    type: "rule",
    title: "Collar and Loose Leash",
    description:
      "Goddess, your puppy’s collar look is ready for the spotlight—if you both want it. Choose a comfortable quick-release collar, keep the leash loose, and never tie it off or pull. Try it for this scene only; he can remove it at once. Puppy, sit pretty or kneel, lift your paws, and give your Owner that shameless “who, me?” grin.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r02"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-r04",
    type: "rule",
    title: "A Slobbery Drooly Puppy",
    description:
      "Oh, that ridiculous puppy face deserves its own close-up. Skip the gag: hold a soft cloth or toy and pose over a bowl while you make your best overexcited, open-mouthed pant. Keep your mouth free to speak. After twenty seconds, take a breath, sip water, and tell Goddess whether you want one more pose. I’ll award the scene for shameless commitment; a little mess just means towel time.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 14 },
    prerequisites: ["ps-r03"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "ps-r05",
    type: "rule",
    title: "No Human Furniture",
    description:
      "The sofa is Goddess’s throne tonight. Puppy, choose a soft blanket beside it and settle there while {wife_name} takes the best seat in the room. Curl up, sit pretty, or stretch out—your choice. This floor rule lasts only for the scene, and you can ask to change spots whenever you want. Keep your water and bathroom breaks yours; no leash tugging or punishment.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r04"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-r06",
    type: "rule",
    title: "Optional Tail Accessory",
    description:
      "Every puppy needs a tail worth showing off. Start with a clip-on tail or soft accessory over your clothes. If you both already enjoy a tail plug, use a familiar size with a flared base and plenty of lube; the wearer controls it, every time. Keep it to this scene and remove it if anything feels off. Now give the judges three different wags—sweet, coy, and downright desperate.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 14 },
    prerequisites: ["ps-r05"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-r07",
    type: "rule",
    title: "Puppy Prop Hump Cue",
    description:
      "Puppy, here’s your favorite prop: a clean shoe or pillow. When Goddess gives the agreed “hump” cue, drop to your forearms, lift your ass, and hump it eagerly over your underwear while she watches and teases you. Keep the round short and stop on the pause signal; no striking or holding you in position. Finish with a proud sit-pretty pose and ask if she wants another round.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r01"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-r08",
    type: "rule",
    title: "Bad Doggy Sock Rule",
    description:
      "Pick a clean sock or soft toy as the puppy’s favorite prop. He carries it in his hands or between his teeth only while he is comfortable and able to speak clearly; set it down for every check-in.\n\nWhen you say “drop it,” he places it neatly by your feet and earns a head pat for good puppy manners. The Host is looking for playful commitment, not a prop held in place all evening.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r06"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-r09",
    type: "rule",
    title: "Bladder Control Rule",
    description:
      "Potty training is pretend, contestants—the real bathroom is always yours to use. For the scene, puppy can trot over, give two barks, and ask, “May I take a break, Goddess?” {wife_name} answers yes right away; when he returns, reward him with a head pat and a “good puppy.” No holding it, no waiting, and no need to explain a real break.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 16 },
    prerequisites: ["ps-r08"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-r10",
    type: "rule",
    title: "Cleanup Pet",
    description:
      "Clean-up on aisle puppy! Hand your pet a towel or wipes and point out a harmless spill or scattered toys. He can tidy on all fours, put everything back, then report to Goddess with a proud bark. Keep mouths away from spills and cleaning products. When the set is neat, give your hardworking pet a scratch behind the ears—or let him pick his reward.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r01"],
    husbandHidden: true,
    wifeHidden: false,
  },

  // ── PET SLAVE — TASKS ──────────────────────────────────────────────────────

  {
    id: "ps-t01",
    type: "task",
    title: "Puppy Agility Round",
    description:
      "Contestants, the puppy agility round is on the floor. Clear a safe path and give {husband_name} two minutes of simple cues—“left,” “right,” “come here, boy.” He can crawl, kneel, or walk on all fours, whichever is comfortable.\n\nIf he stands or loses the role, pause for a laugh and reset the scene without punishment. Finish with a sit-pretty pose and a well-earned head pat.",
    category: "Pet Slave",
    categories: [],
    difficulty: "easy",
    points: { "Pet Slave": 8 },
    prerequisites: ["ps-r01"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t02",
    type: "task",
    title: "Puppy Name Response Test",
    description:
      "Let's test the new stage name, contestants. During a two-minute round, call it three times from different spots in the room. Each time, {husband_name} can answer with a bark, a wag, or a quick walk over for a head pat. He may crawl only if that feels comfortable. I award points for a playful response, not perfect obedience.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 10 },
    prerequisites: ["ps-r02"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t03",
    type: "task",
    title: "Leash Training Walk",
    description:
      "A slow indoor leash walk is up next, contestants. Use a comfortable quick-release collar, keep the leash loose in one hand, and agree that the handler never pulls. Walk a clear path for up to one minute, pausing for “heel,” “sit,” and “come.” The pet may walk beside you instead of crawling. Finish with a check-in and a reward of his choice.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r03", "ps-r01"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t04",
    type: "task",
    title: "Bowl Eating Challenge",
    description:
      "Bring on the bowl-service round, contestants. Choose a clean, easy-to-eat snack and set it on a plate or low table. The pet can take small bites with his hands, or try a few careful mouth-only bites if he wants; keep his face clear and stop if eating feels awkward. Finish with water and a head pat. The snack is a treat, never a condition for earning food.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r04"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t05",
    type: "task",
    title: "Furniture-Free Floor Time",
    description:
      "Puppy floor time is three minutes, contestants. Set out a clean, comfortable mat near the furniture while {wife_name} relaxes nearby. The pet may choose a sit, lie-down, or curled-up pose and can change position whenever needed. End with “come up” or “all clear,” then let him rejoin you for a cuddle or praise.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 10 },
    prerequisites: ["ps-r05"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t06",
    type: "task",
    title: "Tail-Wag Showcase",
    description:
      "Tail-wag showcase, contestants. A clip-on tail or soft accessory is the default; if both players already enjoy a tail plug, the wearer chooses a familiar size, uses adequate lubricant, and controls insertion and removal. No gag is used. Try three short wagging poses with a check-in between them, and stop immediately if anything pinches or feels uncomfortable.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r06"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t07",
    type: "task",
    title: "Pet Agility Course",
    description:
      "A short agility course is ready, contestants. Choose a comfortable crawl, kneel, or low walk along a clear, padded path to reach a soft toy and return it. Keep the round under one minute, with a rest between trips. The pet can stand or stop at any time; I score character and teamwork, not endurance.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 14 },
    prerequisites: ["ps-r07", "ps-r03", "ps-r01"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t08",
    type: "task",
    title: "Fetch and Return",
    description:
      "Fetch time, puppy—five rounds with a clean, soft toy. Toss it a short distance across the clear play area; the pet retrieves it by hand or mouth, returns it, and gives a bark or “here you go.” Offer a choice of crawl, kneel, or walk. If the toy lands awkwardly, move it closer and continue without penalty.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-t07", "ps-r07"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t09",
    type: "task",
    title: "Open Kennel Settle",
    description:
      "The kennel is open, contestants: use a comfortable blanket or open crate, never locked. Give the cue “kennel,” then let the pet settle in a position he chooses for up to one minute. Keep the leash off, leave the exit clear, and allow speech, movement, water, and bathroom breaks. End with “all clear” and a warm welcome back.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 10 },
    prerequisites: ["ps-r08"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t10",
    type: "task",
    title: "Sit Pretty Hold",
    description:
      "Puppy, sit pretty. Choose a stable seated or kneeling pose and hold it for up to twenty seconds, then relax for a praise cue. Repeat for three rounds, adding a paw-wave or a soft toy if you like. No balance strain or extra time for needing a break.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 10 },
    prerequisites: ["ps-r10"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t11",
    type: "task",
    title: "Leash & Tail Walk Combo",
    description:
      "Let's combine the leash walk and tail showcase for one short lap. Use a loose, quick-release leash and a clip-on tail; a tail plug is optional only if it is already comfortable and wanted. Give two gentle cues—“heel” and “wag”—then pause to check in. There are no leash tugs or penalties for changing the plan.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r03", "ps-r06", "ps-r07"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t12",
    type: "task",
    title: "Owner’s Relaxed Pet Break",
    description:
      "Owner, your pet has a three-minute break. {wife_name} settles in with a drink while {husband_name} chooses a comfortable spot on a blanket nearby. Invite him to offer a “sit pretty,” a paw, or a soft toy; she can respond with a head pat, praise, or a pause. No leash, plug, silence, or constant following is required. Keep water and the bathroom available, then end with a shared stretch.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 16 },
    prerequisites: ["ps-r09"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t13",
    type: "task",
    title: "Milk Bowl Pussy Lick",
    description:
      "Owner, settle comfortably while your puppy gets down between your thighs. If you both want oral service, he gives your pussy slow, tender licks and kisses, following your cues and taking his time. Keep his airway clear and let him reposition, pause, or stop whenever he needs.\n\nFinish with water, a thank-you, and whatever aftercare you both enjoy. A hand-kiss or head-pat is the nonsexual alternative.",
    category: "Pet Slave",
    categories: [],
    difficulty: "medium",
    points: { "Pet Slave": 14 },
    prerequisites: ["ps-r10", "ps-r01"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t14",
    type: "task",
    title: "Desperate Leg Hump Training",
    description:
      "Your locked little pet learns to hump his Owner’s leg while she enjoys herself. {wife_name}, settle in with your vibrator as {husband_name} crawls over and presses his caged cock against your thigh. For up to two minutes, he makes short, eager thrusts and barks, “Thank you for letting your pet hump your beautiful leg, Owner.”\n\nA familiar tail plug is optional, never required. You can touch yourself, tease him, or simply watch; either player can pause or stop, and no one is punished for coming or not coming.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 14 },
    prerequisites: ["ps-t08", "ps-r06"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t15",
    type: "task",
    title: "Bathroom Helper Puppy",
    description:
      "Bathroom-helper roleplay, contestants. Keep the actual toilet clean: give him a cloth and a spray bottle of ordinary cleaner, then ask him to wipe the outside surfaces while he says, “Thank you for teaching your pet, Ma’am.”\n\nWhen the short tidy-up is done, he reports back with a bark and earns a treat or affectionate praise. Real bathroom breaks remain private and unhurried; this task never asks anyone to lick a toilet or perform outdoors.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 16 },
    prerequisites: ["ps-r09", "ps-t10"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t16",
    type: "task",
    title: "Full Pet Circuit",
    description:
      "Three-part pet circuit, contestants: walk to the bowl and take a sip of water, fetch a soft toy, then settle on the open blanket for a few seconds. Choose a comfortable way to move and keep the full circuit under three minutes. If a step is missed, simply repeat that cue or skip it. Finish with praise and a check-in.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 14 },
    prerequisites: ["ps-t03", "ps-t06", "ps-t07", "ps-t09", "ps-t04"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t17",
    type: "task",
    title: "Puppy Crawl Greeting",
    description:
      "Puppy greeting, contestants. {husband_name} approaches by walking, kneeling, or crawling and offers a hand-kiss, a nuzzle to the thigh, or a bark from a comfortable distance. {wife_name} chooses which greeting she wants before he moves close. Keep faces and airways clear; intimate contact happens only by mutual agreement. Close with a head pat or a “good pet” line.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r03", "ps-r02"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t18",
    type: "task",
    title: "Mounting Practice for Owner",
    description:
      "Time for mounting practice, puppy. If you both want the look, wear a familiar tail plug and mount {wife_name}’s clothed leg or a pillow, making slow, eager humping motions for up to ninety seconds while she teases your cage.\n\nKeep the leash and restraints off while you move. She can cue you to pause, and you can stop or change positions whenever you like. Finish with a proud bark and an affectionate reward.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r06"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t19",
    type: "task",
    title: "Owner’s Throne-Side Greeting",
    description:
      "Owner, take your throne at the edge of a chair or bed while your pet kneels between your thighs. If both of you want oral service, let him use his tongue on your pussy while you guide him with your hands and voice; keep his face free of body weight so he can pull away and breathe easily.\n\nNo leash or ties during oral play. Check in, pause, or switch to a hand-kiss whenever either of you wants.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 16 },
    prerequisites: ["ps-t18", "ps-r03"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t20",
    type: "task",
    title: "Indoor Leash Walk",
    description:
      "A pretend potty walk is ready, contestants. Clip on a loose, quick-release leash and make a loop around the room or hallway while {wife_name} gives puppy cues.\n\nAt the “potty spot,” he performs a playful squat or paw-lift pose, then asks for a real bathroom break if needed. No tugging or public exposure; finish with praise for a well-behaved pet.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 12 },
    prerequisites: ["ps-r09"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t21",
    type: "task",
    title: "Puppy Mounting Showcase",
    description:
      "The mounting arc reaches its showcase, contestants. {wife_name} may wear her strap-on while her pet mounts her leg or the toy and humps eagerly for up to three minutes; she can tease him with her vibrator and enjoy his desperate puppy performance.\n\nAgree on the position, clothing, and pace first. Leave the leash and restraints off while he moves; either player can pause or switch to a cuddle. I award points for the erotic roleplay, not endurance or denial.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 14 },
    prerequisites: ["ps-t18", "ps-t19", "ps-r06"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t22",
    type: "task",
    title: "Evening Pet Wind-Down",
    description:
      "The pet arc is winding down, contestants. Set up a comfortable blanket or open crate for a ten-minute indoor kennel scene, keep water and the bathroom easy to reach, and leave the collar and leash untied.\n\nGive three gentle commands—“kennel,” “sit,” and “stay”—then invite the pet out for a cuddle and a check-in. No overnight restraint or sleep changes are part of this task; the scene ends when the timer does.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 18 },
    prerequisites: ["ps-t16", "ps-t20", "ps-t21", "ps-r09"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ps-t23",
    type: "task",
    title: "Ultimate Pet Training Finale",
    description:
      "Contestants, the pet finale brings back three favorite beats: a short crawl through a clear path, a sit-pretty pose, and a fetch-and-return with a soft toy. {wife_name} chooses the order and gives one command at a time.\n\nKeep the full round under five minutes, leave hands free, and pause whenever either player wants. Finish with the pet presenting the toy and saying: “Thank you for making this such a good game, Owner.” I award the finale for teamwork and character.",
    category: "Pet Slave",
    categories: [],
    difficulty: "hard",
    points: { "Pet Slave": 1000 },
    prerequisites: ["ps-t19", "ps-t21", "ps-t22"],
    husbandHidden: true,
    wifeHidden: false,
  },
];
