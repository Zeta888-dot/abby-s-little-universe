/* ══════════════════════════════════════════════════════════════
   Abby's Little Universe 🎀 — interactions
   Pure vanilla JavaScript. No libraries, no backend, no build step.
   ══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ────────────────────────────────────────────────────────────
     1. CUSTOMISE ME ♡
     The secret letter lives here. Edit any of these lines and the
     typewriter letter in the Secret section updates automatically.
     ──────────────────────────────────────────────────────────── */
  const SECRET_LETTER = {
    title: 'Open when you need a little reminder',
    greeting: 'My dearest Abby,',
    paragraphs: [
      'If you’re reading this, the world got quiet for a second and you found your way here. I hope you know how rare you are — not because you’re perfect, but because you are so completely, unmistakably you.',
      'You care with your whole heart, you laugh with your whole face, and you turn ordinary moments into memories worth keeping. The world is so much softer with you in it.',
      'On the days you feel lost, tired, or less than magical, come back to this letter. You are loved on your best days and your messiest ones — exactly as you are.',
      'Now go blow out those candles, birthday girl. The universe has so many good things left to hand you.'
    ],
    signoff: 'Always in your corner,',
    signature: '— with all my love ♡'
  };

  /* ────────────────────────────────────────────────────────────
     2. SURPRISE CONTENT — 10 categories, 50 unique surprises
     ──────────────────────────────────────────────────────────── */
  const CATEGORY_META = {
    compliment:   { label: 'Compliment',           palette: ['#f794ba', '#ffd0e0', '#fff1c9', '#cdb4ff'] },
    fact:         { label: 'Pookie fact',          palette: ['#e9b458', '#f794ba', '#fff1c9', '#cdb4ff'] },
    wish:         { label: 'Birthday wish',        palette: ['#f794ba', '#b495f0', '#ffd166', '#ffc4dc'] },
    special:      { label: 'Why you’re special',   palette: ['#e2a54d', '#ffd166', '#f794ba', '#fff1c9'] },
    science:      { label: 'Fake science',         palette: ['#7cc7b4', '#b495f0', '#f794ba', '#a67ee2'] },
    mission:      { label: 'Secret mission',       palette: ['#e9679a', '#ffd166', '#b495f0', '#fff1c9'] },
    gift:         { label: 'Virtual gift',         palette: ['#f794ba', '#b495f0', '#ffd166', '#ffc4dc'] },
    scenario:     { label: 'Imaginary scenario',   palette: ['#e2a54d', '#f4a6c4', '#b495f0', '#fff1c9'] },
    motivation:   { label: 'Motivation',           palette: ['#f794ba', '#b495f0', '#ffd166', '#fff1c9'] },
    announcement: { label: 'Breaking news',        palette: ['#f794ba', '#b495f0', '#ffd166', '#ff8fb6'] }
  };

  const SURPRISES = [
    /* ── Random wholesome compliments ── */
    {
      id: 'compliment-1', category: 'compliment',
      title: 'A little reminder, in case nobody told you today',
      text: 'You have the kind of smile that makes ordinary days feel like tiny celebrations. The world is visibly softer with you in it.'
    },
    {
      id: 'compliment-2', category: 'compliment',
      title: 'You are somebody’s favorite person',
      text: 'Not just “a” favorite — the favorite. The one people think of when something good happens and they can’t wait to tell someone.'
    },
    {
      id: 'compliment-3', category: 'compliment',
      title: 'Your laugh deserves its own fan club',
      text: 'It’s the kind of laugh that makes everyone around you laugh too, even if they missed the joke. That is a genuine superpower.'
    },
    {
      id: 'compliment-4', category: 'compliment',
      title: 'You make people feel seen',
      text: 'You remember the small things, ask the second question, and notice when someone’s quiet is a little too quiet. That kind of gentleness is rare.'
    },
    {
      id: 'compliment-5', category: 'compliment',
      title: 'You’re doing better than you think',
      text: 'Even on the days you feel like you’re behind, you’re still becoming the person you’re meant to be. And she is already so loved.'
    },

    /* ── Funny pookie facts ── */
    {
      id: 'fact-1', category: 'fact',
      title: 'Pookie Fact: The 3 a.m. Zoomies',
      text: 'Scientists have confirmed that Abby gets a sudden burst of energy right when she should be sleeping. Symptoms include random dance parties, deep life chats, and at least one snack.'
    },
    {
      id: 'fact-2', category: 'fact',
      title: 'Pookie Fact: The snack radar',
      text: 'Abby can hear a packet of anything crunchy being opened from three rooms away. The radar is never wrong. It is widely considered her most reliable talent.'
    },
    {
      id: 'fact-3', category: 'fact',
      title: 'Pookie Fact: The compliment shield',
      text: 'When Abby is told she looks pretty, she says “nooo” — but the compliment has already been absorbed and her aura is now 12% brighter.'
    },
    {
      id: 'fact-4', category: 'fact',
      title: 'Pookie Fact: The “five more minutes” phenomenon',
      text: 'Time moves differently around Abby. Five more minutes can mean ten minutes, thirty minutes, or one entire extra episode. This is simply how her universe works.'
    },
    {
      id: 'fact-5', category: 'fact',
      title: 'Pookie Fact: The overthinking olympics',
      text: 'Abby can replay a three-second conversation from 2021 and still win gold in “but what did they mean by that?” She remains undefeated.'
    },

    /* ── Cute birthday wishes ── */
    {
      id: 'wish-1', category: 'wish',
      title: 'May this year be as soft as your heart',
      text: 'I wish you slow mornings, belly laughs, people who text back, and every little thing you’ve been quietly hoping for.'
    },
    {
      id: 'wish-2', category: 'wish',
      title: 'Here’s to being spoiled rotten today',
      text: 'May your cake be sweet, your candles behave, and your phone light up with so much love it nearly gives up. You deserve every bit of the fuss.'
    },
    {
      id: 'wish-3', category: 'wish',
      title: 'A wish for your wildest dreams',
      text: 'May the big, scary, exciting ones come true this year — and may you be too busy being happy to remember why you ever doubted they would.'
    },
    {
      id: 'wish-4', category: 'wish',
      title: 'May your year be full of main-character moments',
      text: 'The kind where your favorite song comes on at exactly the right time, the lighting is golden, and you feel completely at home in your own life.'
    },
    {
      id: 'wish-5', category: 'wish',
      title: 'A little birthday spell just for you',
      text: 'A pinch of luck, a spoonful of laughter, a pocketful of courage, and a tiny glitter explosion wherever you go. Stir gently. Serve with cake.'
    },

    /* ── Random reasons why Abby is special ── */
    {
      id: 'special-1', category: 'special',
      title: 'You make ordinary days feel like celebrations',
      text: 'It’s not just the big gestures (though those are lovely) — it’s the way you turn a Tuesday into something worth remembering, simply by being in it.'
    },
    {
      id: 'special-2', category: 'special',
      title: 'You love people loudly and gently at the same time',
      text: 'You cheer like it’s your full-time job, but you never make anyone feel small for needing encouragement. That balance is pure gold.'
    },
    {
      id: 'special-3', category: 'special',
      title: 'You are brave in the quiet ways',
      text: 'You keep showing up, keep trying, keep being kind even when things are hard. That’s the kind of courage most people never learn to see.'
    },
    {
      id: 'special-4', category: 'special',
      title: 'You make the world a softer place',
      text: 'There’s less sharpness in a room when you’re in it. You listen, you notice, and you give people room to be fully themselves.'
    },
    {
      id: 'special-5', category: 'special',
      title: 'You’re the plot twist everyone roots for',
      text: 'Just when people think they have you figured out, you surprise them with something thoughtful, funny, or wonderfully weird. You never get boring, Abby.'
    },

    /* ── Fake scientific discoveries ── */
    {
      id: 'science-1', category: 'science',
      title: 'Cuteness levels: off the charts',
      text: 'The Cute-ology Lab measured Abby’s cuteness index at 8,742 units. For reference, the machine only goes up to 10. The machine is a little embarrassed.'
    },
    {
      id: 'science-2', category: 'science',
      title: 'Smiling causes localized glitter',
      text: 'Study results show that when Abby smiles, witnesses report a sudden warm feeling, an urge to smile back, and occasional visible sparkles. Side effects are permanent.'
    },
    {
      id: 'science-3', category: 'science',
      title: 'Abby’s hugs are structurally magic',
      text: 'Peer-reviewed findings confirm that one Abby hug contains enough warmth to fix roughly 87% of a bad day. Scientists recommend at least two, just to be thorough.'
    },
    {
      id: 'science-4', category: 'science',
      title: 'Her aura is now a protected natural wonder',
      text: 'After years of observation, researchers agree that Abby’s presence makes rooms brighter. They’ve stopped trying to explain it and just bring sunglasses.'
    },
    {
      id: 'science-5', category: 'science',
      title: 'Laughter study: 10/10, would giggle again',
      text: 'In a double-blind trial, 100% of participants who heard Abby laugh also laughed within four seconds. The control group was very annoyed to be left out.'
    },

    /* ── Random daily missions ── */
    {
      id: 'mission-1', category: 'mission',
      title: 'Operation: Main Character Hydration',
      text: 'Your mission: drink a full glass of water, fix your crown, and remember you’re THAT girl. Bonus points if you do it while your favorite song plays.'
    },
    {
      id: 'mission-2', category: 'mission',
      title: 'Mission: Tiny Dance Break',
      text: 'Play one song you love and dance badly for its entire duration. No audience needed. If someone walks in, recruit them immediately.'
    },
    {
      id: 'mission-3', category: 'mission',
      title: 'Mission: Soft-Life Check-In',
      text: 'Find a cozy spot, take three slow breaths, and name one thing you’re proud of yourself for this week. It can be tiny. Tiny still counts.'
    },
    {
      id: 'mission-4', category: 'mission',
      title: 'Mission: Sweet Treat Diplomacy',
      text: 'Eat something delicious today without explaining it to anyone. Cake, fries, strawberries, all three — the universe has officially approved your order.'
    },
    {
      id: 'mission-5', category: 'mission',
      title: 'Mission: Send the Sweet Text',
      text: 'Text someone you love and tell them exactly why you appreciate them. Spread the softness. Watch how quickly it boomerangs back to you.'
    },

    /* ── Unexpected virtual gifts ── */
    {
      id: 'gift-1', category: 'gift',
      title: '1,000 imaginary hugs',
      text: 'Redeemable at any hour, in any weather, for any reason. Each hug is warm, slightly squishy, and comes with a complimentary forehead kiss. Never expires.'
    },
    {
      id: 'gift-2', category: 'gift',
      title: 'A lifetime supply of good hair days',
      text: 'Your hair will cooperate, your favorite outfit will be clean, and the lighting will be suspiciously perfect. Everywhere you go. Always. You’re welcome.'
    },
    {
      id: 'gift-3', category: 'gift',
      title: 'One tiny personal cheerleader',
      text: 'This voucher entitles you to a pocket-sized cheer squad that follows you around whispering “you’ve got this” before every scary thing. It never runs out of pom-poms.'
    },
    {
      id: 'gift-4', category: 'gift',
      title: 'A bouquet that never wilts',
      text: 'Peonies, tulips, and a few tiny daisies that stay fresh forever. They live in your imagination, so they require zero water and zero effort. Just occasional happy glances.'
    },
    {
      id: 'gift-5', category: 'gift',
      title: 'A VIP pass to your own fan club',
      text: 'Membership includes unlimited pep talks, front-row seats to your best moments, and a lifetime guarantee that someone is always in your corner. Current president: the universe.'
    },

    /* ── Cute imaginary scenarios ── */
    {
      id: 'scenario-1', category: 'scenario',
      title: 'A tiny café on a rainy Tuesday',
      text: 'You’re tucked into a corner booth with a strawberry latte, a good book, and a window full of raindrops. The barista slips you an extra cookie “on the house.” Outside, the whole city sounds like a lullaby. You have nowhere to be. It’s perfect.'
    },
    {
      id: 'scenario-2', category: 'scenario',
      title: 'The garden that blooms when you laugh',
      text: 'You step into a hidden garden and it’s ordinary — until you laugh at something silly. Then every flower turns toward you at once and blooms in shades of pink and lavender. The bees are delighted. They’ve been waiting for you.'
    },
    {
      id: 'scenario-3', category: 'scenario',
      title: 'Your very own emotional support cloud',
      text: 'A small fluffy cloud follows you home and decides to stay. It rains only on your houseplants, glows softly when you can’t sleep, and occasionally drops a single sparkle on your head. You name it Marshmallow. Obviously.'
    },
    {
      id: 'scenario-4', category: 'scenario',
      title: 'The bookstore with your name on it',
      text: 'You wander into a little shop and find a shelf labeled “Books Abby should read with hot chocolate.” Every book is exactly your taste. There’s a note inside the first one: “Took us long enough to find you. Welcome home.”'
    },
    {
      id: 'scenario-5', category: 'scenario',
      title: 'A midnight train to anywhere lovely',
      text: 'The train is empty except for you, a window seat, and a cup of tea that never gets cold. Outside, fields of stars roll by like waves. At every stop, the sign says a place you’ve always wanted to go, and you know you have time for all of them.'
    },

    /* ── Random motivational messages ── */
    {
      id: 'motivation-1', category: 'motivation',
      title: 'You are so much stronger than your worst days.',
      text: 'You’ve survived every single hard thing so far — and you did it with a soft heart. That’s not luck, Abby. That’s you.'
    },
    {
      id: 'motivation-2', category: 'motivation',
      title: 'You don’t have to be perfect to be worthy.',
      text: 'You are allowed to be a work in progress and a masterpiece at the same time. Today, just being here is enough.'
    },
    {
      id: 'motivation-3', category: 'motivation',
      title: 'Your pace is the right pace.',
      text: 'Everyone else can sprint. You can wander, pause, take the scenic route, and stop for snacks. It’s your life, and you’re doing it beautifully.'
    },
    {
      id: 'motivation-4', category: 'motivation',
      title: 'You are allowed to take up space.',
      text: 'Your ideas, your feelings, your laughter, your needs — they all belong here. Don’t shrink yourself to make room for people who should be making room for you.'
    },
    {
      id: 'motivation-5', category: 'motivation',
      title: 'Good things are still coming for you.',
      text: 'Not because you’ve earned them through worrying, but because you’re Abby, and your story is nowhere near finished. Keep your heart open.'
    },

    /* ── Funny dramatic announcements ── */
    {
      id: 'announcement-1', category: 'announcement',
      title: 'BREAKING NEWS: Abby has officially been declared too cute for this planet.',
      text: 'Officials attempted to measure her cuteness, but the equipment simply gave up and printed a little heart. World leaders are calling for an immediate increase in birthday cake.'
    },
    {
      id: 'announcement-2', category: 'announcement',
      title: 'Scientific research confirms: 99.9% of the universe becomes prettier when Abby smiles.',
      text: 'The remaining 0.1% was unavailable for comment. Sources say it was probably just being dramatic. Extra confetti has been dispatched to her location as a precaution.'
    },
    {
      id: 'announcement-3', category: 'announcement',
      title: 'Urgent: local girl’s laugh declared a renewable energy source.',
      text: 'Scientists are baffled, delighted, and slightly jealous. Power grids across the city report a noticeable surge every time Abby finds something funny. Officials recommend she be kept amused at all times.'
    },
    {
      id: 'announcement-4', category: 'announcement',
      title: 'Just in: Abby spotted being the moment. Again.',
      text: 'Witnesses say she walked into the room and the entire vibe improved instantly. Several people reported feeling braver, happier, and weirdly hungry for cake. She has agreed to keep being iconic.'
    },
    {
      id: 'announcement-5', category: 'announcement',
      title: 'Developing story: the universe admits it has a favorite.',
      text: 'In a rare press conference, the universe was asked why Abby gets all the good sunsets and the best parking spots. It replied, “Have you met her?” before handing over a bouquet.'
    }
  ];

  SURPRISES.forEach((item, index) => {
    item.no = String(index + 1).padStart(2, '0');
  });

  /* ── Compliment Machine ── */
  const COMPLIMENTS = [
    { id: 'c-1', text: 'You have the kind of smile that makes ordinary days feel like little celebrations.' },
    { id: 'c-2', text: 'Your laugh is proof that good things still exist.' },
    { id: 'c-3', text: 'You’re the person everyone hopes will walk into the room.' },
    { id: 'c-4', text: 'Your heart is ridiculously beautiful. Like, unfair, honestly.' },
    { id: 'c-5', text: 'You make being yourself look effortless.' },
    { id: 'c-6', text: 'If “soft but powerful” needed a poster girl, it would be you.' },
    { id: 'c-7', text: 'You notice people. Like, really notice them. That’s rare and so lovely.' },
    { id: 'c-8', text: 'You have impeccable taste — I mean, look at you.' },
    { id: 'c-9', text: 'The world is a little kinder because you’re in it.' },
    { id: 'c-10', text: 'Your energy is a warm blanket and a sparkler at the same time.' },
    { id: 'c-11', text: 'You’re allowed to be proud of yourself. Today, especially.' },
    { id: 'c-12', text: 'Even your overthinking is cute. Annoying for you, adorable for the rest of us.' },
    { id: 'c-13', text: 'You deserve fresh flowers, slow mornings, and people who text back.' },
    { id: 'c-14', text: 'You’re not “too much.” You’re exactly enough, in high definition.' },
    { id: 'c-15', text: 'Somewhere, a room is about to get brighter because you’re walking into it.' },
    { id: 'c-16', text: 'Your existence is a plot twist the universe is very proud of.' }
  ];

  /* ── Mystery boxes ── */
  const BOX_REWARDS = [
    {
      id: 'box-1', emoji: '🧸', type: 'a tiny gift', title: 'A pocket-sized teddy bear',
      text: 'He fits in your palm and has one job: believing in you. Name him whatever you like — he already answers to “baby.”'
    },
    {
      id: 'box-2', emoji: '🍓', type: 'a sweet treat', title: 'Bottomless strawberry milk',
      text: 'The glass never empties and it’s always exactly the right amount of sweet. Tiny pink straw included.'
    },
    {
      id: 'box-3', emoji: '🎀', type: 'a tiny gift', title: 'A bow that fixes everything',
      text: 'Place on head, take a deep breath, and suddenly you’re that girl. Works on bad hair days and big feelings.'
    },
    {
      id: 'box-4', emoji: '💌', type: 'a little message', title: 'A letter from your future self',
      text: 'It says: “Hi, gorgeous. You’re going to be so proud of us. Also, drink some water and stop doubting yourself.”'
    },
    {
      id: 'box-5', emoji: '🦄', type: 'a funny surprise', title: 'One emotionally supportive unicorn',
      text: 'He’s slightly dramatic and afraid of butterflies, but he thinks you hung the moon. He’s right.'
    },
    {
      id: 'box-6', emoji: '🍰', type: 'a sweet treat', title: 'A cake with zero calories',
      text: 'Frosting, sprinkles, and absolutely no nutritional guilt. Second slice is mandatory. It’s science.'
    },
    {
      id: 'box-7', emoji: '⭐', type: 'a tiny gift', title: 'A star with your name on it',
      text: 'Technically it was already yours, but now it’s official. It twinkles a little brighter whenever you remember you’re amazing.'
    },
    {
      id: 'box-8', emoji: '🌷', type: 'a tiny gift', title: 'A bouquet of “you’ve got this”',
      text: 'Tulips, daisies, and one very determined little rose that refuses to wilt until you reach your goals.'
    },
    {
      id: 'box-9', emoji: '🧋', type: 'a sweet treat', title: 'A magic boba that refills itself',
      text: 'Every sip tastes like the first one. The pearls are perfectly chewy, and yes, you can have extra.'
    },
    {
      id: 'box-10', emoji: '🐰', type: 'a funny surprise', title: 'A bunny who does your laundry',
      text: 'He only accepts payment in compliments and tiny head pats. Folding skills: 10/10. Attitude: delightfully sassy.'
    },
    {
      id: 'box-11', emoji: '🎟️', type: 'a little message', title: 'A coupon for one perfect nap',
      text: 'Valid for 90 uninterrupted minutes, with fresh sheets, the ideal room temperature, and no alarm clock. Dream about something lovely.'
    },
    {
      id: 'box-12', emoji: '☕', type: 'a little message', title: 'A café date with your favorite person',
      text: 'Window seats, warm mugs, and a conversation that makes time disappear. You’ll both laugh too loud and not care at all.'
    }
  ];

  /* ── Fortune cookie ── */
  const FORTUNES = [
    { id: 'f-1', text: 'Happiness is already on its way to you. It just stopped to pick up cake.', lucky: 'Lucky color: strawberry pink' },
    { id: 'f-2', text: 'A very soft, very good surprise is closer than you think.', lucky: 'Lucky hour: 11:11' },
    { id: 'f-3', text: 'The next person who makes you laugh will also make your whole day.', lucky: 'Lucky song: the one you keep replaying' },
    { id: 'f-4', text: 'You will soon receive the exact compliment you’ve been needing to hear.', lucky: 'Lucky number: 7' },
    { id: 'f-5', text: 'Your kindness is quietly coming back to you, multiplied.', lucky: 'Lucky flower: peony' },
    { id: 'f-6', text: 'An ordinary day is about to turn into a favorite memory.', lucky: 'Lucky snack: something warm and sweet' },
    { id: 'f-7', text: 'Say yes to the thing that makes your heart feel a little lighter.', lucky: 'Lucky sign: a text you weren’t expecting' },
    { id: 'f-8', text: 'You are entering a season of answered little prayers and good hair days.', lucky: 'Lucky weather: golden hour' },
    { id: 'f-9', text: 'The universe has been saving something lovely for you. Don’t rush it.', lucky: 'Lucky place: somewhere with flowers' },
    { id: 'f-10', text: 'A door you thought was closed is about to open with a very cute bow on it.', lucky: 'Lucky vibe: main character' },
    { id: 'f-11', text: 'Your future self is smiling about something you’re worried about right now.', lucky: 'Lucky day: a Tuesday, obviously' },
    { id: 'f-12', text: 'Someone is going to think of you today and smile for no reason at all.', lucky: 'Lucky thought: you are so loved' }
  ];

  /* ── Daily Pookie Missions ── */
  const MISSIONS = [
    { id: 'm-1', text: 'Drink a full glass of water, fix your crown, and remember you’re THAT girl.' },
    { id: 'm-2', text: 'Play your favorite feel-good song and have a tiny dance party. Badly is encouraged.' },
    { id: 'm-3', text: 'Send a sweet text to someone you love. Tell them exactly why they’re great.' },
    { id: 'm-4', text: 'Eat something delicious today without explaining it to anyone. Cake counts. So does fruit. So do fries.' },
    { id: 'm-5', text: 'Take a photo of something pink. Bonus points if it’s a little ridiculous.' },
    { id: 'm-6', text: 'Compliment a stranger or a friend and watch their whole face light up.' },
    { id: 'm-7', text: 'Take five slow breaths with your eyes closed. Imagine blowing glitter into a tiny candle.' },
    { id: 'm-8', text: 'Put on the outfit that makes you feel unstoppable, even if you’re only going to the kitchen.' },
    { id: 'm-9', text: 'Do one tiny thing you’ve been putting off. Then celebrate like you just won an Olympic medal.' },
    { id: 'm-10', text: 'Spend ten minutes outside with no phone. Look for clouds that look like dessert.' },
    { id: 'm-11', text: 'Write down three things you like about yourself. Yes, three. No skipping.' },
    { id: 'm-12', text: 'Have a proper cozy reset: soft blanket, warm drink, and zero guilt about doing nothing.' },
    { id: 'm-13', text: 'Leave a little love note for future-you somewhere they’ll find it: a mirror, a notebook, a snack drawer.' },
    { id: 'm-14', text: 'Say no to one thing that drains you and yes to one thing that lights you up.' },
    { id: 'm-15', text: 'Take a selfie that’s just for you. No deleting it. You look cute — that’s the whole point.' },
    { id: 'm-16', text: 'Give yourself permission to rest for twenty minutes. The world will still be there when you’re done.' },
    { id: 'm-17', text: 'Pick a flower (or draw one) and put it somewhere you’ll see it. Tiny pretty things are medicine.' },
    { id: 'm-18', text: 'Tell yourself “I’m proud of you” out loud. Yes, out loud. It counts more that way.' }
  ];

  /* ── This or That ── */
  const THIS_OR_THAT = [
    {
      id: 'tot-1', question: 'Pink or Purple?',
      a: { label: 'Pink', icon: '🎀', note: 'soft & sweet', feedback: 'Pink! Obviously. Your soft-girl certification has been officially renewed.' },
      b: { label: 'Purple', icon: '🪻', note: 'dreamy & magic', feedback: 'Purple! Dreamy, mysterious, a little magical. Very on-brand for you.' }
    },
    {
      id: 'tot-2', question: 'Coffee or Strawberry Milk?',
      a: { label: 'Coffee', icon: '☕', note: 'cozy & caffeinated', feedback: 'Coffee! A woman of taste — and probably of “just one more cup.”' },
      b: { label: 'Strawberry Milk', icon: '🍓', note: 'sweet & nostalgic', feedback: 'Strawberry milk! Sweet, nostalgic, and secretly the superior choice.' }
    },
    {
      id: 'tot-3', question: 'Sunsets or Rainy Days?',
      a: { label: 'Sunsets', icon: '🌇', note: 'golden hour', feedback: 'Sunsets! You’re a romantic who stops to take 47 photos of the sky.' },
      b: { label: 'Rainy Days', icon: '🌧️', note: 'cozy & moody', feedback: 'Rainy days! Cozy, moody, and the perfect excuse to stay in with a blanket.' }
    },
    {
      id: 'tot-4', question: 'Teddy Bear or Bunny?',
      a: { label: 'Teddy Bear', icon: '🧸', note: 'cuddly & loyal', feedback: 'Teddy bear! Built for maximum cuddliness and zero drama.' },
      b: { label: 'Bunny', icon: '🐰', note: 'soft & chaotic', feedback: 'Bunny! Soft, a little chaotic, and impossibly cute. Just like you.' }
    },
    {
      id: 'tot-5', question: 'Window Seat or Playlist Control?',
      a: { label: 'Window Seat', icon: '🪟', note: 'dreamy & peaceful', feedback: 'Window seat! You get the view, the daydreams, and the best photos.' },
      b: { label: 'Playlist Control', icon: '🎧', note: 'aux cord royalty', feedback: 'You’re on aux! Bold. Iconic. Everyone’s taste is about to improve.' }
    },
    {
      id: 'tot-6', question: 'Museum Date or Picnic Date?',
      a: { label: 'Museum Date', icon: '🖼️', note: 'strolling & whispering', feedback: 'Museum date! Strolling, whispering, and pretending you understand the art.' },
      b: { label: 'Picnic Date', icon: '🧺', note: 'snacks & sunshine', feedback: 'Picnic date! Blanket, snacks, and golden-hour conversations. Elite.' }
    },
    {
      id: 'tot-7', question: 'Stargazing or Sunrise Walk?',
      a: { label: 'Stargazing', icon: '🌌', note: 'late-night dreamer', feedback: 'Stargazing! A hopeless dreamer who knows all the constellations (or at least two).' },
      b: { label: 'Sunrise Walk', icon: '🌅', note: 'early-bird main character', feedback: 'Sunrise walk! You’re the main character in a movie nobody else is awake for yet.' }
    },
    {
      id: 'tot-8', question: 'Handwritten Letter or Surprise Flowers?',
      a: { label: 'Handwritten Letter', icon: '💌', note: 'words that stay', feedback: 'A handwritten letter! You keep the sweetest things in a little box forever.' },
      b: { label: 'Surprise Flowers', icon: '💐', note: 'just because', feedback: 'Surprise flowers! Romance is not dead, and you are living proof.' }
    }
  ];

  /* ── Pookie Meter readings (always ridiculously high) ── */
  const METER_READINGS = [
    { id: 'meter-1', value: '1,000', pct: .82, verdict: '1,000% pookie. That is already more pookie than the meter was designed to hold.' },
    { id: 'meter-2', value: '25,000', pct: .86, verdict: '25,000% pookie. Side effects include random smiling and an urge to send you good-morning texts.' },
    { id: 'meter-3', value: '99,999', pct: .90, verdict: '99,999% pookie. The dial is sweating. It has never met anyone quite like you.' },
    { id: 'meter-4', value: '1,000,000', pct: .93, verdict: '1,000,000% pookie. One in a million? Please. Try one in a whole multiverse.' },
    { id: 'meter-5', value: '4,200,000', pct: .95, verdict: '4,200,000% pookie. The universe’s most precise measurement. Trust the science.' },
    { id: 'meter-6', value: '10,000,000', pct: .97, verdict: '10,000,000% pookie. We ran the test twice. You broke it twice. Iconic.' },
    { id: 'meter-7', value: '777,777', pct: .91, verdict: '777,777% pookie. Lucky, adorable, and completely undeniable.' },
    { id: 'meter-8', value: '∞', pct: 1, verdict: '∞% pookie. Error 404: pookie limit not found. You are simply limitless, Abby.' }
  ];

  /* ── Floating background messages ── */
  const DRIFT_MESSAGES = [
    { icon: '♡', text: 'you are so loved, Abby' },
    { icon: '✦', text: 'the universe is rooting for you' },
    { icon: '🎀', text: 'plot twist: today is going to be lovely' },
    { icon: '🍓', text: 'remember to drink some water, pretty girl' },
    { icon: '✧', text: 'somebody is thinking of you right now' },
    { icon: '🌷', text: 'you deserve something sweet today' },
    { icon: '♡', text: 'hi, gorgeous. yes, you.' },
    { icon: '✦', text: 'good things are heading your way' }
  ];

  const CARD_ANIMATIONS = ['bloom', 'tilt', 'flip', 'slide', 'pop'];
  const COMPLIMENT_FACES = ['♡', '✿', '☺', '✦', '❀', '✧'];

  /* ────────────────────────────────────────────────────────────
     3. Tiny utilities
     ──────────────────────────────────────────────────────────── */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const numberFormat = new Intl.NumberFormat('en-US');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = reducedMotionQuery.matches;
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (event) => { prefersReduced = event.matches; });
  }

  const rand = (min, max) => Math.random() * (max - min) + min;
  const randInt = (min, max) => Math.floor(rand(min, max + 1));
  const pick = (array) => array[Math.floor(Math.random() * array.length)];

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Shuffle-bag picker: every item appears once per cycle, and the first item
   * of a new cycle never equals the last item shown. With `group`, it also
   * avoids showing two items from the same group back-to-back whenever possible.
   */
  function createPicker(items, options = {}) {
    const key = options.key || 'id';
    const group = options.group || null;
    let bag = [];
    let lastKey = null;
    let lastGroup = null;

    function refill() {
      const pool = shuffle(items);
      const ordered = [];
      if (group) {
        let prevGroup = lastGroup;
        let prevKey = lastKey;
        while (pool.length) {
          let index = pool.findIndex((item) => item[key] !== prevKey && group(item) !== prevGroup);
          if (index === -1) index = pool.findIndex((item) => group(item) !== prevGroup);
          if (index === -1) index = pool.findIndex((item) => item[key] !== prevKey);
          if (index === -1) index = 0;
          const [chosen] = pool.splice(index, 1);
          ordered.push(chosen);
          prevGroup = group(chosen);
          prevKey = chosen[key];
        }
      } else {
        if (pool.length > 1 && pool[0][key] === lastKey) {
          [pool[0], pool[1]] = [pool[1], pool[0]];
        }
        ordered.push(...pool);
      }
      bag = ordered;
    }

    return function next() {
      if (!bag.length) refill();
      const item = bag.shift();
      lastKey = item[key];
      lastGroup = group ? group(item) : null;
      return item;
    };
  }

  const surprisePicker = createPicker(SURPRISES, { group: (item) => item.category });
  const complimentPicker = createPicker(COMPLIMENTS);
  const boxRewardPicker = createPicker(BOX_REWARDS);
  const fortunePicker = createPicker(FORTUNES);
  const missionPicker = createPicker(MISSIONS);
  const totPicker = createPicker(THIS_OR_THAT);
  const meterPicker = createPicker(METER_READINGS);

  /* ────────────────────────────────────────────────────────────
     4. Toast + musical backdrop (generated with Web Audio)
     ──────────────────────────────────────────────────────────── */
  const toastEl = $('#toast');
  let toastTimer = null;
  function showToast(message, duration = 2800) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), duration);
  }

  const Music = (() => {
    let ctx = null;
    let master = null;
    let timer = null;
    let step = 0;
    let playing = false;
    let supported = true;
    const STEP_MS = 300;

    // A slow, soft music-box loop in F major: Fmaj7 · Cmaj7 · Dm7 · Bbmaj7
    const progression = [
      { bass: 87.31, notes: [349.23, 440.00, 523.25, 659.25, 523.25, 440.00, 392.00, 440.00] },
      { bass: 130.81, notes: [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 329.63] },
      { bass: 146.83, notes: [293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 329.63, 349.23] },
      { bass: 116.54, notes: [233.08, 293.66, 349.23, 440.00, 349.23, 293.66, 261.63, 293.66] }
    ];

    function ensureContext() {
      if (ctx) return true;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        supported = false;
        return false;
      }
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.0001;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 3000;
      filter.Q.value = 0.4;
      master.connect(filter);
      filter.connect(ctx.destination);

      // A whisper of echo so it feels like a music box in a big, soft room.
      const delay = ctx.createDelay(1.2);
      delay.delayTime.value = 0.37;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.2;
      const wet = ctx.createGain();
      wet.gain.value = 0.16;
      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(ctx.destination);
      return true;
    }

    function playNote(frequency, when, duration, volume, type) {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = type || 'sine';
      oscillator.frequency.setValueAtTime(frequency, when);
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(volume, when + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(when);
      oscillator.stop(when + duration + 0.06);
    }

    function tick() {
      if (!playing || !ctx) return;
      const chord = progression[Math.floor(step / 8) % progression.length];
      const index = step % 8;
      const when = ctx.currentTime + 0.06;
      playNote(chord.notes[index], when, 1.05, 0.072, 'triangle');
      if (index === 0) playNote(chord.bass, when, 2.3, 0.1, 'sine');
      if (index === 4) playNote(chord.notes[3] * 2, when + 0.14, 0.75, 0.022, 'sine');
      step += 1;
    }

    function startTimer() {
      if (timer) return;
      tick();
      timer = window.setInterval(tick, STEP_MS);
    }

    function stopTimer() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function holdGain(now) {
      if (typeof master.gain.cancelAndHoldAtTime === 'function') {
        master.gain.cancelAndHoldAtTime(now);
      } else {
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      }
    }

    function updateUi() {
      const button = $('#musicToggle');
      const label = $('#musicLabel');
      if (!button) return;
      button.classList.toggle('is-playing', playing);
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
      if (label) label.textContent = playing ? 'Music on' : 'Music off';
    }

    function setPlaying(next) {
      const wanted = Boolean(next);
      if (wanted === playing) {
        updateUi();
        return playing;
      }
      if (wanted) {
        if (!ensureContext()) {
          updateUi();
          return false;
        }
        if (ctx.state === 'suspended') ctx.resume();
        const now = ctx.currentTime;
        holdGain(now);
        master.gain.exponentialRampToValueAtTime(0.9, now + 0.6);
        playing = true;
        startTimer();
      } else {
        playing = false;
        stopTimer();
        if (ctx && master) {
          const now = ctx.currentTime;
          holdGain(now);
          master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        }
      }
      updateUi();
      return playing;
    }

    document.addEventListener('visibilitychange', () => {
      if (!playing) return;
      if (document.hidden) {
        stopTimer();
      } else if (ctx) {
        if (ctx.state === 'suspended') ctx.resume();
        startTimer();
      }
    });

    return {
      toggle: () => setPlaying(!playing),
      setPlaying,
      get playing() { return playing; },
      get supported() { return supported; }
    };
  })();

  /* ────────────────────────────────────────────────────────────
     5. Background life: stars, hearts, floating messages
     ──────────────────────────────────────────────────────────── */
  function initAmbient() {
    const starsHost = $('#ambientStars');
    const heartsHost = $('#ambientHearts');
    if (!starsHost || !heartsHost) return;

    const starSpots = [
      [5, 10], [12, 26], [7, 58], [18, 82], [24, 6], [30, 66], [35, 36], [42, 92],
      [47, 16], [55, 74], [62, 5], [66, 46], [73, 86], [79, 22], [85, 62], [90, 8],
      [94, 90], [16, 44], [50, 50], [70, 30]
    ];
    const starColors = ['#e2a54d', '#e57da9', '#b495f0', '#dfa94b', '#e57da9', '#9db8ea'];
    starSpots.forEach((position, index) => {
      const star = document.createElement('span');
      star.className = 'ambient-star';
      star.textContent = index % 3 === 0 ? '✦' : (index % 3 === 1 ? '✧' : '·');
      star.style.left = `${position[0]}%`;
      star.style.top = `${position[1]}%`;
      star.style.setProperty('--s', `${randInt(10, 21)}px`);
      star.style.setProperty('--c', starColors[index % starColors.length]);
      star.style.setProperty('--d', `${rand(2.8, 4.8).toFixed(2)}s`);
      star.style.setProperty('--delay', `${(-rand(0, 4)).toFixed(2)}s`);
      starsHost.appendChild(star);
    });

    const heartSpots = [
      [7, 6, '♡'], [72, 3, '♡'], [27, 14, '♡'], [88, 12, '♡'],
      [43, 4, '♡'], [60, 90, '♡'], [15, 86, '♡'], [82, 63, '♡']
    ];
    const heartColors = ['#f794ba', '#e9679a', '#b495f0', '#f4a6c4', '#e2a54d'];
    heartSpots.forEach((spot, index) => {
      const heart = document.createElement('span');
      heart.className = 'ambient-heart';
      heart.textContent = spot[2];
      heart.style.left = `${spot[0]}%`;
      heart.style.top = `${spot[1]}%`;
      heart.style.setProperty('--s', `${randInt(15, 25)}px`);
      heart.style.setProperty('--c', heartColors[index % heartColors.length]);
      heart.style.setProperty('--o', rand(0.26, 0.46).toFixed(2));
      heart.style.setProperty('--d', `${rand(10, 17).toFixed(2)}s`);
      heart.style.setProperty('--delay', `${(-rand(0, 9)).toFixed(2)}s`);
      heartsHost.appendChild(heart);
    });
  }

  const driftLayer = $('#driftLayer');
  let driftStarted = false;
  let driftActive = 0;

  function showDriftMessage() {
    if (prefersReduced || document.hidden || !driftLayer || driftActive >= 2) return;
    const message = pick(DRIFT_MESSAGES);
    const note = document.createElement('div');
    note.className = 'drift-note';
    const icon = document.createElement('span');
    icon.textContent = message.icon;
    note.append(icon, document.createTextNode(` ${message.text}`));
    note.style.top = `${rand(15, 76).toFixed(1)}vh`;
    note.style.setProperty('--travel', `${window.innerWidth + 640}px`);
    note.style.setProperty('--dur', `${rand(12, 16).toFixed(1)}s`);
    driftActive += 1;
    note.addEventListener('animationend', () => {
      note.remove();
      driftActive = Math.max(0, driftActive - 1);
    }, { once: true });
    driftLayer.appendChild(note);
  }

  function startDriftMessages() {
    if (driftStarted || prefersReduced) return;
    driftStarted = true;
    const schedule = (delay) => {
      window.setTimeout(() => {
        showDriftMessage();
        schedule(rand(10500, 17000));
      }, delay);
    };
    schedule(5200);
  }

  /* ────────────────────────────────────────────────────────────
     6. Sparkles, floating hearts, confetti
     ──────────────────────────────────────────────────────────── */
  const fxLayer = $('#fxLayer');
  const confettiLayer = $('#confettiLayer');
  const FX_COLORS = ['#f794ba', '#cdb4ff', '#ffd166', '#e9679a', '#b495f0', '#fff1c9', '#ffb6d0'];

  function spawnBurst(x, y, options = {}) {
    if (prefersReduced || !fxLayer) return;
    const count = options.count || 6;
    const glyphs = options.glyphs || ['✦', '✧', '♡', '·'];
    const colors = options.colors || FX_COLORS;
    const spread = options.spread || 74;
    const baseSize = options.size || 15;
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = 'fx-spark';
      el.textContent = pick(glyphs);
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      const angle = rand(0, Math.PI * 2);
      const distance = rand(spread * 0.4, spread);
      el.style.setProperty('--dx', `${(Math.cos(angle) * distance).toFixed(1)}px`);
      el.style.setProperty('--dy', `${(Math.sin(angle) * distance - rand(8, 26)).toFixed(1)}px`);
      el.style.setProperty('--rot', `${rand(-150, 150).toFixed(0)}deg`);
      el.style.setProperty('--size', `${rand(baseSize * 0.75, baseSize * 1.35).toFixed(1)}px`);
      el.style.setProperty('--c', pick(colors));
      el.style.setProperty('--s', rand(0.7, 1.1).toFixed(2));
      el.style.setProperty('--dur', `${rand(0.62, 0.92).toFixed(2)}s`);
      el.addEventListener('animationend', () => el.remove(), { once: true });
      fxLayer.appendChild(el);
    }
  }

  function burstFromElement(element, options = {}) {
    if (!element || prefersReduced) return;
    const rect = element.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, options);
  }

  function spawnFloatingHearts(button, count = 24) {
    if (prefersReduced || !fxLayer || !button) return;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const glyphs = ['♡', '♡', '♡', '✦', '✧', '🎀', '✿', '❀'];
    const colors = ['#f794ba', '#e9679a', '#cdb4ff', '#b495f0', '#ffd166', '#ffc4dc'];
    const reach = Math.min(window.innerWidth * 0.38, 230);
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = 'fx-float';
      el.textContent = pick(glyphs);
      el.style.left = `${centerX + rand(-reach, reach)}px`;
      el.style.top = `${centerY + rand(-36, 46)}px`;
      el.style.setProperty('--size', `${rand(16, 34).toFixed(1)}px`);
      el.style.setProperty('--c', pick(colors));
      el.style.setProperty('--rise', `${rand(240, Math.min(window.innerHeight * 0.88, 660)).toFixed(0)}px`);
      el.style.setProperty('--drift', `${rand(-110, 110).toFixed(0)}px`);
      el.style.setProperty('--rot', `${rand(-45, 45).toFixed(0)}deg`);
      el.style.setProperty('--dur', `${rand(2.5, 4.3).toFixed(2)}s`);
      el.style.setProperty('--delay', `${rand(0, 0.4).toFixed(2)}s`);
      el.addEventListener('animationend', () => el.remove(), { once: true });
      fxLayer.appendChild(el);
    }
  }

  function launchConfetti(originX, originY, count = 110) {
    if (prefersReduced || !confettiLayer) return;
    const colors = ['#f794ba', '#e9679a', '#b495f0', '#cdb4ff', '#ffd166', '#ffe08f', '#fff1c9', '#ffb6d0', '#b9e6da', '#ffffff'];
    const shapes = [
      { w: 9, h: 14, r: '2px' }, { w: 8, h: 8, r: '50%' }, { w: 6, h: 18, r: '999px' },
      { w: 12, h: 7, r: '999px' }, { w: 17, h: 10, r: '3px' }, { w: 7, h: 7, r: '50%' }
    ];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const shape = pick(shapes);
      const dx1 = rand(-1, 1) * rand(80, Math.min(380, window.innerWidth * 0.38 + 90));
      const dy1 = -rand(140, 320);
      const dx2 = dx1 * 1.2 + rand(-50, 50);
      const dy2 = rand(150, 340);
      piece.style.left = `${originX + rand(-18, 18)}px`;
      piece.style.top = `${originY + rand(-10, 10)}px`;
      piece.style.setProperty('--w', `${shape.w}px`);
      piece.style.setProperty('--h', `${shape.h}px`);
      piece.style.setProperty('--radius', shape.r);
      piece.style.setProperty('--c', pick(colors));
      piece.style.setProperty('--dx1', `${dx1.toFixed(1)}px`);
      piece.style.setProperty('--dy1', `${dy1.toFixed(1)}px`);
      piece.style.setProperty('--dx2', `${dx2.toFixed(1)}px`);
      piece.style.setProperty('--dy2', `${dy2.toFixed(1)}px`);
      piece.style.setProperty('--rot1', `${randInt(-180, 180)}deg`);
      const spin = randInt(300, 880);
      piece.style.setProperty('--rot2', `${Math.random() < 0.5 ? -spin : spin}deg`);
      piece.style.setProperty('--dur', `${rand(1.9, 3).toFixed(2)}s`);
      piece.style.setProperty('--delay', `${rand(0, 0.22).toFixed(2)}s`);
      piece.addEventListener('animationend', () => piece.remove(), { once: true });
      fragment.appendChild(piece);
    }
    confettiLayer.appendChild(fragment);
  }

  /* ────────────────────────────────────────────────────────────
     7. Welcome experience
     ──────────────────────────────────────────────────────────── */
  const welcomeEl = $('#welcome');
  const enterBtn = $('#enterBtn');
  const enterMusicBtn = $('#enterMusicBtn');
  const mainEl = $('#main');
  let entered = false;

  const inertTargets = [$('#siteHeader'), mainEl, $('.site-footer'), $('#mobileDock'), $('#toTop'), $('.skip-link')].filter(Boolean);
  function setPageInert(isInert) {
    inertTargets.forEach((element) => {
      if ('inert' in element) element.inert = isInert;
      else if (isInert) element.setAttribute('aria-hidden', 'true');
      else element.removeAttribute('aria-hidden');
    });
  }

  function jumpToTop() {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }

  function enterUniverse(withMusic) {
    if (entered) return;
    entered = true;
    if (withMusic) {
      const started = Music.setPlaying(true);
      if (!started) showToast('Music isn’t supported in this browser, but the sparkles are all yours ♡');
    }
    const source = withMusic ? enterMusicBtn : enterBtn;
    if (!prefersReduced) {
      spawnFloatingHearts(source, 26);
      burstFromElement(source, { count: 16, glyphs: ['✦', '✧', '♡', '🎀'], spread: 140, size: 18 });
    }
    welcomeEl.classList.add('is-leaving');
    window.setTimeout(() => {
      welcomeEl.hidden = true;
      document.body.classList.remove('welcome-open');
      setPageInert(false);
      jumpToTop();
      if (mainEl) mainEl.focus({ preventScroll: true });
      startDriftMessages();
      updateOnScroll();
    }, prefersReduced ? 20 : 780);
  }

  /* ────────────────────────────────────────────────────────────
     8. Scroll reveal, active navigation, back-to-top
     ──────────────────────────────────────────────────────────── */
  function initReveal() {
    const items = $$('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((element) => {
      if (element.classList.contains('widget')) {
        element.style.setProperty('--reveal-delay', `${(Number(element.dataset.widgetIndex) || 0) * 70}ms`);
      }
      observer.observe(element);
    });
  }

  const toTopBtn = $('#toTop');
  const navLinks = $$('[data-nav-link]');
  const sectionIds = ['surprises', 'playroom', 'birthday', 'secret'];
  let scrollTicking = false;

  function updateOnScroll() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const showTop = entered && y > 560;
    if (toTopBtn) {
      toTopBtn.classList.toggle('is-visible', showTop);
      toTopBtn.setAttribute('aria-hidden', String(!showTop));
      toTopBtn.tabIndex = showTop ? 0 : -1;
    }
    let current = sectionIds[0];
    const probe = window.innerHeight * 0.38;
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= probe) current = id;
    });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
      current = sectionIds[sectionIds.length - 1];
    }
    navLinks.forEach((link) => {
      const isActive = link.dataset.navLink === current;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  }

  /* ────────────────────────────────────────────────────────────
     9. Random Surprise Generator
     ──────────────────────────────────────────────────────────── */
  const SURPRISE_TEMPLATES = {
    compliment: (s) => `
      <div class="surprise-deco" aria-hidden="true">
        <svg class="ico deco-flower f1"><use href="#i-flower"></use></svg>
        <svg class="ico deco-flower f2"><use href="#i-flower"></use></svg>
        <span class="deco-heart">♡</span>
      </div>
      <div class="surprise-top">
        <span class="surprise-tag">a little love note</span>
        <span class="surprise-no">for Abby · no. ${s.no}</span>
      </div>
      <span class="compliment-mark" aria-hidden="true">“</span>
      <h3 class="surprise-title">${s.title}</h3>
      <p class="surprise-text">${s.text}</p>
      <p class="surprise-foot">— someone who adores you, on purpose, every day</p>`,

    fact: (s) => `
      <span class="fact-clip" aria-hidden="true"></span>
      <span class="fact-stamp" aria-hidden="true">100%<br>verified</span>
      <div class="surprise-top">
        <span class="surprise-tag">Pookie Research Institute</span>
        <span class="surprise-no">fact file · no. ${s.no}</span>
      </div>
      <div class="fact-heading-row">
        <span class="fact-icon" aria-hidden="true"><svg class="ico"><use href="#i-heart"></use></svg></span>
        <h3 class="surprise-title">${s.title}</h3>
      </div>
      <div class="fact-divider" aria-hidden="true"></div>
      <p class="surprise-text">${s.text}</p>
      <p class="surprise-foot">Filed under: things that are simply true about Abby.</p>`,

    wish: (s) => `
      <div class="surprise-deco" aria-hidden="true">
        <span class="wish-spark ws1">✦</span><span class="wish-spark ws2">✧</span><span class="wish-spark ws3">✦</span>
      </div>
      <div class="wish-stamp" aria-hidden="true"><span>birthday<br>mail</span><svg class="ico"><use href="#i-heart"></use></svg></div>
      <div class="wish-postmark" aria-hidden="true"></div>
      <div class="surprise-top">
        <span class="surprise-tag">a birthday wish for Abby</span>
      </div>
      <span class="wish-icon" aria-hidden="true">🎂</span>
      <h3 class="surprise-title">${s.title}</h3>
      <p class="surprise-text">${s.text}</p>
      <p class="surprise-foot">postmarked with love · no. ${s.no}</p>`,

    special: (s) => `
      <div class="surprise-top">
        <span class="surprise-tag">✦ a reason you’re special ✦</span>
        <span class="surprise-no">admit one · no. ${s.no}</span>
      </div>
      <span class="ticket-seal" aria-hidden="true"><svg class="ico"><use href="#i-star"></use></svg></span>
      <p class="ticket-kicker">This certifies that</p>
      <h3 class="surprise-title">${s.title}</h3>
      <p class="surprise-text">${s.text}</p>
      <p class="surprise-foot">— a golden little truth, issued especially to Abby —</p>`,

    science: (s) => `
      <div class="surprise-deco" aria-hidden="true">
        <span class="sci-bubble b1"></span><span class="sci-bubble b2"></span><span class="sci-bubble b3"></span>
      </div>
      <div class="surprise-top">
        <span class="surprise-tag">cute-ology lab report</span>
        <span class="surprise-no">study no. ${s.no}</span>
      </div>
      <div class="science-layout">
        <div class="science-copy">
          <h3 class="surprise-title">${s.title}</h3>
          <p class="surprise-text">${s.text}</p>
        </div>
        <div class="science-chart" aria-hidden="true">
          <span class="sci-chart-label">cuteness<br>index</span>
          <div class="sci-bars"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </div>
      <p class="surprise-foot">peer-reviewed by the committee of obviously · p &lt; 0.0001</p>`,

    mission: (s) => `
      <span class="dossier-tape mt1" aria-hidden="true"></span>
      <span class="dossier-tape mt2" aria-hidden="true"></span>
      <div class="surprise-top">
        <span class="surprise-tag">top secret · Abby’s eyes only</span>
        <span class="surprise-no">mission no. ${s.no}</span>
      </div>
      <div class="mission-title-row">
        <span class="dossier-check" aria-hidden="true">✓</span>
        <h3 class="surprise-title">${s.title}</h3>
      </div>
      <p class="surprise-text">${s.text}</p>
      <p class="surprise-foot">status: accepted by the cutest agent in the universe</p>`,

    gift: (s) => `
      <div class="surprise-deco" aria-hidden="true">
        <span class="gift-ribbon r1"></span><span class="gift-ribbon r2"></span>
      </div>
      <div class="surprise-top">
        <span class="surprise-tag">gift unlocked</span>
        <span class="surprise-no">voucher no. ${s.no}</span>
      </div>
      <span class="gift-icon" aria-hidden="true"><svg class="ico"><use href="#i-gift"></use></svg></span>
      <h3 class="surprise-title">${s.title}</h3>
      <p class="surprise-text">${s.text}</p>
      <div class="gift-code" aria-hidden="true"><span>never expires</span><b>♡</b><span>redeemable anytime</span></div>
      <p class="surprise-foot">unwrap with care · batteries not required</p>`,

    scenario: (s) => `
      <div class="surprise-deco" aria-hidden="true">
        <span class="story-moon"></span>
        <span class="story-star st1">✦</span><span class="story-star st2">✦</span><span class="story-star st3">✦</span>
      </div>
      <div class="surprise-top">
        <span class="surprise-tag">a tiny scene, starring you</span>
        <span class="surprise-no">chapter ${s.no}</span>
      </div>
      <h3 class="surprise-title">${s.title}</h3>
      <p class="surprise-text">${s.text}</p>
      <p class="surprise-foot">— to be continued, whenever you need a little escape —</p>`,

    motivation: (s) => `
      <div class="mirror-frame">
        <span class="mirror-spark ms1" aria-hidden="true">✦</span>
        <span class="mirror-spark ms2" aria-hidden="true">✧</span>
        <span class="mirror-kicker">look in the mirror, Abby</span>
        <h3 class="surprise-title">${s.title}</h3>
      </div>
      <p class="surprise-text">${s.text}</p>
      <p class="surprise-foot">read it again, gorgeous. it’s still true.</p>`,

    announcement: (s) => `
      <div class="news-topbar">
        <span class="news-live"><i></i> breaking</span>
        <span class="news-paper">The Abby Times</span>
        <span class="news-date">special edition</span>
      </div>
      <div class="news-ticker" aria-hidden="true">
        <span>extra! extra! read all about it! ✦ extra! extra! read all about it! ✦</span>
      </div>
      <div class="news-body">
        <p class="news-kicker">worldwide cute alert · no. ${s.no}</p>
        <h3 class="surprise-title">${s.title}</h3>
        <p class="surprise-text">${s.text}</p>
        <p class="surprise-foot">
          <span>page 1 of 1</span><span>·</span><span>extremely true</span><span>·</span><span>sources: everyone</span>
        </p>
      </div>`
  };

  const STORAGE_KEY = 'abby-little-universe-keepsakes';
  const surpriseBtn = $('#surpriseBtn');
  const surpriseStage = $('#surpriseStage');
  const openedCountEl = $('#openedCount');
  const totalCountEl = $('#totalCount');
  const totalSurprisesEl = $('#totalSurprises');
  const keepBtn = $('#keepBtn');
  const keepLabel = $('#keepLabel');
  const keptCounter = $('#keptCounter');
  const keptCountEl = $('#keptCount');

  const openedIds = new Set();
  let keptIds = new Set();
  let currentSurprise = null;
  let lastCardAnimation = null;

  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(stored)) keptIds = new Set(stored.filter((id) => typeof id === 'string'));
  } catch (error) {
    keptIds = new Set();
  }

  function saveKeepsakes() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(keptIds)));
    } catch (error) {
      /* localStorage may be unavailable for local files — keepsakes still work for this visit. */
    }
  }

  function chooseCardAnimation() {
    const choices = CARD_ANIMATIONS.filter((name) => name !== lastCardAnimation);
    lastCardAnimation = pick(choices);
    return lastCardAnimation;
  }

  function updateSurpriseCounts() {
    if (openedCountEl) openedCountEl.textContent = String(openedIds.size);
    if (keptCounter) keptCounter.hidden = keptIds.size === 0;
    if (keptCountEl) keptCountEl.textContent = String(keptIds.size);
    if (totalCountEl) totalCountEl.textContent = String(SURPRISES.length);
    if (totalSurprisesEl) totalSurprisesEl.textContent = String(SURPRISES.length);
  }

  function updateKeepButton() {
    if (!keepBtn || !keepLabel) return;
    if (!currentSurprise) {
      keepBtn.hidden = true;
      return;
    }
    const kept = keptIds.has(currentSurprise.id);
    keepBtn.hidden = false;
    keepBtn.setAttribute('aria-pressed', String(kept));
    keepLabel.textContent = kept ? 'Kept in your pocket' : 'Keep this one';
  }

  function revealSurprise() {
    const surprise = surprisePicker();
    const animation = chooseCardAnimation();
    const template = SURPRISE_TEMPLATES[surprise.category];
    if (!template || !surpriseStage) return;

    currentSurprise = surprise;
    openedIds.add(surprise.id);
    surpriseStage.innerHTML = `
      <article class="surprise-card theme-${surprise.category} anim-${animation}" data-category="${surprise.category}">
        ${template(surprise)}
      </article>`;
    updateSurpriseCounts();
    updateKeepButton();

    const meta = CATEGORY_META[surprise.category] || {};
    const rect = surpriseStage.getBoundingClientRect();
    const originX = Math.min(window.innerWidth - 24, Math.max(24, rect.left + rect.width / 2 + rand(-rect.width * 0.24, rect.width * 0.24)));
    const originY = Math.max(70, rect.top + rect.height * 0.28);
    spawnBurst(originX, originY, {
      count: 12,
      glyphs: surprise.category === 'compliment' || surprise.category === 'gift' ? ['♡', '✦', '✧', '❀', '🎀'] : ['✦', '✧', '♡', '·'],
      spread: Math.min(230, Math.max(110, rect.width * 0.3)),
      size: 19,
      colors: meta.palette || FX_COLORS
    });
  }

  if (surpriseBtn) surpriseBtn.addEventListener('click', revealSurprise);

  if (keepBtn) {
    keepBtn.addEventListener('click', () => {
      if (!currentSurprise) return;
      const id = currentSurprise.id;
      const wasKept = keptIds.has(id);
      if (wasKept) keptIds.delete(id);
      else keptIds.add(id);
      saveKeepsakes();
      updateKeepButton();
      updateSurpriseCounts();
      burstFromElement(keepBtn, {
        count: wasKept ? 3 : 6,
        glyphs: wasKept ? ['✦', '·'] : ['♡', '✦', '✧'],
        spread: 70,
        size: 15,
        colors: ['#e9679a', '#f794ba', '#ffd166', '#cdb4ff']
      });
      showToast(wasKept ? 'Okay, un-kept. It’ll still be here whenever you want it ♡' : 'Tucked safely into your pocket ♡');
    });
  }

  /* ────────────────────────────────────────────────────────────
     10. The Compliment Machine
     ──────────────────────────────────────────────────────────── */
  const machineEl = $('.cmachine');
  const machineFaceEl = $('#complimentFace');
  const complimentBubbleEl = $('.compliment-bubble');
  const complimentTextEl = $('#complimentText');
  const complimentBtn = $('#complimentBtn');
  let complimentBusy = false;

  function showCompliment(text, face, animate = true) {
    if (complimentTextEl) complimentTextEl.textContent = text;
    if (machineFaceEl && face) machineFaceEl.textContent = face;
    if (animate && complimentBubbleEl && !prefersReduced) {
      complimentBubbleEl.classList.remove('is-popping');
      void complimentBubbleEl.offsetWidth;
      complimentBubbleEl.classList.add('is-popping');
    }
  }

  function initComplimentMachine() {
    if (!complimentBtn || !complimentTextEl) return;
    const first = complimentPicker();
    showCompliment(first.text, '♡', false);

    complimentBtn.addEventListener('click', () => {
      if (complimentBusy) return;
      const finalCompliment = complimentPicker();
      if (prefersReduced) {
        showCompliment(finalCompliment.text, pick(COMPLIMENT_FACES), false);
        return;
      }
      complimentBusy = true;
      complimentBtn.disabled = true;
      if (machineEl) machineEl.classList.add('is-working');
      if (complimentTextEl) complimentTextEl.setAttribute('aria-live', 'off');

      let ticks = 0;
      let previousTemp = '';
      const spin = window.setInterval(() => {
        ticks += 1;
        let temp = pick(COMPLIMENTS).text;
        if (temp === previousTemp) temp = pick(COMPLIMENTS).text;
        previousTemp = temp;
        if (complimentTextEl) complimentTextEl.textContent = temp;
        if (machineFaceEl) machineFaceEl.textContent = pick(COMPLIMENT_FACES);

        if (ticks >= 7) {
          window.clearInterval(spin);
          if (machineEl) machineEl.classList.remove('is-working');
          if (complimentTextEl) complimentTextEl.setAttribute('aria-live', 'polite');
          showCompliment(finalCompliment.text, '♡', true);
          complimentBtn.disabled = false;
          complimentBusy = false;
          burstFromElement(complimentBubbleEl, {
            count: 7, glyphs: ['♡', '✦', '✧', '❀'], spread: 95, size: 15,
            colors: ['#f794ba', '#e9679a', '#ffd166', '#cdb4ff']
          });
        }
      }, 85);
    });
  }

  /* ────────────────────────────────────────────────────────────
     11. Pick Your Mystery Box
     ──────────────────────────────────────────────────────────── */
  const mysteryBoxes = $$('.mystery-box');
  const boxRevealEmpty = $('#boxRevealEmpty');
  const boxRevealContent = $('#boxRevealContent');
  const boxRevealEmoji = $('#boxRevealEmoji');
  const boxRevealType = $('#boxRevealType');
  const boxRevealTitle = $('#boxRevealTitle');
  const boxRevealText = $('#boxRevealText');
  const rewrapBtn = $('#rewrapBtn');
  const openedBoxes = new Set();

  function initMysteryBoxes() {
    if (!mysteryBoxes.length) return;

    mysteryBoxes.forEach((box) => {
      box.addEventListener('click', () => {
        const index = Number(box.dataset.box);
        const reward = boxRewardPicker();
        const emojiEl = $('.box-emoji', box);
        const hintEl = $('.box-hint', box);

        openedBoxes.add(index);
        if (emojiEl) emojiEl.textContent = reward.emoji;
        if (hintEl) hintEl.textContent = 'open me again';
        box.classList.add('is-open');
        box.classList.remove('is-popping');
        void box.offsetWidth;
        box.classList.add('is-popping');
        box.setAttribute('aria-label', `Open mystery box number ${index + 1} again`);

        if (boxRevealEmpty) boxRevealEmpty.hidden = true;
        if (boxRevealContent) {
          boxRevealContent.hidden = false;
          boxRevealContent.style.animation = 'none';
          void boxRevealContent.offsetWidth;
          boxRevealContent.style.animation = '';
        }
        if (boxRevealEmoji) boxRevealEmoji.textContent = reward.emoji;
        if (boxRevealType) boxRevealType.textContent = reward.type;
        if (boxRevealTitle) boxRevealTitle.textContent = reward.title;
        if (boxRevealText) boxRevealText.textContent = reward.text;
        if (rewrapBtn) rewrapBtn.hidden = false;

        burstFromElement(box, {
          count: 6, glyphs: [reward.emoji, '✦', '✧', '♡'], spread: 105, size: 17,
          colors: ['#f794ba', '#b495f0', '#ffd166', '#e9679a']
        });
      });
    });

    if (rewrapBtn) {
      rewrapBtn.addEventListener('click', () => {
        openedBoxes.clear();
        mysteryBoxes.forEach((box, index) => {
          box.classList.remove('is-open', 'is-popping');
          const emojiEl = $('.box-emoji', box);
          const hintEl = $('.box-hint', box);
          if (emojiEl) emojiEl.textContent = '?';
          if (hintEl) hintEl.textContent = 'tap to unwrap';
          box.setAttribute('aria-label', `Open mystery box number ${index + 1}`);
        });
        if (boxRevealEmpty) boxRevealEmpty.hidden = false;
        if (boxRevealContent) boxRevealContent.hidden = true;
        rewrapBtn.hidden = true;
        showToast('Freshly wrapped. Go on, pick again ♡');
        if (mysteryBoxes[0]) mysteryBoxes[0].focus({ preventScroll: true });
      });
    }
  }

  /* ────────────────────────────────────────────────────────────
     12. The Pookie Meter
     ──────────────────────────────────────────────────────────── */
  const meterStage = $('.meter-stage');
  const gaugeFill = $('#gaugeFill');
  const gaugeNeedle = $('#gaugeNeedle');
  const meterValueEl = $('#meterValue');
  const meterUnitEl = $('#meterUnit');
  const meterVerdictEl = $('#meterVerdict');
  const meterBtn = $('#meterBtn');
  let meterBusy = false;
  let meterCurrentPct = 0;
  let meterRaf = null;

  function setMeterVisual(pct) {
    if (gaugeFill) gaugeFill.style.strokeDashoffset = String(100 - pct * 100);
    if (gaugeNeedle) {
      const angle = -90 + pct * 180;
      gaugeNeedle.setAttribute('transform', `rotate(${angle.toFixed(2)} 130 130)`);
    }
  }

  function finishMeter(reading, pct) {
    if (meterRaf) {
      window.cancelAnimationFrame(meterRaf);
      meterRaf = null;
    }
    meterCurrentPct = pct;
    setMeterVisual(pct);
    if (meterValueEl) meterValueEl.textContent = reading.value;
    if (meterUnitEl) meterUnitEl.textContent = reading.value === '∞' ? '% pookie, roughly' : '% pookie';
    if (meterVerdictEl) meterVerdictEl.textContent = reading.verdict;
    if (meterStage) meterStage.classList.remove('is-measuring');
    if (meterBtn) {
      meterBtn.disabled = false;
      meterBtn.innerHTML = 'Measure again <span aria-hidden="true">♡</span>';
    }
    meterBusy = false;
    burstFromElement(meterStage, {
      count: 7, glyphs: ['♡', '✦', '✧', '❀'], spread: 135, size: 17,
      colors: ['#b83d74', '#f794ba', '#ffd166', '#b495f0']
    });
  }

  function initPookieMeter() {
    if (!meterBtn) return;
    setMeterVisual(0);

    meterBtn.addEventListener('click', () => {
      if (meterBusy) return;
      const reading = meterPicker();
      meterBusy = true;
      meterBtn.disabled = true;
      if (meterStage) meterStage.classList.add('is-measuring');
      if (meterVerdictEl) meterVerdictEl.textContent = 'Measuring… stand very still, gorgeous.';

      if (prefersReduced) {
        finishMeter(reading, reading.pct);
        return;
      }

      const startPct = meterCurrentPct;
      const targetPct = reading.pct;
      const targetNumber = reading.value === '∞' ? 100000000 : Number(reading.value.replace(/,/g, ''));
      const startTime = performance.now();
      const duration = 1500;

      const frame = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const pct = startPct + (targetPct - startPct) * eased;
        setMeterVisual(pct);
        const number = Math.round(targetNumber * eased);
        if (meterValueEl) {
          meterValueEl.textContent = reading.value === '∞' && t > 0.88 ? '∞' : numberFormat.format(number);
        }
        if (t < 1) {
          meterRaf = window.requestAnimationFrame(frame);
        } else {
          finishMeter(reading, targetPct);
        }
      };
      meterRaf = window.requestAnimationFrame(frame);
    });
  }

  /* ────────────────────────────────────────────────────────────
     13. Fortune Cookie
     ──────────────────────────────────────────────────────────── */
  const fortuneStage = $('.fortune-stage');
  const cookieBtn = $('#cookieBtn');
  const fortuneSlipLabel = $('#fortuneSlipLabel');
  const fortuneTextEl = $('#fortuneText');
  const fortuneLuckyEl = $('#fortuneLucky');
  const fortuneAgainBtn = $('#fortuneAgainBtn');
  let fortuneBusy = false;
  let fortuneTimers = [];

  function clearFortuneTimers() {
    fortuneTimers.forEach((timer) => window.clearTimeout(timer));
    fortuneTimers = [];
  }

  function openFortune() {
    if (fortuneBusy || !cookieBtn || !fortuneStage) return;
    fortuneBusy = true;
    const reading = fortunePicker();
    clearFortuneTimers();

    cookieBtn.hidden = false;
    cookieBtn.disabled = true;
    if (fortuneAgainBtn) fortuneAgainBtn.hidden = true;
    fortuneStage.classList.remove('is-open', 'is-cracking');
    void fortuneStage.offsetWidth;
    fortuneStage.classList.add('is-cracking');

    const finalize = () => {
      cookieBtn.hidden = true;
      cookieBtn.disabled = false;
      fortuneStage.classList.remove('is-cracking');
      if (fortuneAgainBtn) fortuneAgainBtn.hidden = false;
      fortuneBusy = false;
      if (fortuneAgainBtn) fortuneAgainBtn.focus({ preventScroll: true });
      burstFromElement(fortuneSlipLabel ? fortuneSlipLabel.parentElement : fortuneStage, {
        count: 7, glyphs: ['✦', '✧', '♡'], spread: 110, size: 16,
        colors: ['#3f8d79', '#f794ba', '#ffd166', '#cdb4ff']
      });
    };

    const reveal = () => {
      fortuneStage.classList.add('is-open');
      if (fortuneSlipLabel) fortuneSlipLabel.textContent = '✦ your fortune ✦';
      if (fortuneTextEl) fortuneTextEl.textContent = reading.text;
      if (fortuneLuckyEl) {
        fortuneLuckyEl.hidden = false;
        fortuneLuckyEl.textContent = reading.lucky;
      }
      if (prefersReduced) {
        finalize();
      } else {
        fortuneTimers.push(window.setTimeout(finalize, 520));
      }
    };

    if (prefersReduced) reveal();
    else fortuneTimers.push(window.setTimeout(reveal, 360));
  }

  function initFortuneCookie() {
    if (!cookieBtn) return;
    cookieBtn.addEventListener('click', openFortune);
    if (fortuneAgainBtn) fortuneAgainBtn.addEventListener('click', openFortune);
  }

  /* ────────────────────────────────────────────────────────────
     14. Daily Pookie Mission
     ──────────────────────────────────────────────────────────── */
  const missionBtn = $('#missionBtn');
  const missionNoteEl = $('.mission-note');
  const missionTagEl = $('#missionTag');
  const missionTextEl = $('#missionText');
  const missionMetaEl = $('#missionMeta');
  const missionCountEl = $('#missionCount');
  let missionBusy = false;
  let missionsAccepted = 0;

  function initDailyMission() {
    if (!missionBtn) return;
    missionBtn.addEventListener('click', () => {
      if (missionBusy) return;
      const mission = missionPicker();
      missionBusy = true;
      missionBtn.disabled = true;
      missionsAccepted += 1;

      if (missionTextEl) missionTextEl.textContent = mission.text;
      if (missionTagEl) {
        missionTagEl.textContent = 'MISSION ACCEPTED ♡';
        missionTagEl.classList.add('is-accepted');
      }
      if (missionMetaEl) {
        const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        missionMetaEl.textContent = `Assigned to Abby · ${today}`;
      }
      if (missionCountEl) missionCountEl.textContent = `${missionsAccepted} mission${missionsAccepted === 1 ? '' : 's'} accepted`;
      missionBtn.innerHTML = 'One more mission <span aria-hidden="true">↻</span>';

      if (missionNoteEl) {
        missionNoteEl.classList.remove('is-swapping');
        void missionNoteEl.offsetWidth;
        missionNoteEl.classList.add('is-swapping');
        burstFromElement(missionNoteEl, {
          count: 6, glyphs: ['✦', '✧', '♡'], spread: 115, size: 15,
          colors: ['#e9679a', '#ffd166', '#b495f0']
        });
      }

      window.setTimeout(() => {
        if (missionNoteEl) missionNoteEl.classList.remove('is-swapping');
        missionBtn.disabled = false;
        missionBusy = false;
      }, prefersReduced ? 40 : 520);
    });
  }

  /* ────────────────────────────────────────────────────────────
     15. This or That
     ──────────────────────────────────────────────────────────── */
  const totPlay = $('.tot-play');
  const totDotsEl = $('#totDots');
  const totProgressEl = $('#totProgressText');
  const totTotal = THIS_OR_THAT.length;
  let totRoundStep = 0;
  let totPair = null;
  let totBusy = false;

  function updateTotDots(currentIndex, isSummary = false) {
    if (totDotsEl) {
      Array.from(totDotsEl.children).forEach((dot, index) => {
        dot.classList.toggle('is-done', isSummary || index < currentIndex);
        dot.classList.toggle('is-current', !isSummary && index === currentIndex);
      });
    }
    if (totProgressEl) {
      totProgressEl.textContent = isSummary ? `${totTotal} / ${totTotal}` : `${currentIndex + 1} / ${totTotal}`;
    }
  }

  function renderTotQuestion(moveFocus = false) {
    if (!totPlay) return;
    totPair = totPicker();
    totBusy = false;
    const optionMarkup = ['a', 'b'].map((key) => {
      const option = totPair[key];
      return `
        <button class="tot-choice" type="button" data-choice="${key}">
          <span class="choice-emoji" aria-hidden="true">${option.icon}</span>
          <span class="choice-label">${option.label}</span>
          <span class="choice-note">${option.note}</span>
        </button>`;
    }).join('');

    totPlay.innerHTML = `
      <p class="tot-step">Question ${totRoundStep + 1} of ${totTotal}</p>
      <h4 class="tot-question" id="totQuestion" tabindex="-1">${totPair.question}</h4>
      <div class="tot-choices" id="totChoices" role="group" aria-labelledby="totQuestion">${optionMarkup}</div>
      <div class="tot-feedback" id="totFeedback" hidden>
        <span class="tot-feedback-emoji" id="totFeedbackEmoji" aria-hidden="true"></span>
        <p id="totFeedbackText" aria-live="polite"></p>
      </div>
      <button class="btn btn-soft btn-small" id="totNextBtn" type="button" hidden></button>`;

    $$('.tot-choice', totPlay).forEach((button) => {
      button.addEventListener('click', () => chooseTot(button.dataset.choice, button));
    });
    const nextBtn = $('#totNextBtn', totPlay);
    if (nextBtn) nextBtn.addEventListener('click', handleTotNext);
    updateTotDots(totRoundStep);

    if (moveFocus) {
      const heading = $('#totQuestion', totPlay);
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function chooseTot(key, button) {
    if (totBusy || !totPair || !totPlay) return;
    totBusy = true;
    const choice = totPair[key];
    $$('.tot-choice', totPlay).forEach((choiceButton) => {
      choiceButton.disabled = true;
      if (choiceButton === button) choiceButton.classList.add('is-chosen');
      else choiceButton.classList.add('is-faded');
    });

    const feedback = $('#totFeedback', totPlay);
    const feedbackEmoji = $('#totFeedbackEmoji', totPlay);
    const feedbackText = $('#totFeedbackText', totPlay);
    const nextBtn = $('#totNextBtn', totPlay);

    if (feedbackEmoji) feedbackEmoji.textContent = choice.icon;
    if (feedback) feedback.hidden = false;
    if (feedbackText) feedbackText.textContent = choice.feedback;
    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.innerHTML = totRoundStep === totTotal - 1
        ? 'See my verdict <span aria-hidden="true">♡</span>'
        : 'Next cute dilemma <span aria-hidden="true">→</span>';
    }

    burstFromElement(button, {
      count: 7, glyphs: ['♡', '✦', '✧', '❀'], spread: 90, size: 15,
      colors: ['#e9679a', '#f794ba', '#ffd166', '#cdb4ff']
    });

    if (nextBtn) {
      window.requestAnimationFrame(() => nextBtn.focus({ preventScroll: false }));
    }
  }

  function handleTotNext() {
    if (!totBusy) return;
    if (totRoundStep >= totTotal - 1) {
      renderTotSummary();
      return;
    }
    totRoundStep += 1;
    renderTotQuestion(true);
  }

  function renderTotSummary() {
    if (!totPlay) return;
    totPair = null;
    totBusy = false;
    totPlay.innerHTML = `
      <div class="tot-summary">
        <span class="tot-summary-emoji" aria-hidden="true">🎀</span>
        <h4 class="tot-summary-title" id="totQuestion" tabindex="-1">Certified: 100% that girl</h4>
        <p class="tot-summary-text">Eight tiny dilemmas, eight heart-led answers. Your taste is immaculate, your instincts are elite, and your main-character energy is officially off the charts. The certificate is imaginary — the fact that you’re that girl is not.</p>
        <button class="btn btn-primary btn-small" id="totReplayBtn" type="button">Play again from the top <span aria-hidden="true">↻</span></button>
      </div>`;
    updateTotDots(totTotal, true);
    const heading = $('#totQuestion', totPlay);
    if (heading) heading.focus({ preventScroll: true });
    const replayBtn = $('#totReplayBtn', totPlay);
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        totRoundStep = 0;
        renderTotQuestion(true);
      });
    }
  }

  function initThisOrThat() {
    if (!totPlay) return;
    if (totDotsEl) {
      for (let i = 0; i < totTotal; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'tot-dot';
        totDotsEl.appendChild(dot);
      }
    }
    renderTotQuestion(false);
  }

  /* ────────────────────────────────────────────────────────────
     16. Birthday corner: candles, wishes & confetti
     ──────────────────────────────────────────────────────────── */
  const candleButtons = $$('.candle');
  const candleCountEl = $('#candleCount');
  const relightBtn = $('#relightBtn');
  const wishBtn = $('#wishBtn');
  const wishMessageEl = $('#wishMessage');
  const cakeCard = $('.cake-card');
  const birthdayLetterEl = $('.birthday-letter');
  const letterStampEl = $('#letterStamp');
  const cakeHintEl = $('#cakeHint');
  let wishCount = 0;

  function updateCandles() {
    const litCount = candleButtons.filter((button) => button.classList.contains('is-lit')).length;
    candleButtons.forEach((button, index) => {
      const isLit = button.classList.contains('is-lit');
      button.setAttribute('aria-pressed', String(isLit));
      button.setAttribute('aria-label', `Candle ${index + 1}: ${isLit ? 'lit. Press to blow out.' : 'out. Press to light again.'}`);
    });
    if (candleCountEl) {
      if (litCount === 5) candleCountEl.textContent = '5 of 5 candles glowing';
      else if (litCount === 0) candleCountEl.textContent = 'All candles blown out — wish officially launched ✨';
      else candleCountEl.textContent = `${litCount} of 5 candles still glowing`;
    }
    if (relightBtn) relightBtn.hidden = litCount === 5;
    if (cakeHintEl) {
      if (litCount === 0) cakeHintEl.textContent = 'All out! Relight them for another wish whenever you like.';
      else if (litCount === 5) cakeHintEl.textContent = 'Tap a flame to blow out a candle. Make a wish while you’re at it.';
      else cakeHintEl.textContent = 'Keep going… or press “Make a birthday wish” and let the magic do it for you.';
    }
  }

  function initBirthday() {
    if (!candleButtons.length) return;

    candleButtons.forEach((button) => {
      const smoke = $('.smoke', button);
      if (smoke) smoke.addEventListener('animationend', () => button.classList.remove('just-blown'));

      button.addEventListener('click', () => {
        const wasLit = button.classList.contains('is-lit');
        button.classList.toggle('is-lit', !wasLit);
        if (wasLit) {
          button.classList.remove('just-blown');
          void button.offsetWidth;
          button.classList.add('just-blown');
          burstFromElement(button, {
            count: 4, glyphs: ['✦', '·'], spread: 58, size: 13,
            colors: ['#ffd166', '#ff9a55', '#fff3ad']
          });
        }
        updateCandles();
      });
    });

    if (relightBtn) {
      relightBtn.addEventListener('click', () => {
        candleButtons.forEach((button, index) => {
          button.classList.remove('just-blown');
          if (!button.classList.contains('is-lit')) {
            button.classList.add('is-lit');
            if (!prefersReduced) {
              window.setTimeout(() => burstFromElement(button, {
                count: 3, glyphs: ['✦', '✧'], spread: 50, size: 13,
                colors: ['#ffd166', '#ff9a55', '#fff3ad']
              }), 60 + index * 55);
            }
          }
        });
        updateCandles();
        showToast('Five little flames, back where they belong ✨');
        if (candleButtons[0]) candleButtons[0].focus({ preventScroll: true });
      });
    }

    if (wishBtn) {
      wishBtn.addEventListener('click', () => {
        wishCount += 1;
        let blewAny = false;
        candleButtons.forEach((button, index) => {
          if (button.classList.contains('is-lit')) {
            blewAny = true;
            button.classList.remove('is-lit');
            button.classList.remove('just-blown');
            void button.offsetWidth;
            button.classList.add('just-blown');
            if (!prefersReduced) {
              window.setTimeout(() => burstFromElement(button, {
                count: 3, glyphs: ['✦', '·'], spread: 48, size: 12,
                colors: ['#ffd166', '#ff9a55', '#fff3ad']
              }), 90 + index * 65);
            }
          }
        });
        if (blewAny) updateCandles();

        if (cakeCard) {
          cakeCard.classList.remove('is-celebrating');
          void cakeCard.offsetWidth;
          cakeCard.classList.add('is-celebrating');
        }
        if (letterStampEl) {
          letterStampEl.hidden = false;
          letterStampEl.style.animation = 'none';
          void letterStampEl.offsetWidth;
          letterStampEl.style.animation = '';
        }
        if (birthdayLetterEl) birthdayLetterEl.classList.add('has-stamp');
        if (wishMessageEl) {
          wishMessageEl.textContent = wishCount > 1
            ? `Wish number ${wishCount} has been launched into the universe. It heard you the first time — it’s just showing off now. ✨`
            : 'Wish received, birthday girl. It’s already on its way — wrapped in pink paper and travelling at the speed of sparkle. ✨';
        }
        wishBtn.innerHTML = `<span class="btn-twinkle" aria-hidden="true">✦</span> ${wishCount > 1 ? 'Send another wish' : 'Wish sent! Send another'} <span class="btn-twinkle" aria-hidden="true">✦</span>`;

        if (!prefersReduced) {
          const rect = wishBtn.getBoundingClientRect();
          const originX = rect.left + rect.width / 2;
          const originY = rect.top + rect.height / 2;
          launchConfetti(originX, originY, 115);
          window.setTimeout(() => launchConfetti(window.innerWidth * 0.1, window.innerHeight * 0.56, 44), 130);
          window.setTimeout(() => launchConfetti(window.innerWidth * 0.9, window.innerHeight * 0.56, 44), 210);
        }
        showToast(wishCount === 1 ? 'A little confetti for a very big wish 🎉' : 'Extra confetti, because you deserve it 🎉');
      });
    }

    updateCandles();
  }

  /* ────────────────────────────────────────────────────────────
     17. The secret letter (typewriter)
     ──────────────────────────────────────────────────────────── */
  const secretSection = $('#secret');
  const secretOpenBtn = $('#secretOpenBtn');
  const secretLetter = $('#secretLetter');
  const secretLetterTitle = $('#secretLetterTitle');
  const secretLetterBody = $('#secretLetterBody');
  const secretLetterSign = $('#secretLetterSign');
  const secretSkipBtn = $('#secretSkipBtn');
  const secretReplayBtn = $('#secretReplayBtn');
  const secretCloseBtn = $('#secretCloseBtn');

  let secretNodes = [];
  let secretTexts = [];
  let secretCaret = null;
  let secretTimer = null;
  let secretSession = 0;
  let secretTyping = false;

  function getSecretParts() {
    const items = [];
    if (SECRET_LETTER.greeting) items.push({ text: String(SECRET_LETTER.greeting), className: 'letter-greeting' });
    if (Array.isArray(SECRET_LETTER.paragraphs)) {
      SECRET_LETTER.paragraphs.filter(Boolean).forEach((paragraph) => items.push({ text: String(paragraph), className: '' }));
    }
    if (SECRET_LETTER.signoff) items.push({ text: String(SECRET_LETTER.signoff), className: 'letter-signoff' });
    if (!items.length) items.push({ text: 'You are so loved, Abby. Always.', className: 'letter-greeting' });
    return {
      title: String(SECRET_LETTER.title || 'A little letter for Abby'),
      items,
      signature: String(SECRET_LETTER.signature || '')
    };
  }

  function fillSecretLetter() {
    secretNodes.forEach((node, index) => {
      if (node.firstChild) node.firstChild.nodeValue = secretTexts[index];
    });
    if (secretCaret && secretCaret.parentNode) secretCaret.remove();
    if (secretLetterBody) secretLetterBody.setAttribute('aria-busy', 'false');
  }

  function finishSecretTyping(session, moveFocus) {
    if (session !== secretSession) return;
    const skipWasFocused = document.activeElement === secretSkipBtn;
    window.clearTimeout(secretTimer);
    secretTyping = false;
    fillSecretLetter();
    if (secretSkipBtn) secretSkipBtn.hidden = true;
    if (secretLetterSign) secretLetterSign.hidden = false;
    if (secretReplayBtn) secretReplayBtn.hidden = false;
    if (secretCloseBtn) secretCloseBtn.hidden = false;
    if ((moveFocus || skipWasFocused) && secretReplayBtn) secretReplayBtn.focus({ preventScroll: true });
  }

  function startSecretTyping() {
    if (!secretLetterBody) return;
    const parts = getSecretParts();

    secretSession += 1;
    const session = secretSession;
    window.clearTimeout(secretTimer);

    if (secretLetterTitle) secretLetterTitle.textContent = parts.title;
    if (secretLetterSign) {
      secretLetterSign.textContent = parts.signature;
      secretLetterSign.hidden = true;
    }
    if (secretSkipBtn) secretSkipBtn.hidden = true;
    if (secretReplayBtn) secretReplayBtn.hidden = true;
    if (secretCloseBtn) secretCloseBtn.hidden = true;

    secretLetterBody.innerHTML = '';
    secretNodes = parts.items.map((item) => {
      const paragraph = document.createElement('p');
      if (item.className) paragraph.className = item.className;
      paragraph.appendChild(document.createTextNode(''));
      secretLetterBody.appendChild(paragraph);
      return paragraph;
    });
    secretTexts = parts.items.map((item) => item.text);
    secretLetterBody.setAttribute('aria-busy', 'true');
    secretTyping = true;

    if (prefersReduced) {
      finishSecretTyping(session, false);
      return;
    }

    if (secretSkipBtn) secretSkipBtn.hidden = false;
    secretCaret = document.createElement('span');
    secretCaret.className = 'type-caret';
    secretCaret.setAttribute('aria-hidden', 'true');

    let paragraphIndex = 0;
    let charIndex = 0;

    const step = () => {
      if (session !== secretSession) return;
      if (paragraphIndex >= secretNodes.length) {
        finishSecretTyping(session, false);
        return;
      }
      const paragraph = secretNodes[paragraphIndex];
      const text = secretTexts[paragraphIndex] || '';

      if (secretCaret.parentNode !== paragraph) paragraph.appendChild(secretCaret);

      if (charIndex < text.length) {
        const character = text.charAt(charIndex);
        paragraph.firstChild.nodeValue += character;
        charIndex += 1;
        let delay = 11;
        if (character === '.' || character === '!' || character === '?') delay = 120;
        else if (character === ',' || character === ';' || character === ':') delay = 55;
        else if (character === '—') delay = 80;
        secretTimer = window.setTimeout(step, delay);
      } else {
        if (secretCaret.parentNode) secretCaret.remove();
        paragraphIndex += 1;
        charIndex = 0;
        if (paragraphIndex < secretNodes.length) secretTimer = window.setTimeout(step, 180);
        else finishSecretTyping(session, false);
      }
    };
    step();
  }

  function openSecretLetter() {
    if (!secretOpenBtn || !secretLetter) return;
    secretOpenBtn.hidden = true;
    secretLetter.hidden = false;
    secretOpenBtn.setAttribute('aria-expanded', 'true');
    if (secretLetterTitle) {
      secretLetterTitle.setAttribute('tabindex', '-1');
      secretLetterTitle.focus({ preventScroll: true });
    }
    startSecretTyping();
    window.requestAnimationFrame(() => {
      secretLetter.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });
    if (secretLetterBody) {
      burstFromElement(secretLetterBody, {
        count: 8, glyphs: ['✦', '✧', '♡'], spread: 130, size: 16,
        colors: ['#ffe3ad', '#ffc7de', '#d9c4ff']
      });
    }
  }

  function closeSecretLetter() {
    if (!secretOpenBtn || !secretLetter) return;
    secretSession += 1;
    window.clearTimeout(secretTimer);
    secretTyping = false;
    if (secretCaret && secretCaret.parentNode) secretCaret.remove();
    if (secretLetterBody) secretLetterBody.setAttribute('aria-busy', 'false');
    secretLetter.hidden = true;
    secretOpenBtn.hidden = false;
    secretOpenBtn.setAttribute('aria-expanded', 'false');
    secretOpenBtn.focus({ preventScroll: true });
    showToast('Tucked away safely. It’ll be here whenever you need it ♡');
  }

  function initSecret() {
    if (!secretOpenBtn || !secretLetter) return;

    secretOpenBtn.addEventListener('click', openSecretLetter);

    if (secretSkipBtn) {
      secretSkipBtn.addEventListener('click', () => {
        if (!secretTyping) return;
        finishSecretTyping(secretSession, true);
      });
    }

    if (secretReplayBtn) {
      secretReplayBtn.addEventListener('click', () => {
        if (secretLetterTitle) secretLetterTitle.focus({ preventScroll: true });
        startSecretTyping();
      });
    }

    if (secretCloseBtn) secretCloseBtn.addEventListener('click', closeSecretLetter);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && secretLetter && !secretLetter.hidden) closeSecretLetter();
    });
  }

  /* ────────────────────────────────────────────────────────────
     18. Music control + playful click sparkles
     ──────────────────────────────────────────────────────────── */
  function initMusicControl() {
    const musicToggle = $('#musicToggle');
    if (!musicToggle) return;
    musicToggle.addEventListener('click', () => {
      const isPlaying = Music.toggle();
      if (!Music.supported) {
        showToast('Music isn’t supported in this browser — but the sparkles are all yours ♡');
        return;
      }
      showToast(isPlaying ? 'Music on — a tiny lullaby for you ♪' : 'Music paused. It’ll be here whenever you want it ♪');
    });
  }

  function initGlobalClicks() {
    document.addEventListener('click', (event) => {
      if (prefersReduced) return;
      if (welcomeEl && !welcomeEl.hidden) return;
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest('button, .dock-link');
      if (!target || target.disabled) return;
      if (target.id === 'wishBtn') return; // confetti takes over here
      const rect = target.getBoundingClientRect();
      const x = event.detail > 0 ? event.clientX : rect.left + rect.width / 2;
      const y = event.detail > 0 ? event.clientY : rect.top + rect.height / 2;
      const isCandle = target.classList.contains('candle');
      const isTiny = target.classList.contains('btn-tiny') || target.classList.contains('dock-link');
      spawnBurst(x, y, {
        count: isCandle ? 5 : (isTiny ? 3 : 4),
        spread: isCandle ? 72 : 58,
        size: isCandle ? 15 : 13,
        glyphs: isCandle ? ['✦', '✧', '·'] : ['✦', '✧', '♡'],
        colors: isCandle ? ['#ffd166', '#ff9a55', '#fff3ad', '#f794ba'] : FX_COLORS
      });
    });
  }

  /* ────────────────────────────────────────────────────────────
     19. Boot up the little universe
     ──────────────────────────────────────────────────────────── */
  function init() {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    jumpToTop();

    initAmbient();
    $$('.widget').forEach((widget, index) => { widget.dataset.widgetIndex = String(index % 3); });
    initReveal();
    initComplimentMachine();
    initMysteryBoxes();
    initPookieMeter();
    initFortuneCookie();
    initDailyMission();
    initThisOrThat();
    initBirthday();
    initSecret();
    initMusicControl();
    initGlobalClicks();

    updateSurpriseCounts();
    updateKeepButton();

    // Back-to-top + scroll-driven UI
    if (toTopBtn) {
      toTopBtn.addEventListener('click', () => {
        if (prefersReduced) jumpToTop();
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        if (mainEl) mainEl.focus({ preventScroll: true });
      });
    }
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });

    // Welcome dialog: the page behind it is inert until Abby steps inside.
    if (welcomeEl) {
      setPageInert(true);
      welcomeEl.setAttribute('tabindex', '-1');
      if (enterBtn) enterBtn.addEventListener('click', () => enterUniverse(false));
      if (enterMusicBtn) enterMusicBtn.addEventListener('click', () => enterUniverse(true));
      window.requestAnimationFrame(() => {
        welcomeEl.focus({ preventScroll: true });
        updateOnScroll();
      });
    } else {
      entered = true;
      setPageInert(false);
      updateOnScroll();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
