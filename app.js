(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  const els = {
    body: document.body,
    answer: $("#answer"),
    quip: $("#quip"),
    aside: $("#aside"),
    secret: $("#secret"),
    form: $("#search"),
    input: $("#place"),
    more: $("#more-btn"),
    retry: $("#retry-btn"),
    share: $("#share-btn"),
    details: $("#details"),
    elsewhere: $("#elsewhere"),
    remember: $("#d-remember"),
    rememberText: $("#d-remember-text"),
    forget: $("#forget"),
  };

  // Your tip page (Ko-fi, Buy Me a Coffee, etc). Leave empty to hide the tip line.
  const TIP_URL = "https://ko-fi.com/midnightmedia";

  const LANG = navigator.language || "en-GB";
  const IMPERIAL = /^en-(US|LR|MM)$/i.test(LANG);

  const QUIPS = {
    rain: [
      "Bring a coat. Or don't. I'm a website, not your mum.",
      "The sky is doing the thing again.",
      "Classic.",
      "Umbrella o'clock.",
      "Not my fault, for the record.",
      "Sorry. Well. Not sorry. It's weather.",
    ],
    drizzle: [
      "Technically. It's the annoying fine stuff.",
      "Barely. But enough to ruin your hair.",
      "Sort of. The kind you can't see but can definitely feel.",
    ],
    heavy: [
      "Properly. Like, a lot.",
      "Biblically, frankly.",
      "Don't even think about it.",
      "Extremely. Stay in, put the kettle on.",
    ],
    storm: [
      "With added thunder, for drama.",
      "And it's being very loud about it.",
      "Yes, and the sky is shouting.",
    ],
    freezing: [
      "And it's freezing on contact. Genuinely, stay in.",
      "The icy kind. Walk like a penguin.",
    ],
    no: [
      "Off you go then.",
      "Go outside. Or don't. Not my business.",
      "Nothing's falling out of the sky. Enjoy that.",
      "Leave the umbrella. Live a little.",
      "Dry. For now. Probably.",
      "Not a drop. Carry on.",
    ],
    snow: [
      "It's snowing, though. Which is a whole other thing.",
      "It's snow. Different department.",
    ],
  };

  // The tip line changes with the weather, and differs every visit.
  const TIPS = {
    yes: [
      "Buy me an umbrella ☂",
      "Chip in for my umbrella fund",
      "Buy me a raincoat. I'm soaked.",
      "Fund my wellies",
      "Tip the weatherman (it's me)",
    ],
    no: [
      "Buy me an ice cream 🍦",
      "Buy me sunglasses, just in case",
      "Tip the weatherman (it's me)",
      "Fund my umbrella. For later.",
      "Buy me a coffee. Outside, for once.",
    ],
    snow: [
      "Buy me a hot chocolate",
      "Buy me some gloves",
      "Tip the weatherman (it's me)",
    ],
    other: [
      "Tip the weatherman (it's me)",
      "Buy me a coffee. Indoors.",
    ],
  };

  function updateTip(state) {
    const line = $("#tip-line");
    if (!TIP_URL) return;
    $("#tip").href = TIP_URL;
    $("#tip").textContent = pick(TIPS[state] || TIPS.other);
    line.hidden = false;
  }

  /* ---------- Easter eggs ---------- */

  // Famous places get their own commentary. The answer is still the real weather.
  const PLACE_JOKES = [
    { town: /^manchester$/, country: "United Kingdom",
      yes: ["Manchester. As foretold.", "In Manchester. I know, I'm as surprised as you."],
      no: ["Not raining in Manchester. Screenshot this, nobody will believe you."],
      tomorrow: "Next year, much brighter as Evelina will be nearby." },
    { town: /^sydney$/, country: "Australia",
      tomorrow: "Sunny spells in December wherever Lacey will be." },
    { town: /^glasgow$/, country: "United Kingdom",
      yes: ["Glasgow. Of course it is."],
      no: ["Dry in Glasgow. Check again in five minutes."] },
    { town: /^(cardiff|swansea|aberystwyth)$/, country: "United Kingdom",
      yes: ["It's Wales. This is the factory setting."],
      no: ["Dry in Wales. Someone tell the tourist board."] },
    { town: /^(fort william|keswick|ambleside)$/, country: "United Kingdom",
      yes: ["One of the wettest towns in Britain. Living up to it."],
      no: ["Dry here? Enjoy it. It's not a regular thing."] },
    { town: /^london$/, country: "United Kingdom",
      yes: ["Drizzling on London. The tourists are thrilled."],
      no: ["London's dry. Act natural."] },
    { town: /^bergen$/, country: "Norway",
      yes: ["It's Bergen. Water is also wet."],
      no: ["Dry in Bergen. Mark it in the history books."] },
    { town: /^seattle$/,
      yes: ["Seattle. They're used to it."],
      no: ["Dry in Seattle. Don't tell anyone, it ruins the brand."] },
    { town: /^(mawsynram|cherrapunji|sohra)$/,
      yes: ["Wettest place on Earth. Not a shock."],
      no: ["Dry in the wettest place on Earth. Buy a lottery ticket."] },
    { town: /^(dubai|abu dhabi|doha|riyadh|cairo|las vegas|phoenix)$/,
      yes: ["Raining in the desert. Something has gone very wrong."],
      no: ["In the desert? Shocked. Truly."] },
    // Real places with silly names. Real weather, too.
    { town: /^atlantis$/,
      yes: ["Raining in Atlantis. Not underwater yet, though."],
      no: ["Atlantis. The one on dry land. Still dry, too."] },
    { town: /^narnia$/,
      yes: ["Narnia, the real one. No lamppost, just rain."],
      no: ["Narnia, the real one. No lion, no witch, no rain."] },
    { town: /^moon$/,
      yes: ["Moon. The town, not the rock. Raining, which the rock can't do."],
      no: ["Moon. The town, not the rock. Dry either way."] },
  ];

  function findPlace(name) {
    if (!name) return null;
    const bits = name.split(",").map((x) => x.trim());
    const town = bits[0].toLowerCase();
    const country = bits[bits.length - 1];
    return PLACE_JOKES.find((p) => p.town.test(town) && (!p.country || p.country === country)) || null;
  }
  function placeJoke(name, raining) {
    const j = findPlace(name);
    const lines = j && (raining ? j.yes : j.no);
    return lines ? pick(lines) : null;
  }

  // One particular flat in Stamford gets a pep talk instead of a quip. The weather is still Stamford's.
  // Only a fingerprint of the address lives here, so the address itself isn't in the public code.
  const MATT_PRINT = "1eab07df43f003ebee18154e85be7830d36a6a23e972cb3136ff348a6ec1623b";
  const forMatt = (s) =>
    s.toLowerCase()
      .replace(/['’`]/g, "")
      .replace(/\bpl\b/g, "place")
      .replace(/\bsaint\b/g, "saints")
      .replace(/place.*$/, "place")
      .replace(/[^a-z0-9]/g, "");
  async function fingerprint(s) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      return "";
    }
  }
  const isMatt = async (q) => (await fingerprint(forMatt(q))) === MATT_PRINT;

  // Some people get their own pep talk by typing their full name. Again, fingerprints only.
  // Their weather is wherever they actually are, and the phone remembers who they are.
  const asName = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  const PEOPLE = {
    matt: {
      name: "Matt",
      any: [
        "Forecast for Matt: 100% chance of being great. Confidence: very high.",
        "Pressure: low. Your worth: unchanged. Still extremely high.",
        "Bad days pass, Matt. Like weather. Trust me, it's literally my whole job.",
        "You're doing better than the Met Office, and they get paid for this.",
        "The clouds asked after you. I told them you're busy being brilliant.",
        "Whatever today's throwing at you, you're handling it better than you think.",
        "Even on a grey day, you're the bright spell. Officially. I checked.",
        "Statistically, Stamford is 12% nicer with you in it. I've done the maths.",
        "Feeling a bit overcast? Fair. It clears. It always clears.",
        "Reminder from your weather service: you're a solid ten. The weather's a six, tops.",
        "Somewhere, someone is very glad you exist. Several someones, actually.",
        "Matt, you're the kind of person people are lucky to live near. Ask the neighbours.",
        "Visibility today: excellent. Mostly because you're out here being great.",
        "No weather warnings for Matt. Just a mild risk of being fantastic.",
      ],
      yes: [
        "It's raining, Matt. Perfect excuse for a cuppa and absolutely nothing else.",
        "Raining. The sky's having a bad day so you don't have to.",
        "Wet out. Lucky you're the warm, cheerful sort.",
        "Rain's just Stamford watering things so they grow. You included.",
        "It's chucking it down. Stay in. You've earned a sofa day.",
      ],
      no: [
        "Not raining, Matt. Go and get some air, the town's better with you out in it.",
        "Dry out there. Even the weather's trying to impress you today.",
        "No rain. The sky's in a good mood. It's catching, apparently.",
        "Dry. Go for a wander. Something nice is overdue and might be out there.",
      ],
    },
    evelina: {
      print: "77bc20ba49d54a208ec9b1e0a7e2e355699cf39ba544f6c5521347db50d188c3",
      name: "Evelina",
      hello: "Oh, hi Evelina. Finding you.",
      any: [
        "Forecast for Evelina: bright, with a high chance of being the best person in the room.",
        "Weather warning: Evelina in the area. Expect sudden outbreaks of good mood.",
        "Evelina, you're basically a warm front in human form.",
        "Whatever the sky's doing today, you're doing better. Officially.",
        "Grey day? You've outshone worse. Easily.",
        "Bad days are just weather. You're the climate. And the climate is excellent.",
        "UV index: high. Mostly because you're out here glowing.",
        "Next year's forecast is looking very bright. You know why.",
        "The sun's been asking where you've got to. I said you're busy being lovely.",
        "Feeling a bit cloudy? Allowed. It passes. You don't.",
        "Pressure: dropping. Your brilliance: holding steady at maximum.",
        "Evelina, you make every room brighter just by walking into it. That's not weather, that's you.",
        "The sun rang. It wants to know your secret. I said some people are just born radiant.",
        "If kindness were a weather system, you'd be a permanent heatwave.",
        "Honestly, Evelina, you're one of the good ones. One of the very best ones, actually.",
        "Today's forecast: clever, funny, kind, gorgeous. Same as yesterday. Same as always.",
        "Scientists have confirmed it: you're amazing. Peer-reviewed and everything.",
        "You've got the kind of smile that could clear a cloudy sky. Use it responsibly.",
        "Rainbows need rain and sun. You only need to be yourself, and that's already plenty.",
        "Whoever gets to spend today with you is having a better day than everyone else.",
        "Evelina: rare, brilliant and impossible to forecast. In the best possible way.",
        "If the world had more people like you, I'd be out of a job. Nobody would mind the rain.",
        "You're the kind of person people tell their friends about. 'You have to meet Evelina.'",
        "Northern lights? Overrated. Have you seen Evelina on a good day?",
        "Fun fact: the average day improves by 40% the moment you're in it. Lab-tested.",
        "Your heart is bigger than any storm. And your laugh is louder than thunder, in a good way.",
        "Note from the weather service: we tried to find something better than you. We couldn't.",
        "You've got the warmth of a summer evening and the sparkle of a frosty morning. Show-off.",
        "Some people light up a room. You light up the whole postcode.",
        "Evelina, you are enough. Exactly as you are, right now. No forecast required.",
        "You don't have to earn your worth. You were born with all of it, and you still have every bit.",
        "Be as kind to yourself as you are to everyone else. You deserve it most of all.",
        "Your value doesn't go up and down with the weather. It's fixed. And it's very, very high.",
        "Clouds don't make the sky any less blue behind them. A bad day doesn't make you any less you.",
        "You are not too much, and you are never not enough. You're just right.",
        "The things you doubt about yourself? Nobody else even notices. They're too busy admiring you.",
        "You deserve the love you give so freely. All of it, back, with interest.",
        "Look how far you've come. Honestly, take a second. That's all you.",
        "You don't need anyone's permission to feel proud of yourself. Consider it granted anyway.",
        "Your feelings are valid, your voice matters, and your presence makes things better.",
        "Even on the days you don't feel it, you're still strong, still brilliant, still you.",
        "You are somebody's favourite person. Probably several somebodies. Definitely at least one.",
        "Talk to yourself like you'd talk to someone you love. Because you're someone worth loving.",
        "Mistakes don't change your worth. Neither does a grey day. Neither does anything, really.",
        "Your best is always good enough. Even when your best looks different today.",
        "Being you is your superpower. Nobody else can do it, and nobody would do it better.",
        "You bring something to the world that no one else can. That's not luck, that's you.",
        "Rest isn't weakness. Slowing down doesn't make you any less amazing.",
        "Whatever anyone's ever said, here's the truth: you are wonderful. Officially recorded.",
        "Every version of you, the tired one, the giggly one, the brave one, is worth celebrating.",
        "Funny thing about warm fronts. You don't notice them coming, then suddenly everything's different.",
        "Some people check the weather every morning. Some people just hope you're having a nice day.",
        "Rain or shine, someone would happily stand in it with you.",
        "Not a weather fact, but true anyway: you're very easy to fall for.",
        "Low cloud, light winds, and one heart that's been doing slightly odd things lately.",
        "Data shows a sharp rise in someone thinking about you. Cause: unknown. (It's not unknown.)",
        "There's a warmth that never shows up on the charts. It's how someone feels about you.",
        "Long-range outlook: settled. Someone's heart made up its mind about you a while ago.",
        "Some people chase sunsets. Someone just wants to watch the rain with you.",
        "If you ever wake up to grey skies, someone hopes they'll be the first thing that makes it better.",
        "Rain or shine, someone would be very happy to bring you tea every morning. For as long as you'll have them.",
        "I've forecast thousands of days. The ones with you in them are the only ones I'd want to live twice.",
        "Someone checks the sky every morning and thinks of you. Every single time. Rain or shine.",
        "If you ever need shelter from a storm, someone would gladly be it.",
        "Some people find their sunshine in the sky. Someone found theirs in you.",
        "Of all the weather in all the world, someone just wants to share theirs with you.",
        "Someone would happily walk with you through every season. Even the soggy ones.",
        "There's a calm someone feels when you're around. No weather system on earth comes close.",
        "If home is a feeling, someone thinks it feels a lot like you.",
        "Someone would trade every sunny day for one rainy afternoon with you.",
        "Whatever's waiting in tomorrow's forecast, someone hopes you're in it. And the day after. And the one after that.",
        "Whatever storms roll in, you're safe here. Always have been, always will be.",
        "Overthinking is just a cloud passing through. It isn't the whole sky, and it isn't you.",
        "You don't need to analyse every cloud. Some days, the weather is just weather, and you're just wonderful.",
        "Not every grey sky means a storm. And even when one comes, you've weathered worse. You're stronger than any forecast.",
        "Ask anyone who knows you. The forecast's always better when you're around.",
        "Somewhere today, someone smiled just because they thought of you. That happens more than you'd ever guess.",
        "You're the friend people call when their sky goes grey. That says everything about you.",
        "Your kindness travels further than you think. Like sunshine, it reaches people you'll never even know about.",
        "You make ordinary days feel a bit brighter for everyone around you. That's rare. That's you.",
        "If everyone who loves you sent a forecast, it'd say the same thing: you're wonderful, and they're glad you're here.",
        "You leave every place a little better than you found it. People notice, even when they don't say.",
        "There are people whose best days have you in them. More of them than you realise.",
        "You don't just brighten your own sky. You brighten everyone's around you.",
        "Ever wonder why people feel so at ease with you? It's because you make them feel safe. That's a gift.",
        "Forecast: 100% chance of you stopping to say hello to every dog you pass today. As it should be.",
        "Weather warning: dogs in the area have been informed you're nearby. Expect wagging.",
        "Every dog you've ever met still talks about you. Probably.",
        "The animals of the world have voted. You're their favourite human. It wasn't close.",
        "You give so much of yourself to everyone. Today's forecast says it's your turn to receive.",
        "If generosity were sunshine, you'd be a permanent summer. Everyone around you gets a tan.",
        "You'd give someone your last umbrella in a downpour. That's who you are, and it's beautiful.",
        "Weather update: you're not allowed to say sorry today. Not even to the rain.",
        "Sorry it's raining. Oh, wait. That's your line. Stop apologising, it's not your fault. Nothing ever is.",
        "Here's a compliment: you're wonderful. You may now respond with a thumbs up. 👍",
        "The weatherman knows compliments make you squirm. So here's a forecast instead: 👍",
        "All your little quirks? Someone wouldn't change a single one. Not even the sorries.",
        "Someone's favourite things about you are the ones you think nobody notices. They notice.",
        "Forecast: someone smiling at their phone because your name appeared in a notification. The message: 👍",
        "There's a version of tomorrow where someone gets to hold your hand in the rain. If it's ever on the cards, they'll take it.",
        "You're a once-in-a-lifetime kind of weather. Someone's never seen it before, never felt it before, and would give anything for a chance to stand in it.",
        "Life was fine before. Sunny spells, the odd shower. Then you came along, and fine stopped being enough.",
        "The weatherman thought he'd seen every sky there was. Then he saw you, and realised he'd never really seen anything at all.",
        "Someone knows the chance of sunshine with you is small. But feeling this way has shown them they can't keep living under grey skies and calling it fine.",
      ],
      yes: [
        "It's raining, Evelina. Perfect excuse for a hot drink and zero obligations.",
        "Raining. Even the sky gets a bit emotional when it hasn't seen you.",
        "Wet out. Stay cosy. The world can wait, it's used to it.",
        "Raining, Evelina. Don't worry, you bring your own sunshine. Always have.",
        "It's pouring. Somehow you'll still be the brightest thing out there.",
      ],
      no: [
        "Dry out there. The weather's clearly showing off for you.",
        "No rain, Evelina. Go and enjoy it. You've earned the sunshine.",
        "Not raining. The sky's in a good mood. Wonder who it's been talking to.",
        "Dry and bright. Finally, the weather's trying to match you.",
        "No rain today. The sky looked at you and decided it couldn't compete.",
      ],
    },
    lacey: {
      print: "72f90f42e3236be5040fa9f01ac84d7406fb38dd628d6ae9abd9fd8130b6d6d5",
      name: "Lacey",
      hello: "Oh, hi Lacey. Finding you.",
      any: [
        "Forecast for Lacey: sunny spells, wherever she goes. It's a known phenomenon.",
        "December's forecast: Lacey, with highs of brilliant.",
        "Weather warning: Lacey nearby. Risk of everyone smiling more than usual.",
        "Feeling a bit cloudy? It passes. You're the sunshine it's passing for.",
        "High pressure system detected. Oh, no, that's just you being impressive.",
        "Bad days are just weather, Lacey. You're the whole summer.",
        "Whatever today's doing, it's no match for you.",
        "The sun's already cleared its diary for you. It's that keen.",
        "Visibility today: excellent. Everyone can see how great you are.",
        "No weather warnings for Lacey. Just a strong chance of being wonderful.",
      ],
      yes: [
        "Raining, Lacey. The sky's jealous of your December plans.",
        "It's raining. Cosy-day rules apply: blanket, snacks, no guilt.",
        "Wet out. Good thing you're a walking bright spell.",
      ],
      no: [
        "Not raining, Lacey. Even the weather wants to hang out with you.",
        "Dry and lovely out. Bit like you, really.",
        "No rain. Go and be outside. The day's better with you in it.",
      ],
    },
    lucy: {
      print: "69242e4f6e919bc1810daec579cf2311547256dd502070988bb0f01384b9e426",
      name: "Lucy",
      hello: "Oh, hi Lucy. Finding you.",
      any: [
        "Forecast for Lucy: clear skies, with a high chance of being brilliant.",
        "Weather warning: Lucy in the area. Expect widespread good moods.",
        "Whatever today's throwing at you, Lucy, you're handling it better than you think.",
        "Bad days are just weather. You're the sunny bit everyone remembers.",
        "Pressure: low. Your worth: unchanged. Still sky high.",
        "The clouds asked after you. I said you're busy being wonderful.",
        "Feeling a bit overcast? Allowed. It clears. It always clears.",
        "No weather warnings for Lucy. Just a strong chance of being fantastic.",
        "Visibility today: excellent. Everyone can see how great you are.",
        "Statistically, wherever you are is about 12% nicer for it. I've checked.",
      ],
      yes: [
        "It's raining, Lucy. Perfect excuse for a cuppa and no plans whatsoever.",
        "Raining. The sky's having a bad day so you don't have to.",
        "Wet out. Cosy rules apply: blanket, snacks, zero guilt.",
      ],
      no: [
        "Not raining, Lucy. Go and get some air. The day's better with you in it.",
        "Dry out there. Even the weather's trying to impress you.",
        "No rain. The sky's in a good mood. Wonder who it's been talking to.",
      ],
    },
    hollie: {
      print: "eaff1ffc2b41931c91ae3a9fcbb091fa4427fd1c30185d16939458bde9f07d3a",
      name: "Hollie",
      hello: "Oh, hi Hollie. Finding you.",
      any: [
        "Forecast for Hollie: bright spells all day, wherever she goes.",
        "Weather warning: Hollie nearby. Risk of everyone smiling more than usual.",
        "Hollie, you're basically a warm front in human form.",
        "Whatever the sky's doing today, you're doing better. Officially.",
        "Grey day? You've outshone worse. Easily.",
        "Bad days pass, Hollie. Like weather. Trust me, it's my whole job.",
        "UV index: high. Mostly because you're out here glowing.",
        "High pressure system detected. Oh, no, that's just you being impressive.",
        "Somewhere, someone is very glad you exist. Several someones, actually.",
        "Reminder from your weather service: you're a solid ten. The weather's a six, tops.",
      ],
      yes: [
        "It's raining, Hollie. Stay cosy. The world can wait, it's used to it.",
        "Raining. Even the sky gets a bit emotional when it hasn't seen you.",
        "Wet out. Good thing you're a walking bright spell.",
      ],
      no: [
        "Not raining, Hollie. Even the weather wants to hang out with you.",
        "Dry and lovely out. Bit like you, really.",
        "No rain. Go and enjoy it. You've earned the sunshine.",
      ],
    },
  };
  async function whoIs(q) {
    const f = await fingerprint(asName(q));
    return Object.keys(PEOPLE).find((k) => PEOPLE[k].print && PEOPLE[k].print === f) || null;
  }
  const WHO_KEY = "isitraining:who";
  function savedWho() {
    try {
      const w = localStorage.getItem(WHO_KEY);
      return PEOPLE[w] ? w : null;
    } catch {
      return null;
    }
  }
  function saveWho(w) {
    try {
      if (w) localStorage.setItem(WHO_KEY, w);
      else localStorage.removeItem(WHO_KEY);
    } catch {}
  }
  // Works through every line before repeating any, so each visit shows a new one.
  const personLine = (who, raining) => {
    const p = PEOPLE[who];
    const pool = [...p.any, ...(raining ? p.yes : p.no)];
    const all = [...p.any, ...p.yes, ...p.no];
    const key = "isitraining:seen:" + who;
    let seen = [];
    try {
      seen = JSON.parse(localStorage.getItem(key)) || [];
    } catch {}
    let fresh = pool.filter((l) => !seen.includes(l));
    if (!fresh.length) {
      const last = seen[seen.length - 1];
      seen = [];
      fresh = pool.filter((l) => l !== last);
    }
    const line = pick(fresh);
    try {
      localStorage.setItem(key, JSON.stringify([...seen.filter((l) => all.includes(l)), line]));
    } catch {}
    return line;
  };

  // Places that don't exist (or have no weather) get a straight answer about that instead.
  // The "before" ones skip the search, since it would only find something unrelated.
  const MADE_UP = [
    [/^(the )?sun$/, "Bit warm for rain. Try somewhere cooler.", "before"],
    [/^(heaven|hell|mordor|the underworld)$/, "Out of my coverage area. Try somewhere on a map.", "before"],
    [/^(the )?moon$/, "No atmosphere, no rain. Try somewhere with weather."],
    [/atlantis/, "Atlantis is underwater, so: yes, technically. Try somewhere that exists."],
    [/narnia/, "Always winter there, I hear. Try somewhere real."],
  ];
  const madeUp = (q, before = false) =>
    (MADE_UP.find(([re, , when]) => re.test(q.trim().toLowerCase()) && (!before || when === "before")) || [])[1];

  const HERE = /^(here|outside|out ?side|my (house|place|location)|where i am|home)$/i;

  // Special days. Device date, or ?date=MM-DD for testing.
  function dayJoke(kind, raining) {
    const md = today();
    const snow = kind === "snow";
    switch (md) {
      case "12-25":
        return snow ? "Snow on Christmas Day. Someone's winning a bet."
          : raining ? "Rain on Christmas Day. Festive. Damp, but festive."
          : "Dry for Christmas. No snow, but you can't have everything.";
      case "12-31":
        return raining ? "Raining on New Year's Eve. The fireworks will be soggy." : "Dry for New Year's Eve. Fireworks are go.";
      case "01-01":
        return raining ? "New year, same rain." : "New year, no rain. Promising start.";
      case "07-15":
        return raining
          ? "St Swithin's Day, and it's raining. That's 40 more days of this, supposedly."
          : "Dry on St Swithin's Day. 40 days of sun, if you believe that sort of thing.";
      case "10-31":
        return raining ? "Raining on Halloween. Spooky. Mostly soggy." : "Dry for Halloween. The costumes survive.";
      case "11-05":
        return raining ? "Bonfire Night, and it's raining. Damp fireworks it is." : "Dry for Bonfire Night. Good news for fireworks, bad news for dogs.";
      case "04-01":
        return "That was the April Fools'. The weather is real.";
    }
    return null;
  }
  function today() {
    const d = new Date();
    return params.get("date") || `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  // Reloading over and over gets noticed.
  const VISITS_KEY = "isitraining:visits";
  function reloadJoke(kind, raining) {
    let v = [];
    try {
      v = JSON.parse(localStorage.getItem(VISITS_KEY)) || [];
    } catch {}
    const now = Date.now();
    v = v.filter((t) => now - t < 90 * 1000);
    const prev = v[v.length - 1];
    v.push(now);
    try {
      localStorage.setItem(VISITS_KEY, JSON.stringify(v));
    } catch {}
    if (v.length < 3) return null;
    const secs = Math.max(1, Math.round((now - prev) / 1000));
    const what = raining ? "Still raining." : kind === "snow" ? "Still snowing." : "Still not raining.";
    return pick([
      `It's been ${secs} seconds. ${what}`,
      `Same answer as ${secs} seconds ago. ${what}`,
      `${what} Refreshing doesn't help, I promise.`,
    ]);
  }

  /* ---------- Rain on the glass ---------- */

  // How each kind of rain looks. Sizes are relative to normal rain (1).
  const LOOKS = {
    drizzle:  { count: 190, speed: 0.34, len: 0.38, width: 1,   alpha: 0.42, slant: 0.05, sway: 18 },
    rain:     { count: 170, speed: 1,    len: 1,    width: 1,   alpha: 0.38, slant: 0.14 },
    freezing: { count: 150, speed: 0.7,  len: 0.55, width: 1.4, alpha: 0.55, slant: 0.08, color: "236, 248, 255" },
    heavy:    { count: 420, speed: 1.55, len: 1.7,  width: 1.5, alpha: 0.46, slant: 0.24 },
    storm:    { count: 480, speed: 1.75, len: 1.9,  width: 1.5, alpha: 0.5,  slant: 0.48, lightning: true },
  };

  const rain = (() => {
    const cv = $("#rain");
    const ctx = cv.getContext("2d");
    const flash = $("#flash");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const LAYERS = [0.45, 0.7, 1]; // far, middle, near
    let look = null, drops = [], bolt = null;
    let raf = 0, w = 0, h = 0, last = 0, nextBolt = 0;

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(d, anywhere) {
      const z = LAYERS[d.layer];
      const r = () => 0.75 + Math.random() * 0.5;
      d.x = Math.random() * (w + h * look.slant + 40);
      d.y = anywhere ? Math.random() * h : -Math.random() * 80 - 20;
      d.l = 22 * look.len * z * r();
      d.v = 900 * look.speed * z * r();
      d.phase = Math.random() * Math.PI * 2;
      return d;
    }

    /* Lightning: a jagged main bolt with a few forks, flickering on and off. */
    function makeBolt() {
      const paths = [];
      const fork = (x, y, angle, length, depth) => {
        const pts = [[x, y]];
        const steps = 12 + ((Math.random() * 8) | 0);
        const step = length / steps;
        for (let i = 0; i < steps; i++) {
          angle += (Math.random() - 0.5) * 0.8;
          angle = Math.max(-0.9, Math.min(0.9, angle));
          x += Math.sin(angle) * step;
          y += Math.cos(angle) * step;
          pts.push([x, y]);
          if (depth < 2 && Math.random() < 0.16) {
            const turn = (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.5);
            fork(x, y, angle + turn, length * 0.35, depth + 1);
          }
        }
        paths.push({ pts, width: depth === 0 ? 3 : depth === 1 ? 1.6 : 1 });
      };
      fork(w * (0.12 + Math.random() * 0.76), -10, (Math.random() - 0.5) * 0.5, h * (0.55 + Math.random() * 0.35), 0);
      return { paths, born: performance.now() };
    }

    // Two quick strikes, then a fade: how real lightning flickers.
    function brightness(ms) {
      if (ms < 70) return 1;
      if (ms < 130) return 0.15;
      if (ms < 230) return 0.9;
      if (ms < 700) return 0.9 * (1 - (ms - 230) / 470);
      return 0;
    }

    function drawBolt(now) {
      const b = brightness(now - bolt.born);
      flash.style.opacity = (b * 0.55).toFixed(3);
      if (b <= 0) { bolt = null; return; }
      ctx.save();
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(200, 220, 255, 0.9)";
      ctx.shadowBlur = 24;
      for (const p of bolt.paths) {
        ctx.beginPath();
        p.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.strokeStyle = `rgba(245, 248, 255, ${b})`;
        ctx.lineWidth = p.width;
        ctx.stroke();
      }
      ctx.restore();
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const color = look.color || "214, 228, 240";

      for (let li = 0; li < LAYERS.length; li++) {
        const z = LAYERS[li];
        ctx.beginPath();
        ctx.lineWidth = look.width * (0.6 + z * 0.4);
        ctx.lineCap = "round";
        ctx.strokeStyle = `rgba(${color}, ${look.alpha * z})`;
        for (const d of drops) {
          if (d.layer !== li) continue;
          const dy = d.v * dt;
          d.y += dy;
          d.x -= dy * look.slant;
          if (look.sway) d.x += Math.sin(now / 900 + d.phase) * look.sway * z * dt;
          ctx.moveTo(d.x + d.l * look.slant, d.y - d.l);
          ctx.lineTo(d.x, d.y);
          if (d.y > h || d.x < -40) spawn(d, false);
        }
        ctx.stroke();
      }

      if (look.lightning) {
        if (!bolt && now >= nextBolt) {
          bolt = makeBolt();
          nextBolt = now + 3500 + Math.random() * 6500;
        }
        if (bolt) drawBolt(now);
      }

      raf = requestAnimationFrame(frame);
    }

    addEventListener("resize", () => look && resize());

    return {
      start(kind) {
        this.stop();
        if (reduce.matches || !LOOKS[kind]) return;
        look = LOOKS[kind];
        resize();
        // Fewer drops on small screens so a phone isn't a wall of lines.
        const scale = Math.max(0.45, Math.min(1.4, (w * h) / (1280 * 800)));
        drops = Array.from({ length: Math.round(look.count * scale) }, (_, i) =>
          spawn({ layer: i % LAYERS.length }, true)
        );
        last = performance.now();
        nextBolt = last + 1200;
        raf = requestAnimationFrame(frame);
      },
      stop() {
        cancelAnimationFrame(raf);
        look = null;
        bolt = null;
        drops = [];
        flash.style.opacity = "0";
        ctx.clearRect(0, 0, w, h);
      },
    };
  })();

  /* ---------- Data ---------- */

  async function getWeather(lat, lon) {
    const p = new URLSearchParams({
      latitude: lat.toFixed(3),
      longitude: lon.toFixed(3),
      current: "precipitation,rain,showers,snowfall,weather_code,temperature_2m,apparent_temperature,wind_speed_10m",
      minutely_15: "precipitation",
      past_minutely_15: "1",
      forecast_minutely_15: "12",
      // Hour by hour for the rest of today and into tomorrow.
      hourly: "precipitation,precipitation_probability",
      past_hours: "1",
      forecast_hours: "36",
      // Day totals: two weeks back for streaks, plus today and tomorrow.
      daily: "precipitation_sum,precipitation_probability_max",
      past_days: "14",
      forecast_days: "2",
      timezone: "auto",
      timeformat: "unixtime",
      temperature_unit: IMPERIAL ? "fahrenheit" : "celsius",
      wind_speed_unit: IMPERIAL ? "mph" : "kmh",
    });
    const r = await fetch("https://api.open-meteo.com/v1/forecast?" + p);
    if (!r.ok) throw new Error("Weather request failed: " + r.status);
    return r.json();
  }

  async function reverseName(lat, lon) {
    try {
      const p = new URLSearchParams({ latitude: lat, longitude: lon, localityLanguage: "en" });
      const r = await fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?" + p);
      if (!r.ok) return null;
      const j = await r.json();
      const town = j.city || j.locality;
      // The short country name ("United Kingdom", not the full official one).
      let country = j.countryName;
      try {
        if (j.countryCode) country = new Intl.DisplayNames(["en"], { type: "region" }).of(j.countryCode) || country;
      } catch {}
      return [town, country].filter(Boolean).join(", ") || null;
    } catch {
      return null;
    }
  }

  // The visitor's own country, so "Stamford" means Lincolnshire to a Brit and Connecticut to an American.
  const HOME = (() => {
    try {
      if (/^Europe\/(London|Belfast|Jersey|Guernsey|Isle_of_Man)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)) return "GB";
      return new Intl.Locale(LANG).maximize().region || "GB";
    } catch {
      return "GB";
    }
  })();

  // "Stamford" → the home-country one if there is one, otherwise the biggest.
  // "Stamford, US" or "Stamford, Connecticut" → whichever matches the part after the comma.
  async function geocode(query) {
    const [name, ...rest] = query.split(",").map((s) => s.trim());
    const hint = rest.join(" ").toLowerCase();
    const p = new URLSearchParams({ name, count: "20", language: "en", format: "json" });
    const r = await fetch("https://geocoding-api.open-meteo.com/v1/search?" + p);
    if (!r.ok) throw new Error("Geocoding failed: " + r.status);
    const results = (await r.json()).results || [];
    if (!results.length) return null;

    const matchesHint = (g) =>
      [g.country_code, g.country, g.admin1, g.admin2]
        .filter(Boolean)
        .some((v) => v.toLowerCase() === hint || v.toLowerCase().includes(hint) || (hint === "uk" && g.country_code === "GB"));
    // Prefer a place in your own country, unless it's a hamlet sharing a big city's name
    // (Sydney, Cheshire is not what anyone means by Sydney).
    const top = results[0];
    const home = results.find((x) => x.country_code === HOME);
    const dwarfed = home && home !== top && (top.population || 0) >= 100000 &&
      (top.population || 0) > 100 * (home.population || 0);
    const g = (hint && results.find(matchesHint)) || (home && !dwarfed ? home : top);

    // UK: the county (Lincolnshire beats "England"). Elsewhere: the state or region.
    const area = g.country_code === "GB" ? g.admin2 || g.admin1 : g.admin1;
    const label = [...new Set([g.name, area, g.country].filter(Boolean))].join(", ");
    return { lat: g.latitude, lon: g.longitude, name: label };
  }

  /* ---------- Deciding things ---------- */

  // WMO weather codes: https://open-meteo.com/en/docs
  function classify(c) {
    const code = c.weather_code;
    const wet = (c.rain || 0) + (c.showers || 0);
    if ([95, 96, 99].includes(code)) return "storm";
    if ([56, 57, 66, 67].includes(code)) return "freezing";
    if ([71, 73, 75, 77, 85, 86].includes(code) && wet < 0.1) return "snow";
    if ([51, 53, 55].includes(code)) return "drizzle";
    if ([61, 63, 65, 80, 81, 82].includes(code)) {
      return code === 65 || code === 82 || wet >= 4 ? "heavy" : "rain";
    }
    if (wet >= 0.1) return "rain";
    if ((c.snowfall || 0) > 0) return "snow";
    return "no";
  }

  function fmtWait(sec) {
    const m = Math.max(5, Math.round(sec / 60 / 5) * 5);
    if (m < 60) return `about ${m} minutes`;
    if (m < 90) return "about an hour";
    return `about ${Math.round(m / 60)} hours`;
  }

  // Each minutely_15 value is the total for the 15 minutes *ending* at its timestamp.
  function forecastLine(raining, slots, now, wx) {
    if (raining) {
      const dry = slots.find((s, i) => i > 0 && s.p < 0.1);
      if (dry) return `Should ease off in ${fmtWait(dry.t - 900 - now)}.`;
      return longRange(true, now, wx) || (slots.length ? "And it's not stopping for at least two hours. Settle in." : "");
    }
    const wet = slots.find((s) => s.p >= 0.1);
    if (!wet) return longRange(false, now, wx);
    const wait = wet.t - 900 - now;
    if (wait <= 600) return "But it's about to. Brace.";
    return `But it might in ${fmtWait(wait)}. Just saying.`;
  }

  // Past the 15-minute window: when does it next change, hour by hour, over the next day?
  function longRange(raining, now, wx) {
    const H = wx && wx.hourly;
    if (!H || !H.time.length) return "";
    const off = wx.utc_offset_seconds || 0;
    const day = (t) => Math.floor((t + off) / 86400);
    const hours = H.time
      .map((t, i) => ({ t, mm: H.precipitation[i] || 0, prob: H.precipitation_probability[i] ?? 0 }))
      .filter((x) => x.t > now + 7200 && x.t <= now + 86400);
    if (!hours.length) return "";
    // "around 4pm", "around 4pm tomorrow", "around 3am" (overnight reads fine without "tomorrow")
    const when = (x) => {
      const h = new Date((x.t + off) * 1000).getUTCHours();
      const later = day(x.t) > day(now) && h >= 5 ? " tomorrow" : "";
      return `around ${hourLabel(h)}${later}`;
    };
    if (raining) {
      const dry = hours.find((x) => !WET_HOUR(x));
      if (!dry) return "And it's not stopping for the next day. Build an ark.";
      return `Should stop ${when(dry)}. Settle in.`;
    }
    const wet = hours.find(WET_HOUR);
    if (!wet) return pick(["Nothing due in the next 24 hours. Enjoy it.", "No rain due for a day. Suspicious."]);
    const w = when(wet);
    if (w.endsWith("tomorrow")) return `Next rain ${w}. Plenty of time.`;
    const h = new Date((wet.t + off) * 1000).getUTCHours();
    if (h < 5 || h >= 23) return `Next rain ${w}. You'll be asleep. Probably.`;
    return `Next rain ${w}. Take a coat.`;
  }

  /* ---------- Motion ---------- */

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const moving = () => !reduceMotion.matches;
  const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
  const SPRING = "cubic-bezier(0.34, 1.45, 0.64, 1)";

  // Fade, lift and un-blur an element into place.
  function rise(el, delay = 0, { y = 18, blur = 8, duration = 800 } = {}) {
    if (!moving() || !el || el.hidden) return;
    el.animate(
      [
        { opacity: 0, transform: `translateY(${y}px)`, filter: `blur(${blur}px)` },
        { opacity: 1, transform: "none", filter: "blur(0)" },
      ],
      { duration, delay, easing: EASE_OUT, fill: "backwards" }
    );
  }

  // The big word drops in letter by letter with a little bounce.
  function setAnswer(text, animate) {
    els.answer.setAttribute("aria-label", text);
    if (!animate || !moving()) {
      els.answer.textContent = text;
      return;
    }
    els.answer.replaceChildren(
      ...[...text].map((ch) => {
        const s = document.createElement("span");
        s.className = "ch";
        s.textContent = ch;
        s.setAttribute("aria-hidden", "true");
        return s;
      })
    );
    // Separate letters lose their kerning: measure each pair and put it back as a margin...
    const chars = [...els.answer.querySelectorAll(".ch")];
    const m = document.createElement("canvas").getContext("2d");
    const cs = getComputedStyle(els.answer);
    m.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const w = (s) => m.measureText(s).width;
    chars.forEach((s, i) => {
      const next = chars[i + 1];
      if (next) s.style.marginRight = `${w(s.textContent + next.textContent) - w(s.textContent) - w(next.textContent)}px`;
    });
    // ...and go back to plain text once they land.
    const landed = chars.map((s, i) =>
      s.animate(
        [
          { opacity: 0, transform: "translateY(0.35em) scale(0.85) rotate(-6deg)", filter: "blur(14px)" },
          { opacity: 1, transform: "none", filter: "blur(0)" },
        ],
        { duration: 900, delay: i * 70, easing: SPRING, fill: "backwards" }
      ).finished
    );
    Promise.all(landed)
      .then(() => {
        if (els.answer.getAttribute("aria-label") === text) els.answer.textContent = text;
      })
      .catch(() => {});
  }

  function countUp(el, to, format, delay = 0) {
    if (!moving()) return (el.textContent = format(to));
    el.textContent = format(0);
    const start = performance.now() + delay;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 900));
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = format(to * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Later today, tomorrow, streaks ---------- */

  const WET_HOUR = (h) => h.mm >= 0.2 || h.prob >= 60;

  function hourLabel(h) {
    if (h === 0) return "midnight";
    if (h === 12) return "noon";
    return `${h % 12}${h < 12 ? "am" : "pm"}`;
  }

  // The hours from now to midnight (or the next 6 hours, if it's late).
  function upcomingHours(wx) {
    const off = wx.utc_offset_seconds || 0;
    const now = wx.current.time;
    const H = wx.hourly || { time: [], precipitation: [], precipitation_probability: [] };
    const hours = H.time
      .map((t, i) => ({
        t,
        h: new Date((t + off) * 1000).getUTCHours(),
        mm: H.precipitation[i] || 0,
        prob: H.precipitation_probability[i] ?? 0,
      }))
      .filter((x) => x.t + 3600 > now);
    const untilMidnight = hours.findIndex((x, i) => i > 0 && x.h === 0);
    const n = Math.max(6, untilMidnight === -1 ? hours.length : untilMidnight);
    return hours.slice(0, Math.min(n, 18)).map((x) => ({ ...x, wet: WET_HOUR(x) }));
  }

  function laterToday(hours) {
    if (!hours.length) return "";
    const wet = hours.map((x) => x.wet);
    const switches = wet.slice(1).filter((w, i) => w !== wet[i]).length;
    const firstWet = hours.find((x) => x.wet);
    const lateNight = hours[0].h >= 21 || hours[0].h < 5;

    if (!firstWet) {
      return lateNight
        ? "Nothing overnight. Sleep easy."
        : pick([
            "Not a drop for the rest of the day. Suspicious, honestly.",
            "Dry for the rest of today. Go wild.",
            "Nothing coming. Leave the brolly at home.",
          ]);
    }
    if (wet.every(Boolean)) {
      return lateNight
        ? "Raining all night. Nice for sleeping, apparently."
        : pick(["Rain for the rest of the day. Just accept it.", "Wet until bedtime. Sorry."]);
    }
    if (switches >= 4) return "On and off all day. Like a bad relationship.";
    if (wet[0]) {
      const dry = hours.find((x) => !x.wet);
      const comesBack = hours.slice(hours.indexOf(dry)).some((x) => x.wet);
      return comesBack
        ? `A break around ${hourLabel(dry.h)}, then more. Don't get comfortable.`
        : `Should clear up around ${hourLabel(dry.h)}. Allegedly.`;
    }
    const start = firstWet.h;
    if (start >= 15 && start <= 18) return `Rain from ${hourLabel(start)}. Right on time for the commute. Classic.`;
    const lastWet = [...hours].reverse().find((x) => x.wet);
    const after = hours[hours.indexOf(lastWet) + 1];
    if (after && lastWet !== firstWet) return `Rain from ${hourLabel(start)} to about ${hourLabel(after.h)}. Plan accordingly.`;
    return `Dry until ${hourLabel(start)}. After that it's your problem.`;
  }

  // daily[] has 14 past days, then today, then tomorrow.
  function tomorrowLine(wx, rainingNow) {
    const D = wx.daily;
    if (!D || D.time.length < 16) return "";
    const sum = D.precipitation_sum[15] || 0;
    const prob = D.precipitation_probability_max[15] || 0;
    if (sum >= 2 || prob >= 70) {
      return rainingNow
        ? pick(["Tomorrow: also yes, probably. Sorry.", "Tomorrow: more of this. Brilliant."])
        : pick(["Tomorrow: yes, probably. Enjoy today while it lasts.", "Tomorrow: wet. You've been warned."]);
    }
    if (sum >= 0.3 || prob >= 40) return "Tomorrow: maybe. Keep a brolly handy.";
    return pick(["Tomorrow: looks dry. Don't jinx it.", "Tomorrow: dry, apparently. We'll see."]);
  }

  function streakLine(wx, rainingNow) {
    const D = wx.daily;
    if (!D || D.time.length < 15) return "";
    const wetDay = (i) => (D.precipitation_sum[i] || 0) >= 1;
    const run = (wet) => {
      let n = 0;
      for (let i = 13; i >= 0 && wetDay(i) === wet; i--) n++;
      return n;
    };
    const plus = (n) => (n >= 14 ? "14+" : String(n));
    const yesterdayWet = wetDay(13);

    if (rainingNow && yesterdayWet) {
      const n = run(true) + 1;
      if (n >= 3) return pick([`Day ${plus(n)} of rain. Stay strong.`, `That's ${plus(n)} days of rain in a row. Character building.`]);
      return "Second day running. It's getting personal.";
    }
    if (rainingNow) {
      const n = run(false);
      return n >= 3 ? `First rain in ${plus(n)} days. It missed you.` : "";
    }
    if (!yesterdayWet) {
      const n = run(false) + 1;
      return n >= 3 ? pick([`Dry for ${plus(n)} days now. Enjoy it, it won't last.`, `${plus(n)} dry days in a row. Don't get used to it.`]) : "";
    }
    const n = run(true);
    return n >= 3 ? `A dry bit, after ${plus(n)} days of rain. Savour it.` : "";
  }

  /* ---------- Rendering ---------- */

  let shown = "";

  function show(state, answer, quip, aside = "", kind = "") {
    const key = `${state}|${answer}|${quip}`;
    const fresh = key !== shown;
    shown = key;

    els.body.dataset.state = state;
    els.body.dataset.kind = kind;
    setAnswer(answer, fresh);
    if (fresh) taps = 0;
    if (fresh && state !== "loading") updateTip(state);
    els.quip.textContent = quip;
    els.aside.textContent = aside;
    const theme = getComputedStyle(els.body).getPropertyValue("--bg").trim();
    document.querySelector('meta[name="theme-color"]').content = theme;

    // Callers set which buttons show right after this, so animate once they have.
    if (fresh) {
      queueMicrotask(() => {
        const step = answer.length * 70;
        rise(els.quip, 200 + step);
        rise(els.aside, 320 + step);
        rise(els.form, 420 + step);
        [els.more, els.share, els.retry].forEach((b, i) => rise(b, 460 + step + i * 60, { y: 12, blur: 4 }));
      });
    }
  }

  // "Is it raining in Stamford?" — just the town, never the county and country.
  // The tab icon and the phone's browser bar follow the answer, so a background tab still tells you.
  const ICONS = { rain: "/icon.svg", sun: "/sun.svg", snow: "/snow.svg" };
  function setIcon(which) {
    const link = $("#favicon");
    if (link && !link.href.endsWith(ICONS[which])) link.href = ICONS[which];
    const bar = $("#theme-color");
    if (bar) bar.content = getComputedStyle(els.body).getPropertyValue("--bg").trim() || bar.content;
  }

  const questionEl = $(".question");
  function setQuestion(name, who) {
    const town = name ? name.split(",")[0].trim() : "";
    const text = town ? `Is it raining in ${town}${who ? ", " + who : ""}?` : who ? `Is it raining, ${who}?` : "Is it raining?";
    if (questionEl.textContent !== text) swapLabel(questionEl, text);
  }

  function setLoading(msg = "Looking out the window.") {
    rain.stop();
    show("loading", "Checking…", msg);
    els.more.hidden = true;
    els.share.hidden = true;
    els.retry.hidden = true;
    els.form.hidden = true;
    collapse(false);
  }

  function askForPlace(msg) {
    rain.stop();
    show("unknown", "Dunno.", msg, "Tell me where you are and I'll have a look.");
    document.title = "Is It Raining?";
    setIcon("rain");
    setQuestion(null);
    els.more.hidden = true;
    els.share.hidden = true;
    els.retry.hidden = true;
    els.form.hidden = false;
    els.input.focus({ preventScroll: true });
  }

  function showError() {
    rain.stop();
    show("unknown", "Hmm.", "Couldn't reach the weather people. Try a window?");
    els.more.hidden = true;
    els.share.hidden = true;
    els.retry.hidden = false;
    els.form.hidden = true;
  }

  let rendered = false; // first render of this page load?
  let fooled = false; // April Fools' already played
  let current = null; // what's showing, for the shake egg

  function render(wx, name, pretend) {
    // April Fools': a moment of indecision first.
    if (!fooled && today() === "04-01") {
      fooled = true;
      rain.stop();
      show("unknown", "Maybe.", "Honestly, who can say.");
      els.more.hidden = els.share.hidden = els.retry.hidden = els.form.hidden = true;
      setTimeout(() => render(wx, name, pretend), 1800);
      return;
    }
    const c = wx.current;
    const kind = pretend || classify(c);
    const now = c.time;
    const m = wx.minutely_15 || { time: [], precipitation: [] };
    const slots = m.time
      .map((t, i) => ({ t, p: m.precipitation[i] || 0 }))
      .filter((s) => s.t > now)
      .slice(0, 8);

    const raining = kind !== "no" && kind !== "snow";
    const answer = raining ? "Yes." : "No.";
    const first = !rendered;
    rendered = true;
    const reloaded = first ? reloadJoke(kind, raining) : null;
    const here = last && last.here;
    if (here) last.here = false;
    const who = (last && last.matt && "matt") || savedWho();
    if (first && who === "evelina") countVisit("e");
    const quip =
      (who && personLine(who, raining)) ||
      (here && "You could've just looked out the window. But fine.") ||
      reloaded ||
      dayJoke(kind, raining) ||
      (kind !== "snow" && placeJoke(name, raining)) ||
      pick(QUIPS[kind]);
    current = { kind, raining, quip };
    show(raining ? "yes" : kind === "snow" ? "snow" : "no", answer, quip, forecastLine(raining, slots, now, wx), kind);
    document.title = `${answer} — Is It Raining?`;
    setIcon(raining ? "rain" : kind === "snow" ? "snow" : "sun");
    setQuestion(name, who && PEOPLE[who].name);

    if (raining) rain.start(kind);
    else rain.stop();

    fillDetails(wx, name, raining);
    shareInfo = { raining, snow: kind === "snow", name };
    els.share.textContent = raining ? "Share the bad news" : kind === "snow" ? "Share the news" : "Share the good news";
    els.form.hidden = true;
    els.retry.hidden = true;
    els.more.hidden = false;
    els.share.hidden = false;
  }

  let detail = null;

  function fillDetails(wx, name, raining) {
    const c = wx.current;
    detail = {
      temp: c.temperature_2m,
      feels: c.apparent_temperature,
      wind: c.wind_speed_10m,
      windUnit: wx.current_units.wind_speed_10m,
      precip: c.precipitation || 0,
    };
    $("#d-place").textContent = name || "Wherever you are";
    $("#d-streak").textContent = streakLine(wx, raining);
    paintNumbers(false);

    // Rest of today: one bar per hour, height = chance of rain, solid = actually wet.
    const hours = upcomingHours(wx);
    const late = hours.length && (hours[0].h >= 21 || hours[0].h < 5);
    $("#d-chart-title").textContent = late ? "Next few hours" : "Rest of today";
    $("#d-today").textContent = laterToday(hours);

    const bars = $("#d-bars");
    const axis = $("#d-axis");
    bars.replaceChildren();
    axis.replaceChildren();
    bars.style.gridTemplateColumns = axis.style.gridTemplateColumns = `repeat(${hours.length}, minmax(0, 32px))`;
    // Height = how heavy (2mm an hour fills it). Shade = how likely.
    hours.forEach((x, i) => {
      const b = document.createElement("div");
      const heavy = Math.min(100, (x.mm / 2) * 100);
      b.style.height = `${Math.max(x.prob >= 30 ? 12 : 4, heavy)}%`;
      b.style.opacity = (0.15 + (x.prob / 100) * 0.75).toFixed(2);
      b.className = x.wet ? "wet" : "";
      b.title = `${i === 0 ? "Now" : hourLabel(x.h)}: ${x.prob}% chance, ${x.mm.toFixed(1)} mm`;
      bars.append(b);

      const label = document.createElement("span");
      const step = hours.length > 12 ? 4 : 3;
      if (i === 0) label.textContent = "Now";
      else if (i % step === 0) label.textContent = hourLabel(x.h);
      axis.append(label);
    });

    const extra = (findPlace(name) || {}).tomorrow;
    $("#d-tomorrow").textContent = tomorrowLine(wx, raining) + (extra ? " " + extra : "");

    const at = new Date().toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" });
    $("#d-meta").textContent = `Checked at ${at}. I'll check again if you come back later.`;

    // Searched places get remembered, so say so (and offer a way out).
    const town = name ? name.split(",")[0] : "here";
    const why = last && last.remember;
    els.remember.hidden = !why;
    if (why === "new") els.rememberText.textContent = `Saved. Next time I'll just check ${town}.`;
    else if (why === "saved") els.rememberText.textContent = pick([
      `Checking ${town} because you told me to once.`,
      `Still assuming you're in ${town}. Creature of habit.`,
      `Remembered ${town}. I'm good like that.`,
    ]);
  }

  function paintNumbers(animate) {
    if (!detail) return;
    const deg = (v) => `${Math.round(v)}°`;
    const set = animate ? countUp : (el, v, f) => (el.textContent = f(v));
    set($("#d-temp"), detail.temp, deg, 150);
    set($("#d-feels"), detail.feels, deg, 210);
    set($("#d-wind"), detail.wind, (v) => `${Math.round(v)} ${detail.windUnit}`, 270);
    set($("#d-precip"), detail.precip, (v) => `${v.toFixed(1)} mm`, 330);
  }

  /* The details panel slides open, then its contents arrive one after another. */
  let panelAnim = null;

  // Same breakpoint as the side-by-side layout in style.css.
  const wide = matchMedia("(min-width: 960px) and (min-height: 560px)");
  const sideways = () => wide.matches;

  function expand() {
    const d = els.details;
    els.more.setAttribute("aria-expanded", "true");
    swapLabel(els.more, "Okay, that's plenty");
    d.hidden = false;
    els.body.classList.add("side-open");
    if (!moving()) return;

    panelAnim?.cancel();
    if (sideways()) {
      // Grow out to the right; the big answer slides over to make room.
      const w = d.scrollWidth;
      panelAnim = d.animate([{ width: "0px", opacity: 0 }, { width: `${w}px`, opacity: 1 }], {
        duration: 750,
        easing: EASE_OUT,
      });
    } else {
      const h = d.scrollHeight;
      panelAnim = d.animate([{ height: "0px", opacity: 0 }, { height: `${h}px`, opacity: 1 }], {
        duration: 650,
        easing: EASE_OUT,
      });
    }

    const parts = [
      $(".details-inner .place"),
      ...d.querySelectorAll("dl > div"),
      $("#d-streak"),
      $(".chart .label"),
      $("#d-today"),
      $(".chart .axis"),
      $("#d-tomorrow"),
      $("#d-meta"),
      els.elsewhere,
      els.remember,
    ];
    parts.forEach((el, i) => rise(el, 80 + i * 55, { y: 12, blur: 6, duration: 700 }));
    paintNumbers(true);

    d.querySelectorAll(".bars div").forEach((b, i) => {
      b.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], {
        duration: 700,
        delay: 300 + i * 45,
        easing: SPRING,
        fill: "backwards",
      });
    });

    // On a phone the panel opens below the fold: bring it into view.
    if (!sideways()) setTimeout(() => d.scrollIntoView({ behavior: "smooth", block: "nearest" }), 200);
  }

  function collapse(animate = true) {
    const d = els.details;
    els.more.setAttribute("aria-expanded", "false");
    els.body.classList.remove("side-open");
    if (d.hidden) return;
    if (!animate || !moving()) {
      panelAnim?.cancel();
      d.hidden = true;
      els.more.textContent = "Fine, tell me more";
      return;
    }
    swapLabel(els.more, "Fine, tell me more");
    panelAnim?.cancel();
    const side = sideways();
    panelAnim = d.animate(
      side
        ? [{ width: `${d.offsetWidth}px`, opacity: 1 }, { width: "0px", opacity: 0 }]
        : [{ height: `${d.offsetHeight}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
      { duration: side ? 520 : 420, easing: "cubic-bezier(0.7, 0, 0.84, 0)" }
    );
    panelAnim.onfinish = () => (d.hidden = true);
  }

  // Blur the button's words out and the new ones in.
  function swapLabel(b, text) {
    if (!moving() || b.hidden) return (b.textContent = text);
    b.animate([{ opacity: 1, filter: "blur(0)" }, { opacity: 0, filter: "blur(4px)" }], {
      duration: 140,
      easing: "ease-in",
    }).onfinish = () => {
      b.textContent = text;
      b.animate([{ opacity: 0, filter: "blur(4px)" }, { opacity: 1, filter: "blur(0)" }], {
        duration: 220,
        easing: "ease-out",
      });
    };
  }

  /* ---------- Flow ---------- */

  let last = null;
  let checkedAt = 0;
  const params = new URLSearchParams(location.search);
  const pretend = QUIPS[params.get("pretend")] ? params.get("pretend") : null;

  // Remember a searched place so next time there's no asking.
  const PLACE_KEY = "isitraining:place";
  function savedPlace() {
    try {
      const p = JSON.parse(localStorage.getItem(PLACE_KEY));
      return p && isFinite(p.lat) && isFinite(p.lon) ? p : null;
    } catch {
      return null;
    }
  }
  function savePlace({ lat, lon, name, matt }) {
    try {
      localStorage.setItem(PLACE_KEY, JSON.stringify(matt ? { lat, lon, name, matt } : { lat, lon, name }));
    } catch {}
  }
  function forgetPlace() {
    try {
      localStorage.removeItem(PLACE_KEY);
    } catch {}
  }

  async function check(loc) {
    setLoading();
    try {
      const [wx, name] = await Promise.all([
        getWeather(loc.lat, loc.lon),
        loc.name ? loc.name : reverseName(loc.lat, loc.lon),
      ]);
      last = { ...loc, name };
      checkedAt = Date.now();
      render(wx, name, pretend);
      if (last.remember === "new") last.remember = "saved"; // later re-checks shouldn't say "Saved." again
    } catch (e) {
      console.error(e);
      last = loc;
      showError();
    }
  }

  // Visitor stats (GoatCounter: no cookies, nothing personal). Searches count as events, town name only.
  // One hit per page load when Evelina's own version opens, so her visits show on the dashboard.
  // GoatCounter loads async, so give it a few seconds to turn up.
  function countVisit(code, tries = 20) {
    const gc = window.goatcounter;
    if (gc && gc.count) return gc.count({ path: "visit/" + code, title: code, event: true });
    if (tries > 0) setTimeout(() => countVisit(code, tries - 1), 500);
  }

  function tally(name) {
    const town = (name || "").split(",")[0].trim();
    if (town && window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "search/" + town.toLowerCase(), title: town, event: true });
    }
  }

  async function searchPlace(name, remember = false, extra = {}) {
    const nope = madeUp(name, true);
    if (nope) return askForPlace(nope);
    setLoading(extra.matt ? "Oh, it's you. One sec." : `Looking up ${name}.`);
    try {
      const loc = await geocode(name);
      Object.assign(loc || {}, extra);
      if (!loc) return askForPlace(madeUp(name) || `Never heard of “${name}”. Try somewhere else.`);
      tally(loc.name);
      if (remember) {
        savePlace(loc);
        loc.remember = "new";
      }
      check(loc);
    } catch (e) {
      console.error(e);
      showError();
    }
  }

  function locate() {
    if (params.has("lat") && params.has("lon")) {
      return check({ lat: +params.get("lat"), lon: +params.get("lon") });
    }
    if (params.get("q")) return searchPlace(params.get("q"));
    const saved = savedPlace();
    if (saved) return check({ ...saved, remember: "saved" });
    geolocate();
  }

  function geolocate(extra = {}, hello) {
    if (!("geolocation" in navigator)) {
      return askForPlace("Your browser won't tell me where you are.");
    }
    setLoading(hello || "Working out where you are.");
    navigator.geolocation.getCurrentPosition(
      (p) => check({ lat: p.coords.latitude, lon: p.coords.longitude, ...extra }),
      (err) => {
        const who = hello && PEOPLE[savedWho()];
        askForPlace(
          who
            ? `Hi ${who.name}. I can't see where you are, so just tell me a town.`
            : err.code === 1
              ? "You didn't let me see where you are. Fair enough."
              : "Couldn't work out where you are."
        );
      },
      { timeout: 12000, maximumAge: 10 * 60 * 1000 }
    );
  }

  els.more.addEventListener("click", () => {
    if (els.more.getAttribute("aria-expanded") === "true") collapse();
    else expand();
  });

  /* Share: the phone's share sheet if there is one, otherwise copy to clipboard. */
  let shareInfo = null;

  els.share.addEventListener("click", async () => {
    if (!shareInfo) return;
    const town = shareInfo.name ? shareInfo.name.split(",")[0] : "";
    const where = town ? `in ${town}` : "here";
    const text = shareInfo.raining
      ? pick([`It's raining ${where}. Obviously.`, `It's raining ${where}. Shocking, I know.`, `Yep, raining ${where}. Of course it is.`])
      : shareInfo.snow
        ? `It's snowing ${where}. Which isn't rain, technically.`
        : pick([`It's not raining ${where}. Mark the calendar.`, `Not raining ${where}. Go outside while you can.`]);
    const url = town ? `${location.origin}/?q=${encodeURIComponent(town)}` : location.origin + "/";

    if (navigator.share) {
      try {
        await navigator.share({ title: "Is it raining?", text, url });
      } catch {}
      return;
    }
    const label = els.share.textContent;
    const copied = await navigator.clipboard
      .writeText(`${text} ${url}`)
      .then(() => true)
      .catch(() => {
        // Older fallback for browsers that refuse the clipboard API.
        const t = document.createElement("textarea");
        t.value = `${text} ${url}`;
        t.style.position = "fixed";
        t.style.opacity = "0";
        document.body.append(t);
        t.select();
        const ok = document.execCommand("copy");
        t.remove();
        return ok;
      });
    swapLabel(els.share, copied ? "Copied. Go spread the word." : "Couldn't copy. Classic.");
    setTimeout(() => swapLabel(els.share, label), 2200);
  });

  els.retry.addEventListener("click", () => (last ? check(last) : locate()));

  /* Install: Android/Chrome gets the real prompt; iPhone gets told where to tap,
     because Apple won't let websites do it for you. */
  const install = {
    line: $("#install-line"),
    btn: $("#install-btn"),
    hint: $("#install-hint"),
    steps: $("#install-steps"),
    ok: $("#install-ok"),
  };
  const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const UA = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1); // iPads claim to be Macs
  const isMobile = isIOS || /Android|Mobi/i.test(UA);
  let deferredInstall = null;

  function offerInstall() {
    if (installed()) return;
    if (install.line.hidden) {
      install.line.hidden = false;
      rise(install.line, 600, { y: 8, blur: 3 });
    }
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstall = e;
    offerInstall();
  });
  window.addEventListener("appinstalled", () => {
    deferredInstall = null;
    install.line.hidden = true;
    closeHint();
  });
  // No prompt event on iPhones (or Firefox), but you can still do it by hand.
  if (isMobile) offerInstall();

  const SHARE_GLYPH =
    '<svg class="share-glyph" viewBox="0 0 14 17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 1v10M3.5 4.5 7 1l3.5 3.5M4.5 7H2v9h10V7H9.5"/></svg>';

  function openHint() {
    if (isIOS) {
      install.hint.querySelector(".install-title").textContent = "Two taps. Apple insists.";
      install.steps.innerHTML = `Tap ${SHARE_GLYPH} <b>Share</b> at the bottom of Safari, then <b>Add to Home Screen</b>. You may have to scroll. I don't make the rules.`;
    } else {
      install.hint.querySelector(".install-title").textContent = "Do it the old-fashioned way.";
      install.steps.innerHTML = "Open your browser's menu <b>⋮</b> and pick <b>Add to Home screen</b> or <b>Install app</b>. Then you'll never have to look out a window again.";
    }
    install.hint.hidden = false;
    if (moving())
      install.hint.animate(
        [
          { opacity: 0, transform: "translate(-50%, 30px) scale(0.96)", filter: "blur(6px)" },
          { opacity: 1, transform: "translate(-50%, 0) scale(1)", filter: "blur(0)" },
        ],
        { duration: 520, easing: EASE_OUT }
      );
    install.ok.focus({ preventScroll: true });
  }

  function closeHint() {
    if (install.hint.hidden) return;
    if (!moving()) return (install.hint.hidden = true);
    install.hint.animate(
      [{ opacity: 1, transform: "translate(-50%, 0)" }, { opacity: 0, transform: "translate(-50%, 24px)" }],
      { duration: 220, easing: "ease-in" }
    ).onfinish = () => (install.hint.hidden = true);
  }

  install.btn.addEventListener("click", async () => {
    if (deferredInstall) {
      deferredInstall.prompt();
      const { outcome } = await deferredInstall.userChoice.catch(() => ({}));
      deferredInstall = null;
      if (outcome === "accepted") install.line.hidden = true;
      else swapLabel(install.btn, "Suit yourself.");
      return;
    }
    openHint();
  });
  install.ok.addEventListener("click", closeHint);
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeHint());

  els.elsewhere.addEventListener("click", () => {
    collapse();
    els.more.hidden = true;
    els.form.hidden = false;
    rise(els.form, 150);
    els.input.value = "";
    els.input.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: moving() ? "smooth" : "auto" });
  });

  els.forget.addEventListener("click", () => {
    forgetPlace();
    collapse();
    // Drop any ?q= from a shared link too, so we really do go by location.
    if (location.search) history.replaceState(null, "", location.pathname);
    params.delete("q");
    params.delete("lat");
    params.delete("lon");
    locate();
  });

  els.form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = els.input.value.trim();
    if (knocking) return q && answerDoor(q);
    if (q && HERE.test(q)) geolocate({ here: true });
    else if (q)
      Promise.all([isMatt(q), whoIs(q)]).then(([matt, who]) => {
        // Whoever was typed last wins.
        if (matt) {
          saveWho(null);
          return searchPlace("Stamford", true, { matt: true });
        }
        if (!who) return searchPlace(q, true);
        saveWho(who);
        const place = savedPlace();
        if (place && place.matt) savePlace({ ...place, matt: false });
        geolocate({}, PEOPLE[who].hello);
      });
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && last && Date.now() - checkedAt > 10 * 60 * 1000) check(last);
  });

  /* Somebody, at midnight, knocking three times. Locked to their name, so the code can't give it away. */
  const SECRET = "MsH5VkM9ysraNvyn.15UIOsJpnrifym/mPFGQ23KHuleFrfWZDKuQIc+dWlcPU002vBasFWgxNLLmf4J+kH8CTCLjigDoSFZ+qyJUFolEBKGmbkFEPVo8eTZCBXBO6Mpm413rebzmkcc/v2W0aOLhn13S8K0FFeLjjZ1oRq7aYKx6SCnF934wqdWqrzdJ0S7PGofke8AjZuMz/YE0JZR6zy8kY6ZaIhIloxtxG6+MQfGXQWWcdf6LtJRFv/go/tYpIhjXZ6i2sGRJWg0Zy9ndits+AzIGbRDY3LpnSWspM/7CLgwej/dxwro7SVLeR9HA9Kt6g2+LmZ9ePURsVj0jSnCtNe5roEQ8qPVlp76EqJub/UZiWvcne1l1aRxe9iyW+oxv8CNcYMiMMesEwWQWgklNQEBdHZqPtpW0fNlQwWNi5VxbTSRQTfzr3frxcj4GxUtNf9pLUhR5mY1jSafscRpDG7MlW4oimps2Fb3nojQ1FBvqiIUNfTIrPao8fVuZ2PycHMHbvbNANMtKeG3qsOSNms8MlJMVGv7IHUMWIstCrcgQard4hCOmjt46/fojp3Y1mSRNxNIt85KLsjhLU9OyGSD/L8TvktnkkOkO9N4kr9tO8YeBonCIqgbZJA9wEbP/6NEJ9ZxOl/eNkyFoMkxtIpCbRpr5J75wxsk+XdpUkGM7QlVTmccTyWBYRs/fssEIj9xTqgP2vuLOEMNPCTGOKRGeEgDq3C0V4dxQNxxwgyU8ByVDUk1falljui2kZjES58kca2Y+8oTLSFdaCQVPnkISl8AZCOSt//t1Reo4a99h+tzMWYUcqMpFCxOHcqvsCaUJYY9bb29OlvHOsxJaQT9pyt/sugpzweAs61vM2GecSilNar53D6hK5N+s69xXYVav2VqqawB30YErPWGQIhl25sIw9c7Dmw9CEAbaAxjjHWkGCJMJf8/M+7Y5EhG/h+ckmI3iep0JFlLjWqcgpgY+XhrHTsx04BY7wHJskcEe9jMKpEggjeB5numPCrVCeoMp4XnwgVaakgWlk85KrosieASsTf0+0YBD+N1N1WOfWqsPG63GOwjbfhMKLKO8Nz3Q+KxUCg/50PnD5byK0O/z";
  let knocks = [];
  let knocking = 0; // 0 = not, 1 = "Who's there?", 2 = "Evelina who?"
  async function unlock(full) {
    try {
      const raw = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("knock:" + full));
      const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
      const [iv, ct] = SECRET.split(".").map((b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0)));
      const out = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct);
      return new TextDecoder().decode(out);
    } catch {
      return null;
    }
  }
  function stopKnocking() {
    knocking = 0;
    els.form.hidden = true;
    els.input.value = "";
    els.input.placeholder = "e.g. Stamford";
    els.form.querySelector("button").textContent = "Look";
  }
  function startKnocking() {
    knocking = 1;
    els.secret.hidden = true;
    swapLabel(els.quip, "Who's there?");
    els.input.value = "";
    els.input.placeholder = "Your name";
    els.form.querySelector("button").textContent = "Me";
    els.form.hidden = false;
    els.input.focus();
  }
  async function answerDoor(q) {
    const n = asName(q);
    if (knocking === 1 && n === "evelina") {
      knocking = 2;
      els.input.value = "";
      els.input.placeholder = "Surname";
      return swapLabel(els.quip, "Evelina who?");
    }
    const full = knocking === 2 && !n.startsWith("evelina") ? "evelina" + n : n;
    const msg = await unlock(full);
    stopKnocking();
    if (!msg) return swapLabel(els.quip, "Nobody by that name lives here. Knock again some time.");
    swapLabel(els.quip, "Come in. This one's just for you.");
    els.secret.textContent = msg;
    els.secret.hidden = false;
  }
  // Three quick knocks on the answer, between midnight and one, from the right person.
  function knocked() {
    if (knocking || savedWho() !== "evelina" || new Date().getHours() !== 0) return false;
    const now = Date.now();
    knocks = [...knocks.filter((t) => now - t < 1500), now];
    if (knocks.length < 3) return false;
    knocks = [];
    startKnocking();
    return true;
  }

  /* Tap the big answer enough times and it starts talking back. */
  let taps = 0;
  const TAP_LINES = [
    "Tapping it won't change the weather.",
    "{still}. I checked.",
    "It's a word, not a button.",
    "I'm going to need you to stop.",
    "Fine. Shake your phone, then. See what happens.",
  ];
  els.answer.addEventListener("click", () => {
    const state = els.body.dataset.state;
    if (!current || !["yes", "no", "snow"].includes(state)) return;
    if (knocked()) return;
    taps++;
    if (moving())
      els.answer.animate([{ transform: "scale(0.94)" }, { transform: "scale(1)" }], {
        duration: 380,
        easing: "cubic-bezier(0.34, 1.6, 0.64, 1)",
      });
    if (taps < 4) return;
    const i = taps - 4;
    if (i >= TAP_LINES.length) return;
    const still = current.raining ? "Still raining" : current.kind === "snow" ? "Still snowing" : "Still not raining";
    swapLabel(els.quip, TAP_LINES[i].replace("{still}", still));
    if (i === TAP_LINES.length - 1) askForMotion();
  });

  /* Shake the phone and it pours, whatever the actual weather. Briefly. */
  let motionAsked = false;
  function askForMotion() {
    // iPhones need permission, and it has to be asked from a tap.
    const D = window.DeviceMotionEvent;
    if (motionAsked || !D || typeof D.requestPermission !== "function") return;
    motionAsked = true;
    D.requestPermission()
      .then((r) => r === "granted" && listenForShake())
      .catch(() => {});
  }

  let shakeListening = false;
  function listenForShake() {
    if (shakeListening) return;
    shakeListening = true;
    let lastShake = 0, prev = null, jolts = 0, joltStart = 0;
    window.addEventListener("devicemotion", (e) => {
      const a = e.accelerationIncludingGravity;
      if (!a || a.x == null) return;
      if (prev) {
        const delta = Math.abs(a.x - prev.x) + Math.abs(a.y - prev.y) + Math.abs(a.z - prev.z);
        const now = Date.now();
        if (delta > 28) {
          if (now - joltStart > 800) (jolts = 0), (joltStart = now);
          if (++jolts >= 3 && now - lastShake > 6000) {
            lastShake = now;
            jolts = 0;
            pour();
          }
        }
      }
      prev = { x: a.x, y: a.y, z: a.z };
    });
  }
  // Older browsers just let you listen. Chrome asks, but quietly says yes on any tap,
  // so ask on the first touch. iPhones show a real prompt, so they wait for the hint above.
  if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission !== "function") listenForShake();
  else if (!isIOS) document.addEventListener("pointerdown", askForMotion, { once: true });

  let pouring = 0;
  function pour() {
    const state = els.body.dataset.state;
    if (!current || !["yes", "no", "snow"].includes(state) || !moving()) return;
    const was = current;
    // Drops in the text colour, so they show up on any sky.
    const probe = document.createElement("canvas").getContext("2d");
    probe.fillStyle = getComputedStyle(els.body).getPropertyValue("--fg").trim();
    const hex = probe.fillStyle.replace("#", "");
    const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
    LOOKS.shaken = { ...LOOKS.heavy, color: was.raining ? undefined : rgb, alpha: was.raining ? 0.5 : 0.35 };
    rain.start("shaken");
    els.body.classList.add("pouring");
    if (navigator.vibrate) navigator.vibrate(60);
    swapLabel(els.quip, was.raining ? "More? Bold. But sure." : "That's not how weather works, but sure.");
    clearTimeout(pouring);
    pouring = setTimeout(() => {
      els.body.classList.remove("pouring");
      if (current !== was) return; // something new rendered meanwhile
      swapLabel(els.quip, was.quip);
      if (was.raining) rain.start(was.kind);
      else setTimeout(() => !els.body.classList.contains("pouring") && current === was && rain.stop(), 1200); // let it fade first
    }, 4500);
  }

  // First arrival: the question settles in, then the footer.
  rise($(".question"), 0, { y: 10, blur: 6 });
  rise($("footer"), 900, { y: 0, blur: 0, duration: 1200 });

  console.log(
    "%cIs it raining?%c\nYou're reading the code. Respect.\nIt's plain HTML, CSS and JavaScript, no frameworks were harmed.\nMade by Midnight: https://midnightmedia.io",
    "font: 700 22px -apple-system, BlinkMacSystemFont, sans-serif; letter-spacing: -0.02em;",
    "font: 13px/1.5 -apple-system, BlinkMacSystemFont, sans-serif;"
  );

  locate();
})();
