import { Item } from "@shared/schema";

export const items: Item[] = [
  // ── ROLEPLAY SLAVE ─────────────────────────────────────────────────────────
  // Each premise is its own short arc. Shared classroom cards can call back to
  // the Professor scene without making every roleplay premise depend on it.

  {
    id: "rp-t01",
    type: "task",
    title: "Roleplay: Babysitter hired by his wife",
    description:
      "Mmm, contestants—his wife hired a pretty babysitter for one very grown man who still gets flustered when a woman tells him what to do. {wife_name}, let him call you Miss and watch that eager little button betray him. Pick a pause word together before the first tease; then let the babysitter decide whether he’s earned a bedtime story.\n\nYou are the babysitter his wife hired because he clearly cannot be trusted on his own. He is the grown man who still needs supervision. He may call you “Miss {wife_name}” or “Babysitter.”\n\nKeep the tone sweet, slightly condescending, and completely in control. When you’re ready for the full scripted scene, go to the next page.\n\n{next_page}\n\nFull Script – Babysitter Scene\n\n(Stay in that sweet-but-firm babysitter voice. If he slips on a title, give him a teasing reminder and let him try again.)\n\n1. Look him over slowly.\nYou: “Your wife hired me for a reason… and looking at that little button, I can already see why. Someone’s been a very bad boy.”\nHim: “I’m sorry, Miss {wife_name}…”\n\n2. When he reacts or looks at you:\nYou: “Did you really think I wouldn’t notice you getting all excited while I’m trying to watch you? Eyes down, good boy. The babysitter is trying to keep you out of trouble.”\nHim: “Yes, Miss {wife_name}. I’m sorry for staring.”\n\n3. Point to a comfortable timeout spot.\nYou: “Corner, please. Stand where you’re comfortable and count to ten while you think about why your wife hired a babysitter for a grown man.”\n(Keep this playful and brief. He can sit, move, or end the timeout whenever he wants.)\n\n4. Call him back.\nYou: “I’m starting to think you need an early bedtime tonight. Would you like one more story before lights out?”\nHim: “Yes, Miss {wife_name}… please.”\n\n5. Demand a proper apology.\nYou: “Apologize properly. I want to hear you say you’re sorry for being such a needy little thing that your wife had to hire someone to watch you.”\nHim: “I’m sorry for being such a needy little thing that my wife had to hire someone to watch me, Miss {wife_name}.”\n\n6. Tease him with the bedtime.\nYou: “You’re lucky your wife picked someone as beautiful as me to babysit you. I’ll let you pretend it’s bedtime, then you can choose whether we keep playing.”\nHim: “Yes, Miss {wife_name}… I’ll be good.”\n\n7. Closing.\nYou: “That’s better. Maybe next time you’ll prove you can behave without a babysitter. We’ll see what your wife says.”\nHim: “Yes, Miss {wife_name}. Thank you.”\n\nEnd with a teasing goodnight or a check-in when either of you wants to finish. Bedtime and timeout stay in this scene.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "rp-r01",
    type: "rule",
    title: "It's hotter when the roleplay turns real",
    description:
      "Mmm, pretend bedtime is nine, little boy. {wife_name}, decide whether he earns one more story or a slow goodnight kiss; {husband_name}, you may pout or beg for a cuddle. Say “red” to pause—the bedtime rule ends with the scene.",
    category: "Roleplay Slave",
    categories: ["Roleplay Slave"],
    difficulty: "medium",
    points: { "Roleplay Slave": 8 },
    prerequisites: ["rp-t01"],
    derequisites: ["swp-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "rp-t02",
    type: "task",
    title: "Babysitter – Maturity Assessment",
    description: `The babysitter is back with a maturity assessment. He may call you “Miss {wife_name}” or “Babysitter”; a missed title earns a teasing reminder and another try.

Full Script – Maturity Assessment

1. Smile and announce the test.
You: “Your wife asked me to find out whether you can act like a grown man—or whether you still need a babysitter.”
Him: “Yes, Miss {wife_name}…”

2. Ask for his explanation.
You: “Tell me why a grown man needs a babysitter. And why does that little button get so eager when I inspect you?”
Him: (He answers in character. A short, silly answer counts.)

3. Give him a choice of task.
You: “Fold those clothes, fetch me a drink, or stand still while I admire your cage. You have two minutes, and you may choose.”
(Keep the tone teasing; there is no score for speed.)

4. Deliver the results.
You: “I’ve finished your maturity assessment. Time for the results…”

{button_1} He passed (barely)
{button_2} Borderline – needs more supervision
{button_3} He failed

{next_page}

— PASSING RESULT —
You: “Well, you barely scraped by. I’ll give you a gold star—and one slow kiss to that eager little cage.”
Him: “Thank you, Miss {wife_name}.”
(Offer the kiss or a teasing compliment if both want it.)

{next_page}

— BORDERLINE RESULT —
You: “You’re not quite failing, but you still need correction. Stand in the corner for a slow count of ten while I decide whether you’ve earned a few gentle spanks over your underwear.”
Him: “Yes, Miss {wife_name}. I’ll try harder.”
(Agree on the touch first; he can pass, pause, or choose a different forfeit.)

{next_page}

— FAILING RESULT —
You: “I’m afraid you failed the maturity assessment. That means quiet time with the babysitter while I tease you about being a grown man who still needs supervision.”
(He can sit in the corner, watch her touch herself if both want, or end the scene. No closed door or restraint.)

{next_page}

Closing (shared):
You: “You’ve completed the test. Maybe next time you’ll act your age—or admit how much you like having a babysitter.”
Him: “Yes, Miss {wife_name}. Thank you.”

Finish with a check-in. Scores and consequences are fictional and end with tonight’s scene.`,
    category: "Roleplay Slave",
    categories: [],
    difficulty: "medium",
    points: { "Roleplay Slave": 14 },
    prerequisites: ["rp-r01"],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "rp-t03",
    type: "task",
    title: "Babysitter – Final Test",
    description: `This is the babysitter’s final visit. Stay in the sweet, slightly knowing voice, and use “Miss {wife_name}” or “Babysitter” as the scene’s title. A missed title gets a reminder, not a penalty.

When you’re ready, go to the next page.

{next_page}

Full Script – Final Test

1. Look him over slowly.
You: “Your wife told me this is the last night I have to watch you. Looking at that little button, I wonder whether you need a babysitter—or just enjoy having one.”
Him: “Yes, Miss {wife_name}…”

2. Ask him directly.
You: “Be honest with your babysitter. Does it excite you when I talk to you like a grown man who still needs supervision?”
Him: (He answers in character. Either answer is accepted; arousal is never used to judge consent.)

3. Tease him gently.
You: “I think part of you likes the attention. The big boy who still needs a bedtime story and a gold star—and gets flustered when his babysitter notices his little button.”
(Pause for his response.)

4. Let him choose the ending. Pick the branch he wants to play.

{button_1} PASS — the babysitter’s job is done
{button_2} STAY — one final short scene

{next_page}

{choice_1} — PASS RESULT —
You: “Maybe you really are ready to stop needing a babysitter. No more corner time or early bedtime from me. You’re free to choose what happens next.”
Him: “Thank you, Miss {wife_name}.”
(Give him a proud smile and a teasing kiss to his cage if you both want one, then end the roleplay cleanly.)

{choice_end}

{choice_2} — STAY RESULT —
You: “You admit you like having a babysitter. Kneel by the corner while I admire that eager little button, then count to ten and ask for your gold star.”
Him: “Yes, Miss {wife_name}…”
(Offer a sticker, a teasing compliment, or a gentle over-clothes spanking if both want it. Stop whenever either player wants.)

{choice_end}

Closing (shared):
You: “That’s the end of babysitting. The scene is over, and you choose what happens next.”
Him: “Thank you for watching me, Miss {wife_name}.”

This task ends the Babysitter arc completely. No further babysitter titles or scenes after this.`,
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: ["rp-t02"],
    husbandHidden: false,
    wifeHidden: false,
  },
  // ── Piggy minigame ARC ───────────────────────────────────────────────────────────

  {
    id: "rp-t04",
    type: "task",
    title: "Little Piggy Feeding & Correction",
    description:
      "Contestants, the piggy pageant is open. You are the strict farmer’s wife; {husband_name} is your dirty little pig, eager to win a blue ribbon.\n\nPhase 1 — The Trough\nPut a clean snack in a bowl or on a plate and invite him to snuffle for it while making ridiculous pig sounds. Let him use his hands or accept a bite from your fingers; keep food off the floor.\n\nPhase 2 — The Correction\nHave him show off his best piggy pose. If both want, give him up to five light spanks over his underwear while he oinks his thanks. He can speak, move, or call a pause whenever he wants; a missed cue never adds more.\n\nPhase 3 — The Review\nGive him a playful score out of five. If he wins, present a ribbon; if he loses, make him give a mock acceptance speech for “Most Dramatic Pig” while you tease him about his eager little performance. Keep the scene within tonight’s game and end with a check-in.",
    category: "Roleplay Slave",
    categories: ["Roleplay Slave"],
    difficulty: "hard",
    points: { "Roleplay Slave": 14 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── PROFESSOR ARC ───────────────────────────────────────────────────────────

  {
    id: "rp-t05",
    type: "task",
    title: "Professor – Disciplinary Meeting",
    description:
      "Professor {wife_name} catches her grown student staring at her skirt instead of the lesson. “Close the notebook and come to my desk, student. Tell me what distracted you, then earn three light spanks over your underwear—or ask for another correction. Say ‘red’ and I stop.”\n\n{next_page}\n\nFull Script – Disciplinary Meeting\n\n{wife_name}: “Do you know why you’re here?”\n{husband_name}: “Yes, Professor {wife_name}.”\n\n{wife_name}: “You were staring instead of taking notes. Was it my lecture—or the way I filled out that skirt?”\n{husband_name}: (He answers in character.)\n\n{wife_name}: “You are a grown man, yet you got distracted in my class. Hands behind your back and tell me what you were looking at.”\n{husband_name}: “I was looking at you, Professor.”\n\n{wife_name}: “Then apologize properly. If you want the correction, bend over the desk or stand comfortably while I give you three light spanks over your underwear.”\n\n{wife_name}: “Now tell me one thing you learned about paying attention to a woman in charge.”\n{husband_name}: (He answers.)\n\n{wife_name}: “You are dismissed… for now. Tell me what you liked before you leave my office.”",
    category: "Roleplay Slave",
    categories: ["Roleplay Slave"],
    difficulty: "hard",
    points: { "Roleplay Slave": 14 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t06",
    type: "task",
    title: "Professor – Private Office Hours",
    description:
      "Back in my office, student? Professor {wife_name} has another lesson ready: tell her exactly what distracts you, give her a proper compliment, then ask before you touch. Say ‘red’ and the lesson stops; otherwise, take your place beside her chair.\n\n{next_page}\n\nFull Script – Private Office Hours\n\n{wife_name}: “Today’s lesson is how to pay attention when a woman is in charge. First, look at me and tell me what you find distracting about your Professor.”\n{husband_name}: (He answers.)\n\n{wife_name}: “Good. Now kneel beside my chair and give me one specific compliment about my body or my teaching.”\n{husband_name}: (He answers.)\n\n{wife_name}: “Second question: what should a student do when he wants to touch his Professor?”\n{husband_name}: “Ask first, Professor {wife_name}.”\n{wife_name}: “Exactly. Ask whether I want a hand kiss, a foot massage, or another kind of service. I decide what is welcome, and you can ask for a pause whenever you need.”\n\n{wife_name}: “Third question: who decides when office hours are over?”\n{husband_name}: “Professor {wife_name} does.”\n{wife_name}: “Correct. Class dismissed. Tell me what you want me to make you repeat next time.”",
    category: "Roleplay Slave",
    categories: ["Roleplay Slave"],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: ["rp-t05"],
    husbandHidden: false,
    wifeHidden: false,
  },
  // ── BOSS ARC (Role Reversal) ────────────────────────────────────────────────

  {
    id: "rp-t07",
    type: "task",
    title: "Employee – Browser History Confrontation",
    description:
      "Mmm, Boss. Your secretary found a pretend folder full of stories about bosses who secretly want to be ordered around. No real browser history or job is involved; say ‘red’ to stop. Otherwise, sit down and let me read your performance review.\n\nLate afternoon. The office door is closed.\n\n{wife_name} is the employee who discovered the boss’s ridiculous secret. {husband_name} is the boss facing a very awkward conversation.\n\n{next_page}\n\nFull Script – Browser History Confrontation\n\n{wife_name}: “Sit down, Boss. We need to talk about your browser history.”\n\n{husband_name}: “I don’t know what you’re talking about.”\n\n{wife_name}: “Don’t. I found the pretend office folder full of stories about bosses who secretly enjoy being ordered around.”\n\n{wife_name}: “The first file is a performance review read aloud by a secretary. The second is a very dramatic story about a CEO who has to ask permission before speaking. You watched both twice.”\n\n{husband_name}: “That’s not— I was just—”\n\n{wife_name}: “You were researching? Don’t insult both of us. It turns you on, doesn’t it? ‘Boss humiliation,’ ‘secretary in charge,’ ‘promotion negotiation.’ You left quite a trail.”\n\n{wife_name}: “I know your secret, and I’m going to tease you about it. Say ‘red’ and we stop; otherwise, look at me and admit you got caught.”\n\n{wife_name}: “Look at me and say: ‘I got caught.’”\n{husband_name}: “I got caught.”\n\n{wife_name}: “Good. For your first assignment, kneel by my desk and give me a slow foot massage while I read your performance review. Then tell me what you find irresistible about your secretary.”\n\n{wife_name}: “Folder closed, Boss. Tell me what you want to repeat next time.”",
    category: "Roleplay Slave",
    categories: ["Roleplay Slave"],
    difficulty: "hard",
    points: { "Roleplay Slave": 15 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t08",
    type: "task",
    title: "Employee – Promotion Negotiation",
    description:
      "The office door closes for a second round. {wife_name}: “Your promotion is ready, Boss. Sign my ridiculous title, then pay your secretary with a kiss or a foot massage—if we both want it. This job is pretend; say ‘red’ and we stop.”\n\n{wife_name} is the employee. {husband_name} is the boss on paper—and about to negotiate from a comfortable chair or kneel, whichever he chooses.\n\n{next_page}\n\nFull Script – Promotion Negotiation\n\n{wife_name}: “I’ve been thinking about my career path here. I want a promotion: a grand title, a corner office, and a very silly nameplate.”\n\n{husband_name}: “That’s not how promotions work.”\n\n{wife_name}: “It is today. I have the imaginary folder from our last scene, and I know the boss secretly likes being teased by his secretary.”\n\n{husband_name}: “You wouldn’t!”\n\n{wife_name}: “I might. Or I could give you a performance review right here, right now. What will it be, Boss: sign my pretend promotion form, or accept a very dramatic reprimand?”\n\n(He may resist playfully, then choose his answer. If either player wants a pause, stop here.)\n\n{wife_name}: “Last chance. Will you approve my imaginary promotion?”\n\n(He agrees.)\n\n{wife_name}: “Say it properly.”\n{husband_name}: “I approve your promotion. Just… don’t make me read the form aloud.”\n\n{wife_name}: “Too late. On your knees—or stay in your chair—and read the ridiculous new title you gave me.”\n\n(She delivers a mock review: “Excellent at making her boss blush; needs no improvement.” He can add a compliment or a line of thanks.)\n\n{wife_name}: “Congratulations on your new role, Boss. Try not to stare when I walk out. Now give your new secretary that slow foot massage—or ask what else she wants.”",
    category: "Roleplay Slave",
    categories: ["Roleplay Slave"],
    difficulty: "hard",
    points: { "Roleplay Slave": 18 },
    prerequisites: ["rp-t07"],
    husbandHidden: false,
    wifeHidden: false,
  },
  // ── DOCTOR ARC ─────────────────────────────────────────────────────────────

  {
    id: "rp-r04",
    type: "rule",
    title: "Doctor Title Lock",
    description:
      "{wife_name} is Doctor, and her patient will call her “Doctor” or “Dr. {wife_name}.” Forget the title and she can make him repeat it while she writes a note on the chart. Say “red” to pause; the title rule ends with the scene.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "medium",
    points: { "Roleplay Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t09",
    type: "task",
    title: "Doctor – Full Examination",
    description:
      "Dr. {wife_name}: “Sit on the exam bed, patient—underwear stays on unless you choose otherwise. Tell me what brings you in; I may inspect your cage or cock with my eyes, then prescribe a kiss or short oral or hand service if we both want it. This is pretend medicine, not a real exam. Ask before each new touch; say ‘red’ and I stop.”\n\n{wife_name}: “You seem to get very nervous when I look this closely, patient. Is that part of the problem?”\n{husband_name}: (He answers in character; either player can pause or skip the inspection.)\n\nThe Doctor may prescribe a kiss, a few minutes of attentive oral or hand service, or a playful written report. Ask before each new touch, keep the scene comfortable, then close the chart and return to your usual roles.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: ["rp-r04"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t10",
    type: "task",
    title: "Doctor – Treatment Plan",
    description:
      "Dr. {wife_name}: “Your follow-up is overdue, patient. Sit down and let me write your prescription. Say ‘red’ if you want the appointment stopped; otherwise, keep your eyes on the Doctor.”\n\n{wife_name} writes three playful recommendations on the chart: admire the Doctor’s body, offer a short hand or oral-service round if she wants it, and ask whether the patient may touch her. {husband_name} may accept, amend, or reject each item in character.\n\nRead the treatment plan aloud, then close the chart together. No order survives the scene or creates a real device rule or future appointment.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: ["rp-t09"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── LANDLADY ARC ───────────────────────────────────────────────────────────

  {
    id: "rp-r05",
    type: "rule",
    title: "Landlady Title Lock",
    description:
      "Tenant, call {wife_name} “Ma’am,” “Miss {wife_name},” or “Landlady” when she gives an order. Miss it and she makes you ask again, properly. The lease is pretend—no real rent or housing is at stake. Say “red” to stop; otherwise, keep your landlady waiting with a kiss or foot massage.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "medium",
    points: { "Roleplay Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t11",
    type: "task",
    title: "Landlady – Rent Inspection",
    description:
      "{wife_name}, enter with a pretend rent notice in hand. “Tenant, your payment is late. Your landlady will accept a teasing inspection, a hand massage, foot worship, or a short oral service if we both want it. No real rent or housing is at stake; say ‘red’ and the scene ends.”\n\n{wife_name}: “The inspection found three issues: your paperwork is messy, your greeting was late, and you forgot who runs this building.”\n\nIf both want an intimate inspection, invite him to stand in his underwear or present his cage while she teases him about his late payment. He can instead choose a short service payment: a hand massage, foot worship, or a few minutes of oral attention if she wants it. Close the pretend file and ask which part he wants to repeat.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 14 },
    prerequisites: ["rp-r05"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t12",
    type: "task",
    title: "Landlady – House Rules Enforcement",
    description:
      "{wife_name}: “House rules, tenant: call me Landlady, kneel when I enter if you want, and ask before touching me. Follow them and earn a foot massage or another short service I choose. These rules end when I close the pretend lease; say ‘red’ and we stop.”\n\nThe landlady may inspect his outfit or cage if he agrees, then choose a short service task such as foot worship or a hand massage. If he forgets a title, tease him and let him try again.\n\nClose with a mock lease signing: ask which rule he wants to keep for another scene.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: ["rp-t11"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── PERSONAL TRAINER ARC ───────────────────────────────────────────────────

  {
    id: "rp-r06",
    type: "rule",
    title: "Trainer Title Lock",
    description:
      "Call {wife_name} “Coach,” “Trainer,” or “Ma’am” while she sets the pace. A forgotten title earns a teasing reminder, never extra reps. Keep every movement comfortable; no hands-on adjustment unless he asks. Say “red” to stop, and coaching ends with the scene.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "medium",
    points: { "Roleplay Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t13",
    type: "task",
    title: "Trainer – Form Correction Session",
    description:
      "You are the no-nonsense trainer; {husband_name} is your client. Choose one comfortable movement—wall push-ups, shoulder rolls, or a seated stretch—and set a modest goal together. Coach his form with clear verbal cues while you admire his effort.\n\nAfter the workout, invite him to pose in his shorts or underwear and give him a playful inspection. If both want, he can earn his “excellent effort” badge with a kiss, massage, or short service scene. Exercise is never punishment, and he can stop or switch movements whenever he wants.\n\nFinish with water and a check-in.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 14 },
    prerequisites: ["rp-r06"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t14",
    type: "task",
    title: "Trainer – Final Evaluation",
    description:
      "End-of-session evaluation: choose one comfortable movement and let {husband_name} set the number of repetitions or seconds. Score his communication and willingness to adjust—not strength or endurance.\n\nA passing score earns a private reward chosen by {wife_name}: a kiss, a short massage, or oral service if both want it. A lower score earns a teasing look and a chance to ask for a do-over. No chastity changes, extra exercise, or service is owed; either player can stop at any time.\n\nThis closes the main progression. Additional roleplay scenes follow.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: ["rp-t13"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── PHOTOGRAPHER / MODEL ───────────────────────────────────────────────────

  {
    id: "rp-r07",
    type: "rule",
    title: "Photographer Title Lock",
    description:
      "Photographer {wife_name} chooses the pose; {husband_name} can call her “Photographer,” “Miss {wife_name},” or “Ma’am” while he holds it. Keep every pose comfortable, and say “red” for a break. The camera stays off unless both say yes; any photos stay private and are deleted together if either asks.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "medium",
    points: { "Roleplay Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },
  {
    id: "rp-t15",
    type: "task",
    title: "Photographer – Pose & Shoot",
    description:
      `The studio is ready. {wife_name} is the photographer; {husband_name} is the model. Keep the tone professional, cool, and quietly pleased with the control of the scene. Choose a sexy outfit, underwear, or nudity only if both want it. The camera stays off unless both give a fresh yes; imaginary shots work just as well.

{next_page}

Full Script – Pose & Shoot

{wife_name}: “Stand in the center of the room, please. Let me see the look you chose.”

(He poses in his outfit. If he agrees, she may ask him to show his cage or turn so she can admire his body.)

{wife_name}: “Chin up. Shoulders back. Hands behind you. There—my very serious model. Now give me a shy look, then your most eager one.”

(She directs three poses and tells him which details she finds sexy. He can change position, cover up, or pause whenever he wants.)

{wife_name}: “Beautiful. For the final pose, kneel on the cushion and look up at your Photographer. Tell me what you hope I notice.”
{husband_name}: (He answers in character.)

(Use an imaginary camera, or take a non-identifying photo only if both still consent. Agree where it stays and when it will be deleted; never share it.)

{wife_name}: “Relax. Thank me for directing you.”
{husband_name}: “Thank you for directing me, Photographer.”

End with a check-in. No pose, title, or recording continues beyond tonight’s scene.`,
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 14 },
    prerequisites: ["rp-r07"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── INTERVIEW ──────────────────────────────────────────────────────────────

  {
    id: "rp-t16",
    type: "task",
    title: "Interview – Job Candidate",
    description:
      "Sit down, candidate. Convince {wife_name} you deserve to be her personal assistant: confess your most embarrassing qualification, explain how well you follow a woman’s instructions, and keep your eyes on the interviewer. The job is pretend; say “red” to stop. If you both want a more intimate interview, she may inspect your underwear or cage, or keep you dressed.\n\nChoose a ridiculous result: hired, rejected, or hired with a new title. A hired candidate may offer a short service if she wants it; the job and any payment end with the scene. Close by asking what part of the interview made you blush.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 14 },
    prerequisites: ["rp-t15"],
    husbandHidden: false,
    wifeHidden: false,
  },

  // ── PRINCESS / SERVANT (TOYTHING) ──────────────────────────────────────────

  {
    id: "rp-r08",
    type: "rule",
    title: "Princess Title Lock",
    description:
      "{wife_name} is Princess, and her servant will address her as “Princess,” “Your Highness,” or “My Princess.” Forget the title and she makes him ask again, properly. Keep every gesture comfortable; say “red” to pause, and the royal rules end with the scene.",
    category: "Roleplay Slave",
    categories: [],
    difficulty: "medium",
    points: { "Roleplay Slave": 10 },
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t17",
    type: "task",
    title: "Princess – Court Service",
    description:
      `The royal chamber is quiet. {wife_name} is the Princess; {husband_name} is her devoted servant. Keep the tone regal, lightly disgusted, and completely entitled. He may use “Princess,” “Your Highness,” or “My Princess.” {next_page} Full Script – Court Service\n\n` +
      `{wife_name}: “Kneel. These shoes are dusty from my travels. You will restore their royal dignity.”\n\n` +
      `(Choose a clean shoe. If both want the mouth-service version, he kisses and licks the clean upper while she watches; otherwise, he uses a cloth or brush.)\n\n` +
      `{wife_name}: “Do not rush. I expect my servant to take pride in every detail.”\n\n` +
      `(He works at a comfortable pace and can stop or switch to the brush at any time. No closet or confinement.)\n\n` +
      `{wife_name}: “Show me.”\n\n` +
      `(Inspect the shoe.)\n\n` +
      `{wife_name}: “Acceptable. Barely. Thank me for allowing you to serve the crown.”\n` +
      `{husband_name}: “Thank you for allowing me to serve you, Princess.”\n\n` +
      `{wife_name}: “Good enough. Leave the shoes by the throne. The court is dismissed.”\n\n` +
      `Close with a check-in. The scene ends when either of you is ready.`,
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 14 },
    prerequisites: ["rp-r08"],
    husbandHidden: false,
    wifeHidden: false,
  },

  {
    id: "rp-t18",
    type: "task",
    title: "Princess – Private Audience",
    description: `The royal chamber is quiet. {wife_name} is the Princess; {husband_name} is her devoted servant. Keep the tone regal, amused, and completely entitled. He may use “Princess,” “Your Highness,” or “My Princess.”

{next_page}

Full Script – Private Audience

{wife_name}: “Kneel between my legs, servant. I require your personal attention.”

If you both want oral service, {husband_name} uses his mouth on the Princess while she guides him with her voice. She may sit on the throne or edge of the bed; keep all weight off his face and airway so he can breathe and pull away freely.

{wife_name}: “That is what a proper servant is for: eager, attentive, and devoted to my pleasure.”

{husband_name}: “Thank you for allowing me to serve you, Princess.”

{wife_name}: “You may pause or stop when you need. When I am satisfied, I will dismiss you from the throne room.”

End with a check-in and return to your usual roles. Nothing continues beyond tonight’s scene.`,
    category: "Roleplay Slave",
    categories: [],
    difficulty: "hard",
    points: { "Roleplay Slave": 16 },
    prerequisites: ["rp-t17"],
    husbandHidden: false,
    wifeHidden: false,
  },
];
