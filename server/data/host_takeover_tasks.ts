import { Item } from "@shared/schema";

type BedtimeChoiceId = 1 | 2 | 3 | 4;

type BedtimeChallengeBranch = {
  choiceId: BedtimeChoiceId;
  name: string;
  message: string;
  challenge: string;
  result: string;
};

const BEDTIME_CHALLENGES: BedtimeChallengeBranch[] = [
  {
    choiceId: 1,
    name: "James F.",
    message:
      "“I like the idea of a husband earning his bedtime by showing what he can do. Let’s see how long he can hold a plank.”",
    challenge:
      "Challenge — Five-minute plank\nHold a steady plank for up to five minutes. Keep a straight line from shoulders to heels and breathe normally. Stop if you feel pain, dizziness, or need a break.",
    result:
      "If he completes five minutes with steady form, bedtime stays 11:00 pm. If he stops after 3:00 but before 5:00, bedtime is 10:00 pm. If he stops after 2:00 but before 3:00, bedtime is 9:00 pm. If he stops before 2:00, bedtime is 7:30 pm.\n\nAnnounce the result and have him repeat the bedtime back to you.",
  },
  {
    choiceId: 2,
    name: "DeShawn C.",
    message:
      "“A woman like you deserves confidence. Ask your husband to measure up and see how he handles the comparison.”",
    challenge:
      "Challenge — Length comparison\nOnly if you are both comfortable, measure his erect length from the base to the tip and have him say the number aloud. If either of you would rather not do this measurement, choose another challenge instead.",
    result:
      "At 6.0 inches or more, bedtime stays 11:00 pm. From 5.0 to under 6.0 inches, bedtime is 10:00 pm. From 4.0 to under 5.0 inches, bedtime is 9:00 pm. Under 4.0 inches, bedtime is 7:30 pm.\n\nAfter he gives the measurement, announce the result and have him repeat the bedtime back to you.",
  },
  {
    choiceId: 3,
    name: "Raphiel F.",
    message:
      "“I dress well and stay in shape because confidence matters. Your husband gets a short quiz: if he answers like a beta, send him to bed early.”",
    challenge:
      "Challenge — Manly or beta?\nAsk these three questions and count one beta point for each listed answer:\n\n1. “Have you ever worn panties?” — Yes earns one point.\n2. “Would you be upset if your wife locked you in chastity for a month?” — Any answer other than a confident “no” earns one point.\n3. “Does part of you like the idea of your wife setting your bedtime?” — Yes or an unsure answer earns one point.",
    result:
      "Zero points: bedtime stays 11:00 pm. One point: bedtime is 10:00 pm. Two points: bedtime is 9:00 pm. Three points: bedtime is 7:30 pm.\n\nAnnounce the score and bedtime. Then tell him, “Real men don’t need their wives to tuck them in this early. You, however…”",
  },
  {
    choiceId: 4,
    name: "Tyrone C.",
    message:
      "“Ayo bitch, don't worry, if your husband can’t keep up with me, you can send him to bed early—then come look at my photo some more.” (sorry for the language, this was the tamest version we could talk him down to)",
    challenge:
      "Challenge — Push-up test\nCount only push-ups done in a row, without breaks or lowering himself and resting on the ground. With a straight body, chest lowered close to the floor, and arms fully extended at the top. Stop if he feels pain or dizziness.",
    result:
      "Forty or more clean push-ups: bedtime stays 11:00 pm. Thirty to 39: bedtime is 10:00 pm. Twenty to 29: bedtime is 9:30 pm. One to 19: bedtime is 8:00 pm. No clean push-ups: bedtime is 7:00 pm.\n\nAnnounce the result and have him repeat the bedtime back to you. If he ever wants to renogiate his bedtime, he'll have to redo this challenge",
  },
];
const BEDTIME_INTRO =
  "Oh, this is going to be fun. {wife_name}, keep {husband_name} facing away from the screen while you choose a challenger. His starting bedtime is 11:00 pm; the challenge you select will determine whether it stays there or moves earlier.\n\nEach challenger has sent a message and a test. Choose one, then show him only that branch.";

