import { Item } from "@shared/schema";

export const items: Item[] = [
  // ── BODY WORSHIP SLAVE — RULES ─────────────────────────────────────────────

  {
    id: "bw-r01",
    type: "rule",
    title: "The Goddess's Permission",
    description:
      'Contestants, we have our first body-worship rule of the evening: for this scene, {husband_name} asks before giving any area of {wife_name} attention.\n\nWhen she points to a part of her body, he may ask, "May I worship you there, Goddess?" She chooses whether to say yes, redirect him, or end the round. If she agrees, he can kiss or slowly lick the chosen area and tell her what he adores about it.\n\nHe can say, "Thank you for letting me serve you, Goddess." The rule ends with tonight’s game. I award points for asking and listening—not for assuming.',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 8 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-r02",
    type: "rule",
    title: "The Filthy Little Compliment Machine",
    description:
      'Contestants, the Goddess has no use for a silent admirer. For this scene, offer a thoughtful compliment every thirty seconds while you are worshipping {wife_name}—and take a breath or pause whenever you want.\n\nTry: "Your body looks incredible tonight." "You have me completely distracted, Goddess." "I’m lucky you let me this close." "I could spend the evening admiring you."\n\nIf you go quiet, {wife_name} can invite you to try another line, but there are no strikes or penalties. I’m looking for sincerity, not a nonstop performance.',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 8 },
    prerequisites: ["bw-r01"],
    husbandHidden: false,
    wifeHidden: false,
    timer: true,
    timerType: "compliment",
  },

  {
    id: "bw-r06",
    type: "rule",
    title: "Worship the Goddess's Offering",
    description:
      'Breaking news, contestants: the Goddess has introduced a new privilege. If both want saliva play, {wife_name} may place a little spit on a clean, agreed spot of skin and say, "Worship my offering, Boy." He may kiss or lick it away and answer, "Thank you, Goddess. Even your smallest offering is a privilege."\n\nKeep it away from eyes, mouth, and broken skin. A dab of syrup on a clean spoon remains an easy prop alternative; either player can skip the contact or end the scene at any time.',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 18 },
    prerequisites: ["bw-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-r09",
    type: "rule",
    title: "The Pedestal of Devotion",
    description:
      'The Goddess’s feet have been promoted to a position of extreme importance—for this scene only. When {wife_name} puts her feet up, {husband_name} may ask, "Would you like your feet worshipped, Goddess?"\n\nIf she agrees, he kisses or gently licks her clean feet and gives each one his full attention. She chooses which foot, how long, and when the service ends. He can say, "Your feet are beautiful, and I’m lucky you let me worship them."\n\nI’m looking for a respectful ask and a relaxed answer. This rule does not continue after the game.',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 10 },
    prerequisites: ["bw-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-r10",
    type: "rule",
    title: "The Goddess's Throne",
    description:
      'And now, contestants, the ultimate status symbol: the Goddess’s throne. {wife_name}, settle in with your feet across his lap or thighs while your devoted little footrest admires you from below.\n\nKeep your weight off his face, neck, chest, and airway; he can shift whenever he needs. Let him tell you, "Your comfort comes first, Goddess," then enjoy having him right where he belongs.',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-r09"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── BODY WORSHIP SLAVE — TASKS ─────────────────────────────────────────────

  {
    id: "bw-t01",
    type: "task",
    title: "The Goddess's Hands",
    description:
      'Contestants, take a close look at the hands that run this household. {Husband_name}, ask before taking one of {wife_name}’s hands. If she says yes, offer a gentle kiss or a hand massage, then say:\n\n"These beautiful hands deserve to be treated like royalty. Thank you for letting me worship them, Goddess."\n\nTurn her hand over only if she wants, and share one specific thing you admire. She may end the round whenever she likes. Two hands, ten fingers, and one very attentive contestant—let’s see whether you notice the details!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "easy",
    points: { "Body Worship Slave": 10 },
    prerequisites: ["bw-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t02",
    type: "task",
    title: "The Toe Worship Championship",
    description:
      'Contestants, this is a detail-oriented worship round. {Wife_name}, settle into a comfortable position and offer one clean foot if you want the attention.\n\nThe contestant asks permission, then kisses each toe or traces his tongue gently along them while giving a specific compliment. He can say:\n\n"Your toes are so pretty."\n"I love being allowed this close to you."\n"You deserve to be spoiled, Goddess."\n"I’m enjoying this privilege."\n\nSwitch feet or end the round whenever you like. Keep the pace relaxed and stop if the attention is no longer comfortable. A careful contestant knows the details matter; the Goddess sets the pace.',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 12 },
    prerequisites: ["bw-r09"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t02b",
    type: "task",
    title: "The Kiss Measurement",
    description:
      "Our next challenge tests patience, precision, and how much he enjoys admiring his wife. {Husband_name}, ask before each new area, beginning wherever {wife_name} chooses. Offer a kiss or a compliment, and pause whenever she wants.\n\nWhen she says “that’s enough,” look up and say:\n\n\"I know exactly where I’d like to go next, Goddess. But wanting something doesn’t mean I’ve earned it.\"\n\nThen let her choose whether the scene ends, continues, or changes direction. No forced counting or escalation—the suspense is in the invitation.",
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-r09", "bw-t02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t04",
    type: "task",
    title: "The Underarm Scent Challenge",
    description:
      "Ladies and gentlemen, it’s time for a sensory challenge. {Wife_name}, raise one arm and invite your contestant closer if you want. He can appreciate your natural scent from a comfortable distance and say:\n\n\"Even the parts of you that you think are ordinary are beautiful to me, Goddess.\"\n\nA kiss is optional; switch sides or end the round whenever you choose. Some people buy perfume. This contestant is learning to appreciate the original fragrance—only if both players enjoy the bit.",
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t05",
    type: "task",
    title: "The Intimate Devotion Interview",
    description:
      'We’ve reached the adult questions round. I’ve prepared five prompts, and the contestant can answer honestly, pass, or choose a different question.\n\n{Wife_name}, ask one at a time:\n\n1. "What part of my body do you find most distracting?"\n2. "What would you like to admire more often?"\n3. "What do you find sexiest about the way I carry myself?"\n4. "What could I say that would make you blush?"\n5. "Why do you enjoy this roleplay?"\n\nComplete sentences are welcome, but there is no penalty for a short answer or a pass. Finish with: "I love being your devoted little admirer, Goddess."\n\nThe contestant is blushing, the Goddess is smiling, and the questions are personal. That is quality television!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-t04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t06",
    type: "task",
    title: "The Goddess's Throne Challenge",
    description: `The main event has arrived. The Goddess is invited to take her throne, and the contestant may offer his lap or thighs as a footrest if the position is comfortable for both.

Let {wife_name} rest her feet on his lap while he kneels beside the chair; keep weight away from his face, neck, chest, and airway. For up to three minutes, she may say:

"Stay there, Boy."
"Look at your Goddess."
"Tell me who is in charge."
"Ask whether I need anything."
"Thank me for allowing you to serve."

He can change position or stop at any time. A remarkable transformation: one moment he was a husband, the next he was auditioning for luxury furniture. Give the contestant a round of applause!`,
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 16 },
    prerequisites: ["bw-r10", "bw-t04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t07",
    type: "task",
    title: "The Neck-and-Ear Tease",
    description:
      'I’ve selected a more intimate challenge. This one is about anticipation, attention, and making the Goddess feel irresistible.\n\n{Husband_name}, sit or kneel beside {wife_name}. Ask before giving slow kisses along her shoulders, neck, or ears, and follow her directions.\n\nEvery minute, whisper one of these lines:\n\n"You have no idea how distracting you are."\n"I love having you this close."\n"You look absolutely gorgeous."\n"I wish I could spend the evening admiring you."\n\nKeep it to five minutes, with a check-in halfway through. No rushing to the grand prize, contestant. Sometimes the best part is making the audience wait!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 10 },
    prerequisites: ["bw-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t08",
    type: "task",
    title: "The Belly Worship Ritual",
    description: `The next prize is a personal one: the Goddess’s beautiful belly. {Wife_name}, get comfortable and invite your husband to kneel beside you.

Let his hands linger at your waist as he kisses or licks your belly, then make him tell you what he adores about your body. Try: "I love your body, Goddess. I don’t need it to look like anyone else’s. I love that it’s yours."

Keep the worship slow and sweet for three minutes. When he finishes, ask which part of you he wanted to adore most.`,
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 10 },
    prerequisites: ["bw-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t09",
    type: "task",
    title: "The Spine-Kiss Ceremony",
    description:
      'Contestant, take the long way around. {Wife_name}, sit or lie in a comfortable position. Your husband asks before offering a slow trail of kisses along your back, stopping at the shoulders, middle back, and lower back.\n\nAt each stop, he shares one specific thing he finds beautiful about you. He can finish with: "Every inch of you deserves affection, Goddess. Thank you for letting me show you."\n\nNo racing to the finish line; stop or change the route whenever you like. The contestant is taking the scenic route, and the Goddess is the destination. We advise him not to get lost!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 12 },
    prerequisites: ["bw-r01", "bw-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t10",
    type: "task",
    title: "The Double-Duty Devotion Test",
    description: `Two challenges, one contestant, one very satisfied Goddess. I’m announcing the first combination round.

{Wife_name}, choose two areas you would like your husband to admire. One may be an area from an earlier task; the other is your choice.

For each area, he asks permission, gives up to two minutes of attention through kisses or kind words, and offers one specific compliment. Stop or redirect him whenever you like.

He can finish with: "I don’t choose the prize. I’m grateful you choose to share it with me."

The difficulty has increased, but you still control the itinerary. Delicious!`,
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-t04", "bw-t05", "bw-r06"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t11",
    type: "task",
    title: "The Slow Ascent",
    description:
      'I present a classic test of self-control: the slow ascent. {Husband_name}, begin wherever {wife_name} chooses. Ask before moving to a new area:\n\n"May I move a little higher, Goddess?"\n\nShe can say yes, ask you to wait, redirect you, or end the round. At each stop, offer a compliment or a gentle kiss if she wants one. Finish with: "Thank you for deciding how far I get to go."\n\nThe contestant is making progress, but the Goddess controls the elevator. There is no express service on this show!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-t02", "bw-t02b", "bw-r09"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t12",
    type: "task",
    title: "The Extended Throne Service",
    description:
      'I’m pleased to announce an extended round for our most dedicated contestant. {Wife_name}, choose a comfortable position and decide whether your husband will offer a footrest, pillow, or personal-assistant pose for up to five minutes.\n\nTry these instructions:\n\n"Tell me how beautiful I look."\n"Ask whether I need anything."\n"Thank me for letting you stay here."\n"Tell me what you like most about being my devoted husband."\n"Would you like to change positions?"\n\nEither player can move or stop at any time. Five minutes of service, one comfortable contestant, and no commercial break. Bring your A-game!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 16 },
    prerequisites: ["bw-t06", "bw-r10"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t13",
    type: "task",
    title: "The Goddess's Command Roulette",
    description:
      'Spin the wheel! I’ve prepared a rapid-fire sequence of optional commands. {Wife_name}, read them one at a time, leaving a comfortable pause between each:\n\n1. "Sit or kneel and look at me."\n2. "Give me a compliment."\n3. "Kiss my hand, if I want one."\n4. "Tell me why I’m in charge."\n5. "Ask permission to approach."\n6. "Offer a shoulder kiss."\n7. "Tell me what makes me sexy."\n8. "Thank me for your attention."\n9. "Choose a comfortable pose."\n10. "Tell me whether you want another command."\n\nHe can pass, ask for a repeat, or suggest a new command. Ten prompts, one contestant, and no pressure to rush—the Goddess has the remote control!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-r02", "bw-r06"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t14",
    type: "task",
    title: "The Scent Appreciation Test",
    description: `Welcome to the sensory appreciation round. Choose up to three areas you feel comfortable having admired—your hair, neck, shoulders, hands, feet, or another area.

At each stop, the contestant can appreciate your natural scent from a comfortable distance, offer a gentle kiss if you want one, and say: "I love that this is part of you. I don’t need you to change it for me."

He adds one genuine compliment, then checks whether you would like to continue. Keep each stop to two minutes. Attraction is personal, specific, and not something that comes out of a bottle. Someone give this man a scorecard!`,
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 12 },
    prerequisites: ["bw-r06", "bw-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t15",
    type: "task",
    title: "The Ultimate Devotion Test",
    description:
      'Ladies and gentlemen, this is the big one. The contestant has reached the final devotion round, where attention matters more than endurance.\n\n{Wife_name}, choose up to three areas you want your husband to admire. He may spend up to three minutes on each, following your instructions and checking in before moving on.\n\nAt each stop, he can ask: "Is my service pleasing you, Goddess? Would you like anything changed?" Listen and adjust; no guessing or rushing.\n\nFinish with: "Your pleasure matters. Your comfort matters. I want you to feel adored."\n\nThat is focused devotion. The contestant has been warned, the Goddess has been briefed, and the audience is holding its breath!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 18 },
    prerequisites: ["bw-t06", "bw-r10", "bw-t09"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t16",
    type: "task",
    title: "The After-Workout Worship",
    description:
      'Special post-workout edition. The Goddess may be a little sweaty, and the contestant gets to show that admiration does not depend on perfume or perfect lighting.\n\n{Wife_name}, choose up to two areas you feel comfortable having admired. Your husband asks first, then offers affectionate words or a gentle kiss if you want one.\n\nHe can say:\n\n"You look gorgeous even when you’re sweaty."\n"I love your natural scent."\n"You don’t have to dress up for me to find you sexy."\n"I love being close to you, Goddess."\n\nKeep it to five minutes and stop whenever you like. Some contestants bring flowers; this one has appreciation duty. We call that commitment!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 14 },
    prerequisites: ["bw-r06", "bw-t04", "bw-t05"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t17",
    type: "task",
    title: "The Goddess's Relaxation Service",
    description:
      'The Goddess has earned a break. The contestant has one important job: making sure she feels adored while doing absolutely nothing.\n\n{Wife_name}, get comfortable with a book, phone, or favourite show. Your husband asks what kind of affection you would like. For up to five minutes, choose a hand kiss, shoulder massage, compliment, or simply quiet company.\n\nAfter a couple of minutes, he can ask: "Are you comfortable, Goddess? Is there anything else your devoted Boy can do?"\n\nThe Goddess gets to relax, the contestant gets a job, and this household arrangement finally makes sense!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 10 },
    prerequisites: ["bw-r02", "bw-r09"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t18",
    type: "task",
    title: "The No-Distraction Devotion Challenge",
    description:
      'I’m turning up the pressure—but only in the flirting. This challenge tests whether the contestant can keep his attention on the Goddess when she is deliberately being distracting.\n\n{Wife_name}, sit or stand in front of your husband. Wear something you feel sexy in, or let him admire you as you are.\n\nFor three minutes, he offers a compliment every thirty seconds. His hands may rest comfortably, and he can change the subject, joke, or pause whenever he likes.\n\nTry these prompts:\n\n"Tell me what you find sexiest about me."\n"What do you notice first when I walk into a room?"\n"What do you wish I knew about how attractive I am?"\n"Tell me why you enjoy being my little admirer."\n\nThe Goddess is looking spectacular, the contestant is trying to behave, and the tension in the studio is absolutely unbearable!',
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 16 },
    prerequisites: ["bw-t04", "bw-t05", "bw-r02"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t19",
    type: "task",
    title: "The Final Oath of Worship",
    description:
      "The studio is quiet, contestants. The final declaration belongs to the Goddess, and the contestant may deliver it seated or kneeling.\n\n{Husband_name}, ask before taking {wife_name}’s hands. When you are ready, read this oath slowly:\n\n{next_page}\n\n\"I am here because I adore you. I love your body, your confidence, and the way you make me feel when you take charge. I don’t worship you because you’re perfect. I worship you because you’re my Goddess, and I want you to feel beautiful, desired, and appreciated. I will ask before I act, listen when you speak, and never mistake my desires for your permission. Thank you for letting me be your devoted husband.\"\n\nAfter the oath, offer a hand kiss if she wants one. The Goddess has the final word; both players decide whether the scene ends here or continues.",
    category: "Body Worship Slave",
    categories: [],
    difficulty: "medium",
    points: { "Body Worship Slave": 12 },
    prerequisites: ["bw-r02", "bw-r10"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "bw-t20",
    type: "task",
    title: "The Goddess's Grand Coronation",
    description: `Welcome to the grand coronation, contestants. This finale can take up to thirty minutes, with breaks whenever either player wants. {wife_name} chooses the order and may shorten, replace, or skip any stage.

{next_page}

Stage one — the presentation (up to five minutes)
Name three things you find attractive about the Goddess. Be specific; the judges love a thoughtful answer.

{next_page}

Stage two — the worship (up to five minutes)
The Goddess chooses one or two areas for affectionate attention. Ask before each one and follow her directions.

{next_page}

Stage three — the commands (up to five minutes)
The Goddess chooses up to three commands from earlier challenges. Follow each one, ask for a change, or pass.

{next_page}

Stage four — the devotion (up to five minutes)
Share a compliment and one favorite memory from the game. Either player can pause between thoughts.

{next_page}

Stage five — the throne (up to five minutes)
Offer a cushion, footrest, or personal-assistant pose only if it is comfortable for both. Either player may move at any time.

{next_page}

Stage six — the coronation (up to five minutes)
Make a final declaration of devotion, then ask how the Goddess would like the game to end. She chooses a shared activity or calls the game complete.

{next_page}

Six stages, one very lucky Goddess, and a contestant who spent the evening paying attention. The crown belongs to {wife_name}; the finale ends when both players are ready.`,
    category: "Body Worship Slave",
    categories: [],
    difficulty: "hard",
    points: { "Body Worship Slave": 1000 },
    prerequisites: ["bw-t10", "bw-t12", "bw-t15", "bw-t18"],
    husbandHidden: false,
    wifeHidden: false,
  },
];