const BEDTIME_SHARED_ENDING =
  "Whatever challenge you chose, set the bedtime from that result and have him repeat it back to you. Treat any bedtime beyond tonight as a shared role-play agreement, and pause or stop if either of you wants to.\n\nYou may stay up as late as you like. The Host is pleased to see you choose the challenge—and the bedtime—together.";

function buildBedtimeDescription(): string {
  const buttons = BEDTIME_CHALLENGES.map(
    ({ choiceId, name }) => `{button_${choiceId}} ${name}`,
  ).join("\n");
  const blocks = [
    BEDTIME_INTRO,
    "{next_page}",
    `Choose one challenger. Press one button to open that challenge.\n\n${buttons}`,
    "{next_page}",
  ];

  for (const branch of BEDTIME_CHALLENGES) {
    blocks.push(
      [
        `**Message from ${branch.name}**`,
        `{choice_${branch.choiceId}}`,
        `{image_${branch.choiceId}}`,
        branch.message,
        branch.challenge,
      ].join("\n\n"),
      "{next_page}",
      branch.result,
      "{choice_end}",
    );
  }

  blocks.push(BEDTIME_SHARED_ENDING);
  return blocks.join("\n\n");
}

export const items: Item[] = [
  // ── HOST TAKEOVER — RULES & TASKS ──────────────────────────────────────────

  {
    id: "swp-r01b",
    type: "rule",
    title: "Are You a Respectful Man? Or Just Immature?",
    description:
      "Mmm… look at you two. I love feeling in charge, don't you {wife_name}?\n\n But I don't love how much your hubby keeps perving on you. A little bit too much for this category in my opinion... Time to teach him some respect. I am going to enjoy every second of this.\n\nAdding this rule starts a timer on the screen, beginning at 10 PM. That is {husband_name}’s new bedtime for the next seven days. \n\nDuring the game, {wife_name} can press either of the two buttons under the timer — labelled ‘boob perv’ and ‘ass perv’ — every time she catches him staring at her like a desperate little boy.\n\nEach press lowers his bedtime. Breaking bedtime for any of the next seven days extends it another full week AND requires a proper spanking from {wife_name}.\n\nIf he's going to make any progress in this category, we'll have to teach him exactly who is in charge. The Host is smiling already.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "hard",
    points: { "Host Takeover": 12 },
    prerequisites: [],
    derequisites: ["ht-t02c"],
    husbandHidden: false,
    wifeHidden: false,
    timer: true,
    timerType: "bedtime",
  },

  {
    id: "ht-t01",
    type: "task",
    title: "The Host’s Throat Inspection",
    description:
      "Alright, my slaves… Let’s see which of you is the more skilled slut. {wife_name}, please select two dildoes for you and your hubby to use. Take turns deepthroating your dildos. She will be my judge. I want real effort, real eye contact with the camera if you can, and no half-hearted attempts.\n\nWhoever can take a great amount (percent) of their dildo into their mouth wins the deepthroat competition earns a special privilege: they may choose to pass one future task as a success without having to actually perform it.\n\nThe Host is watching. Impress me.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "medium",
    points: { "Host Takeover": 10 },
    prerequisites: ["ht-t01b"],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "ht-t01b",
    type: "task",
    title: "Size Hierarchy Charts & Consequence",
    description:
      "Time to rank you both properly, my pets. The Host has prepared one shared percentile hierarchy. The important rule is that the percentile is the same for both measurements: a breast size and a penis length at the same percentile occupy the same level of the hierarchy.\n\n**How the percentile relationship works**\n• Each level represents a range of the population, from lower percentiles to higher percentiles.\n• The breast-size boundaries come from the breast-size distribution used by the Host's chart.\n• The corresponding penis lengths represent the same population percentiles in the penis-size distribution.\n• This means that the two measurements are being compared by relative population standing\n\n**Shared Percentile Rank Chart**\n• Level 1 — 0–2nd percentile → AA breasts / ≤4.00 inches erect\n• Level 2 — 2–11th percentile → A breasts / 4.01–4.70 inches erect\n• Level 3 — 11–26th percentile → B breasts / 4.71–5.30 inches erect\n• Level 4 — 27–41st percentile → C breasts / 5.31–5.90 inches erect\n• Level 5 — 41.7–53rd percentile → D breasts / 5.91–6.50 inches erect\n• Level 6 — 53–69th percentile → DD breasts / 6.51–7.10 inches erect\n• Level 7 — 69–79th percentile → E breasts / 7.11–7.70 inches erect\n• Level 8 — 79–87th percentile → F breasts / 7.71–8.30 inches erect\n• Level 9 — 87–94th percentile → G breasts / 8.31–9.00 inches erect\n• Level 10 — 94–100th percentile → H+ breasts / greater than 9.00 inches erect\n\n\n\n{wife_name}, determine your true cup size and identify the corresponding percentile range and Level. Then measure {husband_name}'s erect length carefully and identify the corresponding Level from the penis chart. Give him a full minute to get as hard as he can, I want a REAL measurement here\n\nRemember both of your levels as you move into the next page\n\nThe Host is watching. This ranking is now official.\n\n{next_page}\n\nNow we enforce the difference.\n\nMeasure the difference in ranks you have between you by subtracting the husband's score from the wife's score (wife's score)-(husband's score). Then apply the matching consequence below. She may always add extra time or intensity if she wants.\n\n**If husband ranks higher**\nOh? Look at that. The little boy somehow measured higher on the shared hierarchy than his wife. Alright, {wife_name} get on your knees and start worshipping your hubby's big dick. Give him at least 3 minutes of love ;) \n\n**0 ranks (equal)**\nMmm, look at that. You actually matched. I’m almost impressed, little boy.\nAs a reward for not being a complete disappointment, I’m going to let you two make out and grope each other like a normal couple… while I watch.\nExactly three minutes. Hands, mouths, tits, cock—whatever you want to touch. But the second the timer ends, both of you freeze and look at the screen.\nThe Host wants to see how needy you both get when the privilege is taken away.\n\n**1 rank higher**\nShe’s one rank above you. That means your mouth belongs lower.\nKneel. Hands behind your back. Give her one full minute of pure tongue-only foot worship—no lips, no sucking, just slow, desperate licks across both soles and toes.\nWhile you’re busy down there, {wife_name} will write the word “BELOW” in clear letters across the middle of your back.\nWhen the minute is up, you will read the word out loud, thank her for the reminder, and stay on your knees until she decides you may rise.\n\n**2 ranks higher**\nTwo ranks. That puts you firmly in “little boy” territory.\n{wife_name}, put him over your knee exactly like the brat he is. Give him two solid minutes of firm, deliberate spankings—no warm-up, no mercy. Count every single one out loud so he hears how far below you he sits.\nWhen you’re finished, make him stand, face the wall, and hold the position with his red ass on display for a full thirty seconds while he says, “Two ranks below. Thank you for correcting me.”\n\n**3 ranks higher**\nThree ranks. Now we’re getting somewhere fun.\n{wife_name}, sit somewhere comfortable, spread your legs, and use your vibrator on yourself exactly the way you like it. You may moan, you may talk dirty, you may edge yourself as much as you want.\nYour husband is not allowed to touch his cock, his cage, or himself in any way. He must kneel in front of you, hands behind his back, and simply watch while you pleasure yourself.\nEvery time you get close, make him say, “Three ranks below. My cock is irrelevant.”\nKeep going until you decide you’ve had enough. Then order him to thank both you and the Host for the privilege of watching.\n\n**4 ranks higher**\nFour ranks. That’s a gap big enough to put him in his place properly.\n{wife_name}, go pour yourself a drink, grab a snack, and sit somewhere comfortable with your phone. You’ve earned a little break while the Host handles the runt.\nHusband, while she’s relaxing, you will write one hundred neat lines. Exactly this sentence, over and over:\n“I am so lucky to belong to someone as gorgeous and superior as my wife.”\nNo shortcuts. No messy handwriting. The Host will be watching, and I already know how pathetic you’re going to look hunched over that paper like a schoolboy who can’t keep up.\nWhen you finally finish, present the pages to her on your knees. She will inspect every line.\nIf she decides you wrote them carefully and actually absorbed the lesson, she may allow you one single kiss on each of her feet.\nIf she finds a single excuse, a single rushed letter, or any hint that you didn’t mean it… she will bend you over and give you twenty hard strokes with whatever implement she chooses. No warm-up. Count them. Thank her after every one.\nEither way, once the review is finished, she will write “{wife_name}’s small toy” across your chest in clear, permanent letters. That mark stays for the rest of the night.\nThe Host is smiling. Four ranks was never going to be gentle.\n\n**5+ ranks higher**\nLook at the difference. Five ranks or more. That is not a small gap, little boy — that is a public announcement that her body belongs on a completely different level than yours. Her curves, her scent, her presence… everything about her is simply more. You are the afterthought. The Host is going to make sure you feel every inch of that truth.\n{wife_name}, go get your favorite vibrator and a thick dildo. Sit somewhere comfortable, legs spread, and start riding that cock at a slow, deliberate pace while your husband works. You may use the vibrator on your clit whenever you feel like it — but with one rule: every time he finishes writing a full phrase, bring yourself right to the edge with the vibrator… then stop. Deny yourself completely until he finishes the next one. Tease yourself. Get close. Then leave yourself aching while he keeps marking his body for you. This is your reward for ranking so far above him.\nHusband, while she is riding and edging herself over you, you will mark your own body for her. Using a permanent marker, write each of the following phrases clearly and neatly on the places I tell you:\n• “I have a tiny penis” — across your chest\n• “Dicklet” — on the underside of your cock or cage\n• “Shrimp dick” — on your lower stomach, pointing downward\n• “Pathetic little boy” — across both thighs\n• “Not worthy of her pussy” — on your upper back\n• “Her locked toy” — on each ass cheek\nEvery single letter you finish earns her one slow, deep thrust on the dildo.\nEvery time you finish an entire word, stop writing, look at her, and give your locked balls one hard, open-handed slap. No soft taps. The Host wants to hear it.\nEvery time you finish a full phrase, she edges herself… and then denies herself until the next one.\nYou may not speak except to count the letters out loud if she asks. When every phrase is finished and inspected, you will kneel in front of her, hands behind your back, and thank both her and the Host for ranking you so correctly. The marks stay for the rest of the night. Your cock stays locked and completely irrelevant.\n\nIf somehow his rank is higher, she may still demand the 1-rank consequence as a corrective lesson. The Host will be amused.\n\nWhen the time is finished he thanks both her and the Host. The Host wants you thoroughly pleased by the end of this.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "hard",
    points: { "Host Takeover": 16 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "ht-t02",
    type: "task",
    title: "Bounce for Me",
    description:
      "Now that you’re both my slaves, I want to teach your husband that he sits below you in the hierarchy. We’re going to have a little fun with that.\n\n{wife_name}, remove your top for me. Take your time. Let him wait. Fondle those beautiful breasts — slowly, deliberately — until they’re fully on display. Don’t hit the button until they’re bare and you’re touching them for me.\n\nWhen you hit the button, tell your hubby to look at the screen AND keep playing with your breasts, trying to distract him while he solves math problems for me.\n\nGet ready to count how many times you catch him looking at your chest or staring lustfully.\n\n{next_page}\nwait a moment, ensure wife is looking away{timer_until_next:5}\n\nAlright, hubby. Here’s your mission: try not to get distracted by your wife’s amazing breasts. I’m going to show you a series of numbers. Add them together. If you get distracted and miscount, the Host will punish you. Hit next when you’re ready.\n\n{next_page}\n12{timer_until_next:1}\n12{timer_until_next:1}\n13{timer_until_next:1}\n1{timer_until_next:1}\n3{timer_until_next:1}\n\nAlright — tell wife to look back at the screen. She’s taking over again.\n{timer_until_next:2}\n\nNow that you’re back, ask your husband for the sum. Don’t click next until he answers.\n\n{next_page}\n\nThe correct answer was 45. Calculate the difference between his answer and 45. Then tell him you’re going to add the number of times he looked at your breasts to the difference between his answer 45 (e.g. if he looked at your boobs 4 times and answered 41, the final answer is (45-41)+4=8). He will be locked in chastity for that many days (added to any existing time if he’s already locked).\n\nThe Host is thoroughly entertained.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "easy",
    points: { "Host Takeover": 10 },
    prerequisites: ["ht-t01"],
    husbandHidden: true,
    wifeHidden: false,
  },
  {
    id: "ht-t02c",
    type: "task",
    title: "The Embarrassing Bedtime Challenge",
    description: buildBedtimeDescription(),
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "medium",
    points: { "Host Takeover": 14 },
    prerequisites: ["ht-t01"],
    husbandHidden: true,
    wifeHidden: false,
    derequisites: ["swp-r01b"],
    images: [
      "/images/tasks/ht-t02c-man-1.jpg",
      "/images/tasks/ht-t02c-man-2.jpg",
      "/images/tasks/ht-t02c-man-3.jpg",
      "/images/tasks/ht-t02c-man-4.jpeg",
    ],
  },
  {
    id: "ht-t02b",
    type: "task",
    title: "A Reminder of Our Time Together",
    description:
      "Mmm… come closer, my little toys. The Host has been thinking about you both.\n\nI’ve decided I want a permanent little souvenir of my time in charge. Something {husband_name} will feel every single day long after this game ends. Something that will make him flush the moment anyone notices it… and make you smile every time you see it.\n\nSo here’s your choice, {wife_name}. You get to decide which mark he carries for me.\n\nOption 1 – Nipple Piercing\nA clean, simple barbell or ring through one of his nipples. Every shirt, every shower, every time you pinch it or tug it, he’ll remember exactly who put it there. You’ll be able to play with it whenever you want. A quiet, private reminder that sits right on his chest.\n\nOption 2 – Prince Albert\nA ring through the head of his cock. More intimate. More humiliating. Every time he gets hard, every time he tries to touch himself, every time you lock him up or unlock him, the metal will be there. A constant, secret weight that only the two of you (and the Host) know about.\n\nOption 3 – Earrings\nSome cute studs that will be constantly visible, reminding you of my control\n\nYou will choose. He does not get a vote.\n\n\n\nOnce you’ve decided, tell him the choice out loud while he is on his knees. Make him thank you for picking which part of his body will carry my mark. Then schedule the appointment or do it yourselves if you already know how — the Host expects follow-through.\n\nThis is not optional. I want him marked. I want you to enjoy the power of deciding exactly how.\n\nChoose well, Goddess. I’ll be watching.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "hard",
    points: { "Host Takeover": 16 },
    prerequisites: ["ht-t01"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ht-t03",
    type: "task",
    title: "Host’s Wrestling Match",
    description:
      "Oh my delicious new pets… it’s time for some physical fun. {wife_name}, this next part is for your eyes only right now. Your husband stays unaware of the full rules until you’re ready.\n\n{next_page}\n\nThe Host wants to see you two wrestle. But I know my good girl may need some advantages against her eager little husband. So here’s your gift: you may tie him up, restrain him, blindfold him, handcuff him — whatever creative restraints you have available. Make him as helpless as you like.\n\nTake your time preparing him. Tease him. Tempt him. Enjoy the power. When you’re satisfied with his restraints (or when he’s earned freedom by groping you), hit next to continue.\n\n{next_page}\n\nThere’s a catch. If at any point during the actual wrestling prep your husband manages to finger your pussy, you must immediately remove all restraints and let him wrestle you completely unencumbered. No second chances.\n\nOnce wrestling prep is complete, tell hubby he’s allowed to look at the screen again.\n\nYou two are going to wrestle. The goal is simple — pin the other person’s shoulders to the floor for a count of five, or make them submit.\n\nWhoever wins gets to use the loser’s mouth for a full thirty seconds however they like. No pulling away. The loser serves obediently.\n\nBegin wrestling now. The Host is watching with great interest. When you have a winner, make the loser drop to their knees immediately and kiss the bicept of the winner and then the winner may use the losers mouth for 30 seconds”\n\n{next_page}\n\nWell done, my pets. The Host is pleased. The winner may also choose to add or remove up to 5 days of chastity to the husband's current timer if they wish",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "medium",
    points: { "Host Takeover": 14 },
    prerequisites: ["ht-t02"],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ht-t04",
    type: "task",
    title: "Who’s the Biggest Tease?",
    description:
      "Mmm, my playful pets… The Host wants to see who can tease the other better tonight. We’re going to play a little game of temptation and reactions.\n\nYou will take turns reading exactly what I tell you. The speaker looks at their partner while delivering the line. After each line, the speaker looks away while the other clicks next to see their response. Wife goes first.\n\nWe’ll do five rounds. The Host is watching every twitch, blush, and squirm.\n\n{next_page}\n\nRound 1 — (husband looking away)\nWife: Look at him and read out loud:\n“Do you want me to keep you locked up forever?”\n\nOnce you have read your script, if his cock does not twitch you get one point, {wife_name}. Otherwise zero for this round. Either way, look away and let your husband click next.\n\n{next_page}\n\nHusband: Look into your wife’s eyes and say:\n“Do you want me to spank you and call you a naughty girl?”\n\nWife, look away and click next once he’s finished.\n\n{next_page}\n\nRound 2 — (wife looking away)\nHusband: Look at her and read:\n“Would you like me to worship your body for as long as you want tonight?”\n\nWife: If his delivery made you smile, bite your lip, or feel warm between your legs, give him one point. Otherwise zero. Look away and click next.\n\n{next_page}\n\nWife: Look at him and read:\n“Do you want me to sit on your face and make you please me until I’m satisfied?”\n\nHusband look away. Click next.\n\n{next_page}\n\nRound 3 — (husband looking away)\nWife: Look at him and read:\n“Would you rather stay denied and watch me touch myself, or get unlocked for just five minutes of teasing?”\n\nIf no visible cock twitch, you get one point {wife_name}. Look away and let him click next.\n\n{next_page}\n\nHusband: Look into her eyes and say:\n“Do you want me to massage you everywhere while calling you my Goddess?”\n\nWife look away. Click next.\n\n{next_page}\n\nRound 4 — (wife looking away)\nHusband: Look at her and read:\n“Should I beg on my knees for the privilege of kissing your ass?”\n\nWife: If that turned you on at all, give him a point. Click next after deciding.\n\n{next_page}\n\nWife: Look at him and read:\n“Tell me honestly — does my pleasure matter more to you than your own orgasm?”\n\nHusband look away. Click next.\n\n{next_page}\n\nRound 5 — (husband looking away)\nWife: Look at him and read:\n“Would you like me to edge you slowly while I describe how I might let you cum one day?”\n\nIf no twitch, you get one point {wife_name}. Look away and let him click next.\n\n{next_page}\n\nHusband: Look into her eyes and say:\n“Do you enjoy having complete control over my pleasure, Goddess?”\n\nBoth of you look at the screen now.\n\n{next_page}\n\nTally the points. Whoever has more points is the bigger tease tonight and the winner.\n\nThe loser must lie across the winner’s lap for ten gentle but firm spanks on each cheek while saying “Thank you for teasing me so well” after each one.\n\nIf it’s a tie, the wife still gets to give her husband ten playful spanks because the Host always gives her the final say.\n\nAfter the spanking, the loser kisses the winner’s hand and says: “You’re such a good tease.”\n\nThe Host is smiling. You two are adorable together.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "medium",
    points: { "Host Takeover": 12 },
    prerequisites: ["ht-t03"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "ht-t05",
    type: "task",
    title: "Do It for Your Master",
    description:
      "You’re both going to take turns doing something to the other… for me. Hubby, for once you can go first. Once wifey is looking away, press next.\n\n{next_page}\n\n• Hubby task 1: Find a permanent marker. Write “Master’s Pussy” in clear block letters right above your wife’s pussy. Make it bold. Tell her she can look back at the screen. Once hubby is looking away, press next.\n\n{next_page}\n\n• Wifey task 1: Stand behind him. Order him to spread his legs wide and lace his hands behind his head. Deliver five hard, deliberate kicks straight into his balls. Count them out loud. Then tell him to look back at the screen. Once wifey is looking away, press next.\n\n{next_page}\n\n• Hubby task 2: Find the biggest, thickest dildo in the house. This dildo represents my cock. Place it upright on the floor or secure it so it stands firm. Tell your wife to straddle it and begin riding it slowly, taking it deep. Once she is fully seated and moving, tell her she can look. Once hubby is looking away, press next.\n\n{next_page}\n\n• Wifey task 2: Keep riding Master’s cock. While you bounce on it, order your husband onto his knees in front of you. Make him lean in and lick the shaft of the dildo every time it slides out of you. He is not allowed to touch your body — only the dildo that is claiming you. Keep riding and keep him licking for a full minute. Then tell him to look back at the screen. Once wifey is looking away, press next.\n\n{next_page}\n\n• Hubby task 3: While she is still impaled on Master’s cock, take the permanent marker again. Write “HOT WIFE” across both of her ass cheeks. Then force her to lean forward and spank that ass on my behalf until it’s a nice shade of pink.\n\n{next_page}\n\n• Wifey task 3: Stay on the dildo. Reach back, grab your husband’s hair, and pull his face under you so his mouth is directly beneath where Master’s cock is stretching you. Order him to lick your stretched hole and the dildo at the same time while you continue riding. Spit down onto his face twice. When you are satisfied, tell him to look at the screen. Once wifey is looking away, press next.\n\n{next_page}\n\n• Hubby task 4 (final for him): Ensure wifey continues to ride my dildo and go get a sexy collar for her to wear to represent her choice to serve me. Once hubby is looking away, press next.\n\n{next_page}\n\n• Wifey task 4 (final): Pull the dildo out and ask your hubby if he would like to deepthroat it. If he says yes, make him deepthroat it at least three times, making him say “thank-you Master” after each throating. If he says no, slap his dick and balls with the dildo at least ten times and then ask again (repeat until he says yes).\n\nFuck yes, you both did so well for master...",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "hard",
    points: { "Host Takeover": 16 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "ht-t06",
    type: "task",
    title: "Host’s Riding Ranking Ceremony",
    description:
      "Alright my sexy slaves, you’re doing great. But now it’s time for one of my favorite competitions: “Who can take it better.”\n\nHubby, be a doll and go get your biggest toy for you.\n\nYou're both going to take turns riding these for me to see who's the most skilled dick rider! What good little slaves you are ;)\n\n You're going to take turns riding for me for 30 seconds per round, for three rounds ({husband_name} first, then {wife_name}'s turn)'\n\nIn each round, you'll be competing to see who can ride the closest to the beat I set for you. Hubby, you'll be riding your dildo and wifey, you will be riding your hubby.\n\n For the first round you'll be trying to match 20 BPM, then change it to 35 BPM and 50 BPM for rounds 2 and 3. \n\n(Note: if hubby can’t get hard fast enough, that’s not wifey’s fault — she can bounce on his balls if his cock isn’t ready. No penetration necessary for wife if husband isn’t hard.)\n\nThe Host wants to see who breaks first.\n\n after you're done, {wife_name} decides for me who rode to my beat more accurately, whoever won gets 1 minute of oral pleasure from the other {metronome_button}",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "hard",
    points: { "Host Takeover": 14 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
    metronome: true,
    metronomeMode: "both",
    metronomeBpm: 20,
    metronomeDurationSeconds: 30,
  },
  {
    id: "ht-t06b",
    type: "task",
    title: "Hope you cleaned them well, hubby",
    description:
      "I've enjoyed seeing this beautiful couple submit to me... but I want more. I want to help {husband_name} be a better husband for {wife_name}. One thing that husbands can forget to do is take good care of their toilets. Husband's make almost all of the mess that occurs around toilets, and for some reason just don't seem to care. {husband_name}, go do your best to clean your toilet as best as you can. {next_page} Once husband has left to go clean the toilet, click next page {next_page}We're going to give hubby 60 seconds to clean the toilet, if it's already in good shape, that should be more than enough for what he's about to experience next. We're going to help him remember why he needs to keep these toilets so clean. When the 60 seconds are up, go into the bathroom to supervise his work. Confirm with him if he's happy with the state of the toilet. And then grab his hair, put his head in the toilet bowl, and give him a full faced swirlie",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "hard",
    points: { "Host Takeover": 14 },
    prerequisites: ["ht-t06"],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "ht-t07",
    type: "task",
    title: "Milk the Runt for Me, Beautiful",
    description:
      "I’ve always loved the idea of a woman on a farm… and here’s a chance for your hubby to experience just how hot you would be as my farm girl.\n\nFor this round, only give your husband basic one-word commands that I’ll provide. If he doesn’t understand, feel free to give his cheeks a slap or a whipping.\n\nScript:\n• (Wife, acting as my sexy farm wife): “Towel.” [he must fetch you a towel]\n• (Farmer’s wife): “Gloves.” [he must fetch you gloves, preferably rubber gloves]\n• (Farmer’s wife): “Kneel.” [he must get on all fours, like a cow about to be milked]\n\nIf he got this far without you getting impatient, then milk him like a cow.\n\nThe Host is watching with great interest. Make it messy and thorough.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "medium",
    points: { "Host Takeover": 12 },
    prerequisites: [],
    husbandHidden: true,
    wifeHidden: false,
  },

  {
    id: "ht-r02",
    type: "rule",
    title: "You’re Mine and You’ll Sleep How I Command",
    description:
      "Every night for the next three nights, hubby must sleep at the end of the bed like a good pet. He goes to bed every night with his face next to her gorgeous feet.\n\n{wife_name}, if you enforce this one for me, your hubby MUST offer to massage your feet before bed and when you wake up every day.\n\nThe Host wants him reminded, every single night, exactly where he belongs.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "easy",
    points: { "Host Takeover": 10 },
    prerequisites: ["ht-t01b"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "ht-t10",
    type: "task",
    title: "Host’s Finale",
    description:
      "Alright, my beautiful slaves… you’ve done well. But now it’s time for the final task.\n\nYou’re going to cum for me.\n\nI want you both to show me how good and obedient you can be while you finish. Make it filthy. Make it grateful. Make it clear that the Host is the one who allowed it.\n\nWhen you’re done, thank me out loud together.\n\nThe Host is very, very pleased with his new pets.",
    category: "Host Takeover",
    categories: ["Host Takeover"],
    difficulty: "hard",
    points: { "Host Takeover": 20 },
    prerequisites: ["ht-t06", "ht-t07", "ht-r02", "ht-t02c"],
    husbandHidden: false,
    wifeHidden: false,
  },
];
