/* =====================================================================
   ✏️  TEACHER: EDIT YOUR LESSONS IN THIS FILE (lessons.js)
   ---------------------------------------------------------------------
   Each lesson is one block between { and }, separated by commas.
   To add a lesson: copy a whole block, paste it below the last one,
   and change the words. Keep the quotes and commas.

   SAME TALK, DIFFERENT LEVELS: give the versions exactly the same
   title. The website puts them together on one card (A1, A2, B1, B2).

   id         a short name with no spaces, different for every lesson,
              e.g. "my-holiday-a1"
   title      the lesson name students see
   level      e.g. "A1", "A2", "B1", "B2"
   topic      a few words, e.g. "Technology"
   grammar    the key grammar of the talk, e.g. ["Present Simple", "Past Simple"].
              Students can filter lessons by these tags. Use the same
              spelling as other lessons, so they appear under one filter.
   intro      one sentence shown on the lesson card
   audio      optional: a recording of the talk, e.g. "audio/my-holiday-a1.mp3"
              (upload the MP3 into a folder called audio). Leave it out
              to use the computer voice. The recording must read exactly
              the text below, with a short pause after each sentence.
              A1 recordings play a little slower automatically.
   audioCredit optional: a line shown under the recording, e.g. who
              recorded it, or "Voice made with ElevenLabs (elevenlabs.io)".
   text       the talk students LISTEN to. About 220 words is
              1.5 minutes; B2 talks are about 400 words (2.5 to 3 minutes). Leave an empty line between paragraphs.
              Use the ` backtick marks around it.
              Tip: write numbers as words (fourteen, not 14).
   questions  the quiz. Put a * in front of the correct option.
   finish     "Finish the sentence": copy a sentence from the talk
              and put a | where the student should start typing.
              Students see the part before | and type the rest.

   The full dictation and the transcript are made from "text"
   automatically. You don't need to add anything for them.
   ===================================================================== */

var SITE = {
  name: "Listen · Read · Write",
  tagline: "Choose a talk and your level. Listen, answer the quiz, then write what you hear."
};

/* The website shows topics in ALPHABETICAL order by title and numbers them
   1, 2, 3 ... in that order. You can add new lessons anywhere in this list;
   the numbers on the website update by themselves. */

var LESSONS = [
  /* ============================== 1  A DISH I CAN COOK */
  {
    id: "dish-i-can-cook-a1",
    title: "A Dish I Can Cook",
    level: "A1",
    topic: "Food",
    grammar: ["Imperatives", "Countability"],
    intro: "Marco shows us how to make quesadillas.",
    text: `Hi, I'm Marco. I can cook quesadillas! They're from Mexico, and they're very easy.

You need two tortillas, some cheese, a little butter and some ham. You can also add tomato or sweetcorn.

First, put a little butter in a pan. Then put one tortilla in the pan. Add the cheese and the ham. Put the second tortilla on top.

Cook it for two minutes. Then turn it over carefully. Cook it for two more minutes. The cheese melts, and it smells great!

Cut it into four pieces. Eat it with salsa. It's my favourite snack after school. Try it!`,
    questions: [
      { q: "What can Marco cook?", options: ["Pizza", "*Quesadillas", "Pancakes"] },
      { q: "Where are quesadillas from?", options: ["Italy", "*Mexico", "Spain"] },
      { q: "How many tortillas do you need?", options: ["One", "*Two", "Four"] },
      { q: "What else can you add?", options: ["*Tomato or sweetcorn", "Chocolate", "Rice"] },
      { q: "What do you put in the pan first?", options: ["Cheese", "*A little butter", "Water"] },
      { q: "What do you put on the first tortilla?", options: ["*The cheese and the ham", "The salsa", "The butter"] },
      { q: "How long do you cook it before you turn it over?", options: ["One minute", "*Two minutes", "Ten minutes"] },
      { q: "What happens to the cheese?", options: ["*It melts", "It burns", "Nothing"] },
      { q: "How many pieces do you cut it into?", options: ["Two", "*Four", "Eight"] },
      { q: "When does Marco eat it?", options: ["For breakfast", "*After school", "At night"] }
    ],
    finish: [
      "They're from Mexico, and | they're very easy.",
      "First, put a little butter | in a pan.",
      "Add the cheese and the ham. | Put the second tortilla on top.",
      "Then turn it over carefully. | Cook it for two more minutes.",
      "Cut it into four pieces. | Eat it with salsa."
    ]
  },

  {
    id: "dish-i-can-cook-a2",
    title: "A Dish I Can Cook",
    level: "A2",
    topic: "Food",
    grammar: ["Imperatives", "Countability", "Present Simple"],
    intro: "Marco's step-by-step recipe for cheese and bean quesadillas.",
    text: `Hi, I'm Marco. My parents both work late, so on Wednesdays I cook dinner. My speciality is quesadillas, and today I'll tell you how to make them.

For two people, you need four flour tortillas, a can of beans, a red pepper, a small onion, a big handful of grated cheese and a little oil.

First, wash the pepper and chop it into small pieces. Peel the onion and slice it thinly. Heat a little oil in a frying pan and fry the pepper and onion for about five minutes. Then add the beans and stir everything together.

Now take a clean pan. Put in one tortilla, spread half the bean mixture on top and sprinkle with cheese. Cover it with another tortilla and press down gently.

Cook it on a medium heat until the bottom is golden, then flip it over with a big spatula. When the cheese has melted, slide it onto a board and cut it into triangles. Serve with sour cream or salsa.

My little sister says it's better than a restaurant!`,
    questions: [
      { q: "When does Marco cook dinner?", options: ["Every day", "*On Wednesdays", "At the weekend"] },
      { q: "Why does he cook?", options: ["He wants to be a chef", "*His parents both work late", "It's homework"] },
      { q: "How many tortillas do you need for two people?", options: ["Two", "*Four", "Six"] },
      { q: "What do you do with the pepper?", options: ["*Wash it and chop it", "Grate it", "Boil it"] },
      { q: "How do you cut the onion?", options: ["*Slice it thinly", "Cut it in half", "Grate it"] },
      { q: "How long do you fry the pepper and onion?", options: ["One minute", "*About five minutes", "Twenty minutes"] },
      { q: "What do you add then?", options: ["Cheese", "*The beans", "Water"] },
      { q: "What do you sprinkle on the bean mixture?", options: ["Salt", "*Cheese", "Sugar"] },
      { q: "When do you flip it over?", options: ["Immediately", "*When the bottom is golden", "After ten minutes"] },
      { q: "What do you use to flip it?", options: ["Your hands", "A fork", "*A big spatula"] },
      { q: "How do you cut it?", options: ["*Into triangles", "Into squares", "Into strips"] },
      { q: "What does his sister say?", options: ["It's too spicy", "*It's better than a restaurant", "She doesn't like it"] }
    ],
    finish: [
      "My parents both work late, | so on Wednesdays I cook dinner.",
      "Peel the onion | and slice it thinly.",
      "Then add the beans and | stir everything together.",
      "Cover it with another tortilla | and press down gently.",
      "When the cheese has melted, | slide it onto a board and cut it into triangles."
    ]
  },

  {
    id: "dish-i-can-cook-b1",
    title: "A Dish I Can Cook",
    level: "B1",
    topic: "Food",
    grammar: ["Imperatives", "Past Simple", "Countability"],
    intro: "Marco's quesadillas, with tips he learned the hard way.",
    text: `Hi, I'm Marco. Last year, my parents started working late on Wednesdays, so we made a deal: I'd cook dinner once a week. My first attempts were a disaster, but now I've got a dish everyone loves: crispy quesadillas.

You'll need flour tortillas, a tin of black beans, a red pepper, an onion, some sweetcorn, grated cheese, a pinch of cumin and a little oil.

Start by chopping the pepper and onion into small pieces. Heat a spoonful of oil in a pan and fry them gently until they're soft. Drain and rinse the beans, then add them to the pan with the sweetcorn and the cumin. Mash about half the beans with a fork, so the filling holds together.

Next, place a tortilla in a dry pan, spread the filling over one half and cover it with plenty of cheese. Fold the other half over and press it down.

Here's my most important tip: don't turn the heat up too high. The first time I made them, the outside burned while the cheese inside was still cold. Medium heat and a little patience give you a crispy, golden outside and a melted middle.

Finally, cut each one into wedges and serve with salsa, guacamole or yoghurt. It takes about twenty minutes, and my family actually looks forward to Wednesdays now.`,
    questions: [
      { q: "Why does Marco cook on Wednesdays?", options: ["*His parents started working late", "It's his birthday", "His teacher told him to"] },
      { q: "What were his first attempts like?", options: ["Perfect", "*A disaster", "Boring"] },
      { q: "What spice do you need?", options: ["Pepper", "*Cumin", "Curry"] },
      { q: "How do you fry the pepper and onion?", options: ["Very quickly", "*Gently until they're soft", "In the oven"] },
      { q: "What do you do with the beans before adding them?", options: ["*Drain and rinse them", "Cook them for an hour", "Grate them"] },
      { q: "Why do you mash half the beans?", options: ["It tastes better", "*So the filling holds together", "It's faster"] },
      { q: "What kind of pan do you put the tortilla in?", options: ["*A dry pan", "A pan full of oil", "A pan with water"] },
      { q: "Where do you spread the filling?", options: ["*Over one half of the tortilla", "Over the whole tortilla", "On a plate"] },
      { q: "What is Marco's most important tip?", options: ["Use lots of cheese", "*Don't turn the heat up too high", "Cook it fast"] },
      { q: "What happened the first time?", options: ["*The outside burned while the cheese was still cold", "It was perfect", "He forgot the cheese"] },
      { q: "How long does the dish take?", options: ["Five minutes", "*About twenty minutes", "An hour"] },
      { q: "How does his family feel about Wednesdays now?", options: ["They're worried", "*They look forward to them", "They go out"] }
    ],
    finish: [
      "My first attempts were a disaster, but | now I've got a dish everyone loves: crispy quesadillas.",
      "Heat a spoonful of oil in a pan and | fry them gently until they're soft.",
      "Mash about half the beans with a fork, | so the filling holds together.",
      "The first time I made them, | the outside burned while the cheese inside was still cold.",
      "It takes about twenty minutes, and | my family actually looks forward to Wednesdays now."
    ]
  },

  {
    id: "dish-i-can-cook-b2",
    title: "A Dish I Can Cook",
    level: "B2",
    topic: "Food",
    grammar: ["Imperatives", "Past Simple", "Present Perfect", "Conditionals"],
    intro: "Marco on learning to cook, from smoke alarms to his signature quesadillas.",
    text: `Hi, I'm Marco. A year ago, the most complicated thing I could make was toast. Then both my parents started working late on Wednesdays, and we agreed that I'd be in charge of dinner that night. I'd like to say I was a natural, but the smoke alarm would disagree. After a few weeks of trial and error, though, I found a dish that works every time and that my whole family now requests: loaded bean and cheese quesadillas.

For four people, you'll need eight flour tortillas, two tins of black beans, a red pepper, a red onion, a small tin of sweetcorn, a large handful of grated cheese, some cumin and smoked paprika, a lime, and a little olive oil.

Begin by preparing everything before you turn on the hob. Chefs call this "mise en place", and it's honestly the biggest lesson I've learned, because once things start cooking, there's no time to look for the cheese grater. Finely chop the onion and pepper, drain and rinse the beans, and grate the cheese.

Heat a tablespoon of oil in a frying pan over a medium heat and soften the onion and pepper for five or six minutes, stirring occasionally. Add the spices and cook for another minute, until they smell fragrant. Tip in the beans and sweetcorn, squeeze in half the lime, and roughly mash some of the beans so the filling becomes thick and slightly sticky. Season with a pinch of salt and taste it. Adjusting the seasoning at this stage is what turns an average dish into a good one.

To assemble, lay a tortilla in a clean, dry pan, spread a thin layer of filling over it, scatter generously with cheese and top with a second tortilla. Here's where patience matters. If the heat's too high, the tortilla burns before the cheese melts, so keep it at medium and press down with a spatula. After about three minutes, when the underside is golden and crisp, slide it onto a plate, place the pan upside down on top and flip the whole thing over. Cook the other side for another two or three minutes.

Let it rest for a moment, then cut it into wedges with a sharp knife or a pizza cutter. Serve with guacamole, salsa or a spoonful of yoghurt.

Cooking has given me more than one good recipe. It's taught me to plan ahead, stay calm when things go wrong, and enjoy the feeling of feeding people I care about.`,
    questions: [
      { q: "What could Marco make a year ago?", options: ["Pasta", "*Toast", "Pancakes"] },
      { q: "What does Marco say about the smoke alarm?", options: ["*It would disagree that he was a natural", "It was broken", "It never went off"] },
      { q: "What does \"mise en place\" mean in the talk?", options: ["*Preparing everything before you start cooking", "Cleaning the kitchen", "Setting the table"] },
      { q: "Why is it the biggest lesson for Marco?", options: ["*Once things start cooking, there's no time to look for things", "It's French", "His parents told him"] },
      { q: "How long do you soften the onion and pepper?", options: ["One minute", "*Five or six minutes", "Twenty minutes"] },
      { q: "When are the spices ready?", options: ["*When they smell fragrant", "When they turn black", "After ten minutes"] },
      { q: "Why do you mash some of the beans?", options: ["*So the filling becomes thick and slightly sticky", "To make it cook faster", "To remove the skins"] },
      { q: "According to Marco, what turns an average dish into a good one?", options: ["Expensive ingredients", "*Adjusting the seasoning", "A hot oven"] },
      { q: "What happens if the heat is too high?", options: ["*The tortilla burns before the cheese melts", "The cheese melts too fast", "Nothing"] },
      { q: "How does Marco flip the quesadilla?", options: ["With his hands", "*He places the pan upside down on a plate and flips it", "He doesn't flip it"] },
      { q: "What can you use to cut it?", options: ["*A sharp knife or a pizza cutter", "Scissors", "A spoon"] },
      { q: "What else has cooking taught Marco?", options: ["*To plan ahead and stay calm when things go wrong", "To eat less", "To work in a restaurant"] }
    ],
    finish: [
      "I'd like to say I was a natural, but | the smoke alarm would disagree.",
      "Begin by preparing everything | before you turn on the hob.",
      "Add the spices and cook for another minute, | until they smell fragrant.",
      "Adjusting the seasoning at this stage | is what turns an average dish into a good one.",
      "If the heat's too high, | the tortilla burns before the cheese melts",
      "It's taught me to plan ahead, stay calm when things go wrong, | and enjoy the feeling of feeding people I care about."
    ]
  },

  /* ============================== 2  A HOLIDAY FROM HELL */
  {
    id: "holiday-from-hell-a1",
    title: "A Holiday from Hell",
    level: "A1",
    topic: "Holidays",
    grammar: ["Past Simple"],
    intro: "Emily's family holiday goes wrong again and again.",
    text: `Hi, I'm Emily. Last summer, my family went on holiday to the seaside. It was a terrible holiday, but now it's funny!

On the first day, our car broke down. We waited for three hours. Then it started to rain. It rained for five days!

We stayed in a tent. One night, the tent was full of water. My shoes were wet, my bed was wet, and my brother was very angry.

On the last day, it was sunny. We went to the beach and ate fish and chips. Then a big seagull took my dad's chips!

We laughed a lot. Next year, we want to stay in a hotel!`,
    questions: [
      { q: "When did Emily's family go on holiday?", options: ["*Last summer", "Last winter", "Last month"] },
      { q: "Where did they go?", options: ["To the mountains", "*To the seaside", "To a big city"] },
      { q: "What happened on the first day?", options: ["*Their car broke down", "They lost their bags", "They missed the train"] },
      { q: "How long did they wait?", options: ["One hour", "*Three hours", "Five hours"] },
      { q: "How long did it rain?", options: ["One day", "Three days", "*Five days"] },
      { q: "Where did they stay?", options: ["In a hotel", "*In a tent", "In a flat"] },
      { q: "What was full of water one night?", options: ["The car", "*The tent", "The kitchen"] },
      { q: "What was the weather like on the last day?", options: ["Rainy", "*Sunny", "Windy"] },
      { q: "What did the seagull take?", options: ["Emily's ice cream", "*Dad's chips", "Her brother's hat"] },
      { q: "Where do they want to stay next year?", options: ["In a tent", "*In a hotel", "At home"] }
    ],
    finish: [
      "Last summer, my family went on holiday | to the seaside.",
      "On the first day, | our car broke down.",
      "It rained | for five days!",
      "My shoes were wet, my bed was wet, and | my brother was very angry.",
      "Then a big seagull | took my dad's chips!"
    ]
  },

  {
    id: "holiday-from-hell-a2",
    title: "A Holiday from Hell",
    level: "A2",
    topic: "Holidays",
    grammar: ["Past Simple", "Past Continuous"],
    intro: "A broken car, a falling tent and a hungry seagull.",
    text: `Hi, I'm Emily. Every family has a holiday story they laugh about later. This is ours.

Last summer, we drove to a campsite by the sea. Halfway there, the car broke down, and we spent three hours at a petrol station eating crisps.

When we finally arrived, it was raining. Dad put up the tent in the rain, but he forgot one important part. In the middle of the night, while we were sleeping, the tent fell down on top of us!

The next morning, my little brother fell into a rock pool, and I got stung by a jellyfish. Mum said, at least it can't get any worse.

Then, on the last day, the sun came out. We went to the beach with some fish and chips. I was just starting to relax when a huge seagull flew down and stole Dad's lunch.

It was a disaster, but it's still our favourite holiday story.`,
    questions: [
      { q: "Where did they drive to?", options: ["A hotel in the city", "*A campsite by the sea", "Their grandparents' house"] },
      { q: "Where did they spend three hours?", options: ["*At a petrol station", "On the beach", "In a café"] },
      { q: "What were they eating there?", options: ["Sandwiches", "*Crisps", "Ice cream"] },
      { q: "What was the weather like when they arrived?", options: ["Sunny", "*Rainy", "Snowy"] },
      { q: "What did Dad forget?", options: ["The food", "*One important part of the tent", "The car keys"] },
      { q: "What happened in the middle of the night?", options: ["*The tent fell down on top of them", "A dog came into the tent", "It started to snow"] },
      { q: "What happened to Emily's brother?", options: ["He got lost", "*He fell into a rock pool", "He broke his arm"] },
      { q: "What stung Emily?", options: ["A bee", "*A jellyfish", "A fish"] },
      { q: "What did the seagull steal?", options: ["*Dad's lunch", "Emily's hat", "Mum's bag"] },
      { q: "How does Emily feel about the holiday now?", options: ["She is still angry", "*It's their favourite holiday story", "She never wants to go camping again"] }
    ],
    finish: [
      "Halfway there, the car broke down, and | we spent three hours at a petrol station eating crisps.",
      "Dad put up the tent in the rain, but | he forgot one important part.",
      "The next morning, my little brother fell into a rock pool, and | I got stung by a jellyfish.",
      "Then, on the last day, | the sun came out.",
      "It was a disaster, but | it's still our favourite holiday story."
    ]
  },

  {
    id: "holiday-from-hell-b1",
    title: "A Holiday from Hell",
    level: "B1",
    topic: "Holidays",
    grammar: ["Past Simple", "Past Continuous", "Past Perfect"],
    intro: "Emily tells the story of the worst, and funniest, holiday of her life.",
    text: `Hi, I'm Emily. My parents had promised us a relaxing week by the sea. What we got was the holiday from hell, and I've never laughed so much in my life.

It started badly. We had only been on the motorway for an hour when the car broke down. By the time a mechanic arrived, we had eaten every snack in the car.

When we finally reached the campsite, it was pouring with rain. Dad insisted he didn't need the instructions to put up the tent. At about two in the morning, while we were all fast asleep, the whole thing collapsed on top of us.

The next morning, we tried to cheer ourselves up with a boat trip. Unfortunately, the sea was so rough that half the passengers were sick, including Dad, who had spent breakfast telling us he'd never been seasick in his life.

Things didn't improve. My brother slipped into a rock pool, I was stung by a jellyfish, and Mum discovered she had left her phone charger at home.

On the final day, the sun finally appeared. We were sitting on the beach with fish and chips, feeling peaceful at last, when an enormous seagull dived down and snatched Dad's lunch right out of his hands.

Nothing went to plan, but it's the holiday we talk about most.`,
    questions: [
      { q: "What had Emily's parents promised?", options: ["*A relaxing week by the sea", "A trip abroad", "A week in a hotel"] },
      { q: "When did the car break down?", options: ["*After an hour on the motorway", "At the campsite", "On the way home"] },
      { q: "What had they done by the time the mechanic arrived?", options: ["Walked to a town", "*Eaten every snack in the car", "Fallen asleep"] },
      { q: "What was the weather like at the campsite?", options: ["*It was pouring with rain", "It was very hot", "It was windy but dry"] },
      { q: "What did Dad insist?", options: ["*He didn't need the instructions", "He wanted to sleep in the car", "They should go home"] },
      { q: "When did the tent collapse?", options: ["At midnight", "*At about two in the morning", "At breakfast time"] },
      { q: "What happened to Emily?", options: ["She slipped into a rock pool", "*She was stung by a jellyfish", "She lost her phone"] },
      { q: "What had Mum left at home?", options: ["Her phone", "*Her phone charger", "Her sunglasses"] },
      { q: "What were they doing when the seagull arrived?", options: ["*Sitting on the beach with fish and chips", "Swimming in the sea", "Packing the car"] },
      { q: "How does Emily remember the holiday?", options: ["As the most boring holiday", "*As the holiday they talk about most", "As a holiday she wants to forget"] },
      { q: "What happened on the boat trip?", options: ["*The sea was rough and half the passengers were sick", "They saw dolphins", "The boat broke down"] }
    ],
    finish: [
      "We had only been on the motorway for an hour | when the car broke down.",
      "By the time a mechanic arrived, | we had eaten every snack in the car.",
      "When we finally reached the campsite, | it was pouring with rain.",
      "At about two in the morning, while we were all fast asleep, | the whole thing collapsed on top of us.",
      "Nothing went to plan, but | it's the holiday we talk about most."
    ]
  },

  {
    id: "holiday-from-hell-b2",
    title: "A Holiday from Hell",
    level: "B2",
    topic: "Holidays",
    grammar: ["Past Simple", "Past Continuous", "Past Perfect", "Relative Clauses"],
    intro: "Emily tells the full story of a camping trip where everything that could go wrong did.",
    text: `Hi, I'm Emily. Every family has one holiday that becomes legendary, the one that gets retold at every birthday and Christmas dinner until even the dog seems to know the punchline. In our family, it's the week we spent camping on the Cornish coast two summers ago. My parents had promised us peace, sunshine and "quality family time". What we got instead was a masterclass in everything that can possibly go wrong.

The trouble started before we'd even left the motorway. We'd been driving for about an hour, singing along to my dad's terrible playlist, when a warning light started flashing on the dashboard. Dad, who had been insisting all morning that the car had "never been better", pulled onto the hard shoulder just as steam began pouring out of the bonnet. It took three hours for a mechanic to arrive, by which point my brother and I had eaten every single snack we'd packed for the entire week.

We eventually reached the campsite late in the evening, in the middle of a downpour. My dad refused to look at the instructions for our brand-new tent, claiming that he'd been putting up tents since before we were born. An hour later, soaked and slightly less confident, he finally declared it finished. At around two in the morning, while we were all fast asleep, a gust of wind lifted one corner, a pole snapped, and the whole thing collapsed on top of us. We spent the rest of the night in the car, which smelled strongly of crisps.

The following days were no better. A boat trip, intended to lift our spirits, ended with half the passengers being seasick, my dad included, despite the fact that he'd spent breakfast boasting that he'd never been seasick in his life. My brother slipped into a rock pool while trying to photograph a crab, and I was stung by a jellyfish within about ten minutes of my first swim. To top it all, my mum discovered that she'd left her phone charger at home, which meant she couldn't even complain about the trip on social media.

Then, on the final afternoon, the clouds disappeared. For the first time all week, we sat together on the warm sand with fish and chips, watching the waves. I remember thinking that maybe it had all been worth it. That was precisely the moment an enormous seagull swooped down, snatched the fish straight out of my dad's hand and flew off with it, to applause from a nearby family.

Looking back, it was a disaster from start to finish. But it's also the holiday we laugh about most. Perfect holidays fade from memory. The ones where everything goes wrong become stories you keep forever.`,
    questions: [
      { q: "What happens to the story of the holiday in Emily's family?", options: ["*It gets retold at every birthday and Christmas", "Nobody talks about it", "It was written in a book"] },
      { q: "Where did the family go camping?", options: ["*On the Cornish coast", "In Scotland", "In France"] },
      { q: "What had Dad been insisting all morning?", options: ["*That the car had never been better", "That they would arrive early", "That it wouldn't rain"] },
      { q: "How long did it take for a mechanic to arrive?", options: ["One hour", "*Three hours", "All day"] },
      { q: "What had the children done by the time the mechanic arrived?", options: ["Fallen asleep", "*Eaten every snack packed for the week", "Walked to a café"] },
      { q: "Why did Dad refuse to look at the tent instructions?", options: ["*He claimed he'd been putting up tents for years", "He couldn't read them", "They were in French"] },
      { q: "What made the tent collapse?", options: ["The children", "*A gust of wind lifted a corner and a pole snapped", "A dog"] },
      { q: "Where did they spend the rest of the night?", options: ["In a hotel", "*In the car", "In a neighbour's tent"] },
      { q: "What happened to Dad on the boat trip?", options: ["*He was seasick, despite boasting he'd never been seasick", "He fell in the water", "He caught a fish"] },
      { q: "Why couldn't Mum complain on social media?", options: ["*She'd left her phone charger at home", "There was no signal", "She lost her phone"] },
      { q: "What did the seagull do?", options: ["Stole a sandwich", "*Snatched the fish from Dad's hand", "Took Emily's hat"] },
      { q: "What is Emily's conclusion?", options: ["*Holidays where everything goes wrong become stories you keep forever", "Never go camping", "Always check the car"] }
    ],
    finish: [
      "In our family, it's the week we spent camping on the Cornish coast | two summers ago.",
      "It took three hours for a mechanic to arrive, | by which point my brother and I had eaten every single snack we'd packed for the entire week.",
      "At around two in the morning, while we were all fast asleep, a gust of wind lifted one corner, | a pole snapped, and the whole thing collapsed on top of us.",
      "To top it all, my mum discovered that she'd left her phone charger at home, | which meant she couldn't even complain about the trip on social media.",
      "That was precisely the moment an enormous seagull swooped down, | snatched the fish straight out of my dad's hand and flew off with it",
      "Perfect holidays fade from memory. | The ones where everything goes wrong become stories you keep forever."
    ]
  },

  /* ============================== 3  A YEAR OF FESTIVALS */
  {
    id: "festivals-a1",
    title: "A Year of Festivals",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Ella tells us about her favourite British festivals.",
    text: `Hi, I'm Ella, and I live in England. There are lots of festivals in my country. Here are my favourites.

In February or March, we have Pancake Day. We eat pancakes with lemon and sugar. In some towns, people run in pancake races!

On the thirty-first of October, it's Halloween. Children wear scary costumes and go trick or treating. They get lots of sweets.

On the fifth of November, it's Bonfire Night. We go to a big bonfire in the park, and we watch fireworks. It's cold, so we wear hats and scarves.

Then it's Christmas. We eat turkey and Christmas pudding, and we pull crackers. There is a paper hat and a joke in every cracker.

What festivals do you have in your country?`,
    questions: [
      { q: "Where does Ella live?", options: ["*In England", "In Scotland", "In the USA"] },
      { q: "When is Pancake Day?", options: ["*In February or March", "In October", "In December"] },
      { q: "What does Ella eat on her pancakes?", options: ["Chocolate", "*Lemon and sugar", "Jam"] },
      { q: "What do people do in some towns?", options: ["*They run in pancake races", "They sing songs", "They dance in the street"] },
      { q: "When is Halloween?", options: ["*On the thirty-first of October", "On the fifth of November", "In March"] },
      { q: "What do children get at Halloween?", options: ["Presents", "*Sweets", "Money"] },
      { q: "When is Bonfire Night?", options: ["On the thirty-first of October", "*On the fifth of November", "On Christmas Day"] },
      { q: "What do they watch on Bonfire Night?", options: ["A film", "*Fireworks", "A football match"] },
      { q: "Why do they wear hats and scarves?", options: ["*It's cold", "They are costumes", "It's raining"] },
      { q: "What is in every cracker?", options: ["Sweets", "*A paper hat and a joke", "A small toy and money"] }
    ],
    finish: [
      "We eat pancakes | with lemon and sugar.",
      "Children wear scary costumes | and go trick or treating.",
      "We go to a big bonfire in the park, and | we watch fireworks.",
      "It's cold, so | we wear hats and scarves.",
      "There is a paper hat and a joke | in every cracker."
    ]
  },

  {
    id: "festivals-a2",
    title: "A Year of Festivals",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Countability"],
    intro: "From pancake races to fireworks: Ella's year in England.",
    text: `Hi, I'm Ella, and I live in a small town in England. Our year is full of festivals.

It starts with Pancake Day, in February or March. Everyone makes pancakes, and in some towns people run races with a frying pan and a pancake in their hands!

In October, there's Halloween. Children dress up as witches and monsters and knock on doors for sweets. My little brother always eats too many.

My favourite festival is Bonfire Night, on the fifth of November. Hundreds of years ago, a man called Guy Fawkes tried to blow up Parliament in London. He didn't succeed, and now we remember it with bonfires and fireworks.

Finally, there's Christmas. On Christmas Day we eat a big lunch, and the next day is Boxing Day, which is also a holiday.

Which festival in your country do you like best?`,
    questions: [
      { q: "Where does Ella live?", options: ["*In a small town in England", "In London", "In Scotland"] },
      { q: "When is Pancake Day?", options: ["*In February or March", "In October", "In November"] },
      { q: "What do runners hold in pancake races?", options: ["*A frying pan and a pancake", "A plate of food", "A flag"] },
      { q: "What do children dress up as at Halloween?", options: ["*Witches and monsters", "Kings and queens", "Farm animals"] },
      { q: "What does Ella's brother always do at Halloween?", options: ["He stays at home", "*He eats too many sweets", "He makes pancakes"] },
      { q: "What is Ella's favourite festival?", options: ["Halloween", "Christmas", "*Bonfire Night"] },
      { q: "What did Guy Fawkes try to do?", options: ["*Blow up Parliament", "Build a bonfire", "Become king"] },
      { q: "Did Guy Fawkes succeed?", options: ["Yes, he did", "*No, he didn't", "The talk doesn't say"] },
      { q: "How do people remember it now?", options: ["*With bonfires and fireworks", "With a big lunch", "With pancakes"] },
      { q: "What is Boxing Day?", options: ["*The day after Christmas, and a holiday", "A sports competition", "The first day of school"] }
    ],
    finish: [
      "It starts with Pancake Day, | in February or March.",
      "Children dress up as witches and monsters | and knock on doors for sweets.",
      "My little brother | always eats too many.",
      "Hundreds of years ago, a man called Guy Fawkes | tried to blow up Parliament in London.",
      "He didn't succeed, and now | we remember it with bonfires and fireworks."
    ]
  },

  {
    id: "festivals-b1",
    title: "A Year of Festivals",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Ella explains the stories behind Pancake Day, Bonfire Night and Boxing Day.",
    text: `Hi, I'm Ella. I live in England, and I think the British calendar is a lot more exciting than people expect.

The first big event of the year for me is Pancake Day. It happens on a Tuesday in February or March, just before a period called Lent. Traditionally, people used up their eggs and milk before Lent, which is why we make pancakes. Some towns even hold pancake races, where runners have to flip a pancake in a frying pan as they run.

My favourite, though, is Bonfire Night on the fifth of November. More than four hundred years ago, a group of men, including Guy Fawkes, planned to blow up the Houses of Parliament. The plot failed, and British people have celebrated with bonfires and fireworks ever since.

Christmas is the biggest celebration of all. Families pull crackers, wear silly paper hats and eat far too much. The next day, Boxing Day, is a holiday too, and lots of people go for long walks to recover.

In spring and summer, there are smaller but stranger traditions too. In some villages, people dance around a maypole on the first of May, and in Gloucestershire, competitors chase a huge, round cheese down a steep hill, often falling over spectacularly on the way.

Festivals tell you a lot about a country's history. What do your festivals say about yours?`,
    questions: [
      { q: "What does Ella think about the British calendar?", options: ["*It's more exciting than people expect", "It's boring", "It has too many holidays"] },
      { q: "On which day of the week is Pancake Day?", options: ["Monday", "*Tuesday", "Sunday"] },
      { q: "What comes just after Pancake Day?", options: ["Christmas", "*A period called Lent", "Bonfire Night"] },
      { q: "Why do people make pancakes on that day?", options: ["*People traditionally used up their eggs and milk", "Pancakes are cheap", "A king liked pancakes"] },
      { q: "What do runners do in pancake races?", options: ["They eat pancakes", "*They flip a pancake in a frying pan as they run", "They carry a plate of pancakes"] },
      { q: "Which festival does Ella like best?", options: ["Halloween", "*Bonfire Night", "Christmas"] },
      { q: "What did Guy Fawkes and his group plan to do?", options: ["*Blow up the Houses of Parliament", "Steal the king's money", "Start a new festival"] },
      { q: "When did this happen?", options: ["*More than four hundred years ago", "About one hundred years ago", "Fifty years ago"] },
      { q: "What do families do at Christmas?", options: ["*Pull crackers and wear paper hats", "Run races", "Light bonfires"] },
      { q: "Why do people go for long walks on Boxing Day?", options: ["*To recover from eating too much", "To watch fireworks", "To go shopping"] },
      { q: "What does Ella say festivals tell you about?", options: ["The weather", "*A country's history", "Food"] },
      { q: "What do people do in some villages on the first of May?", options: ["*Dance around a maypole", "Light bonfires", "Eat pancakes"] },
      { q: "What do competitors chase down a hill in Gloucestershire?", options: ["A ball", "*A huge, round cheese", "A pancake"] }
    ],
    finish: [
      "It happens on a Tuesday in February or March, | just before a period called Lent.",
      "Some towns even hold pancake races, where runners have to flip a pancake | in a frying pan as they run.",
      "The plot failed, and British people have celebrated | with bonfires and fireworks ever since.",
      "Christmas is | the biggest celebration of all.",
      "Festivals tell you a lot | about a country's history."
    ]
  },

  {
    id: "festivals-b2",
    title: "A Year of Festivals",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Past Simple", "Passive", "Relative Clauses"],
    intro: "Ella takes us through Britain's calendar of festivals and explains the history behind them.",
    text: `Hi, I'm Ella, and I live in a market town in the south of England. People sometimes say that British culture is a bit grey and reserved, but if you spend a full year here, you'll discover a calendar packed with traditions, some of them deeply meaningful, others gloriously bizarre.

The year begins, of course, with New Year's Eve. In Scotland, it's called Hogmanay and it's arguably a bigger celebration than Christmas, with street parties, fireworks and a custom called "first-footing", where the first person to cross your threshold after midnight is supposed to bring luck, ideally a tall, dark stranger carrying coal or something to eat.

In February or March comes Shrove Tuesday, better known as Pancake Day. It falls just before Lent, the forty days leading up to Easter when many Christians traditionally gave up rich foods. Pancakes were a way of using up the eggs, milk and butter before the fast began. Some towns hold pancake races, in which runners sprint down the high street while tossing a pancake in a frying pan. One famous race in a small town in Buckinghamshire has reportedly been run for centuries.

Spring and summer bring the more eccentric traditions. On May Day, children in some villages dance around a maypole, weaving coloured ribbons into patterns. In Gloucestershire, competitors throw themselves down an extremely steep hill in pursuit of a large round cheese. The winner keeps the cheese, and quite a few participants end up being treated for minor injuries. Organisers have occasionally tried to cancel the event for safety reasons, but people tend to turn up and run it anyway.

My personal favourite is Bonfire Night, on the fifth of November. In sixteen oh five, a group of Catholic conspirators, including a man called Guy Fawkes, planned to blow up the Houses of Parliament with barrels of gunpowder hidden in a cellar beneath it. The plot was discovered at the last moment, Fawkes was arrested, and Londoners lit bonfires to celebrate the king's survival. More than four hundred years later, we're still doing it, with fireworks, toffee apples and, in some places, a homemade figure of Guy Fawkes burned on top of the bonfire. It's a strange thing to celebrate when you stop and think about it.

The year ends with Christmas, the biggest festival of all, complete with crackers that bang when you pull them, paper crowns, roast turkey and an afternoon speech by the monarch on television. And then there's Boxing Day, the day after, which many people spend on long, chilly walks, or in front of football matches.

What I've come to realise is that each of these festivals is a small window into history, revealing what people feared, celebrated and believed. So, what would a year of festivals in your country say about you?`,
    questions: [
      { q: "How do some people describe British culture?", options: ["*A bit grey and reserved", "Loud and colourful", "Very new"] },
      { q: "What is New Year's Eve called in Scotland?", options: ["*Hogmanay", "Bonfire Night", "Shrove Tuesday"] },
      { q: "What is \"first-footing\"?", options: ["*The first person to cross your threshold after midnight is supposed to bring luck", "A dance", "A race"] },
      { q: "What is Lent?", options: ["*The forty days before Easter when many Christians gave up rich foods", "A Christmas tradition", "A summer festival"] },
      { q: "Why were pancakes made before Lent?", options: ["*To use up eggs, milk and butter before the fast", "Because they were cheap", "For a competition"] },
      { q: "What do runners do in pancake races?", options: ["*Sprint while tossing a pancake in a frying pan", "Eat as many pancakes as possible", "Make the biggest pancake"] },
      { q: "What do children do around a maypole?", options: ["*Dance, weaving coloured ribbons into patterns", "Sing carols", "Light candles"] },
      { q: "What happens to many participants in the cheese race?", options: ["*They're treated for minor injuries", "They win prizes", "They eat the cheese"] },
      { q: "What did the conspirators plan in sixteen oh five?", options: ["*To blow up the Houses of Parliament", "To steal the crown", "To start a festival"] },
      { q: "Why did Londoners light bonfires?", options: ["*To celebrate the king's survival", "To keep warm", "To burn the cellar"] },
      { q: "What happens on Christmas afternoon on television?", options: ["*A speech by the monarch", "A football match", "A film about Guy Fawkes"] },
      { q: "What has Ella come to realise?", options: ["*Each festival is a small window into history", "Festivals are too expensive", "Christmas is the only important one"] }
    ],
    finish: [
      "People sometimes say that British culture is a bit grey and reserved, but | if you spend a full year here, you'll discover a calendar packed with traditions",
      "It falls just before Lent, | the forty days leading up to Easter when many Christians traditionally gave up rich foods.",
      "The winner keeps the cheese, and | quite a few participants end up being treated for minor injuries.",
      "The plot was discovered at the last moment, Fawkes was arrested, and | Londoners lit bonfires to celebrate the king's survival.",
      "It's a strange thing to celebrate | when you stop and think about it.",
      "So, what would a year of festivals | in your country say about you?"
    ]
  },

  /* ============================== 4  ALTERNATIVE ENERGY */
  {
    id: "alternative-energy-a1",
    title: "Alternative Energy",
    level: "A1",
    topic: "The environment",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Ben tells us about clean energy.",
    text: `Hi, I'm Ben. We need energy for lights, phones, computers and cars. A lot of our energy comes from coal, oil and gas. But they make the air dirty, and they make the planet warmer.

There are cleaner ways to make energy. The sun gives us solar energy. We have solar panels on our roof. They make electricity for our house.

The wind gives us wind energy. Big wind turbines turn in the wind. Near my town, there are twenty wind turbines on a hill.

Water gives us energy too. Rivers and the sea can turn machines and make electricity.

Clean energy is good for the planet. And the sun and the wind are free!`,
    questions: [
      { q: "What do we need energy for?", options: ["*Lights, phones, computers and cars", "Only for cars", "Only for lights"] },
      { q: "Where does a lot of our energy come from?", options: ["*Coal, oil and gas", "The sun", "Water"] },
      { q: "What do coal, oil and gas do?", options: ["*Make the air dirty and the planet warmer", "Make the air clean", "Nothing"] },
      { q: "What does the sun give us?", options: ["Wind energy", "*Solar energy", "Water energy"] },
      { q: "Where are Ben's solar panels?", options: ["In the garden", "*On the roof", "At school"] },
      { q: "What do the solar panels make?", options: ["Heat", "*Electricity", "Water"] },
      { q: "What turns in the wind?", options: ["*Wind turbines", "Solar panels", "Rivers"] },
      { q: "How many wind turbines are near Ben's town?", options: ["Two", "*Twenty", "Two hundred"] },
      { q: "What else gives us energy?", options: ["*Water", "Sand", "Trees"] },
      { q: "What does Ben say about the sun and the wind?", options: ["They're expensive", "*They're free", "They're dangerous"] }
    ],
    finish: [
      "A lot of our energy comes | from coal, oil and gas.",
      "We have solar panels on our roof. | They make electricity for our house.",
      "Near my town, there are twenty wind turbines | on a hill.",
      "Rivers and the sea can turn machines | and make electricity.",
      "Clean energy is good for the planet. | And the sun and the wind are free!"
    ]
  },

  {
    id: "alternative-energy-a2",
    title: "Alternative Energy",
    level: "A2",
    topic: "The environment",
    grammar: ["Comparatives & Superlatives", "Present Perfect", "Passive"],
    intro: "Ben compares fossil fuels with energy from the sun, wind, water and the Earth.",
    text: `Hi, I'm Ben. For more than two hundred years, most of the world's energy has come from fossil fuels: coal, oil and gas. They're called fossil fuels because they were made from plants and animals that lived millions of years ago. The problem is that when we burn them, they produce carbon dioxide, which warms the planet. They will also run out one day.

That's why we need renewable energy, energy that doesn't run out.

Solar panels turn sunlight into electricity. They're much cheaper than they were a few years ago, and you can put them on almost any roof. Wind turbines use the wind, and the biggest ones are now built out at sea, where the wind is stronger. Hydroelectric power stations use moving water from rivers and dams. And in Iceland, people use geothermal energy, heat from deep inside the Earth, to warm their homes.

Renewable energy isn't perfect. The sun doesn't shine at night, and the wind doesn't always blow. But scientists are developing better batteries to store energy for later. I think the future is bright, and probably windy too!`,
    questions: [
      { q: "Where has most of the world's energy come from for more than two hundred years?", options: ["*Fossil fuels", "The sun", "Wind"] },
      { q: "Why are they called fossil fuels?", options: ["*They were made from plants and animals that lived millions of years ago", "They're very old machines", "They're found in museums"] },
      { q: "What do fossil fuels produce when we burn them?", options: ["Oxygen", "*Carbon dioxide", "Water"] },
      { q: "What is renewable energy?", options: ["*Energy that doesn't run out", "Very cheap energy", "Energy from coal"] },
      { q: "What do solar panels do?", options: ["*Turn sunlight into electricity", "Heat water only", "Make wind"] },
      { q: "What does Ben say about solar panels today?", options: ["They're more expensive", "*They're much cheaper than a few years ago", "Nobody uses them"] },
      { q: "Where are the biggest wind turbines built?", options: ["In cities", "*Out at sea", "In deserts"] },
      { q: "Why are they built there?", options: ["It's cheaper", "*The wind is stronger", "Nobody lives there"] },
      { q: "What is geothermal energy?", options: ["Energy from the sea", "*Heat from deep inside the Earth", "Energy from plants"] },
      { q: "Which country uses it to warm homes?", options: ["Spain", "*Iceland", "Egypt"] },
      { q: "What is a problem with renewable energy?", options: ["*The sun doesn't shine at night, and the wind doesn't always blow", "It's too dirty", "It's too old"] },
      { q: "What are scientists developing?", options: ["*Better batteries", "Bigger cars", "New fossil fuels"] }
    ],
    finish: [
      "They're called fossil fuels because | they were made from plants and animals that lived millions of years ago.",
      "They will also | run out one day.",
      "That's why we need renewable energy, | energy that doesn't run out.",
      "Hydroelectric power stations use | moving water from rivers and dams.",
      "The sun doesn't shine at night, and | the wind doesn't always blow."
    ]
  },

  {
    id: "alternative-energy-b1",
    title: "Alternative Energy",
    level: "B1",
    topic: "The environment",
    grammar: ["Passive", "Present Perfect", "Comparatives & Superlatives"],
    intro: "Ben compares renewable energy sources, their advantages and their challenges.",
    text: `Hi, I'm Ben. Our whole way of life runs on energy, and for the last two centuries, most of it has been supplied by fossil fuels. Burning coal, oil and gas releases carbon dioxide, the main cause of climate change, and their supplies are limited. So the race is on to switch to renewable sources, which won't run out.

Solar power is probably the most familiar. Photovoltaic panels convert sunlight directly into electricity, and their price has dropped dramatically over the last decade. Wind power is another big success story. Offshore wind farms, built out at sea where the wind is stronger and steadier, now supply a significant share of electricity in countries like the UK.

Then there are less obvious options. Hydroelectric dams have been used for over a century. Geothermal energy uses heat from deep underground; in Iceland, almost all homes are heated this way. Engineers are also testing ways to capture the power of tides and waves.

Each source has drawbacks. Solar and wind depend on the weather, dams can flood valleys and affect wildlife, and some people object to turbines spoiling the landscape. The biggest challenge is storage, which is why huge batteries are being built to save energy for calm, dark evenings.

No single solution is perfect. But combining them gives us a realistic route to a cleaner future.`,
    questions: [
      { q: "What has supplied most of our energy for the last two centuries?", options: ["*Fossil fuels", "Solar power", "Wind"] },
      { q: "What does burning fossil fuels release?", options: ["*Carbon dioxide", "Oxygen", "Water"] },
      { q: "What do photovoltaic panels do?", options: ["*Convert sunlight directly into electricity", "Store water", "Make wind"] },
      { q: "What has happened to the price of solar panels?", options: ["*It has dropped dramatically", "It has gone up", "It hasn't changed"] },
      { q: "Where are offshore wind farms built?", options: ["In mountains", "*Out at sea", "In cities"] },
      { q: "How long have hydroelectric dams been used?", options: ["Ten years", "*Over a century", "A thousand years"] },
      { q: "How are almost all homes in Iceland heated?", options: ["With gas", "*With geothermal energy", "With solar panels"] },
      { q: "What are engineers testing?", options: ["*Ways to capture the power of tides and waves", "New coal mines", "Bigger cars"] },
      { q: "What can dams do?", options: ["*Flood valleys and affect wildlife", "Make the air dirty", "Stop the wind"] },
      { q: "What do some people object to?", options: ["*Turbines spoiling the landscape", "Solar panels being cheap", "Batteries"] },
      { q: "What is the biggest challenge?", options: ["Price", "*Storage", "Space"] },
      { q: "What gives us a realistic route to a cleaner future?", options: ["One perfect solution", "*Combining different sources", "Using more coal"] }
    ],
    finish: [
      "Burning coal, oil and gas releases carbon dioxide, the main cause of climate change, and | their supplies are limited.",
      "Photovoltaic panels convert sunlight directly into electricity, and | their price has dropped dramatically over the last decade.",
      "Geothermal energy uses heat from deep underground; | in Iceland, almost all homes are heated this way.",
      "The biggest challenge is storage, | which is why huge batteries are being built to save energy for calm, dark evenings.",
      "No single solution is perfect. | But combining them gives us a realistic route to a cleaner future."
    ]
  },

  {
    id: "alternative-energy-b2",
    title: "Alternative Energy",
    level: "B2",
    topic: "The environment",
    grammar: ["Passive", "Present Perfect", "Comparatives & Superlatives", "Relative Clauses"],
    intro: "Ben weighs up the main renewable technologies and the obstacles to a clean energy system.",
    text: `Hi, I'm Ben. Every time you charge your phone, switch on a light or get on a bus, you're using energy, and for roughly the last two hundred years, most of that energy has been produced by burning fossil fuels. Coal, oil and natural gas powered the industrial revolution and transformed human life. But they come at a cost. Burning them releases carbon dioxide and other greenhouse gases, which are warming the planet, and they pollute the air we breathe. They're also finite. So the question isn't really whether we switch to alternative energy, but how quickly and how well.

Solar power is the fastest-growing source of electricity in the world. Photovoltaic panels convert sunlight directly into electricity, and the cost of producing them has fallen so dramatically, by around ninety percent in about a decade, that solar is now one of the cheapest ways to generate power in many countries. Panels can be installed on everything from rooftops to car parks, and in sunny regions, huge solar farms cover areas the size of small cities.

Wind is the other giant. Modern turbines are enormous, with blades longer than a football pitch is wide, and many are built offshore, where winds are stronger and more reliable. Countries around the North Sea, including the UK, now generate a large proportion of their electricity this way.

There are also quieter contributors. Hydroelectric power, generated by water flowing through dams, has been used for over a century and remains the largest renewable source globally. Geothermal energy taps into heat from beneath the Earth's crust; Iceland, which sits on a volcanic hotspot, heats the vast majority of its homes with it. And engineers are experimenting with tidal barrages and wave machines, which exploit the predictable movement of the sea.

Nevertheless, there are real obstacles. The most obvious is intermittency: solar panels produce nothing at night, and turbines stop when the wind drops. Electricity has to be supplied the moment it's needed, so energy must be stored or balanced across large networks. That's why massive battery systems are being installed alongside wind and solar farms, and why scientists are researching alternatives like green hydrogen. There are environmental and social questions, too. Large dams can displace communities and damage river ecosystems, and mining the metals needed for batteries raises its own concerns.

So, is a world powered entirely by clean energy realistic? Not overnight. But I'd argue that the combination of falling costs, improving storage and growing public support makes it more achievable now than at any point in history. The technology largely exists. What we need is the will to use it.`,
    questions: [
      { q: "What happens every time you charge your phone, according to Ben?", options: ["*You're using energy", "You're wasting money", "You're helping the planet"] },
      { q: "What did fossil fuels power?", options: ["*The industrial revolution", "The first computers", "Space travel"] },
      { q: "What is the real question, according to Ben?", options: ["*How quickly and how well we switch", "Whether we switch", "Who pays"] },
      { q: "Which is the fastest-growing source of electricity in the world?", options: ["Wind", "*Solar power", "Hydroelectric power"] },
      { q: "By how much has the cost of producing solar panels fallen in about a decade?", options: ["Ten percent", "*Around ninety percent", "Fifty percent"] },
      { q: "Where can panels be installed?", options: ["*On everything from rooftops to car parks", "Only on houses", "Only in deserts"] },
      { q: "How long are the blades of modern turbines?", options: ["*Longer than a football pitch is wide", "About one metre", "As tall as a house"] },
      { q: "What is the largest renewable source globally?", options: ["Solar", "Wind", "*Hydroelectric power"] },
      { q: "Why can Iceland use so much geothermal energy?", options: ["*It sits on a volcanic hotspot", "It's very cold", "It has no coal"] },
      { q: "What is intermittency?", options: ["*Solar and wind don't always produce power", "Energy is too expensive", "Batteries break"] },
      { q: "What problems can large dams cause?", options: ["*They can displace communities and damage river ecosystems", "They make noise", "They make air pollution"] },
      { q: "What does Ben say we need now?", options: ["New technology", "*The will to use the technology", "More fossil fuels"] }
    ],
    finish: [
      "So the question isn't really whether we switch to alternative energy, | but how quickly and how well.",
      "Panels can be installed on everything from rooftops to car parks, and | in sunny regions, huge solar farms cover areas the size of small cities.",
      "Hydroelectric power, generated by water flowing through dams, has been used for over a century and | remains the largest renewable source globally.",
      "The most obvious is intermittency: | solar panels produce nothing at night, and turbines stop when the wind drops.",
      "Large dams can displace communities and damage river ecosystems, and | mining the metals needed for batteries raises its own concerns.",
      "The technology largely exists. | What we need is the will to use it."
    ]
  },

  /* ============================== 5  ANIMAL GROUPS */
  {
    id: "animal-groups-a1",
    title: "Animal Groups",
    level: "A1",
    topic: "Biology",
    grammar: ["Present Simple", "Modal Verbs"],
    intro: "Tom puts animals into groups. Is a bat a bird?",
    text: `Hi, I'm Tom. I love animals, and today in biology we put animals in groups.

Mammals have hair or fur. Their babies drink milk. Dogs, cats and people are mammals. A whale is a mammal too!

Birds have feathers and two legs. They lay eggs. Most birds can fly, but a penguin can't. It can swim.

Fish live in water. They have fins, and they can't live on land.

Reptiles have dry skin. Snakes and crocodiles are reptiles.

Frogs are amphibians. They live in water and on land.

My favourite animal is a bat. Is it a bird? No! It's a mammal. Can you guess why?`,
    questions: [
      { q: "Which subject is Tom talking about?", options: ["Maths", "*Biology", "History"] },
      { q: "What do mammals have?", options: ["Feathers", "*Hair or fur", "Fins"] },
      { q: "What do mammal babies drink?", options: ["Water", "*Milk", "Juice"] },
      { q: "Which animal is a mammal?", options: ["*A whale", "A snake", "A frog"] },
      { q: "What do birds have?", options: ["*Feathers and two legs", "Fur and four legs", "Dry skin"] },
      { q: "What can a penguin do?", options: ["Fly", "*Swim", "Run fast"] },
      { q: "Where do fish live?", options: ["*In water", "On land", "In trees"] },
      { q: "What are snakes and crocodiles?", options: ["Mammals", "Amphibians", "*Reptiles"] },
      { q: "Where do frogs live?", options: ["*In water and on land", "Only in water", "Only in trees"] },
      { q: "What is a bat?", options: ["A bird", "*A mammal", "A reptile"] }
    ],
    finish: [
      "Dogs, cats and people | are mammals.",
      "Most birds can fly, | but a penguin can't.",
      "They have fins, and | they can't live on land.",
      "Snakes and crocodiles | are reptiles.",
      "They live in water | and on land."
    ]
  },

  {
    id: "animal-groups-a2",
    title: "Animal Groups",
    level: "A2",
    topic: "Biology",
    grammar: ["Present Simple", "Modal Verbs"],
    intro: "Tom explains how scientists sort animals into groups.",
    text: `Hi, I'm Tom. In biology this week, we learned how scientists put animals into groups. It's like a big puzzle!

First, there are animals with a backbone, called vertebrates. There are five main groups of them.

Mammals have hair or fur, and their babies drink milk. Most mammals live on land, but whales and dolphins live in the sea.

Birds have feathers, wings and beaks, and they lay eggs. Not all birds can fly. Penguins use their wings to swim.

Fish breathe through gills and use fins to swim. Reptiles, like snakes and lizards, have dry skin with scales. Amphibians, like frogs, start their lives in water and later live on land too.

Animals without a backbone are called invertebrates. Insects, spiders and worms are all in this group, and there are millions of them.

My favourite surprise was the bat. It flies, but it isn't a bird. It's a mammal!`,
    questions: [
      { q: "What did Tom learn about in biology?", options: ["*How scientists put animals into groups", "How to look after pets", "Where animals sleep"] },
      { q: "What are animals with a backbone called?", options: ["*Vertebrates", "Invertebrates", "Insects"] },
      { q: "How many main groups of vertebrates are there?", options: ["Three", "*Five", "Seven"] },
      { q: "Which mammals live in the sea?", options: ["*Whales and dolphins", "Bats and mice", "Snakes and lizards"] },
      { q: "What do birds have?", options: ["*Feathers, wings and beaks", "Fur and fins", "Scales and gills"] },
      { q: "What do penguins use their wings for?", options: ["Flying", "*Swimming", "Running"] },
      { q: "How do fish breathe?", options: ["*Through gills", "Through their skin", "With lungs"] },
      { q: "What kind of skin do reptiles have?", options: ["Wet and smooth", "*Dry, with scales", "Soft, with fur"] },
      { q: "Where do amphibians start their lives?", options: ["On land", "*In water", "In trees"] },
      { q: "Which animals are invertebrates?", options: ["Whales and bats", "*Insects, spiders and worms", "Snakes and frogs"] }
    ],
    finish: [
      "First, there are animals with a backbone, | called vertebrates.",
      "Mammals have hair or fur, and | their babies drink milk.",
      "Not all birds can fly. | Penguins use their wings to swim.",
      "Fish breathe through gills | and use fins to swim.",
      "It flies, but | it isn't a bird."
    ]
  },

  {
    id: "animal-groups-b1",
    title: "Animal Groups",
    level: "B1",
    topic: "Biology",
    grammar: ["Present Simple", "Modal Verbs"],
    intro: "Why isn't a whale a fish? Tom explains animal classification.",
    text: `Hi, I'm Tom. If you've ever wondered why a whale isn't a fish, the answer is classification. It's how scientists sort living things into groups, and we've just studied it in biology.

The first big question is whether an animal has a backbone. Animals with one are vertebrates, and they're divided into five groups. Mammals are warm-blooded, have hair or fur, and feed their babies milk. Birds are warm-blooded too, but they have feathers and lay eggs with hard shells. Fish live in water, breathe through gills and are usually covered in scales. Reptiles, such as snakes and tortoises, have dry, scaly skin. Amphibians, such as frogs and newts, usually begin life in water and later move onto land.

Animals without a backbone are invertebrates, and they make up about ninety-five percent of all animal species. Think of insects, spiders, jellyfish and snails.

Of course, nature doesn't always fit neatly into boxes. The platypus, for example, has fur and feeds its babies milk like other mammals, but it also lays eggs and has a beak like a duck. When scientists first saw one, some thought it was a joke.

So why isn't a whale a fish? It breathes air with lungs, it's warm-blooded and it feeds its young on milk. In other words, it's a mammal that just happens to live in the sea.`,
    questions: [
      { q: "What is classification?", options: ["*How scientists sort living things into groups", "A type of fish", "A biology test"] },
      { q: "What is the first big question?", options: ["*Whether an animal has a backbone", "Where an animal lives", "What an animal eats"] },
      { q: "How many groups of vertebrates are there?", options: ["Three", "*Five", "Ninety-five"] },
      { q: "What do mammals feed their babies?", options: ["Insects", "*Milk", "Seeds"] },
      { q: "What is special about birds' eggs?", options: ["They are soft", "*They have hard shells", "They are laid in water"] },
      { q: "How do fish breathe?", options: ["With lungs", "*Through gills", "Through their skin"] },
      { q: "Which animals are reptiles?", options: ["*Snakes and tortoises", "Frogs and newts", "Whales and dolphins"] },
      { q: "Where do amphibians usually begin life?", options: ["*In water", "On land", "In a nest"] },
      { q: "What part of all animal species are invertebrates?", options: ["*About ninety-five percent", "About half", "About ten percent"] },
      { q: "Which of these is an invertebrate?", options: ["A tortoise", "*A jellyfish", "A penguin"] },
      { q: "Why is a whale a mammal?", options: ["*It breathes air, it's warm-blooded and it feeds its young on milk", "It is very big", "It lives in the sea"] },
      { q: "What is unusual about the platypus?", options: ["*It's a mammal that lays eggs and has a beak", "It's a fish with fur", "It's a bird that can't fly"] },
      { q: "What did some scientists think when they first saw one?", options: ["*That it was a joke", "That it was a new bird", "That it was dangerous"] }
    ],
    finish: [
      "Animals with one are vertebrates, and | they're divided into five groups.",
      "Birds are warm-blooded too, but | they have feathers and lay eggs with hard shells.",
      "Amphibians, such as frogs and newts, usually begin life in water | and later move onto land.",
      "Think of insects, | spiders, jellyfish and snails.",
      "In other words, it's a mammal | that just happens to live in the sea."
    ]
  },

  {
    id: "animal-groups-b2",
    title: "Animal Groups",
    level: "B2",
    topic: "Biology",
    grammar: ["Present Simple", "Passive", "Relative Clauses", "Present Perfect"],
    intro: "Tom explains how scientists classify animals, and why some creatures break the rules.",
    text: `Hi, I'm Tom. If I asked you to sort a whale, a shark, a bat and a penguin into groups, you might start with the obvious features. Two swim, one flies and one does a bit of both. But biologists would group them very differently, and understanding why is the key to how we classify life on Earth.

Classification is essentially a system for organising the enormous variety of living things. Scientists estimate that there are millions of animal species, many still undiscovered, so without a shared system, it would be impossible to compare or study them. The modern approach was largely developed in the eighteenth century by a Swedish botanist, Carl Linnaeus, who gave every species a two-part Latin name. Humans, for example, are Homo sapiens. That might sound old-fashioned, but it means a scientist in Japan and one in Brazil can be certain they're talking about exactly the same animal.

The first major division is between animals with a backbone, called vertebrates, and those without, called invertebrates. Surprisingly, vertebrates make up only a small fraction of all known animal species. The vast majority are invertebrates: insects, spiders, worms, molluscs like snails and octopuses, and countless sea creatures. Beetles alone account for a huge number of species.

Vertebrates are traditionally divided into five groups. Mammals are warm-blooded, have hair or fur and feed their young on milk. Birds are also warm-blooded, but they're covered in feathers and lay hard-shelled eggs. Fish live in water, breathe through gills and usually have scales. Reptiles, such as lizards, snakes and crocodiles, have dry, scaly skin and generally lay eggs on land. Amphibians, such as frogs and salamanders, usually start life in water before developing lungs and moving onto land.

So, back to my four animals. The whale and the bat are both mammals: they breathe air, are warm-blooded and feed their babies milk, even though one lives in the ocean and the other flies. The penguin is a bird that has swapped flying for swimming, and the shark is a fish.

Of course, nature loves to break the rules. The platypus has fur and produces milk, yet lays eggs and has a bill like a duck. When the first specimen was sent to Britain in the late seventeen hundreds, some scientists suspected it was a fake made by sewing parts of different animals together. More recently, DNA analysis has transformed classification, revealing that birds are in fact the living descendants of dinosaurs, and that some animals that look alike aren't closely related at all.

That's what I love about biology. Every time we think we've organised nature neatly, it finds a way to surprise us.`,
    questions: [
      { q: "How might you sort a whale, a shark, a bat and a penguin at first?", options: ["*By obvious features, like swimming and flying", "By colour", "By size"] },
      { q: "Why do we need a shared classification system?", options: ["*To compare and study millions of species", "To sell animals", "To name pets"] },
      { q: "Who developed the modern approach?", options: ["*Carl Linnaeus, a Swedish botanist", "Charles Darwin", "A Japanese scientist"] },
      { q: "What did Linnaeus give every species?", options: ["*A two-part Latin name", "A number", "A colour"] },
      { q: "What are invertebrates?", options: ["*Animals without a backbone", "Animals with fur", "Animals that live in water"] },
      { q: "What do vertebrates make up?", options: ["*Only a small fraction of all known animal species", "Most animal species", "Exactly half"] },
      { q: "Which group has hard-shelled eggs and feathers?", options: ["Reptiles", "*Birds", "Amphibians"] },
      { q: "How do amphibians usually start life?", options: ["*In water", "On land", "In trees"] },
      { q: "Why are whales and bats both mammals?", options: ["*They breathe air, are warm-blooded and feed their babies milk", "They both live in caves", "They both have scales"] },
      { q: "What did some scientists suspect about the first platypus specimen?", options: ["*That it was a fake made from different animals", "That it was dangerous", "That it was a new bird"] },
      { q: "What has DNA analysis revealed about birds?", options: ["*They're the living descendants of dinosaurs", "They're related to fish", "They're mammals"] },
      { q: "What does Tom love about biology?", options: ["*Nature always finds a way to surprise us", "It's easy", "It has clear rules"] }
    ],
    finish: [
      "Two swim, one flies | and one does a bit of both.",
      "That might sound old-fashioned, but it means a scientist in Japan and one in Brazil | can be certain they're talking about exactly the same animal.",
      "Surprisingly, vertebrates make up | only a small fraction of all known animal species.",
      "The penguin is a bird that has swapped flying for swimming, | and the shark is a fish.",
      "When the first specimen was sent to Britain in the late seventeen hundreds, | some scientists suspected it was a fake made by sewing parts of different animals together.",
      "Every time we think we've organised nature neatly, | it finds a way to surprise us."
    ]
  },

  /* ============================== 6  BRITISH WEATHER */
  {
    id: "weather-a1",
    title: "British Weather",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Present Simple"],
    intro: "Hannah from Wales talks about the weather. It changes a lot!",
    text: `Hello! I'm Hannah, and I live in Wales. In Britain, we talk about the weather all the time!

The weather here changes a lot. In the morning, it's sunny. In the afternoon, it rains. Then it's windy!

In summer, it's warm, but it isn't very hot. In winter, it's cold, but it doesn't often snow.

Wales is a rainy place. I always have an umbrella in my bag.

When it rains, I read books, or I watch films with my brother. When it's sunny, we go to the beach.

What's the weather like in your country today?`,
    questions: [
      { q: "Where does Hannah live?", options: ["*In Wales", "In London", "In Scotland"] },
      { q: "What do British people talk about all the time?", options: ["Food", "*The weather", "Football"] },
      { q: "What is the weather like in the morning?", options: ["*Sunny", "Rainy", "Snowy"] },
      { q: "What happens in the afternoon?", options: ["*It rains", "It snows", "It's very hot"] },
      { q: "What is summer like?", options: ["*Warm, but not very hot", "Very hot", "Cold"] },
      { q: "Does it often snow in winter?", options: ["Yes, it does", "*No, it doesn't", "It snows every day"] },
      { q: "What is always in Hannah's bag?", options: ["*An umbrella", "A book", "A hat"] },
      { q: "What does she do when it rains?", options: ["*She reads books or watches films", "She goes to the beach", "She plays football"] },
      { q: "Who does she watch films with?", options: ["Her sister", "*Her brother", "Her mum"] },
      { q: "Where do they go when it's sunny?", options: ["To the park", "*To the beach", "To the mountains"] }
    ],
    finish: [
      "In Britain, we talk about the weather | all the time!",
      "In the afternoon, | it rains.",
      "In summer, it's warm, but | it isn't very hot.",
      "I always have an umbrella | in my bag.",
      "When it's sunny, | we go to the beach."
    ]
  },

  {
    id: "weather-a2",
    title: "British Weather",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Present Simple"],
    intro: "Why do British people always talk about the weather? Hannah explains.",
    text: `Hello, I'm Hannah, and I live by the sea in Wales. If you want to start a conversation in Britain, talk about the weather. Everybody does it!

That's because our weather changes so quickly. You can have sunshine, rain and strong wind in the same afternoon. My mum says you should always carry sunglasses and an umbrella.

Britain doesn't usually have very hot summers or very cold winters. Snow is quite rare in many places, so when it does snow, schools sometimes close and everyone goes outside to build snowmen.

It rains more in the west, where I live, than in the east. That's because the rain clouds come from the Atlantic Ocean.

Some people say the weather is the worst thing about Britain. I don't agree. The rain makes everything green, and when the sun comes out, the beaches here are beautiful.`,
    questions: [
      { q: "Where does Hannah live?", options: ["*By the sea in Wales", "In a city in England", "In the mountains in Scotland"] },
      { q: "What is a good way to start a conversation in Britain?", options: ["*Talk about the weather", "Talk about food", "Ask about school"] },
      { q: "Why do British people talk about the weather?", options: ["*It changes so quickly", "It's always sunny", "It never rains"] },
      { q: "What should you always carry, according to her mum?", options: ["*Sunglasses and an umbrella", "A coat and a hat", "A map"] },
      { q: "What are British summers usually like?", options: ["Very hot", "*Not very hot", "Very cold"] },
      { q: "What sometimes happens when it snows?", options: ["*Schools close", "Shops close", "Trains go faster"] },
      { q: "Where does it rain more?", options: ["In the east", "*In the west", "In the south"] },
      { q: "Where do the rain clouds come from?", options: ["*The Atlantic Ocean", "The mountains", "The cities"] },
      { q: "Does Hannah think the weather is the worst thing about Britain?", options: ["Yes, she does", "*No, she doesn't", "She isn't sure"] },
      { q: "What does the rain do?", options: ["*It makes everything green", "It makes the beaches dirty", "It makes people sad"] }
    ],
    finish: [
      "You can have sunshine, rain and strong wind | in the same afternoon.",
      "Britain doesn't usually have | very hot summers or very cold winters.",
      "It rains more in the west, where I live, | than in the east.",
      "That's because the rain clouds come | from the Atlantic Ocean.",
      "The rain makes | everything green"
    ]
  },

  {
    id: "weather-b1",
    title: "British Weather",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Hannah explains what the ocean has to do with British weather.",
    text: `Hi, I'm Hannah. I live on the coast in Wales, and like most British people, I spend a ridiculous amount of time talking about the weather.

There's a good reason for it, though. Britain is an island, and the weather is shaped by the Atlantic Ocean. Warm, wet air blows in from the west, which is why places like Wales and western Scotland get far more rain than the east of England. It also means the weather can change several times in a single day, so forecasts are never quite certain.

The ocean has another effect. A warm current keeps our winters milder than in many places this far north. Snow does fall, especially in the hills, but in lots of towns a heavy snowfall is rare enough to close schools.

Summers are usually mild rather than hot, although heatwaves have become more common in recent years.

British weather also has its own vocabulary. People complain about "drizzle", a light, annoying rain that doesn't seem to fall so much as hang in the air, and on cold, grey days they'll tell you it's "a bit nippy". Saying it's "freezing" when it's five degrees is perfectly normal.

So when British people say, lovely day, isn't it? they aren't really talking about the weather. It's simply the easiest way to start a friendly conversation.`,
    questions: [
      { q: "What does Hannah spend a lot of time doing?", options: ["*Talking about the weather", "Swimming in the sea", "Reading forecasts"] },
      { q: "What shapes Britain's weather?", options: ["*The Atlantic Ocean", "The mountains", "Big cities"] },
      { q: "Where does the warm, wet air come from?", options: ["*The west", "The east", "The north"] },
      { q: "Which places get far more rain?", options: ["*Wales and western Scotland", "The east of England", "London"] },
      { q: "Why are forecasts never quite certain?", options: ["*The weather can change several times a day", "There aren't enough scientists", "It always rains"] },
      { q: "What keeps British winters milder?", options: ["*A warm ocean current", "Big cities", "Wind from the east"] },
      { q: "Where does snow fall especially?", options: ["By the sea", "*In the hills", "In London"] },
      { q: "What can a heavy snowfall do in lots of towns?", options: ["*Close schools", "Stop all trains for a month", "Cause floods"] },
      { q: "What has become more common in recent years?", options: ["Snow", "*Heatwaves", "Summer storms"] },
      { q: "What are British summers usually like?", options: ["*Mild rather than hot", "Very hot", "Cold and wet"] },
      { q: "Why do British people say \"lovely day, isn't it?\"", options: ["*To start a friendly conversation", "To give a weather forecast", "To complain"] },
      { q: "What is \"drizzle\"?", options: ["Heavy rain", "*A light, annoying rain", "Snow"] },
      { q: "What might British people say on a cold, grey day?", options: ["*It's a bit nippy", "It's boiling", "It's lovely"] }
    ],
    finish: [
      "Britain is an island, and the weather | is shaped by the Atlantic Ocean.",
      "It also means the weather can change several times in a single day, | so forecasts are never quite certain.",
      "Snow does fall, | especially in the hills",
      "Summers are usually mild rather than hot, | although heatwaves have become more common in recent years.",
      "It's simply the easiest way | to start a friendly conversation."
    ]
  },

  {
    id: "weather-b2",
    title: "British Weather",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Present Perfect", "Comparatives & Superlatives", "Passive"],
    intro: "Hannah explains why the British talk about the weather so much, and what's changing.",
    text: `Hi, I'm Hannah, and I live in a small town on the west coast of Wales. If you've ever spent time with British people, you'll have noticed that we talk about the weather constantly. We discuss it with neighbours, shop assistants, bus drivers and complete strangers at bus stops. Visitors sometimes find this baffling, even a little boring, so I'd like to explain why it happens, and why it's actually rather clever.

First, there's a genuine reason for our obsession: British weather is extraordinarily changeable. Britain sits on the edge of the Atlantic Ocean, in the path of a stream of weather systems moving in from the west. Warm, moist air from the ocean regularly collides with colder air from the north, producing rain, wind and rapid changes. It's entirely possible to experience bright sunshine, a sudden downpour and a hailstorm within a single afternoon. As a result, forecasts are less reliable than in more stable climates, and people learn to carry an umbrella and sunglasses at the same time.

Geography also explains the regional differences. Because rain-bearing clouds arrive from the west, they drop much of their moisture on the hills and mountains of Wales, the Lake District and western Scotland. Some of these areas receive several times more rain than parts of eastern England, which are surprisingly dry. My town has a reputation for drizzle, a fine, persistent rain that doesn't so much fall as float.

Meanwhile, the ocean also keeps Britain milder than you might expect. A warm current, often linked to the Gulf Stream, carries heat across the Atlantic, so our winters are generally far less harsh than in places at a similar latitude, like parts of Canada. Snow does fall, particularly in the north and on high ground, but in many towns a few centimetres is enough to close schools and cause chaos on the roads, much to the amusement of people from colder countries.

That said, the climate is changing. Heatwaves have become more frequent, and in twenty twenty-two, temperatures in England exceeded forty degrees for the first time on record. Many British homes, designed to keep heat in rather than out, struggled to cope.

But here's the part I find most interesting. Linguists and anthropologists have suggested that weather talk isn't really about the weather at all. It's a social tool. Saying "Lovely day, isn't it?" is a safe, neutral way to start a conversation, show friendliness and acknowledge someone without being intrusive. There's even an unwritten rule that you should agree. Contradicting someone's weather comment can come across as oddly rude.

So, if a British person ever tells you it's "a bit nippy", don't just reply "yes". Join in. You're not discussing meteorology. You're being polite.`,
    questions: [
      { q: "Where does Hannah live?", options: ["*On the west coast of Wales", "In London", "In Scotland"] },
      { q: "How do visitors sometimes find British weather talk?", options: ["*Baffling, even a little boring", "Exciting", "Rude"] },
      { q: "Why is British weather so changeable?", options: ["*Britain sits on the edge of the Atlantic, in the path of weather systems from the west", "It's near the North Pole", "Because of the mountains"] },
      { q: "What can you experience within a single afternoon?", options: ["*Sunshine, a downpour and a hailstorm", "Only rain", "Snow in summer"] },
      { q: "Why do people carry an umbrella and sunglasses at the same time?", options: ["*Forecasts are less reliable", "It's fashionable", "They forget"] },
      { q: "Why do the west of Britain's hills get so much rain?", options: ["*Rain-bearing clouds arrive from the west and drop moisture there", "They're near the sea", "They're very high"] },
      { q: "What is drizzle, according to Hannah?", options: ["*A fine, persistent rain that floats", "Heavy rain", "Hail"] },
      { q: "Why are British winters milder than places like parts of Canada?", options: ["*A warm ocean current carries heat across the Atlantic", "Britain is further south", "There are no mountains"] },
      { q: "What happens in many British towns after a few centimetres of snow?", options: ["*Schools close and roads are chaotic", "Nothing", "People go skiing"] },
      { q: "What happened in twenty twenty-two?", options: ["*Temperatures in England exceeded forty degrees for the first time", "It snowed in July", "There was no rain all year"] },
      { q: "According to linguists, what is weather talk really?", options: ["*A social tool", "A science lesson", "A complaint"] },
      { q: "What can come across as oddly rude?", options: ["*Contradicting someone's weather comment", "Talking about rain", "Asking about the forecast"] }
    ],
    finish: [
      "We discuss it with neighbours, shop assistants, bus drivers | and complete strangers at bus stops.",
      "It's entirely possible to experience bright sunshine, a sudden downpour and a hailstorm | within a single afternoon.",
      "My town has a reputation for drizzle, | a fine, persistent rain that doesn't so much fall as float.",
      "Many British homes, designed to keep heat in rather than out, | struggled to cope.",
      "There's even an unwritten rule | that you should agree.",
      "You're not discussing meteorology. | You're being polite."
    ]
  },

  /* ============================== 7  CHRISTMAS AROUND THE WORLD */
  {
    id: "christmas-world-a1",
    title: "Christmas Around the World",
    level: "A1",
    topic: "Holidays",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Ondra from the Czech Republic and his friend Elín from Iceland talk about Christmas.",
    text: `Hi, I'm Ondra. I'm twelve, and I live in the Czech Republic. I love Christmas!

In my country, the big day is the twenty-fourth of December. In the evening, we eat fish and potato salad. Then a little bell rings, and we open our presents under the tree.

My friend Elín lives in Iceland. In Iceland, there are thirteen funny Christmas visitors called the Yule Lads. Children put a shoe in the window. Good children get sweets in the shoe. Bad children get a potato!

On Christmas Eve, people in Iceland give books. Then they read in bed and eat chocolate. I think that's a great idea.

One day, I want to visit Iceland at Christmas and see the snow and the northern lights.`,
    questions: [
      { q: "Where does Ondra live?", options: ["*In the Czech Republic", "In Iceland", "In England"] },
      { q: "When is the big day in Ondra's country?", options: ["*On the twenty-fourth of December", "On the twenty-fifth of December", "On the first of January"] },
      { q: "What does Ondra's family eat in the evening?", options: ["*Fish and potato salad", "Turkey", "Pizza"] },
      { q: "What happens before they open presents?", options: ["*A little bell rings", "They sing a song", "They go to bed"] },
      { q: "Where does Elín live?", options: ["*In Iceland", "In Norway", "In the Czech Republic"] },
      { q: "How many Yule Lads are there?", options: ["Three", "Ten", "*Thirteen"] },
      { q: "Where do children put a shoe?", options: ["Under the tree", "*In the window", "By the door"] },
      { q: "What do bad children get?", options: ["Nothing", "*A potato", "A book"] },
      { q: "What do people in Iceland give on Christmas Eve?", options: ["*Books", "Shoes", "Fish"] },
      { q: "What does Ondra want to see in Iceland?", options: ["*The snow and the northern lights", "The sea", "A volcano"] }
    ],
    finish: [
      "In the evening, | we eat fish and potato salad.",
      "Then a little bell rings, | and we open our presents under the tree.",
      "Children put a shoe | in the window.",
      "Good children get sweets in the shoe. | Bad children get a potato!",
      "Then they read in bed | and eat chocolate."
    ]
  },

  {
    id: "christmas-world-a2",
    title: "Christmas Around the World",
    level: "A2",
    topic: "Holidays",
    grammar: ["Present Simple", "Present Perfect", "Modal Verbs"],
    intro: "Ondra compares Czech Christmas with his friend Elín's Icelandic one.",
    text: `Hi, I'm Ondra, and I'm from the Czech Republic. My friend Elín is from Iceland. We met on a school exchange last year, and last week we talked about Christmas. Our traditions are very different!

In my country, we celebrate on Christmas Eve, the twenty-fourth of December. Many families buy a live carp a few days before, and it swims in the bath until dinner. Some people don't eat anything all day, because the old story says they'll see a golden pig in the evening. I've never seen it! Our presents come from Baby Jesus, not Father Christmas.

In Iceland, Christmas is longer. For thirteen nights, the Yule Lads visit. They're naughty and have funny names, like Spoon Licker and Door Slammer. There's also a huge Yule Cat. The story says it eats people who don't get new clothes for Christmas!

The most unusual tradition I know is in Japan, where lots of families eat fried chicken from a fast-food restaurant at Christmas. One day, I'd love to see the giant lanterns in the Philippines.`,
    questions: [
      { q: "How did Ondra and Elín meet?", options: ["*On a school exchange", "On holiday", "Online"] },
      { q: "Where does the carp swim before dinner?", options: ["*In the bath", "In a lake", "In the kitchen sink"] },
      { q: "Why don't some people eat all day?", options: ["*To see a golden pig in the evening", "Because they're ill", "To save money"] },
      { q: "Has Ondra seen the golden pig?", options: ["Yes, every year", "*No, never", "Yes, once"] },
      { q: "Who brings presents in the Czech Republic?", options: ["Father Christmas", "*Baby Jesus", "The Yule Lads"] },
      { q: "How many nights do the Yule Lads visit?", options: ["Three", "Seven", "*Thirteen"] },
      { q: "Which is the name of a Yule Lad?", options: ["*Spoon Licker", "Cake Eater", "Snow Maker"] },
      { q: "Who does the Yule Cat eat, according to the story?", options: ["*People who don't get new clothes", "Naughty children", "People who eat fish"] },
      { q: "What do lots of families in Japan eat at Christmas?", options: ["Fish", "*Fried chicken", "Turkey"] },
      { q: "What would Ondra love to see in the Philippines?", options: ["*Giant lanterns", "Big Christmas trees", "Snow"] }
    ],
    finish: [
      "We met on a school exchange last year, | and last week we talked about Christmas.",
      "Many families buy a live carp a few days before, | and it swims in the bath until dinner.",
      "I've never seen it! | Our presents come from Baby Jesus, not Father Christmas.",
      "The story says it eats people | who don't get new clothes for Christmas!",
      "One day, I'd love to see | the giant lanterns in the Philippines."
    ]
  },

  {
    id: "christmas-world-b1",
    title: "Christmas Around the World",
    level: "B1",
    topic: "Holidays",
    grammar: ["Present Simple", "Relative Clauses", "Conditionals"],
    intro: "Ondra and his Icelandic friend Elín swap Christmas traditions, from carp in the bath to the Yule Cat.",
    text: `Hi, I'm Ondra, and I live in a small town in the Czech Republic. Last year, I met Elín, a girl from Iceland, on a school exchange, and we still video call every week. In December, we compared our Christmas traditions, and we both ended up laughing.

In my family, the most important day is Christmas Eve. A few days before, Dad buys a live carp, which swims in our bath until it's time to cook it. During the day, some people don't eat at all, hoping to see a golden pig on the wall in the evening. After dinner, my sister and I wait in another room until we hear a little bell. That means Baby Jesus has brought the presents.

Elín was shocked about the fish, but her traditions are just as strange. In Iceland, thirteen troublemakers called the Yule Lads come down from the mountains, one each night before Christmas. They have names like Sausage Swiper and Window Peeper. There's also a giant Yule Cat, who, according to the legend, eats anyone who hasn't received new clothes.

The most unusual tradition we found online is in Caracas, in Venezuela. Traditionally, some roads are closed so that people can roller-skate to church early on Christmas morning.

If I could see one tradition with my own eyes, it would be the Giant Lantern Festival in the Philippines, where huge lanterns flash with thousands of lights.`,
    questions: [
      { q: "How often do Ondra and Elín video call?", options: ["Every day", "*Every week", "Every month"] },
      { q: "Who buys the live carp?", options: ["*Dad", "Mum", "Ondra"] },
      { q: "What do some people hope to see if they don't eat all day?", options: ["*A golden pig on the wall", "A shooting star", "Father Christmas"] },
      { q: "What does the little bell mean?", options: ["*Baby Jesus has brought the presents", "Dinner is ready", "It's time for bed"] },
      { q: "How did Elín react to the fish?", options: ["*She was shocked", "She laughed", "She wanted one too"] },
      { q: "Where do the Yule Lads come from?", options: ["*The mountains", "The sea", "The North Pole"] },
      { q: "How often does a Yule Lad arrive?", options: ["*One each night before Christmas", "All on Christmas Eve", "Once a week"] },
      { q: "Which is the name of a Yule Lad?", options: ["*Window Peeper", "Cookie Monster", "Snow Thrower"] },
      { q: "Who does the Yule Cat eat, according to the legend?", options: ["*Anyone who hasn't received new clothes", "Naughty children", "Lazy people"] },
      { q: "How do some people get to church in Caracas?", options: ["*They roller-skate", "They ride horses", "They take a boat"] },
      { q: "Which tradition would Ondra like to see with his own eyes?", options: ["*The Giant Lantern Festival in the Philippines", "The Yule Lads", "Roller-skating in Caracas"] }
    ],
    finish: [
      "A few days before, Dad buys a live carp, | which swims in our bath until it's time to cook it.",
      "After dinner, my sister and I wait in another room | until we hear a little bell.",
      "Elín was shocked about the fish, | but her traditions are just as strange.",
      "Traditionally, some roads are closed so that people can roller-skate | to church early on Christmas morning.",
      "If I could see one tradition with my own eyes, | it would be the Giant Lantern Festival in the Philippines"
    ]
  },

  {
    id: "christmas-world-b2",
    title: "Christmas Around the World",
    level: "B2",
    topic: "Holidays",
    grammar: ["Present Simple", "Passive", "Conditionals", "Relative Clauses"],
    intro: "Ondra and his Icelandic friend Elín compare Christmas customs and go hunting for the world's strangest traditions.",
    text: `Hi, I'm Ondra, and I live in a small town in the Czech Republic. Last spring, our school took part in an exchange with a school in Reykjavík, and I was paired with a girl called Elín. We've stayed in touch ever since, and in December we decided to compare how our families celebrate Christmas. Within about five minutes, we'd both decided that the other's country was completely mad.

Let me start with mine. In the Czech Republic, the main celebration takes place on Christmas Eve, the twenty-fourth of December, rather than on Christmas Day. Many families still buy a live carp a few days beforehand, and it's kept swimming in the bath until it's time to prepare dinner. In our house, this causes a crisis every year, because my little sister names the fish and then refuses to let anyone cook it. Some years, the carp has ended up being released into the river instead. Dinner is usually fried carp or schnitzel with potato salad, and some people fast all day in the hope of seeing a golden piglet appear on the wall, a reward that, as far as I know, nobody has ever actually received.

After dinner, the children wait in another room until a little bell rings, which means that Ježíšek, Baby Jesus, has secretly left presents under the tree.

When I explained the carp, Elín laughed so hard she had to put her phone down. But Icelandic Christmas is just as eccentric. Instead of one Father Christmas, there are thirteen Yule Lads, mischievous characters who come down from the mountains one at a time during the thirteen nights before Christmas. Each has his own speciality, which is reflected in his name: one licks spoons, another slams doors, another steals sausages. Children leave a shoe on the windowsill, and the Yule Lad of the night leaves a small gift, or a potato if they've misbehaved. Then there's the Yule Cat, an enormous creature that, according to legend, eats anyone who hasn't received new clothes for Christmas. It's said that the story was originally used to encourage farm workers to finish their work before the holiday. On a happier note, Icelanders exchange books on Christmas Eve and spend the night reading, a tradition Elín describes as the best night of the year.

Together, we searched for the strangest customs elsewhere. In Japan, where Christmas isn't a traditional holiday, a successful advertising campaign has made fried chicken from a fast-food chain a popular Christmas dinner, and people order it weeks in advance. In Caracas, the capital of Venezuela, some streets have traditionally been closed early in the morning so that people can roller-skate to church.

If I could witness one tradition with my own eyes, it would be the Giant Lantern Festival in San Fernando, in the Philippines. The lanterns are several metres wide and covered with thousands of lights that flash in patterns to music. Elín, meanwhile, says she wants to come to my house next December. She claims it's to experience Czech traditions. I suspect she just wants to meet the carp.`,
    questions: [
      { q: "Where was Ondra's exchange school?", options: ["*In Reykjavík", "In Prague", "In Oslo"] },
      { q: "What did both friends decide within five minutes?", options: ["*That the other's country was completely mad", "That they had the same traditions", "That Christmas is boring"] },
      { q: "Why does the carp cause a crisis in Ondra's house?", options: ["*His sister names it and refuses to let anyone cook it", "It jumps out of the bath", "Nobody likes fish"] },
      { q: "What has sometimes happened to the carp?", options: ["*It's been released into the river", "It's been given to a neighbour", "It's been kept as a pet for years"] },
      { q: "When is the main Czech celebration?", options: ["*On Christmas Eve", "On Christmas Day", "On New Year's Eve"] },
      { q: "Who leaves presents under the tree in the Czech Republic?", options: ["Father Christmas", "*Ježíšek, Baby Jesus", "The Yule Lads"] },
      { q: "How do the Yule Lads arrive?", options: ["*One at a time during the thirteen nights before Christmas", "All together on Christmas Eve", "On reindeer"] },
      { q: "What does a misbehaving child find in their shoe?", options: ["Nothing", "*A potato", "A lump of coal"] },
      { q: "What was the Yule Cat story originally used for?", options: ["*Encouraging farm workers to finish their work", "Scaring children into bed", "Selling clothes"] },
      { q: "What do Icelanders do on Christmas Eve?", options: ["*Exchange books and read", "Go skiing", "Sing in the streets"] },
      { q: "What made fried chicken popular at Christmas in Japan?", options: ["*A successful advertising campaign", "An old legend", "The emperor"] },
      { q: "What does Ondra suspect about Elín's visit?", options: ["*She just wants to meet the carp", "She wants presents", "She doesn't really want to come"] }
    ],
    finish: [
      "Within about five minutes, we'd both decided | that the other's country was completely mad.",
      "In our house, this causes a crisis every year, because my little sister names the fish | and then refuses to let anyone cook it.",
      "Dinner is usually fried carp or schnitzel with potato salad, | and some people fast all day in the hope of seeing a golden piglet",
      "Each has his own speciality, | which is reflected in his name",
      "In Japan, where Christmas isn't a traditional holiday, a successful advertising campaign has made fried chicken | from a fast-food chain a popular Christmas dinner",
      "She claims it's to experience Czech traditions. | I suspect she just wants to meet the carp."
    ]
  },

  /* ============================== 8  CLIMATE CHANGE */
  {
    id: "climate-change-a1",
    title: "Climate Change",
    level: "A1",
    topic: "The environment",
    grammar: ["Present Continuous", "Modal Verbs"],
    intro: "Isla explains why our planet is getting warmer.",
    text: `Hi, I'm Isla. Today I want to talk about climate change.

Our planet is getting warmer. Why? Cars, planes and factories make greenhouse gases. These gases stay in the air, and they keep the heat near the Earth.

Because of this, the ice at the North Pole is melting. The sea is getting higher. In some places, there is no rain. In other places, there are big storms.

What can we do? We can walk or ride a bike to school. We can turn off the lights. We can plant trees.

Small things help. Let's help our planet!`,
    questions: [
      { q: "What does Isla talk about?", options: ["*Climate change", "Space", "Animals"] },
      { q: "What is happening to our planet?", options: ["*It's getting warmer", "It's getting colder", "It's getting smaller"] },
      { q: "What makes greenhouse gases?", options: ["*Cars, planes and factories", "Trees and flowers", "Rivers"] },
      { q: "What do the gases keep near the Earth?", options: ["Water", "*Heat", "Light"] },
      { q: "What is melting?", options: ["*The ice at the North Pole", "The mountains", "The trees"] },
      { q: "What is happening to the sea?", options: ["*It's getting higher", "It's getting colder", "It's disappearing"] },
      { q: "What happens in other places?", options: ["*There are big storms", "It snows every day", "Nothing changes"] },
      { q: "How can we go to school?", options: ["By car", "*On foot or by bike", "By plane"] },
      { q: "What can we turn off?", options: ["The TV", "*The lights", "The water"] },
      { q: "What can we plant?", options: ["Flowers", "Vegetables", "*Trees"] }
    ],
    finish: [
      "Our planet is | getting warmer.",
      "These gases stay in the air, and | they keep the heat near the Earth.",
      "In some places, there is no rain. | In other places, there are big storms.",
      "We can walk or ride a bike | to school.",
      "Small things | help."
    ]
  },

  {
    id: "climate-change-a2",
    title: "Climate Change",
    level: "A2",
    topic: "The environment",
    grammar: ["Present Continuous", "Present Simple", "Modal Verbs"],
    intro: "What climate change is, what it does, and what we can do.",
    text: `Hi, I'm Isla. Climate change is one of the biggest problems in the world, so I want to explain what it is.

The Earth is wrapped in a layer of gases, like a blanket. This blanket keeps our planet warm enough to live on. But when we burn coal, oil and gas for electricity, cars and factories, we add more carbon dioxide to the air. The blanket gets thicker, and the planet gets hotter.

This is already changing our world. Glaciers and sea ice are melting, and sea levels are rising. Heatwaves, floods and droughts are becoming more common, and many animals are losing their homes.

The good news is that we can all help. We can walk, cycle or use public transport. We can save energy at home and waste less food. And we can ask our leaders to use clean energy, like wind and solar power.

One person can't stop climate change, but millions of people can.`,
    questions: [
      { q: "What does Isla want to explain?", options: ["*What climate change is", "How to make electricity", "Why it rains"] },
      { q: "What is the layer of gases like?", options: ["*A blanket", "A wall", "A cloud"] },
      { q: "What does the blanket do?", options: ["*It keeps our planet warm enough to live on", "It makes it rain", "It stops the wind"] },
      { q: "What do we add to the air when we burn coal, oil and gas?", options: ["Oxygen", "*Carbon dioxide", "Water"] },
      { q: "What happens when the blanket gets thicker?", options: ["The planet gets colder", "*The planet gets hotter", "Nothing happens"] },
      { q: "What is happening to glaciers and sea ice?", options: ["They're growing", "*They're melting", "They're moving north"] },
      { q: "What is becoming more common?", options: ["*Heatwaves, floods and droughts", "Snow and ice", "Earthquakes"] },
      { q: "What can we do at home?", options: ["*Save energy and waste less food", "Buy more things", "Leave the lights on"] },
      { q: "Which kinds of clean energy does Isla mention?", options: ["*Wind and solar power", "Coal and gas", "Oil"] },
      { q: "What does Isla say at the end?", options: ["*Millions of people can stop climate change", "Nobody can help", "It's too late"] }
    ],
    finish: [
      "This blanket keeps our planet | warm enough to live on.",
      "The blanket gets thicker, and | the planet gets hotter.",
      "Glaciers and sea ice are melting, and | sea levels are rising.",
      "We can walk, cycle | or use public transport.",
      "One person can't stop climate change, but | millions of people can."
    ]
  },

  {
    id: "climate-change-b1",
    title: "Climate Change",
    level: "B1",
    topic: "The environment",
    grammar: ["Present Continuous", "Present Simple", "Modal Verbs"],
    intro: "Isla explains the greenhouse effect and what teenagers can do.",
    text: `Hi, I'm Isla. When people hear the words climate change, they often imagine something far away, like a melting glacier or a hungry polar bear. But it affects all of us, and understanding it is the first step towards doing something about it.

Our planet is surrounded by gases that trap some of the sun's heat. This natural greenhouse effect keeps Earth warm enough for life. The problem is that, for around two hundred years, humans have been burning huge amounts of coal, oil and gas. This releases extra carbon dioxide, which traps more heat and slowly raises the global temperature.

Even a small rise has big effects. Ice is melting faster, so sea levels are rising and threatening coastal cities. Extreme weather, such as heatwaves, floods and wildfires, is becoming more frequent. Many plants and animals can't adapt quickly enough.

There's also good news. Electricity from wind and solar power has become much cheaper, and many countries have set targets to stop adding extra greenhouse gases to the atmosphere. Scientists say that every fraction of a degree we prevent really does make a difference.

So what can a teenager do? We can choose to walk or cycle, eat less meat, waste less and repair things instead of replacing them. Most importantly, we can talk about it, because governments and companies listen when enough people speak up.`,
    questions: [
      { q: "What do people often imagine when they hear about climate change?", options: ["*Something far away", "Something in their town", "Nothing at all"] },
      { q: "What is the first step towards doing something about it?", options: ["*Understanding it", "Buying new things", "Moving house"] },
      { q: "What does the natural greenhouse effect do?", options: ["*It keeps Earth warm enough for life", "It makes Earth too hot", "It stops the rain"] },
      { q: "For how long have humans been burning huge amounts of coal, oil and gas?", options: ["About fifty years", "*Around two hundred years", "Over a thousand years"] },
      { q: "What does burning coal, oil and gas release?", options: ["*Extra carbon dioxide", "Extra oxygen", "Clean water"] },
      { q: "What is threatening coastal cities?", options: ["*Rising sea levels", "Earthquakes", "Snow"] },
      { q: "What is becoming more frequent?", options: ["*Heatwaves, floods and wildfires", "Cold winters", "Calm weather"] },
      { q: "Why are some plants and animals in danger?", options: ["*They can't adapt quickly enough", "They are too big", "People eat them"] },
      { q: "What does Isla suggest instead of replacing things?", options: ["Throwing them away", "*Repairing them", "Selling them"] },
      { q: "Why is talking about it so important?", options: ["*Governments and companies listen when enough people speak up", "It's fun", "Teachers want it"] },
      { q: "What has become much cheaper?", options: ["*Electricity from wind and solar power", "Coal", "Petrol"] },
      { q: "What do scientists say about every fraction of a degree we prevent?", options: ["*It really does make a difference", "It doesn't matter", "It's impossible"] }
    ],
    finish: [
      "Our planet is surrounded by gases | that trap some of the sun's heat.",
      "This natural greenhouse effect keeps Earth | warm enough for life.",
      "Ice is melting faster, so | sea levels are rising and threatening coastal cities.",
      "Many plants and animals | can't adapt quickly enough.",
      "Most importantly, we can talk about it, because | governments and companies listen when enough people speak up."
    ]
  },

  {
    id: "climate-change-b2",
    title: "Climate Change",
    level: "B2",
    topic: "The environment",
    grammar: ["Present Perfect", "Present Continuous", "Passive", "Modal Verbs"],
    intro: "Isla explains the science of climate change, its effects and the reasons for hope.",
    text: `Hi, I'm Isla. Climate change can feel like an overwhelming subject, the kind of thing that appears in the news as a series of frightening headlines. For a long time, I avoided thinking about it because it made me anxious. But when I finally sat down and learned how it actually works, I found that understanding it made me feel less helpless, not more. So I'd like to explain the basics, as clearly and honestly as I can.

Let's start with the greenhouse effect, which is completely natural and essential. When sunlight reaches Earth, some of its energy is absorbed by the land and oceans and then given off again as heat. Certain gases in the atmosphere, including carbon dioxide, methane and water vapour, trap some of that heat and stop it escaping straight back into space. Without this natural blanket, the average temperature on Earth would be well below freezing.

The problem is that, since the industrial revolution began around two hundred and fifty years ago, humans have been adding extra greenhouse gases at an unprecedented rate. Burning coal, oil and gas for electricity, transport and industry releases enormous amounts of carbon dioxide, while cutting down forests removes trees that would otherwise absorb it. Farming, especially cattle, produces methane. The blanket has become thicker, and the planet has warmed by more than one degree on average. That might not sound like much, but global averages hide large regional changes.

The effects are already visible. Glaciers are retreating on almost every continent, and the ice sheets of Greenland and Antarctica are losing mass, contributing to rising sea levels that threaten low-lying coastal communities. Heatwaves are becoming more intense, while rainfall patterns are shifting, bringing droughts to some regions and severe floods to others. The oceans have absorbed much of the extra carbon dioxide, making them more acidic, which harms coral reefs and shellfish.

All of this can sound bleak, and I don't want to downplay it. But I've also learned that there are genuine reasons for hope. Renewable energy is expanding faster than almost anyone predicted, and in many countries, solar and wind are now the cheapest ways to generate electricity. Electric vehicles are becoming affordable. Nearly every country in the world has signed the Paris Agreement, committing to limit warming. Scientists are clear that every fraction of a degree matters, which means it's never too late to make a difference.

As teenagers, we can't change global energy policy on our own, but our choices and voices count. Walking, cycling or using public transport, wasting less food, buying less and repairing more all help. Most powerfully, we can talk about it, vote when we're old enough and push leaders and companies to act faster. Climate change was caused by people. That also means it can be tackled by people.`,
    questions: [
      { q: "Why did Isla avoid thinking about climate change?", options: ["*It made her anxious", "She wasn't interested", "She didn't believe in it"] },
      { q: "How did understanding climate change make Isla feel?", options: ["*Less helpless", "More frightened", "Bored"] },
      { q: "What is the natural greenhouse effect?", options: ["*Gases in the atmosphere trapping some of the Earth's heat", "A type of pollution", "Heat from the Earth's core"] },
      { q: "What would happen without this natural blanket?", options: ["*Earth's average temperature would be well below freezing", "Nothing", "Earth would be much hotter"] },
      { q: "When did humans start adding extra greenhouse gases at an unprecedented rate?", options: ["*Since the industrial revolution, around two hundred and fifty years ago", "Fifty years ago", "A thousand years ago"] },
      { q: "Why is cutting down forests a problem?", options: ["*It removes trees that would absorb carbon dioxide", "It makes the soil wet", "It causes earthquakes"] },
      { q: "What produces methane, according to Isla?", options: ["*Farming, especially cattle", "Solar panels", "Forests"] },
      { q: "By how much has the planet warmed on average?", options: ["*More than one degree", "Ten degrees", "Half a degree"] },
      { q: "What happens to the oceans when they absorb extra carbon dioxide?", options: ["*They become more acidic", "They get colder", "They get saltier"] },
      { q: "What has nearly every country signed?", options: ["*The Paris Agreement", "A coal agreement", "A promise to stop using cars"] },
      { q: "What does Isla say about every fraction of a degree?", options: ["*It matters, so it's never too late", "It doesn't matter", "It's too late"] },
      { q: "What is Isla's final point?", options: ["*Climate change was caused by people, so it can be tackled by people", "Only governments can help", "Nothing can be done"] }
    ],
    finish: [
      "But when I finally sat down and learned how it actually works, | I found that understanding it made me feel less helpless, not more.",
      "Without this natural blanket, | the average temperature on Earth would be well below freezing.",
      "That might not sound like much, but | global averages hide large regional changes.",
      "The oceans have absorbed much of the extra carbon dioxide, making them more acidic, | which harms coral reefs and shellfish.",
      "Scientists are clear that every fraction of a degree matters, | which means it's never too late to make a difference.",
      "Climate change was caused by people. | That also means it can be tackled by people."
    ]
  },

  /* ============================== 9  EASTER TRADITIONS */
  {
    id: "easter-a1",
    title: "Easter Traditions",
    level: "A1",
    topic: "Holidays",
    grammar: ["Present Simple"],
    intro: "Olivia tells us about Easter in her family.",
    text: `Hi, I'm Olivia, and I live in England. My favourite time in spring is Easter.

Easter is in March or April. It's always on a Sunday. Many people go to church, and families eat a big lunch together. We usually eat lamb.

On Friday, we eat hot cross buns. They are sweet, with fruit inside and a cross on the top.

On Sunday morning, my little brother and I look for chocolate eggs in the garden. My parents hide them under the plants and trees. I always find more eggs than my brother!

Easter is a happy time. It's the start of spring, and the days are longer.`,
    questions: [
      { q: "Where does Olivia live?", options: ["In Scotland", "*In England", "In America"] },
      { q: "When is Easter?", options: ["*In March or April", "In May", "In December"] },
      { q: "What day is Easter always on?", options: ["Saturday", "*Sunday", "Monday"] },
      { q: "What does Olivia's family usually eat for lunch?", options: ["Turkey", "*Lamb", "Fish"] },
      { q: "When do they eat hot cross buns?", options: ["*On Friday", "On Sunday", "On Monday"] },
      { q: "What is inside hot cross buns?", options: ["Chocolate", "*Fruit", "Cheese"] },
      { q: "What is on the top of a hot cross bun?", options: ["A flower", "*A cross", "An egg"] },
      { q: "What do Olivia and her brother look for?", options: ["*Chocolate eggs", "Rabbits", "Flowers"] },
      { q: "Where do her parents hide the eggs?", options: ["In the kitchen", "*Under the plants and trees", "In the car"] },
      { q: "What is Easter the start of?", options: ["Summer", "*Spring", "The school year"] }
    ],
    finish: [
      "Easter is in March or April. | It's always on a Sunday.",
      "We usually | eat lamb.",
      "They are sweet, with fruit inside | and a cross on the top.",
      "My parents hide them | under the plants and trees.",
      "It's the start of spring, and | the days are longer."
    ]
  },

  {
    id: "easter-a2",
    title: "Easter Traditions",
    level: "A2",
    topic: "Holidays",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Why Easter moves every year, and Olivia's favourite traditions.",
    text: `Hi, I'm Olivia. In Britain, Easter is one of my favourite holidays, partly because we get two weeks off school!

Did you know that Easter doesn't have the same date every year? It's always on the first Sunday after the first full moon of spring, so it can be any time between late March and late April.

For Christians, Easter is the most important festival of the year. On Good Friday, they remember the death of Jesus, and on Easter Sunday, they celebrate the day he came back to life. Lots of people go to church early in the morning.

But there are many other traditions too. People eat hot cross buns, which are spicy buns with raisins. Children paint hard-boiled eggs and roll them down hills to see whose egg goes furthest. And of course, there are chocolate eggs everywhere.

My favourite part is the Easter egg hunt in our garden. My grandparents hide the eggs, and my cousins and I race to find them first.`,
    questions: [
      { q: "Why does Olivia like Easter?", options: ["*She gets two weeks off school", "It's her birthday", "It snows"] },
      { q: "When is Easter?", options: ["*The first Sunday after the first full moon of spring", "The first Sunday in April", "The same day every year"] },
      { q: "Between which months can it be?", options: ["February and March", "*Late March and late April", "May and June"] },
      { q: "What do Christians remember on Good Friday?", options: ["*The death of Jesus", "The birth of Jesus", "The start of spring"] },
      { q: "What do they celebrate on Easter Sunday?", options: ["*The day Jesus came back to life", "The new year", "The harvest"] },
      { q: "When do lots of people go to church?", options: ["*Early in the morning", "At night", "At lunchtime"] },
      { q: "What are hot cross buns?", options: ["Chocolate cakes", "*Spicy buns with raisins", "Biscuits"] },
      { q: "What do children do with hard-boiled eggs?", options: ["Eat them for breakfast", "*Paint them and roll them down hills", "Give them to teachers"] },
      { q: "Who hides the eggs in Olivia's garden?", options: ["Her parents", "*Her grandparents", "Her brother"] },
      { q: "What do Olivia and her cousins do?", options: ["*Race to find the eggs first", "Paint the eggs", "Make a cake"] }
    ],
    finish: [
      "Did you know that Easter | doesn't have the same date every year?",
      "On Good Friday, they remember the death of Jesus, and | on Easter Sunday, they celebrate the day he came back to life.",
      "Lots of people go to church | early in the morning.",
      "Children paint hard-boiled eggs and | roll them down hills to see whose egg goes furthest.",
      "My grandparents hide the eggs, and | my cousins and I race to find them first."
    ]
  },

  {
    id: "easter-b1",
    title: "Easter Traditions",
    level: "B1",
    topic: "Holidays",
    grammar: ["Present Simple", "Past Simple", "Comparatives & Superlatives"],
    intro: "Olivia looks at where Easter traditions come from.",
    text: `Hi, I'm Olivia. Most people know Easter as a holiday full of chocolate, but when I started looking into it, I discovered it's much older and more interesting than I'd expected.

For Christians, it's the most important festival of the year. The week before Easter is a serious time, as people remember the death of Jesus on Good Friday. Then the mood changes completely on Easter Sunday, which celebrates his resurrection with church services, singing and a big family meal. Traditionally, many people also gave up certain foods, like eggs and meat, for forty days beforehand, so the Easter feast was a real celebration.

Easter is also known as a moveable feast, because its date depends on the moon. It falls on the first Sunday after the first full moon of spring.

In Britain, many families also enjoy Easter egg hunts, and some villages hold egg-rolling races, where children roll decorated hard-boiled eggs down a hill to see whose goes furthest without breaking. Hot cross buns, sweet spiced buns marked with a cross, are traditionally eaten on Good Friday.

What surprised me is that some symbols are probably older than Christianity. Long before chocolate existed, people in Europe celebrated the arrival of spring, and eggs and rabbits were symbols of new life. Some historians even think the word Easter comes from the name of an ancient spring goddess.

So when you're eating your chocolate egg, remember you're part of a very old tradition.`,
    questions: [
      { q: "What did Olivia discover about Easter?", options: ["*It's older and more interesting than she expected", "It's only about chocolate", "It's a new holiday"] },
      { q: "What is the week before Easter like for Christians?", options: ["A party", "*A serious time", "A holiday abroad"] },
      { q: "What does Easter Sunday celebrate?", options: ["*The resurrection of Jesus", "The birth of Jesus", "The new year"] },
      { q: "How do people celebrate on Easter Sunday?", options: ["*With church services, singing and a big family meal", "With fireworks", "With presents"] },
      { q: "What did many people traditionally give up for forty days?", options: ["Sweets and cake", "*Eggs and meat", "Television"] },
      { q: "Why was the Easter feast a real celebration?", options: ["*People hadn't eaten certain foods for forty days", "It was free", "It was outside"] },
      { q: "Why is Easter called a moveable feast?", options: ["People travel a lot", "*Its date depends on the moon", "The food moves"] },
      { q: "What did people in Europe celebrate long before chocolate existed?", options: ["*The arrival of spring", "The end of winter holidays", "The harvest"] },
      { q: "What were eggs and rabbits symbols of?", options: ["Good luck", "*New life", "Money"] },
      { q: "Where might the word Easter come from?", options: ["*The name of an ancient spring goddess", "A type of egg", "A city"] },
      { q: "What do children do in egg-rolling races?", options: ["*Roll decorated hard-boiled eggs down a hill", "Throw eggs at each other", "Paint eggs at school"] },
      { q: "When are hot cross buns traditionally eaten?", options: ["*On Good Friday", "On Easter Monday", "At Christmas"] }
    ],
    finish: [
      "The week before Easter is a serious time, | as people remember the death of Jesus on Good Friday.",
      "Easter is also known as a moveable feast, because | its date depends on the moon.",
      "It falls on the first Sunday | after the first full moon of spring.",
      "What surprised me is that some symbols | are probably older than Christianity.",
      "So when you're eating your chocolate egg, | remember you're part of a very old tradition."
    ]
  },

  {
    id: "easter-b2",
    title: "Easter Traditions",
    level: "B2",
    topic: "Holidays",
    grammar: ["Present Simple", "Passive", "Past Simple", "Relative Clauses"],
    intro: "Olivia explores the religious meaning, ancient roots and quirky customs of Easter.",
    text: `Hi, I'm Olivia. For most of my childhood, Easter meant two things: a few days off school and an alarming quantity of chocolate. It wasn't until I did a project on it that I realised how layered this festival is, combining Christian belief, ancient spring customs and some very British eccentricities.

For Christians, Easter is the most important event in the calendar, even more significant than Christmas. It commemorates the death of Jesus by crucifixion on Good Friday and, according to Christian belief, his resurrection on the third day, Easter Sunday. The week leading up to it, known as Holy Week, is a solemn time in many churches, with services that retrace the final days of Jesus's life. On Easter Sunday, the mood changes completely. Bells ring, churches are filled with flowers, and some congregations hold services outdoors at dawn to welcome the sunrise.

Easter is also preceded by Lent, a forty-day period when Christians traditionally fasted or gave up certain foods. In the past, that often meant eggs, meat and dairy products. That's partly why eggs became such a central part of the celebration. After weeks without them, they were a treat, and the chickens, of course, hadn't stopped laying in the meantime.

One thing that surprises many people is that Easter doesn't fall on a fixed date. It's what's known as a moveable feast, calculated using both the solar calendar and the phases of the moon. In Western churches, it's celebrated on the first Sunday after the first full moon following the spring equinox, which means it can fall anywhere between late March and late April.

Many Easter symbols seem to be older than Christianity itself. In early spring, many cultures celebrated the return of light and new life after the dark winter months, and eggs and hares or rabbits were natural symbols of fertility and rebirth. The English word "Easter" may come from Eostre, a goddess of spring mentioned by an eighth-century monk, although historians still argue about whether she was ever widely worshipped.

Then there are the customs that make British Easter so distinctive. Hot cross buns, sweet buns full of spices and dried fruit and marked with a cross, are traditionally eaten on Good Friday. In some places, families and villages hold egg-rolling contests, sending decorated hard-boiled eggs down grassy hills to see whose survives the journey. And children across the country hunt for chocolate eggs supposedly hidden by the Easter Bunny, a character that seems to have arrived in Britain from Germany.

Whatever you believe, I find it fascinating that a single weekend can carry so many layers of meaning, from deep faith to ancient spring rituals to a slightly ridiculous race of eggs down a hill.`,
    questions: [
      { q: "What did Easter mean to Olivia for most of her childhood?", options: ["*Days off school and lots of chocolate", "Church every day", "A family holiday abroad"] },
      { q: "What does Olivia say Easter combines?", options: ["*Christian belief, ancient spring customs and British eccentricities", "Only religious traditions", "American and British traditions"] },
      { q: "How important is Easter for Christians?", options: ["*More significant than Christmas", "Less important than Christmas", "Not very important"] },
      { q: "What is Holy Week?", options: ["*The solemn week leading up to Easter", "The week after Easter", "A school holiday"] },
      { q: "What do some congregations do on Easter Sunday?", options: ["*Hold services outdoors at dawn", "Stay at home", "Have a party at night"] },
      { q: "Why did eggs become central to the celebration?", options: ["*After weeks without them during Lent, they were a treat", "They're cheap", "Chickens lay more eggs at Easter"] },
      { q: "Why doesn't Easter have a fixed date?", options: ["*It's calculated using the sun and the phases of the moon", "The church changes it every year", "It depends on the weather"] },
      { q: "When can Easter fall?", options: ["*Between late March and late April", "Only in April", "Between February and May"] },
      { q: "What might the word \"Easter\" come from?", options: ["*Eostre, a goddess of spring", "A German town", "The word \"east\""] },
      { q: "What are hot cross buns marked with?", options: ["A circle", "*A cross", "An egg"] },
      { q: "Where does the Easter Bunny seem to have come from?", options: ["America", "*Germany", "France"] },
      { q: "What does Olivia find fascinating?", options: ["*That a single weekend can carry so many layers of meaning", "That chocolate is so popular", "That Easter is so long"] }
    ],
    finish: [
      "It wasn't until I did a project on it that I realised how layered this festival is, | combining Christian belief, ancient spring customs and some very British eccentricities.",
      "On Easter Sunday, | the mood changes completely.",
      "After weeks without them, they were a treat, and | the chickens, of course, hadn't stopped laying in the meantime.",
      "It's what's known as a moveable feast, | calculated using both the solar calendar and the phases of the moon.",
      "The English word \"Easter\" may come from Eostre, a goddess of spring mentioned by an eighth-century monk, | although historians still argue about whether she was ever widely worshipped.",
      "Whatever you believe, I find it fascinating that a single weekend can carry so many layers of meaning, | from deep faith to ancient spring rituals to a slightly ridiculous race of eggs down a hill."
    ]
  },

  /* ============================== 10  FAMILIES IN BRITAIN */
  {
    id: "british-families-a1",
    title: "Families in Britain",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Harry describes his family and his home near London.",
    text: `Hi, I'm Harry. I live with my family in a town near London. Our house has three bedrooms and a small garden.

There are four people in my house: my mum, my dad, my sister and me. We also have a dog called Biscuit.

My big brother is twenty-two. He doesn't live with us now. He lives in a flat in London with two friends. I have his bedroom now. It's bigger than my old room!

My grandparents live by the sea, far from us. We visit them in the summer holidays.

Many families in Britain are like my family, but some are different. All families are special.`,
    questions: [
      { q: "Where does Harry live?", options: ["In London", "*In a town near London", "By the sea"] },
      { q: "How many bedrooms has his house got?", options: ["Two", "*Three", "Four"] },
      { q: "How many people are there in his house?", options: ["Three", "*Four", "Five"] },
      { q: "What is the dog called?", options: ["Buddy", "*Biscuit", "Bella"] },
      { q: "How old is his big brother?", options: ["Eighteen", "*Twenty-two", "Twenty-five"] },
      { q: "Where does his brother live now?", options: ["With his parents", "*In a flat in London", "By the sea"] },
      { q: "Who does his brother live with?", options: ["His girlfriend", "*Two friends", "His grandparents"] },
      { q: "Why is Harry happy?", options: ["*He has his brother's bigger bedroom now", "He has a new dog", "He has a new bike"] },
      { q: "Where do his grandparents live?", options: ["Near Harry", "*By the sea", "In London"] },
      { q: "When do they visit them?", options: ["At Christmas", "*In the summer holidays", "Every weekend"] }
    ],
    finish: [
      "Our house has three bedrooms | and a small garden.",
      "He doesn't live with us now. | He lives in a flat in London with two friends.",
      "It's bigger | than my old room!",
      "My grandparents live by the sea, | far from us.",
      "Many families in Britain are like my family, | but some are different."
    ]
  },

  {
    id: "british-families-a2",
    title: "Families in Britain",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Past Simple", "There is / There are"],
    intro: "What a typical British family looks like, and why \"typical\" is changing.",
    text: `Hi, I'm Harry. I live in a suburb of London, and people say my family is a typical British family. But what does "typical" mean?

We live in a house with a garden, like many families in Britain. Downstairs, there's a living room and a kitchen. Upstairs, there are three bedrooms and a bathroom. We moved here when I was five, because my parents wanted a bigger garden for our dog.

My parents aren't from London. My dad grew up in Scotland, and my mum is from Liverpool. They moved to London for work, so our aunts, uncles and cousins live a long way away. We only see them a few times a year.

When my grandad retired, he and my grandma moved to a small house by the sea in Cornwall. Lots of older people in Britain do that.

But not every family is like mine. In Britain, many children live with one parent, or with a stepmum or stepdad and step-brothers and sisters. There isn't one typical family anymore, and I think that's fine.`,
    questions: [
      { q: "Where does Harry live?", options: ["*In a suburb of London", "In the centre of London", "In Scotland"] },
      { q: "What do many British families live in?", options: ["*A house with a garden", "A flat", "A farm"] },
      { q: "When did Harry's family move to their house?", options: ["When he was born", "*When he was five", "Last year"] },
      { q: "Why did they move?", options: ["*His parents wanted a bigger garden", "They wanted to be near school", "Their old house was cold"] },
      { q: "Where did Harry's dad grow up?", options: ["In Liverpool", "*In Scotland", "In Wales"] },
      { q: "Why did his parents move to London?", options: ["*For work", "For school", "For their family"] },
      { q: "How often do they see their aunts, uncles and cousins?", options: ["Every week", "*A few times a year", "Never"] },
      { q: "Where did his grandparents move when his grandad retired?", options: ["*To Cornwall, by the sea", "To London", "To Spain"] },
      { q: "What do lots of older people in Britain do?", options: ["*Move to the sea when they retire", "Live with their children", "Go back to work"] },
      { q: "Who do many children in Britain live with?", options: ["*One parent, or a stepmum or stepdad", "Their grandparents", "Their friends"] },
      { q: "What does Harry think about different families?", options: ["*That's fine", "It's a problem", "It's sad"] }
    ],
    finish: [
      "I live in a suburb of London, and | people say my family is a typical British family.",
      "We moved here when I was five, because | my parents wanted a bigger garden for our dog.",
      "They moved to London for work, so | our aunts, uncles and cousins live a long way away.",
      "When my grandad retired, | he and my grandma moved to a small house by the sea in Cornwall.",
      "There isn't one typical family anymore, | and I think that's fine."
    ]
  },

  {
    id: "british-families-b1",
    title: "Families in Britain",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Past Simple", "Conditionals"],
    intro: "Harry on family life in Britain, from suburbs to scattered relatives.",
    text: `Hi, I'm Harry, and I live in a suburb in south-east London. If you asked someone to describe a typical British family, they'd probably describe mine: two parents, two children, a dog and a semi-detached house with a small garden. But I'm not sure that picture is accurate anymore.

What is true is that families in Britain often live far apart. My parents both moved to London after university to find jobs, my dad from Scotland and my mum from Liverpool. As a result, I only see my cousins at weddings, funerals and Christmas. That's very common here, because people often move to wherever the work is.

It's also normal for young people to leave home quite early. My brother moved out at twenty-one and shares a flat with friends across the city. In some countries, that would seem young, but here, living with your parents until thirty is often seen as unusual, although rising rents are changing that.

Older people often move too. My mum's parents retired to Cornwall to be near the sea, while my other grandma lives in a care home nearby, which is fairly common in Britain.

And of course, many families look nothing like mine. Single-parent families and stepfamilies are very common, so there really isn't one typical British family anymore.`,
    questions: [
      { q: "Where does Harry live?", options: ["*In a suburb in south-east London", "In Liverpool", "In Cornwall"] },
      { q: "How would someone probably describe a typical British family?", options: ["*Two parents, two children, a dog and a semi-detached house", "A big family in a flat", "Grandparents and grandchildren"] },
      { q: "Why do families in Britain often live far apart?", options: ["*People move to wherever the work is", "They don't like each other", "Houses are cheap"] },
      { q: "When does Harry see his cousins?", options: ["Every weekend", "*At weddings, funerals and Christmas", "Never"] },
      { q: "How old was his brother when he moved out?", options: ["Eighteen", "*Twenty-one", "Thirty"] },
      { q: "What is often seen as unusual in Britain?", options: ["*Living with your parents until thirty", "Moving out at twenty", "Sharing a flat"] },
      { q: "What is changing that?", options: ["*Rising rents", "New laws", "Universities"] },
      { q: "Where did his mum's parents retire to?", options: ["London", "*Cornwall", "Scotland"] },
      { q: "Where does his other grandma live?", options: ["With Harry", "*In a care home nearby", "By the sea"] },
      { q: "What kinds of families are very common in Britain?", options: ["*Single-parent families and stepfamilies", "Very large families", "Families with no children"] },
      { q: "What is Harry's conclusion?", options: ["*There isn't one typical British family anymore", "All British families are the same", "His family is unusual"] }
    ],
    finish: [
      "But I'm not sure that picture | is accurate anymore.",
      "That's very common here, because | people often move to wherever the work is.",
      "In some countries, that would seem young, but | here, living with your parents until thirty is often seen as unusual",
      "My mum's parents retired to Cornwall to be near the sea, | while my other grandma lives in a care home nearby",
      "Single-parent families and stepfamilies are very common, | so there really isn't one typical British family anymore."
    ]
  },

  {
    id: "british-families-b2",
    title: "Families in Britain",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Past Perfect", "Present Continuous", "Passive"],
    intro: "Harry questions the idea of a \"typical\" British family and looks at how family life is changing.",
    text: `Hi, I'm Harry. For a school project, we were asked to describe a typical family in our country. My teacher laughed when she read my first draft, because I'd simply described my own family: two parents, an older brother, a younger sister, a slightly overweight dog called Biscuit and a semi-detached house in a London suburb, with a garden that's mostly used for drying washing. It turns out that "typical" is far more complicated than I'd assumed, so I did some research.

Let's start with what my family does have in common with many others. In Britain, relatives often live a long way apart. My dad grew up near Glasgow and my mum in Liverpool, and like many graduates, they both moved to London because that's where the jobs were. The result is that my extended family is scattered across the country. I see my cousins two or three times a year, usually at large, noisy gatherings where everyone asks how tall I've got. In many other countries, it would be normal for aunts, uncles and grandparents to live in the same town, or even the same building.

Another common pattern is that young people traditionally leave home fairly early, often to go to university in a different city. My brother moved out at eighteen and never really came back. He now shares a flat with two friends. However, this is changing. Because rents and house prices have risen so steeply, more young adults are living with their parents well into their twenties, sometimes into their thirties, simply because they can't afford anything else.

Older people's lives are changing too. My mum's parents sold their house when they retired and moved to a small cottage by the sea in Cornwall, which is a popular dream for many British retirees. My dad's mum, on the other hand, lives in a care home near us. In some cultures, that would be considered surprising, because elderly parents usually live with their children, but in Britain, it's quite common.

The biggest discovery, though, was how varied British families now are. A significant proportion of children live with just one parent, and many others live in stepfamilies, with step-siblings and half-siblings. There are families with two mums or two dads, families where grandparents are raising grandchildren, and multigenerational households, especially in some communities where three generations living together is the norm.

So my final project concluded that there's no such thing as a typical British family anymore, if there ever was. My teacher gave me a good mark, though she pointed out that I'd forgotten to mention the dog in the second draft.`,
    questions: [
      { q: "Why did Harry's teacher laugh at his first draft?", options: ["*He had simply described his own family", "It was too short", "It was about a dog"] },
      { q: "How is the family's garden mostly used?", options: ["For football", "*For drying washing", "For growing vegetables"] },
      { q: "Why did Harry's parents move to London?", options: ["For school", "*That's where the jobs were", "To be near family"] },
      { q: "How often does Harry see his cousins?", options: ["Every week", "*Two or three times a year", "Never"] },
      { q: "What does everyone ask at family gatherings?", options: ["*How tall he's got", "What he wants to be", "How school is"] },
      { q: "Why do young people traditionally leave home fairly early?", options: ["*To go to university in a different city", "Because their parents ask them", "To get married"] },
      { q: "Why are more young adults now living with their parents?", options: ["They prefer it", "*Rents and house prices have risen steeply", "Universities are closed"] },
      { q: "What is a popular dream for many British retirees?", options: ["*A small cottage by the sea", "A flat in London", "Living abroad"] },
      { q: "Where does Harry's dad's mum live?", options: ["With them", "*In a care home near them", "In Cornwall"] },
      { q: "What did Harry find was the biggest discovery?", options: ["*How varied British families now are", "How big British families are", "How rich British families are"] },
      { q: "In which households are three generations living together the norm?", options: ["*Multigenerational households in some communities", "Most British families", "Families in Cornwall"] },
      { q: "What did the teacher point out about the second draft?", options: ["It was too long", "*He'd forgotten to mention the dog", "It had mistakes"] }
    ],
    finish: [
      "It turns out that \"typical\" is far more complicated | than I'd assumed, so I did some research.",
      "The result is that my extended family | is scattered across the country.",
      "Because rents and house prices have risen so steeply, more young adults are living with their parents well into their twenties, | sometimes into their thirties, simply because they can't afford anything else.",
      "In some cultures, that would be considered surprising, because | elderly parents usually live with their children",
      "A significant proportion of children live with just one parent, and | many others live in stepfamilies, with step-siblings and half-siblings.",
      "So my final project concluded that there's no such thing as a typical British family anymore, | if there ever was."
    ]
  },

  /* ============================== 11  FANTASTIC BEASTS */
  {
    id: "fantastic-beasts-a1",
    title: "Fantastic Beasts",
    level: "A1",
    topic: "Amazing animals",
    grammar: ["Present Simple"],
    intro: "Finn's three favourite strange animals.",
    text: `Hi, I'm Finn. I love strange animals. Here are my three favourites.

The axolotl lives in Mexico. It lives in water. It's pink, and it always smiles! It can grow a new leg.

The aye-aye lives in Madagascar. It has big eyes, big ears and a very long finger. It sleeps in the day, and it eats insects at night.

The vampire bat lives in South America. It drinks blood! It drinks blood from cows and horses. It doesn't usually drink blood from people.

Animals are amazing. Which strange animal do you like?`,
    questions: [
      { q: "What does Finn love?", options: ["Big animals", "*Strange animals", "Pets"] },
      { q: "Where does the axolotl live?", options: ["In Africa", "*In Mexico", "In China"] },
      { q: "What colour is the axolotl?", options: ["Green", "*Pink", "Black"] },
      { q: "What can the axolotl grow?", options: ["*A new leg", "Long hair", "Wings"] },
      { q: "Where does the aye-aye live?", options: ["*In Madagascar", "In Mexico", "In Australia"] },
      { q: "What does the aye-aye have?", options: ["*A very long finger", "A long tail", "Big teeth"] },
      { q: "When does the aye-aye eat?", options: ["In the morning", "*At night", "At lunchtime"] },
      { q: "Where does the vampire bat live?", options: ["In North America", "*In South America", "In Europe"] },
      { q: "What does the vampire bat drink?", options: ["Milk", "Water", "*Blood"] },
      { q: "Does it usually drink blood from people?", options: ["Yes, it does", "*No, it doesn't", "Yes, every night"] }
    ],
    finish: [
      "It's pink, and | it always smiles!",
      "It has big eyes, big ears | and a very long finger.",
      "It sleeps in the day, and | it eats insects at night.",
      "It drinks blood | from cows and horses.",
      "Animals are | amazing."
    ]
  },

  {
    id: "fantastic-beasts-a2",
    title: "Fantastic Beasts",
    level: "A2",
    topic: "Amazing animals",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "A smiling salamander, a tapping lemur and a very sad fish.",
    text: `Hi, I'm Finn. Some people like cute animals, like puppies and kittens. I prefer strange and creepy ones.

My first favourite is the axolotl. It's a kind of salamander that lives in lakes near Mexico City. It looks like it's always smiling, and it has feathery gills on its head. The most amazing thing is that it can grow back a lost leg, or even parts of its heart.

Next is the aye-aye from Madagascar. It's a type of lemur with huge eyes and a long, thin middle finger. At night, it taps on trees with this finger and listens for insects inside the wood.

Finally, there's the blobfish. It lives deep in the ocean near Australia. Down there, it looks like a normal fish. But when people pull it up to the surface, its body turns into a sad, pink blob.

Nature is stranger than any film. Which animal would you add to my list?`,
    questions: [
      { q: "What kind of animals does Finn prefer?", options: ["Cute ones", "*Strange and creepy ones", "Big ones"] },
      { q: "What is an axolotl?", options: ["A fish", "*A kind of salamander", "A lizard"] },
      { q: "Where does it live?", options: ["In the sea near Australia", "*In lakes near Mexico City", "In rivers in Africa"] },
      { q: "What does it have on its head?", options: ["Horns", "*Feathery gills", "Big ears"] },
      { q: "What can it grow back?", options: ["*A lost leg, or even parts of its heart", "Only its teeth", "Its eyes"] },
      { q: "What is an aye-aye?", options: ["A bird", "*A type of lemur", "A bat"] },
      { q: "Why does it tap on trees?", options: ["To talk to other aye-ayes", "*To find insects inside the wood", "To make a nest"] },
      { q: "Where does the blobfish live?", options: ["*Deep in the ocean near Australia", "In lakes in Mexico", "On the beach"] },
      { q: "What happens when people pull it up to the surface?", options: ["It swims away", "*Its body turns into a pink blob", "It turns blue"] },
      { q: "What does Finn say about nature?", options: ["It's boring", "*It's stranger than any film", "It's dangerous"] }
    ],
    finish: [
      "Some people like cute animals, | like puppies and kittens.",
      "It looks like it's always smiling, and | it has feathery gills on its head.",
      "At night, it taps on trees with this finger | and listens for insects inside the wood.",
      "Down there, | it looks like a normal fish.",
      "Nature is stranger | than any film."
    ]
  },

  {
    id: "fantastic-beasts-b1",
    title: "Fantastic Beasts",
    level: "B1",
    topic: "Amazing animals",
    grammar: ["Present Simple", "Relative Clauses"],
    intro: "Finn on the axolotl, the aye-aye and the anglerfish: creepy or misunderstood?",
    text: `Hi, I'm Finn. I spend far too much time reading about animals, and the ones that fascinate me most are the creatures most people find creepy.

Take the axolotl. This Mexican salamander keeps its feathery gills for its whole life, so it looks permanently young. Even more incredibly, it can regrow lost legs, parts of its spine and even parts of its heart, which is why scientists study it so closely. Sadly, in the wild it survives only in a few canals near Mexico City, and it's critically endangered.

Then there's the aye-aye, a lemur from Madagascar. It hunts at night by tapping on branches with a long, bony middle finger and listening for insect larvae inside. Some local people traditionally believed it brought bad luck, which has made life even harder for it.

I also love the vampire bat of Central and South America. It really does drink blood, usually from cattle, but it's surprisingly caring. If a bat fails to find food, others in its colony will share some of theirs, especially with bats that have helped them before.

My favourite, though, is the anglerfish. It lives in the deep sea, where there's almost no light. A glowing lure hangs in front of its mouth, and when small fish swim closer to investigate, it swallows them whole.

The more I learn, the more I realise that creepy usually just means misunderstood.`,
    questions: [
      { q: "Which creatures fascinate Finn most?", options: ["Cute pets", "*The ones most people find creepy", "Big farm animals"] },
      { q: "Why does the axolotl look permanently young?", options: ["*It keeps its feathery gills for its whole life", "It's very small", "It never sleeps"] },
      { q: "What can the axolotl regrow?", options: ["Only its tail", "*Legs, parts of its spine and parts of its heart", "Its eyes"] },
      { q: "Why do scientists study it so closely?", options: ["It's very rare", "*It can regrow parts of its body", "It's very old"] },
      { q: "Where does it survive in the wild?", options: ["*In a few canals near Mexico City", "In the deep sea", "In Madagascar"] },
      { q: "How does the aye-aye hunt?", options: ["*By tapping on branches and listening for larvae", "By flying at night", "By swimming"] },
      { q: "What did some local people believe?", options: ["*It brought bad luck", "It could talk", "It could see the future"] },
      { q: "Where does the anglerfish live?", options: ["In rivers", "*In the deep sea", "In lakes"] },
      { q: "What hangs in front of its mouth?", options: ["A long tooth", "*A glowing lure", "Seaweed"] },
      { q: "What does Finn think \"creepy\" usually means?", options: ["Dangerous", "*Misunderstood", "Ugly"] },
      { q: "Where does the vampire bat live?", options: ["*Central and South America", "Africa", "Australia"] },
      { q: "What do vampire bats do if a bat fails to find food?", options: ["*Others share some of theirs", "They leave it", "They attack it"] }
    ],
    finish: [
      "This Mexican salamander keeps its feathery gills for its whole life, | so it looks permanently young.",
      "Sadly, in the wild it survives only in a few canals near Mexico City, and | it's critically endangered.",
      "It hunts at night by tapping on branches with a long, bony middle finger | and listening for insect larvae inside.",
      "It lives in the deep sea, | where there's almost no light.",
      "The more I learn, the more I realise | that creepy usually just means misunderstood."
    ]
  },

  {
    id: "fantastic-beasts-b2",
    title: "Fantastic Beasts",
    level: "B2",
    topic: "Amazing animals",
    grammar: ["Present Simple", "Relative Clauses", "Passive", "Comparatives & Superlatives"],
    intro: "Finn argues that the world's \"creepiest\" animals are its most remarkable.",
    text: `Hi, I'm Finn. Everyone has a favourite animal, and most people pick something cute, majestic or cuddly: a panda, a tiger, a dolphin. Mine are the animals that make people shudder. I've spent years reading about creatures that seem to have crawled out of a horror film, and I've come to believe that the creepier an animal looks, the more interesting its story usually is.

Let's start with the axolotl, a salamander found only in a small network of lakes and canals near Mexico City. With its permanent smile and feathery pink gills, it looks almost cartoonish. What makes it extraordinary is that it never fully grows up. Most salamanders lose their gills and move onto land as adults, but the axolotl keeps its juvenile features for its entire life. Even more remarkably, it can regenerate lost limbs, damaged organs and even parts of its spinal cord and brain without scarring. Scientists are studying it in the hope of one day improving how human wounds heal. Tragically, in the wild, it's critically endangered because of pollution, urban development and introduced fish species that eat its young.

Next, there's the aye-aye, a nocturnal lemur from Madagascar with enormous eyes, bat-like ears and one bizarrely long, thin middle finger. At night, it taps on tree bark with this finger and listens for hollow spaces where insect larvae are hiding, rather like a woodpecker. Then it gnaws a hole and hooks the larvae out. Unfortunately, in some local traditions, the aye-aye was seen as a sign of bad luck or even death, and some were killed on sight, which, combined with habitat loss, has made them endangered.

Then there's the vampire bat of Central and South America, which genuinely survives on blood, usually from cattle and other animals. It makes a tiny cut with razor-sharp teeth, and its saliva contains a substance that stops the blood from clotting. Yet these bats are also remarkably social. A bat that fails to feed can die within a couple of days, so colony members regurgitate blood to share with hungry companions, and they're more likely to help those who've helped them in the past. In other words, they practise something very close to friendship.

Finally, my favourite: the deep-sea anglerfish. It lives in near-total darkness, sometimes thousands of metres below the surface. To find food, the female dangles a glowing lure from a spine on her head, lit by bacteria. Small fish swim towards the light and are swallowed whole. In some species, the tiny male attaches himself permanently to the much larger female and gradually fuses with her body.

Yes, these animals look strange. But "creepy" is just our word for unfamiliar. When you look closer, you find survival strategies more inventive than anything we could design.`,
    questions: [
      { q: "What kind of animals does Finn like most?", options: ["Cute and cuddly ones", "*Ones that make people shudder", "Big and majestic ones"] },
      { q: "Where is the axolotl found?", options: ["*In lakes and canals near Mexico City", "In the Amazon", "In Madagascar"] },
      { q: "What is unusual about how the axolotl grows?", options: ["*It keeps its juvenile features for its entire life", "It grows very fast", "It changes colour"] },
      { q: "What can the axolotl regenerate?", options: ["Only its tail", "*Limbs, organs and parts of its spinal cord and brain", "Nothing"] },
      { q: "Why are scientists studying it?", options: ["*To improve how human wounds heal", "To make medicine for fish", "Because it's rare"] },
      { q: "Why is the axolotl critically endangered?", options: ["*Pollution, urban development and introduced fish", "It's hunted for food", "Climate change only"] },
      { q: "How does the aye-aye find insect larvae?", options: ["*By tapping on bark and listening for hollow spaces", "By smelling them", "By digging in the ground"] },
      { q: "Why were some aye-ayes killed?", options: ["*They were seen as a sign of bad luck or death", "For food", "For their fur"] },
      { q: "What does vampire bat saliva contain?", options: ["Poison", "*A substance that stops blood from clotting", "Sugar"] },
      { q: "Why do vampire bats share blood with each other?", options: ["*A bat that fails to feed can die within a couple of days", "They have too much", "To make friends with cattle"] },
      { q: "What lights the anglerfish's lure?", options: ["*Bacteria", "The moon", "Electricity"] },
      { q: "What does Finn say \"creepy\" really means?", options: ["Dangerous", "*Unfamiliar", "Ugly"] }
    ],
    finish: [
      "I've spent years reading about creatures that seem to have crawled out of a horror film, and | I've come to believe that the creepier an animal looks, the more interesting its story usually is.",
      "Most salamanders lose their gills and move onto land as adults, but | the axolotl keeps its juvenile features for its entire life.",
      "At night, it taps on tree bark with this finger and | listens for hollow spaces where insect larvae are hiding",
      "A bat that fails to feed can die within a couple of days, | so colony members regurgitate blood to share with hungry companions",
      "Small fish swim towards the light | and are swallowed whole.",
      "But \"creepy\" is just our word for unfamiliar. | When you look closer, you find survival strategies more inventive than anything we could design."
    ]
  },

  /* ============================== 12  FAST FOOD AND SLOW FOOD */
  {
    id: "fast-slow-food-a1",
    title: "Fast Food and Slow Food",
    level: "A1",
    topic: "Food",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Luca compares a burger with his nonna's lunch.",
    text: `Hi, I'm Luca. My dad is Italian, and my mum is English. Today I want to talk about fast food and slow food.

Fast food is quick and cheap. You get a burger and chips in five minutes. It's tasty, but it has a lot of salt, fat and sugar. And you often eat it alone, or in the car.

Slow food is different. My nonna, my grandma, lives in Italy. On Sundays, she cooks for three hours. She uses fresh tomatoes and vegetables from her garden. The whole family sits at a big table and eats for two hours. We talk and laugh.

I like burgers, but I love my nonna's lunch more!`,
    questions: [
      { q: "Where is Luca's dad from?", options: ["Spain", "*Italy", "England"] },
      { q: "What is fast food like?", options: ["*Quick and cheap", "Slow and expensive", "Healthy"] },
      { q: "How long does it take to get a burger?", options: ["One hour", "*Five minutes", "Thirty minutes"] },
      { q: "What does fast food have a lot of?", options: ["*Salt, fat and sugar", "Vitamins", "Water"] },
      { q: "Where do people often eat fast food?", options: ["*Alone, or in the car", "At a big table", "At school"] },
      { q: "Who is Luca's nonna?", options: ["His mum", "*His grandma", "His aunt"] },
      { q: "How long does she cook on Sundays?", options: ["One hour", "*Three hours", "All day"] },
      { q: "Where are her vegetables from?", options: ["*Her garden", "A supermarket", "A restaurant"] },
      { q: "How long does the family eat?", options: ["*Two hours", "Ten minutes", "All day"] },
      { q: "Which does Luca love more?", options: ["Burgers", "*His nonna's lunch", "Pizza"] }
    ],
    finish: [
      "Fast food is | quick and cheap.",
      "It's tasty, but | it has a lot of salt, fat and sugar.",
      "On Sundays, | she cooks for three hours.",
      "The whole family sits at a big table | and eats for two hours.",
      "I like burgers, but | I love my nonna's lunch more!"
    ]
  },

  {
    id: "fast-slow-food-a2",
    title: "Fast Food and Slow Food",
    level: "A2",
    topic: "Food",
    grammar: ["Present Simple", "Past Simple", "Modal Verbs"],
    intro: "Luca explains the Slow Food movement and his family's two worlds.",
    text: `Hi, I'm Luca. I grew up between two very different ways of eating. In London, with my mum, life is busy, and we often eat fast food or ready meals. In Italy, with my dad's family, meals can last for hours.

Fast food has some good points. It's quick, cheap and easy, and it tastes good. But it's usually full of salt, sugar and fat, and it's often eaten quickly, in front of a screen.

Did you know there's an organisation called Slow Food? It started in Italy in the nineteen eighties, when a big fast-food restaurant opened in the centre of Rome. Some people were angry, because they wanted to protect traditional food. They started a movement that is now in more than a hundred and fifty countries.

Slow Food is about three things: food that is good, clean and fair. That means fresh, local food from farmers who are paid properly, and time to enjoy it together.

I'm not saying we should never eat fast food. But I think one slow meal a week with your family is a great idea.`,
    questions: [
      { q: "What two ways of eating did Luca grow up with?", options: ["*Fast and slow", "Hot and cold", "Healthy and unhealthy"] },
      { q: "Where do meals last for hours?", options: ["In London", "*In Italy", "In America"] },
      { q: "What are the good points of fast food?", options: ["*Quick, cheap, easy and tasty", "Healthy and fresh", "Local"] },
      { q: "How is fast food often eaten?", options: ["*Quickly, in front of a screen", "Slowly with family", "In a park"] },
      { q: "Where did Slow Food start?", options: ["In London", "*In Italy", "In France"] },
      { q: "When did it start?", options: ["*In the nineteen eighties", "In the nineteen fifties", "Ten years ago"] },
      { q: "What made some people angry?", options: ["*A big fast-food restaurant opened in the centre of Rome", "Food prices went up", "A market closed"] },
      { q: "How many countries is the movement in now?", options: ["Ten", "Fifty", "*More than a hundred and fifty"] },
      { q: "What three things is Slow Food about?", options: ["Cheap, fast and easy", "*Good, clean and fair", "Hot, fresh and big"] },
      { q: "What does Luca think is a great idea?", options: ["*One slow meal a week with your family", "Never eating fast food", "Eating in restaurants"] }
    ],
    finish: [
      "In London, with my mum, life is busy, and | we often eat fast food or ready meals.",
      "It's quick, cheap and easy, | and it tastes good.",
      "Some people were angry, | because they wanted to protect traditional food.",
      "That means fresh, local food from farmers who are paid properly, | and time to enjoy it together.",
      "I'm not saying we should never eat fast food. | But I think one slow meal a week with your family is a great idea."
    ]
  },

  {
    id: "fast-slow-food-b1",
    title: "Fast Food and Slow Food",
    level: "B1",
    topic: "Food",
    grammar: ["Present Simple", "Passive", "Present Perfect"],
    intro: "Luca weighs up fast food against the Slow Food philosophy.",
    text: `Hi, I'm Luca. With an English mum and an Italian dad, I've grown up between two completely different food cultures. In London, dinner is often something quick between after-school clubs. At my grandparents' house near Bologna, Sunday lunch can easily last three hours.

Let's be fair to fast food first. It's convenient, affordable and consistent, and for busy families or people working long hours, that matters. A burger with friends after a match is one of life's simple pleasures.

However, the problems are well known. Most fast food is highly processed and high in salt, sugar and saturated fat, while being low in fibre. It's also designed to be eaten quickly, which makes it easy to eat more than we need. And the industry relies on cheap ingredients, often produced in ways that harm the environment.

The Slow Food movement was a reaction to this. It began in Italy in the late nineteen eighties, partly in protest at a fast-food chain opening near the Spanish Steps in Rome. Its motto is "good, clean and fair": tasty food, produced sustainably, by farmers who earn a fair income.

My view? Fast food isn't evil, but it shouldn't be the default. Cooking fresh food and sharing it slowly is better for our health, the planet and, honestly, our relationships.`,
    questions: [
      { q: "Where do Luca's grandparents live?", options: ["*Near Bologna", "In Rome", "In London"] },
      { q: "How long can Sunday lunch last?", options: ["One hour", "*Three hours", "All day"] },
      { q: "What does Luca say in favour of fast food?", options: ["*It's convenient, affordable and consistent", "It's healthy", "It's local"] },
      { q: "What is \"one of life's simple pleasures\"?", options: ["*A burger with friends after a match", "Cooking for hours", "Shopping"] },
      { q: "What is most fast food low in?", options: ["Salt", "*Fibre", "Sugar"] },
      { q: "Why is it easy to eat more than we need?", options: ["*Fast food is designed to be eaten quickly", "Portions are small", "It's cheap"] },
      { q: "What does the industry rely on?", options: ["*Cheap ingredients", "Local farmers", "Fresh vegetables"] },
      { q: "When did the Slow Food movement begin?", options: ["*In the late nineteen eighties", "In the nineteen sixties", "In two thousand"] },
      { q: "Where did a fast-food chain open?", options: ["*Near the Spanish Steps in Rome", "In Bologna", "In Milan"] },
      { q: "What is the Slow Food motto?", options: ["Fast, cheap and easy", "*Good, clean and fair", "Eat less, live more"] },
      { q: "What is Luca's view?", options: ["Fast food is evil", "*Fast food isn't evil, but it shouldn't be the default", "Slow food is too slow"] }
    ],
    finish: [
      "In London, dinner is often something quick | between after-school clubs.",
      "It's convenient, affordable and consistent, and | for busy families or people working long hours, that matters.",
      "It's also designed to be eaten quickly, | which makes it easy to eat more than we need.",
      "Its motto is \"good, clean and fair\": | tasty food, produced sustainably, by farmers who earn a fair income.",
      "Fast food isn't evil, | but it shouldn't be the default."
    ]
  },

  {
    id: "fast-slow-food-b2",
    title: "Fast Food and Slow Food",
    level: "B2",
    topic: "Food",
    grammar: ["Present Simple", "Passive", "Present Perfect", "Relative Clauses"],
    intro: "Luca examines both sides of the debate and argues for a middle way.",
    text: `Hi, I'm Luca. My mum is from Manchester and my dad is from a small town near Bologna, so food in our family is a constant cultural negotiation. During term time in England, meals are often squeezed between football practice and homework, and on a really busy evening, that means a takeaway. But every summer, we spend a few weeks with my Italian grandparents, where lunch is a three-hour event involving several courses, endless conversation and at least one argument about politics. Moving between these two worlds has made me think a lot about the debate between fast food and slow food.

Let me start by defending fast food, because it's easy to be snobbish about it. Fast food exists because it meets real needs. It's quick, cheap and predictable, and you know exactly what you'll get. For families where both parents work long shifts, or for someone grabbing a meal between jobs, it can be a practical solution rather than a lifestyle choice. It's also, let's be honest, often delicious, and eating a burger with friends after a match is a genuinely sociable experience.

That said, the criticisms are hard to ignore. Most fast food is ultra-processed, meaning it's been industrially altered and often contains additives you'd never use at home. It tends to be high in salt, sugar and saturated fat and low in fibre and nutrients. Research has linked diets heavy in these foods to obesity, heart disease and type two diabetes. There's an environmental cost, too: intensive meat production, huge amounts of packaging and long supply chains. And because it's designed to be eaten quickly, often in front of a screen or in a car, it can undermine the social side of eating.

The Slow Food movement grew out of exactly these concerns. In the mid nineteen eighties, a fast-food chain planned to open next to the Spanish Steps in Rome, and the protest that followed helped inspire a journalist called Carlo Petrini and his friends to launch an organisation defending traditional, local food. Its philosophy is summed up in three words: good, clean and fair. Good means tasty and seasonal. Clean means produced without harming the environment. Fair means that the people who grow it are paid properly. Today, it has supporters in well over a hundred and fifty countries.

So which side am I on? Neither entirely. Slow food can be expensive and time-consuming, and it's unrealistic to expect every family to cook from scratch every night. But I think we've let speed become the default. My suggestion is a middle way: learn a few simple, fresh recipes, buy local when you can, and protect at least one unhurried meal a week. My nonna would say that's still far too little. But it's a start.`,
    questions: [
      { q: "Why does Luca call food in his family \"a constant cultural negotiation\"?", options: ["*His parents come from different food cultures", "They argue about money", "They never eat together"] },
      { q: "What happens on a really busy evening in England?", options: ["*They have a takeaway", "They skip dinner", "Grandma cooks"] },
      { q: "What does a lunch with his Italian grandparents involve?", options: ["*Several courses, endless conversation and an argument about politics", "A quick sandwich", "A restaurant meal"] },
      { q: "Why does Luca defend fast food first?", options: ["*Because it's easy to be snobbish about it", "Because he loves it", "Because his mum works there"] },
      { q: "For whom can fast food be a practical solution?", options: ["*Families where both parents work long shifts", "Professional chefs", "Farmers"] },
      { q: "What does \"ultra-processed\" mean in the talk?", options: ["*Industrially altered, often with additives", "Cooked slowly", "Grown locally"] },
      { q: "What has research linked diets heavy in these foods to?", options: ["*Obesity, heart disease and type two diabetes", "Better sleep", "Stronger bones"] },
      { q: "Which environmental costs does Luca mention?", options: ["*Intensive meat production, packaging and long supply chains", "Noise", "Water pollution only"] },
      { q: "What helped inspire the Slow Food movement?", options: ["*A protest against a fast-food chain near the Spanish Steps", "A cooking competition", "A government law"] },
      { q: "What does \"clean\" mean in the Slow Food motto?", options: ["Washed food", "*Produced without harming the environment", "Cheap"] },
      { q: "What does Luca say about slow food?", options: ["*It can be expensive and time-consuming", "It's always cheap", "It's easy"] },
      { q: "What does Luca suggest?", options: ["*A middle way with simple fresh recipes and one unhurried meal a week", "Never eating fast food", "Moving to Italy"] }
    ],
    finish: [
      "Moving between these two worlds has made me think a lot | about the debate between fast food and slow food.",
      "For families where both parents work long shifts, or for someone grabbing a meal between jobs, | it can be a practical solution rather than a lifestyle choice.",
      "And because it's designed to be eaten quickly, often in front of a screen or in a car, | it can undermine the social side of eating.",
      "Fair means that the people who grow it | are paid properly.",
      "Slow food can be expensive and time-consuming, and | it's unrealistic to expect every family to cook from scratch every night.",
      "My nonna would say that's still far too little. | But it's a start."
    ]
  },

  /* ============================== 13  FEAR */
  {
    id: "fear-a1",
    title: "Fear",
    level: "A1",
    topic: "Feelings",
    grammar: ["Present Simple", "Present Continuous"],
    intro: "Oscar is afraid of spiders, but he's getting better.",
    text: `Hi, I'm Oscar. Everybody is afraid of something. I'm afraid of spiders!

When I see a spider, my heart beats very fast. My hands are cold, and I want to run away. It's silly, because most spiders in my country are very small, and they can't hurt people.

My sister isn't afraid of spiders. She's afraid of the dark. She sleeps with a small light on. My dad is afraid of high places. He doesn't like planes!

Now I'm trying to be brave. I look at pictures of spiders every day. Last week, I watched a spider in the garden for one minute. I didn't run away!`,
    questions: [
      { q: "What is Oscar afraid of?", options: ["Dogs", "*Spiders", "The dark"] },
      { q: "What does his heart do?", options: ["*It beats very fast", "It stops", "Nothing"] },
      { q: "How are his hands?", options: ["Hot", "*Cold", "Wet"] },
      { q: "What does he want to do?", options: ["*Run away", "Shout", "Cry"] },
      { q: "Why is his fear silly?", options: ["*Most spiders in his country can't hurt people", "Spiders are cute", "He likes spiders"] },
      { q: "What is his sister afraid of?", options: ["Spiders", "*The dark", "Water"] },
      { q: "How does she sleep?", options: ["*With a small light on", "With her mum", "With the TV on"] },
      { q: "What is his dad afraid of?", options: ["Dogs", "*High places", "Spiders"] },
      { q: "What does Oscar look at every day?", options: ["*Pictures of spiders", "Films", "His sister"] },
      { q: "What did he do last week?", options: ["*He watched a spider for one minute", "He touched a spider", "He bought a spider"] }
    ],
    finish: [
      "Everybody is afraid of something. | I'm afraid of spiders!",
      "When I see a spider, | my heart beats very fast.",
      "She sleeps | with a small light on.",
      "He doesn't | like planes!",
      "Last week, I watched a spider in the garden | for one minute."
    ]
  },

  {
    id: "fear-a2",
    title: "Fear",
    level: "A2",
    topic: "Feelings",
    grammar: ["Present Simple", "Past Simple"],
    intro: "What happens in our body when we're scared, and how Oscar beat his fear.",
    text: `Hi, I'm Oscar. Today I want to talk about fear. Everyone feels afraid sometimes, and that's normal. Fear helps us. It tells us when something is dangerous.

When we're scared, our body gets ready to fight or run away. Our heart beats faster, we breathe quickly, and our muscles get ready to move. This happened to our ancestors when they saw a wild animal, and it still happens to us today.

The problem is that sometimes we're afraid of things that aren't really dangerous. A very strong fear like this is called a phobia. I had a phobia of spiders. When I saw one, I screamed and ran out of the room.

Last year, I decided to do something about it. Step by step, I looked at photos, then watched videos, and finally I visited the insect house at the zoo. A keeper showed me a big spider, and I didn't run away.

I'm still not a fan of spiders, but they don't control my life anymore.`,
    questions: [
      { q: "What does fear tell us?", options: ["*When something is dangerous", "When we're hungry", "When we're tired"] },
      { q: "What does our body get ready to do when we're scared?", options: ["Sleep", "*Fight or run away", "Eat"] },
      { q: "What happens to our heart?", options: ["It slows down", "*It beats faster", "It stops"] },
      { q: "When did this happen to our ancestors?", options: ["*When they saw a wild animal", "When they were hungry", "At night"] },
      { q: "What is a phobia?", options: ["A small fear", "*A very strong fear", "A kind of spider"] },
      { q: "What did Oscar do when he saw a spider?", options: ["*He screamed and ran out of the room", "He caught it", "He laughed"] },
      { q: "When did he decide to do something about it?", options: ["Last week", "*Last year", "Five years ago"] },
      { q: "What did he do first?", options: ["Visited the zoo", "*Looked at photos", "Touched a spider"] },
      { q: "Where did he finally go?", options: ["*The insect house at the zoo", "A forest", "A museum"] },
      { q: "Who showed him a big spider?", options: ["His teacher", "*A keeper", "His friend"] },
      { q: "How does Oscar feel about spiders now?", options: ["He loves them", "*He's still not a fan, but they don't control his life", "He's more afraid"] }
    ],
    finish: [
      "Everyone feels afraid sometimes, and | that's normal.",
      "Our heart beats faster, we breathe quickly, and | our muscles get ready to move.",
      "The problem is that sometimes we're afraid of things | that aren't really dangerous.",
      "Step by step, I looked at photos, then watched videos, and | finally I visited the insect house at the zoo.",
      "I'm still not a fan of spiders, but | they don't control my life anymore."
    ]
  },

  {
    id: "fear-b1",
    title: "Fear",
    level: "B1",
    topic: "Feelings",
    grammar: ["Present Simple", "Passive", "Past Simple"],
    intro: "Why we feel fear, what phobias are, and how to face them.",
    text: `Hi, I'm Oscar. Fear has a bad reputation, but without it, humans probably wouldn't have survived. It's the body's alarm system, and it's very good at its job.

When your brain senses danger, a small area deep inside it, called the amygdala, reacts in a fraction of a second, even before you've consciously realised what's happening. It triggers the release of adrenaline, which makes your heart race, your breathing speed up and your muscles tense. This is known as the "fight or flight" response, and it prepared our ancestors to escape from predators.

The trouble is that the same alarm can go off when there's no real threat. When the fear is extreme and out of proportion, it's called a phobia. Common ones include fear of heights, of enclosed spaces and, in my case, spiders. I used to check my bedroom every night before I could sleep.

The good news is that phobias can usually be overcome. Psychologists often recommend facing the fear gradually, in small steps, so the brain learns that the situation is safe. That's exactly what I did, starting with cartoons of spiders and ending, months later, with one sitting on my hand.

So fear isn't the enemy. It just sometimes needs retraining.`,
    questions: [
      { q: "Why does Oscar say we need fear?", options: ["*Without it, humans probably wouldn't have survived", "It's fun", "It makes us strong"] },
      { q: "What does Oscar compare fear to?", options: ["A teacher", "*An alarm system", "A game"] },
      { q: "What is the amygdala?", options: ["*A small area deep inside the brain", "A kind of spider", "A medicine"] },
      { q: "How quickly does it react?", options: ["*In a fraction of a second", "In a few minutes", "After an hour"] },
      { q: "What does adrenaline do?", options: ["Makes you sleepy", "*Makes your heart race and muscles tense", "Makes you hungry"] },
      { q: "What did the \"fight or flight\" response help our ancestors do?", options: ["Find food", "*Escape from predators", "Make fire"] },
      { q: "What is a phobia?", options: ["*An extreme fear that is out of proportion", "A normal fear", "A dream"] },
      { q: "What did Oscar use to do every night?", options: ["*Check his bedroom for spiders", "Leave the light on", "Read a book"] },
      { q: "How do psychologists often recommend facing a fear?", options: ["All at once", "*Gradually, in small steps", "By ignoring it"] },
      { q: "What did Oscar start with?", options: ["A real spider", "*Cartoons of spiders", "A zoo visit"] },
      { q: "What happened months later?", options: ["*A spider sat on his hand", "He bought a pet spider", "He moved house"] }
    ],
    finish: [
      "It's the body's alarm system, and | it's very good at its job.",
      "This is known as the \"fight or flight\" response, and | it prepared our ancestors to escape from predators.",
      "The trouble is that the same alarm can go off | when there's no real threat.",
      "Psychologists often recommend facing the fear gradually, in small steps, | so the brain learns that the situation is safe.",
      "So fear isn't the enemy. | It just sometimes needs retraining."
    ]
  },

  {
    id: "fear-b2",
    title: "Fear",
    level: "B2",
    topic: "Feelings",
    grammar: ["Present Simple", "Passive", "Present Perfect", "Conditionals"],
    intro: "Oscar explores the science of fear, the difference between fear and anxiety, and how phobias are treated.",
    text: `Hi, I'm Oscar. If you could switch off fear forever, would you? It's tempting. No more nerves before exams, no more heart-pounding moments in the dark. But after doing a project on fear for science, I'm convinced it would be a terrible idea, because fear is one of the main reasons our species is still here.

Here's what happens. When your senses pick up something potentially dangerous, like a sudden movement or a loud noise, the information reaches a small, almond-shaped part of the brain called the amygdala. It reacts incredibly quickly, often before the thinking part of your brain has even worked out what's going on. That's why you can jump back from a stick on the path before realising it isn't a snake. The amygdala signals for stress hormones, especially adrenaline, to be released. Your heart beats faster to pump blood to your muscles, your breathing quickens, your pupils widen, and digestion is put on hold. Your whole body is prepared for what's known as "fight, flight or freeze".

For our ancestors, this was a life-saver. Those who reacted quickly to predators survived and passed on their genes. The problem is that our alarm system hasn't been updated for modern life. It can be triggered by an exam, a presentation or a message that says, "We need to talk." It's also worth distinguishing between fear, which is a reaction to an immediate threat, and anxiety, which is a longer-lasting worry about something that might happen.

When fear becomes extreme and irrational, it's called a phobia. Some of the most common are arachnophobia, the fear of spiders; acrophobia, the fear of heights; and glossophobia, the fear of public speaking, which is thought to affect a huge number of people. I had arachnophobia so badly that I wouldn't go into the garden shed.

The encouraging part is that phobias respond well to treatment. One of the most widely used approaches is called exposure therapy. The person is introduced to what they fear very gradually, in a safe and controlled way, starting with something easy, like a drawing, and moving step by step towards the real thing. Over time, the brain learns that the feared object isn't actually dangerous, and the alarm stops going off so loudly.

I followed a version of this myself, and now I can calmly carry a spider out of the house in a glass. I'm not saying I enjoy it. But I've learned that courage isn't the absence of fear. It's deciding that something else matters more.`,
    questions: [
      { q: "Why does Oscar think switching off fear would be a terrible idea?", options: ["It would be boring", "*Fear is one of the main reasons our species is still here", "Exams would be harder"] },
      { q: "What did Oscar do a project on?", options: ["Spiders", "*Fear", "The brain"] },
      { q: "What shape is the amygdala?", options: ["Round", "*Almond-shaped", "Square"] },
      { q: "Why can you jump back from a stick before realising it isn't a snake?", options: ["*The amygdala reacts before the thinking part of the brain", "Your eyes are bad", "You're tired"] },
      { q: "What happens to digestion when you're afraid?", options: ["It speeds up", "*It's put on hold", "Nothing"] },
      { q: "Why was fear a life-saver for our ancestors?", options: ["*Those who reacted quickly to predators survived", "They didn't have homes", "They were very strong"] },
      { q: "What does Oscar say about our alarm system?", options: ["It's perfect for modern life", "*It hasn't been updated for modern life", "It doesn't work"] },
      { q: "What is the difference between fear and anxiety?", options: ["*Fear is about an immediate threat; anxiety is a longer-lasting worry", "They are the same", "Anxiety is stronger"] },
      { q: "What is glossophobia?", options: ["Fear of spiders", "Fear of heights", "*Fear of public speaking"] },
      { q: "How bad was Oscar's arachnophobia?", options: ["*He wouldn't go into the garden shed", "He couldn't sleep", "He left school"] },
      { q: "What happens in exposure therapy?", options: ["*The person is introduced to what they fear very gradually", "The person avoids the fear", "The person takes medicine"] },
      { q: "What does Oscar say courage is?", options: ["Not feeling fear", "*Deciding that something else matters more than fear", "Being strong"] }
    ],
    finish: [
      "It's tempting. | No more nerves before exams, no more heart-pounding moments in the dark.",
      "It reacts incredibly quickly, | often before the thinking part of your brain has even worked out what's going on.",
      "Those who reacted quickly to predators | survived and passed on their genes.",
      "The problem is that our alarm system | hasn't been updated for modern life.",
      "Over time, the brain learns that the feared object isn't actually dangerous, and | the alarm stops going off so loudly.",
      "But I've learned that courage isn't the absence of fear. | It's deciding that something else matters more."
    ]
  },

  /* ============================== 14  GETTING AROUND TOWN */
  {
    id: "around-town-a1",
    title: "Getting Around Town",
    level: "A1",
    topic: "Directions",
    grammar: ["Imperatives", "Prepositions"],
    intro: "Follow Ellie on the map from the train station to the cinema.",
    image: "images/town-map.svg",
    imageAlt: "Map of the town of Millbrook, with streets, shops and other buildings.",
    text: `Hi, I'm Ellie, and I live in Millbrook. Look at the map. My friend Tom is at the train station. He wants to go to the cinema. Let's help him!

Come out of the train station. Turn left into Park Road. Walk along Park Road. The church and the café are on your left. The park is on your right.

At the corner, turn right into Church Street. Go straight on. The park is on your right, and the museum is on your left.

Cross High Street. The cinema is on your left. It's opposite the bakery.

It's easy, and it only takes five minutes. Enjoy the film, Tom!`,
    questions: [
      { q: "Where is Tom?", options: ["At school", "*At the train station", "At the café"] },
      { q: "Where does he want to go?", options: ["The museum", "*The cinema", "The park"] },
      { q: "Which road do you turn into first?", options: ["High Street", "*Park Road", "River Lane"] },
      { q: "Do you turn left or right into Park Road?", options: ["Right", "*Left", "You don't turn"] },
      { q: "What is on your right in Park Road?", options: ["The school", "*The park", "The bank"] },
      { q: "Which street do you turn into at the corner?", options: ["Market Street", "*Church Street", "Station Road"] },
      { q: "What is on your left in Church Street?", options: ["The library", "*The museum", "The hospital"] },
      { q: "Which street do you cross?", options: ["Park Road", "*High Street", "River Lane"] },
      { q: "What is opposite the cinema?", options: ["The post office", "*The bakery", "The pharmacy"] },
      { q: "How long does it take?", options: ["Two minutes", "*Five minutes", "Twenty minutes"] }
    ],
    finish: [
      "Come out of the train station. | Turn left into Park Road.",
      "The church and the café are on your left. | The park is on your right.",
      "At the corner, | turn right into Church Street.",
      "Cross High Street. | The cinema is on your left.",
      "It's easy, and | it only takes five minutes."
    ]
  },

  {
    id: "around-town-a2",
    title: "Getting Around Town",
    level: "A2",
    topic: "Directions",
    grammar: ["Imperatives", "Prepositions", "Future"],
    intro: "Follow Ellie's directions on the map from the bus station to the library.",
    image: "images/town-map.svg",
    imageAlt: "Map of the town of Millbrook, with streets, shops and other buildings.",
    text: `Hi, I'm Ellie. My cousin Sam is visiting me in Millbrook. He's just arrived at the bus station, and I'm waiting for him at the library. Here's the message I'm sending him. Look at the map and follow the route.

"Hi Sam! When you come out of the bus station, you're in Market Street. Turn right and walk to the end of the street. You'll see the hospital in front of you, on the other side of the road.

Turn left into High Street. Walk past the bank and the museum. They're on your right. On your left, you'll see a pharmacy and a cinema.

Cross Church Street and keep going straight along High Street. Now the park is on your right, and the bakery and the post office are on your left.

At the end of the park, cross Station Road. The library is on the corner, on your right. It's opposite the supermarket. I'm waiting outside. Don't get lost!"`,
    questions: [
      { q: "Where has Sam just arrived?", options: ["At the train station", "*At the bus station", "At the school"] },
      { q: "Where is Ellie waiting?", options: ["At the café", "*At the library", "At the park"] },
      { q: "Which street are you in when you come out of the bus station?", options: ["High Street", "*Market Street", "Church Street"] },
      { q: "Which way do you turn first?", options: ["Left", "*Right", "You go straight on"] },
      { q: "What will Sam see in front of him at the end of Market Street?", options: ["The school", "*The hospital", "The bank"] },
      { q: "Which street do you turn into next?", options: ["Park Road", "*High Street", "River Lane"] },
      { q: "What is on your right after you turn?", options: ["*The bank and the museum", "The cinema", "The bakery"] },
      { q: "What do you see on your left?", options: ["*A pharmacy and a cinema", "A church", "A school"] },
      { q: "Which street do you cross first?", options: ["Station Road", "*Church Street", "Market Street"] },
      { q: "What is on your right after Church Street?", options: ["The museum", "*The park", "The supermarket"] },
      { q: "Where is the library?", options: ["*On the corner of High Street and Station Road", "Next to the school", "Opposite the hospital"] },
      { q: "What is opposite the library?", options: ["The post office", "*The supermarket", "The church"] }
    ],
    finish: [
      "When you come out of the bus station, | you're in Market Street.",
      "You'll see the hospital in front of you, | on the other side of the road.",
      "Walk past the bank and the museum. | They're on your right.",
      "Cross Church Street and | keep going straight along High Street.",
      "The library is on the corner, on your right. | It's opposite the supermarket."
    ]
  },

  {
    id: "around-town-b1",
    title: "Getting Around Town",
    level: "B1",
    topic: "Directions",
    grammar: ["Imperatives", "Prepositions", "Future", "Relative Clauses"],
    intro: "Ellie compares two routes from the school to the post office: the short cut and the safe way.",
    image: "images/town-map.svg",
    imageAlt: "Map of the town of Millbrook, with streets, shops and other buildings.",
    text: `Hi, I'm Ellie. A new student has just joined our class, and she asked me how to get from school to the post office in Millbrook. There are two good ways, so look at the map while I explain both.

The quickest way is through the park. When you leave school, you'll be in Park Road. Turn right and walk to the corner of Church Street. Cross over to the park gate, which is right in front of you on the corner. Follow the path that goes diagonally across the park, all the way to the gate at the opposite corner, next to Station Road and High Street. Then cross High Street carefully. The post office is directly in front of you, on the corner. It takes about four minutes.

However, the park closes at sunset, so in winter you'll need the other route. Turn right out of school, as before, but this time turn left into Church Street and walk along the side of the park, with the museum on your left. At the traffic lights, turn right into High Street. Walk past the bakery, and the post office is the next building on your left. This way takes about two minutes longer, but it's well lit.

Either way, if you get lost, just ask someone. People here are really friendly.`,
    questions: [
      { q: "Who asked Ellie for directions?", options: ["Her cousin", "*A new student", "A tourist"] },
      { q: "How many good ways are there?", options: ["One", "*Two", "Three"] },
      { q: "What is the quickest way?", options: ["*Through the park", "Along River Lane", "By bus"] },
      { q: "Which road are you in when you leave school?", options: ["High Street", "*Park Road", "Market Street"] },
      { q: "Which way do you turn when you leave school?", options: ["Left", "*Right", "Straight on"] },
      { q: "Where is the first park gate?", options: ["*On the corner of Church Street and Park Road", "Next to the library", "Opposite the hospital"] },
      { q: "How does the path go across the park?", options: ["Around the edge", "*Diagonally", "In a circle"] },
      { q: "Which street must you cross carefully after the park?", options: ["Church Street", "*High Street", "River Lane"] },
      { q: "Why do you need the other route in winter?", options: ["It's colder", "*The park closes at sunset", "The path is closed"] },
      { q: "What is on your left as you walk along Church Street?", options: ["The church", "*The museum", "The cinema"] },
      { q: "What do you walk past in High Street before the post office?", options: ["*The bakery", "The bank", "The library"] },
      { q: "Why is the second route better in the dark?", options: ["*It's well lit", "It's shorter", "It's quieter"] }
    ],
    finish: [
      "There are two good ways, so | look at the map while I explain both.",
      "Follow the path that goes diagonally across the park, | all the way to the gate at the opposite corner, next to Station Road and High Street.",
      "The post office is directly in front of you, | on the corner.",
      "However, the park closes at sunset, | so in winter you'll need the other route.",
      "This way takes about two minutes longer, | but it's well lit."
    ]
  },

  {
    id: "around-town-b2",
    title: "Getting Around Town",
    level: "B2",
    topic: "Directions",
    grammar: ["Imperatives", "Prepositions", "Relative Clauses", "Comparatives & Superlatives"],
    intro: "Ellie gives a visitor three routes from the station to the hospital and explains the pros and cons of each.",
    image: "images/town-map.svg",
    imageAlt: "Map of the town of Millbrook, with streets, shops and other buildings.",
    text: `Hi, I'm Ellie. Last weekend, a woman stopped me outside Millbrook train station and asked how to get to the hospital, where she was visiting her father. I realised that, depending on what you want, there are at least three sensible routes, and each has its advantages. So get the map in front of you, and let's go through them.

The most direct route is along Park Road. As you come out of the station, turn left, so that the church and the café are on your left and the park is on your right. Keep going straight along Park Road, crossing Church Street. You'll pass the school on your left. When you reach Market Street, with the sports centre on the far corner, turn right. The hospital entrance is a little way down Market Street, on your left-hand side. It's about eight minutes on foot, and it's almost impossible to get lost, because you only make one turn.

If you'd like to pick something up on the way, say flowers or a card, it's better to go along High Street. Turn left out of the station, then take the first right into Station Road and walk down the side of the library until you reach the junction with High Street. Turn left. You'll pass the post office and the bakery on your right, and on the other side of Church Street, the cinema and the pharmacy, which is handy if you need anything for a patient. At the end of High Street, the hospital is diagonally opposite, on the far corner of Market Street. This route takes a couple of minutes longer, but it's busier and has more shops.

The third option is the one I'd recommend if you've got time and the weather's nice. Walk all the way down Station Road, past the supermarket, until you reach River Lane. Turn left and follow the river. It's a lovely walk, and you'll see Swan Bridge on your right, crossing over to the other side of the River Mill. Carry on until River Lane meets Market Street, then turn left and walk up past the bus station. Cross High Street, and you'll find the hospital immediately on your right. It's the longest route, probably fifteen minutes, but it's flat, quiet and green.

In the end, she chose the river route, and told me afterwards that it was the most relaxing part of her day. So if anyone asks you the way, remember that the fastest route isn't always the best one.`,
    questions: [
      { q: "Why was the woman going to the hospital?", options: ["*To visit her father", "To start a new job", "To see a doctor"] },
      { q: "Which way do you turn out of the station on the direct route?", options: ["Right", "*Left", "Straight on"] },
      { q: "Which street do you cross on Park Road?", options: ["Station Road", "*Church Street", "High Street"] },
      { q: "What is on your left on Park Road after Church Street?", options: ["The museum", "*The school", "The bank"] },
      { q: "Where is the hospital entrance on the direct route?", options: ["*On Market Street, on your left", "On Park Road", "On High Street, on your right"] },
      { q: "Why is it almost impossible to get lost on the direct route?", options: ["There are signs", "*You only make one turn", "It's very short"] },
      { q: "Why might you choose the High Street route?", options: ["*To pick something up on the way", "It's quieter", "It's shorter"] },
      { q: "Which building do you walk down the side of in Station Road?", options: ["The supermarket", "*The library", "The church"] },
      { q: "Why is the pharmacy handy?", options: ["*If you need anything for a patient", "It sells flowers", "It's next to the station"] },
      { q: "Where do you turn left at the river?", options: ["*Into River Lane", "Into Church Street", "Onto Swan Bridge"] },
      { q: "What do you walk past in Market Street on the river route?", options: ["The school", "*The bus station", "The museum"] },
      { q: "What lesson does Ellie draw at the end?", options: ["Always take the bus", "*The fastest route isn't always the best one", "Never walk by the river"] }
    ],
    finish: [
      "I realised that, depending on what you want, | there are at least three sensible routes, and each has its advantages.",
      "As you come out of the station, turn left, | so that the church and the café are on your left and the park is on your right.",
      "At the end of High Street, the hospital is diagonally opposite, | on the far corner of Market Street.",
      "Carry on until River Lane meets Market Street, | then turn left and walk up past the bus station.",
      "It's the longest route, probably fifteen minutes, | but it's flat, quiet and green.",
      "So if anyone asks you the way, remember that | the fastest route isn't always the best one."
    ]
  },

  /* ============================== 15  HALLOWEEN */
  {
    id: "halloween-a1",
    title: "Halloween",
    level: "A1",
    topic: "Holidays",
    grammar: ["Present Simple"],
    intro: "Freya tells us about Halloween in Scotland.",
    text: `Hi, I'm Freya, and I live in Scotland. My favourite holiday is Halloween. It's on the thirty-first of October.

On Halloween, children wear scary costumes. This year, I'm a witch, and my brother is a vampire.

In the evening, we go from house to house. In Scotland, we don't just say "Trick or treat!" We sing a song or tell a joke, and then people give us sweets.

At home, we make lanterns. We cut faces into pumpkins and put candles inside. They look scary in the dark!

We also play a game called apple bobbing. Apples are in a bowl of water, and you catch them with your mouth. It's very wet and very funny!`,
    questions: [
      { q: "Where does Freya live?", options: ["In England", "*In Scotland", "In Ireland"] },
      { q: "When is Halloween?", options: ["*On the thirty-first of October", "On the first of November", "In December"] },
      { q: "What do children wear?", options: ["*Scary costumes", "School uniforms", "Swimsuits"] },
      { q: "What is Freya this year?", options: ["A ghost", "*A witch", "A cat"] },
      { q: "What is her brother?", options: ["A witch", "*A vampire", "A skeleton"] },
      { q: "What do children in Scotland do before they get sweets?", options: ["*Sing a song or tell a joke", "Dance", "Pay money"] },
      { q: "What do they make at home?", options: ["Cakes", "*Lanterns", "Masks"] },
      { q: "What do they put inside the pumpkins?", options: ["Sweets", "*Candles", "Water"] },
      { q: "What is the game called?", options: ["Pumpkin racing", "*Apple bobbing", "Ghost hunting"] },
      { q: "How do you catch the apples?", options: ["With your hands", "*With your mouth", "With a spoon"] }
    ],
    finish: [
      "This year, I'm a witch, and | my brother is a vampire.",
      "In the evening, we go | from house to house.",
      "We sing a song or tell a joke, and | then people give us sweets.",
      "We cut faces into pumpkins and | put candles inside.",
      "It's very wet | and very funny!"
    ]
  },

  {
    id: "halloween-a2",
    title: "Halloween",
    level: "A2",
    topic: "Holidays",
    grammar: ["Past Simple", "Present Simple"],
    intro: "Where Halloween comes from, and why the first lanterns weren't pumpkins.",
    text: `Hi, I'm Freya, and I live in Scotland. Most people think Halloween comes from America, but it actually started here, in Scotland and Ireland, more than two thousand years ago.

The Celts celebrated a festival called Samhain at the end of October. It was the end of summer and the start of the dark, cold winter. People believed that on this night, the spirits of the dead came back to visit the living. To frighten bad spirits, people wore masks and lit big fires.

They also made lanterns, but not from pumpkins. They used turnips! They cut scary faces into them and put a candle inside. Later, people from Scotland and Ireland moved to America, where pumpkins were bigger and easier to carve.

Some old traditions still exist here. Children go "guising". They dress up and visit houses, but before they get sweets, they have to tell a joke or sing a song.

Other countries have their own celebrations. In Mexico, for example, families remember people who have died during the Day of the Dead, with flowers, food and music.`,
    questions: [
      { q: "Where did Halloween actually start?", options: ["In America", "*In Scotland and Ireland", "In Mexico"] },
      { q: "How long ago did it start?", options: ["One hundred years ago", "*More than two thousand years ago", "Fifty years ago"] },
      { q: "What was the Celtic festival called?", options: ["*Samhain", "Guising", "Hallow"] },
      { q: "What did people believe happened on this night?", options: ["*The spirits of the dead came back", "It snowed", "The sun didn't set"] },
      { q: "What did people do to frighten bad spirits?", options: ["*Wore masks and lit big fires", "Sang songs", "Stayed at home"] },
      { q: "What were the first lanterns made from?", options: ["Pumpkins", "*Turnips", "Apples"] },
      { q: "Why did people in America use pumpkins?", options: ["*They were bigger and easier to carve", "They were cheaper", "They were orange"] },
      { q: "What is \"guising\"?", options: ["*Dressing up and visiting houses", "Carving pumpkins", "Making costumes"] },
      { q: "What must children do before they get sweets?", options: ["Say thank you", "*Tell a joke or sing a song", "Pay money"] },
      { q: "What do families in Mexico do during the Day of the Dead?", options: ["*Remember people who have died", "Carve turnips", "Go to school"] }
    ],
    finish: [
      "Most people think Halloween comes from America, but | it actually started here, in Scotland and Ireland, more than two thousand years ago.",
      "It was the end of summer and | the start of the dark, cold winter.",
      "They also made lanterns, | but not from pumpkins.",
      "Later, people from Scotland and Ireland moved to America, | where pumpkins were bigger and easier to carve.",
      "They dress up and visit houses, but | before they get sweets, they have to tell a joke or sing a song."
    ]
  },

  {
    id: "halloween-b1",
    title: "Halloween",
    level: "B1",
    topic: "Holidays",
    grammar: ["Past Simple", "Passive"],
    intro: "Freya traces Halloween from an ancient Celtic festival to a global celebration.",
    text: `Hi, I'm Freya, and I'm from Scotland. Every October, I hear people complain that Halloween is just an American import. As a Scot, I find that quite funny, because its roots are much closer to home.

Over two thousand years ago, the Celts in Scotland, Ireland and other parts of northern Europe celebrated a festival called Samhain. It marked the end of the harvest and the beginning of winter, which they saw as a time when the boundary between the living and the dead became thin. To protect themselves from wandering spirits, people lit bonfires and wore disguises so they wouldn't be recognised.

Later, the Christian church set the first of November as All Saints' Day, also called All Hallows' Day. The evening before became All Hallows' Eve, which was gradually shortened to Halloween.

Many traditions were carried to America in the nineteenth century by Scottish and Irish emigrants. There, turnip lanterns became pumpkin lanterns, and guising, where children perform a song or a joke in exchange for treats, slowly turned into trick-or-treating.

Today, Halloween is celebrated around the world in very different ways. In some American cities, children trick-or-treat at shops instead of houses. Halloween has travelled a long way, but it started right here.`,
    questions: [
      { q: "What do people complain about every October?", options: ["*That Halloween is just an American import", "That it's too cold", "That there are no sweets"] },
      { q: "What did Samhain mark?", options: ["The start of summer", "*The end of the harvest and the beginning of winter", "The new year"] },
      { q: "What did the Celts believe about that time?", options: ["*The boundary between the living and the dead became thin", "It was lucky", "Animals could talk"] },
      { q: "Why did people wear disguises?", options: ["For fun", "*So they wouldn't be recognised by spirits", "To keep warm"] },
      { q: "What did the church set on the first of November?", options: ["Christmas", "*All Saints' Day", "Bonfire Night"] },
      { q: "What was the evening before called?", options: ["*All Hallows' Eve", "Samhain", "Guy Fawkes Night"] },
      { q: "Who carried the traditions to America?", options: ["*Scottish and Irish emigrants", "English kings", "American tourists"] },
      { q: "When did that happen?", options: ["*In the nineteenth century", "Two thousand years ago", "Last century"] },
      { q: "What did turnip lanterns become?", options: ["Candles", "*Pumpkin lanterns", "Masks"] },
      { q: "What did guising turn into?", options: ["Carving", "*Trick-or-treating", "Apple bobbing"] },
      { q: "Where do children trick-or-treat in some American cities?", options: ["*At shops", "At school", "At the cinema"] }
    ],
    finish: [
      "It marked the end of the harvest and the beginning of winter, | which they saw as a time when the boundary between the living and the dead became thin.",
      "To protect themselves from wandering spirits, | people lit bonfires and wore disguises so they wouldn't be recognised.",
      "The evening before became All Hallows' Eve, | which was gradually shortened to Halloween.",
      "There, turnip lanterns became pumpkin lanterns, and | guising",
      "Halloween has travelled a long way, | but it started right here."
    ]
  },

  {
    id: "halloween-b2",
    title: "Halloween",
    level: "B2",
    topic: "Holidays",
    grammar: ["Past Simple", "Passive", "Past Perfect", "Relative Clauses"],
    intro: "Freya on the ancient roots, the journey and the many faces of Halloween around the world.",
    text: `Hi, I'm Freya, and I live just outside Edinburgh. Every autumn, someone tells me that Halloween is a commercial American holiday that has been forced on the rest of the world. I understand why people think that, given the giant inflatable pumpkins and the mountains of plastic costumes in the shops. But as a Scot, I always feel the need to point out that the story actually begins much closer to home.

More than two thousand years ago, Celtic communities in what is now Ireland, Scotland and parts of northern Europe celebrated Samhain, pronounced "sow-in". It took place at the end of October, when the harvest had been gathered and the long, dark winter was about to begin. The Celts believed that, on this night, the barrier between the world of the living and the world of the dead became unusually thin. Spirits were thought to wander freely, some of them friendly, others less so. Huge bonfires were lit, and people disguised themselves in animal skins or masks, partly so that harmful spirits wouldn't recognise them.

When Christianity spread, the church established the first of November as All Saints' Day, also known as All Hallows' Day, and many older customs became attached to the evening before. All Hallows' Eve was eventually shortened to the word we use today.

What I love is how the traditions changed as they travelled. In Scotland and Ireland, people carved frightening faces into turnips and placed a glowing coal or candle inside to keep evil spirits away. In the nineteenth century, large numbers of Scottish and Irish emigrants moved to North America, bringing their customs with them. They discovered that pumpkins were not only plentiful but also much easier to carve, and the jack-o'-lantern was born. Similarly, guising, where children in disguise had to earn their treats with a song, a poem or a joke, gradually developed into the simpler trick-or-treating that's now seen in films all over the world.

Today, the festival is celebrated in remarkably different ways. In Edinburgh, there's a spectacular fire festival marking the end of summer. In Dublin, people gather for a parade. Mexico's Day of the Dead, at the beginning of November, is often confused with Halloween, but it's a separate and deeply meaningful celebration, in which families decorate altars to honour relatives who have died.

So, yes, the plastic skeletons may be made far away. But when you carve a pumpkin this October, you're continuing a tradition that started around Celtic bonfires thousands of years ago.`,
    questions: [
      { q: "What do people tell Freya every autumn?", options: ["*Halloween is a commercial American holiday", "Halloween is dangerous", "Halloween is boring"] },
      { q: "What does Freya point out?", options: ["*The story begins much closer to home", "Halloween is a new holiday", "Scotland doesn't celebrate it"] },
      { q: "When did Samhain take place?", options: ["*At the end of October", "In the middle of summer", "At New Year"] },
      { q: "What did the Celts believe happened on that night?", options: ["*The barrier between the living and the dead became thin", "The sun didn't rise", "Animals could speak"] },
      { q: "Why did people disguise themselves?", options: ["For a competition", "*So that harmful spirits wouldn't recognise them", "To keep warm"] },
      { q: "What did the church establish on the first of November?", options: ["*All Saints' Day", "Christmas", "Samhain"] },
      { q: "What did people in Scotland and Ireland carve?", options: ["Pumpkins", "*Turnips", "Apples"] },
      { q: "What did emigrants discover about pumpkins?", options: ["*They were plentiful and much easier to carve", "They tasted better", "They glowed in the dark"] },
      { q: "What did children in disguise have to do in guising?", options: ["*Earn their treats with a song, a poem or a joke", "Pay for sweets", "Play tricks"] },
      { q: "What takes place in Edinburgh?", options: ["A parade", "*A spectacular fire festival", "A pumpkin competition"] },
      { q: "What does Freya say about Mexico's Day of the Dead?", options: ["*It's a separate and deeply meaningful celebration", "It's the same as Halloween", "It's in October"] },
      { q: "What are you continuing when you carve a pumpkin?", options: ["*A tradition that started around Celtic bonfires", "An American custom", "A modern trend"] }
    ],
    finish: [
      "I understand why people think that, | given the giant inflatable pumpkins and the mountains of plastic costumes in the shops.",
      "It took place at the end of October, | when the harvest had been gathered and the long, dark winter was about to begin.",
      "Huge bonfires were lit, and | people disguised themselves in animal skins or masks",
      "They discovered that pumpkins were not only plentiful | but also much easier to carve, and the jack-o'-lantern was born.",
      "Mexico's Day of the Dead, at the beginning of November, is often confused with Halloween, but | it's a separate and deeply meaningful celebration",
      "So, yes, | the plastic skeletons may be made far away."
    ]
  },

  /* ============================== 16  HEALTHY DIET */
  {
    id: "healthy-diet-a1",
    title: "Healthy Diet",
    level: "A1",
    topic: "Food",
    grammar: ["Present Simple", "Countability"],
    intro: "Hannah tells us how she eats healthily.",
    text: `Hi, I'm Hannah. I want to be healthy and strong, so I try to eat well.

For breakfast, I have porridge with a banana. At school, I eat a sandwich, an apple and some carrots. In the evening, we have fish or chicken with vegetables and rice.

I eat five pieces of fruit and vegetables every day. I like oranges, strawberries and tomatoes. I don't like broccoli!

I drink a lot of water. I don't drink cola, because it has a lot of sugar.

I love chocolate, but I only eat a little at the weekend. Healthy food is good for my body and my brain.`,
    questions: [
      { q: "Why does Hannah try to eat well?", options: ["*She wants to be healthy and strong", "Her mum tells her", "She's a doctor"] },
      { q: "What does she have for breakfast?", options: ["Toast and jam", "*Porridge with a banana", "Eggs"] },
      { q: "What does she eat at school?", options: ["Pizza", "*A sandwich, an apple and some carrots", "Chips"] },
      { q: "What do they have in the evening?", options: ["*Fish or chicken with vegetables and rice", "Burgers", "Pasta"] },
      { q: "How many pieces of fruit and vegetables does she eat every day?", options: ["Three", "*Five", "Ten"] },
      { q: "What doesn't she like?", options: ["Oranges", "*Broccoli", "Tomatoes"] },
      { q: "What does she drink a lot of?", options: ["Milk", "Juice", "*Water"] },
      { q: "Why doesn't she drink cola?", options: ["It's expensive", "*It has a lot of sugar", "It's cold"] },
      { q: "When does she eat chocolate?", options: ["Every day", "*At the weekend", "Never"] },
      { q: "What is healthy food good for?", options: ["*Her body and her brain", "Her hair", "Her phone"] }
    ],
    finish: [
      "I want to be healthy and strong, | so I try to eat well.",
      "At school, I eat a sandwich, | an apple and some carrots.",
      "I like oranges, strawberries and tomatoes. | I don't like broccoli!",
      "I don't drink cola, | because it has a lot of sugar.",
      "Healthy food is good | for my body and my brain."
    ]
  },

  {
    id: "healthy-diet-a2",
    title: "Healthy Diet",
    level: "A2",
    topic: "Food",
    grammar: ["Modal Verbs", "Countability", "Present Simple"],
    intro: "What a balanced plate looks like, explained by Hannah.",
    text: `Hi, I'm Hannah. In our biology class, we learned about a healthy diet, and I was surprised. It isn't about eating only salad! It's about balance.

Imagine your plate. About a third of it should be fruit and vegetables. Doctors say we should eat at least five portions a day. Another third should be starchy food, like bread, rice, pasta or potatoes. These give us energy.

The rest of the plate is for protein and dairy. Protein, from fish, eggs, beans or meat, helps our bodies grow and repair themselves. Dairy, like milk, cheese and yoghurt, is good for our bones and teeth.

Sugar, salt and fat aren't bad in small amounts, but we often eat too much. A can of cola, for example, has more sugar than you should have in a whole day.

Don't forget water! We need about six to eight glasses a day.

I still have pizza with my friends. But now I know what my body needs.`,
    questions: [
      { q: "Where did Hannah learn about a healthy diet?", options: ["*In biology class", "From a book", "From her mum"] },
      { q: "What surprised Hannah?", options: ["*A healthy diet is about balance", "Salad is unhealthy", "Pizza is healthy"] },
      { q: "How much of your plate should be fruit and vegetables?", options: ["Half", "*About a third", "A quarter"] },
      { q: "How many portions of fruit and vegetables should we eat a day?", options: ["Two", "*At least five", "Ten"] },
      { q: "What do starchy foods give us?", options: ["*Energy", "Protein", "Water"] },
      { q: "Which of these is a starchy food?", options: ["Fish", "*Rice", "Cheese"] },
      { q: "What does protein help our bodies do?", options: ["*Grow and repair themselves", "Sleep", "Think faster"] },
      { q: "What is dairy good for?", options: ["*Bones and teeth", "Hair", "Eyes"] },
      { q: "What does Hannah say about a can of cola?", options: ["*It has more sugar than you should have in a whole day", "It's healthy", "It has no sugar"] },
      { q: "How many glasses of water do we need a day?", options: ["Two or three", "*Six to eight", "Fifteen"] }
    ],
    finish: [
      "It isn't about eating only salad! | It's about balance.",
      "Another third should be starchy food, | like bread, rice, pasta or potatoes.",
      "Dairy, like milk, cheese and yoghurt, | is good for our bones and teeth.",
      "Sugar, salt and fat aren't bad in small amounts, but | we often eat too much.",
      "I still have pizza with my friends. | But now I know what my body needs."
    ]
  },

  {
    id: "healthy-diet-b1",
    title: "Healthy Diet",
    level: "B1",
    topic: "Food",
    grammar: ["Modal Verbs", "Countability", "Present Simple"],
    intro: "Hannah separates food myths from facts.",
    text: `Hi, I'm Hannah. There's so much confusing advice about food online that it's hard to know what to believe. One video says carbs are evil, another says eggs are dangerous. So for a school project, I looked at what doctors and nutritionists actually recommend.

The main message is balance, not banning things. Official guidelines suggest that fruit and vegetables should make up over a third of what we eat, ideally at least five different portions a day. Another third or so should be starchy foods like wholegrain bread, rice, pasta or potatoes, which provide slow-release energy. The rest should come from protein, such as beans, fish, eggs and meat, plus some dairy or alternatives for calcium.

Teenagers have particular needs, because our bodies are growing quickly. We need plenty of calcium for our bones and iron for our blood, and skipping breakfast can make it much harder to concentrate in the morning.

The biggest problem for most people isn't one food, but how much sugar and salt we get without noticing, especially from fizzy drinks, ready meals and snacks.

My conclusion? Eat a variety of real food, drink water, and enjoy treats occasionally without feeling guilty. A doughnut won't ruin your health. A diet of doughnuts might.`,
    questions: [
      { q: "Why is it hard to know what to believe about food?", options: ["*There's so much confusing advice online", "Doctors don't agree", "Food changes"] },
      { q: "What did Hannah do for a school project?", options: ["Cooked a meal", "*Looked at what doctors and nutritionists recommend", "Interviewed chefs"] },
      { q: "What is the main message?", options: ["*Balance, not banning things", "Eat less", "Never eat sugar"] },
      { q: "How much of what we eat should be fruit and vegetables?", options: ["*Over a third", "A tenth", "All of it"] },
      { q: "What do starchy foods provide?", options: ["*Slow-release energy", "Calcium", "Iron"] },
      { q: "What is dairy important for?", options: ["*Calcium", "Energy", "Sugar"] },
      { q: "Why do teenagers have particular needs?", options: ["*Their bodies are growing quickly", "They do more sport", "They sleep more"] },
      { q: "What is iron needed for?", options: ["Bones", "*Blood", "Teeth"] },
      { q: "What can skipping breakfast do?", options: ["*Make it harder to concentrate", "Make you thinner", "Give you energy"] },
      { q: "What is the biggest problem for most people?", options: ["*Sugar and salt they get without noticing", "Eating fruit", "Drinking water"] },
      { q: "What does Hannah say about doughnuts?", options: ["*One won't ruin your health, but a diet of them might", "They are always bad", "They're healthy"] }
    ],
    finish: [
      "One video says carbs are evil, | another says eggs are dangerous.",
      "The main message is balance, | not banning things.",
      "We need plenty of calcium for our bones | and iron for our blood",
      "The biggest problem for most people isn't one food, but | how much sugar and salt we get without noticing",
      "A doughnut won't ruin your health. | A diet of doughnuts might."
    ]
  },

  {
    id: "healthy-diet-b2",
    title: "Healthy Diet",
    level: "B2",
    topic: "Food",
    grammar: ["Modal Verbs", "Countability", "Present Perfect", "Comparatives & Superlatives"],
    intro: "Hannah cuts through diet trends and explains what a healthy teenage diet really involves.",
    text: `Hi, I'm Hannah. If you spend any time on social media, you'll have noticed that everyone seems to be an expert on food. In a single evening, I can be told that bread is poison, that fruit contains too much sugar, and that I should be drinking celery juice every morning. It's exhausting, and honestly, a bit worrying, because a lot of that advice is aimed at teenagers who are still growing. So, for a school project, I decided to ignore the influencers and look at what health organisations and qualified nutritionists actually say.

The first thing that struck me was how unexciting the evidence-based advice is. There's no miracle ingredient and no forbidden food. The key idea is balance and variety. In the UK, official guidance shows this as a plate divided into sections. Fruit and vegetables should make up just over a third of everything we eat, and the more colours and types the better, because different plants provide different vitamins, minerals and fibre. Another large section is for starchy carbohydrates, ideally wholegrain versions, which release energy slowly and keep you full for longer. The rest is made up of protein foods, such as beans, lentils, fish, eggs and meat, and dairy or fortified alternatives, with only small amounts of oils and spreads.

Teenagers are a special case. During adolescence, our bodies grow faster than at almost any other time apart from infancy. That means we need enough calcium and vitamin D to build strong bones, which actually reach their maximum density in early adulthood. Many teenage girls also don't get enough iron, which can leave them feeling tired and unable to concentrate. And, despite what some trends suggest, regularly skipping meals, particularly breakfast, can make it harder to focus in lessons.

What surprised me most was where the real problems lie. For most people, it isn't a lack of superfoods. It's the hidden sugar and salt in processed foods. A single can of a fizzy drink can contain more sugar than is recommended for an entire day, and breakfast cereals, sauces and ready meals often contain far more salt than people realise. Reading labels has genuinely changed what I buy.

Finally, I learned that a healthy diet also means a healthy relationship with food. Labelling foods as good or bad and feeling guilty about eating can be more damaging than the occasional slice of cake. So my conclusion is simple: eat a wide variety of mostly unprocessed food, drink plenty of water, don't skip meals, and enjoy treats without turning them into a big deal.`,
    questions: [
      { q: "What can Hannah be told in a single evening on social media?", options: ["*That bread is poison and fruit has too much sugar", "That she should eat more cake", "That water is unhealthy"] },
      { q: "Why is this advice a bit worrying?", options: ["*A lot of it is aimed at teenagers who are still growing", "It's too expensive", "It's in English"] },
      { q: "What struck Hannah first about evidence-based advice?", options: ["*How unexciting it is", "How strict it is", "How new it is"] },
      { q: "Why should we eat many different colours and types of fruit and vegetables?", options: ["*Different plants provide different vitamins, minerals and fibre", "They look nice", "They're cheaper"] },
      { q: "What do wholegrain carbohydrates do?", options: ["*Release energy slowly and keep you full for longer", "Make you hungry", "Contain lots of sugar"] },
      { q: "When do our bodies grow faster than during adolescence?", options: ["During adulthood", "*Only during infancy", "During old age"] },
      { q: "When do bones reach their maximum density?", options: ["In childhood", "*In early adulthood", "In old age"] },
      { q: "What problem do many teenage girls have?", options: ["*Not getting enough iron", "Eating too much protein", "Drinking too much water"] },
      { q: "Where do the real problems lie for most people?", options: ["*Hidden sugar and salt in processed foods", "Not eating superfoods", "Eating too much fruit"] },
      { q: "What can a single can of fizzy drink contain?", options: ["*More sugar than is recommended for an entire day", "No sugar at all", "Lots of vitamins"] },
      { q: "What has changed what Hannah buys?", options: ["*Reading labels", "Watching influencers", "Her friends"] },
      { q: "What can be more damaging than an occasional slice of cake?", options: ["Eating fruit", "*Labelling foods as good or bad and feeling guilty", "Drinking water"] }
    ],
    finish: [
      "It's exhausting, and honestly, a bit worrying, because | a lot of that advice is aimed at teenagers who are still growing.",
      "There's no miracle ingredient | and no forbidden food.",
      "During adolescence, our bodies grow faster | than at almost any other time apart from infancy.",
      "For most people, it isn't a lack of superfoods. | It's the hidden sugar and salt in processed foods.",
      "Reading labels | has genuinely changed what I buy.",
      "Labelling foods as good or bad and feeling guilty about eating | can be more damaging than the occasional slice of cake."
    ]
  },

  /* ============================== 17  HEROES AND HEROINES */
  {
    id: "heroes-a1",
    title: "Heroes and Heroines",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Past Simple", "There is / There are"],
    intro: "Grace shows us statues of famous British people.",
    text: `Hi, I'm Grace, and I live in London. In my city, there are lots of statues of famous people.

In Trafalgar Square, there's a very tall column. At the top, there's a statue of Admiral Nelson. He was a hero at sea. He won a big battle, but he died in it.

Near the Houses of Parliament, there's a statue of Boudica. She was a queen. She fought against the Romans two thousand years ago. In the statue, she's in a chariot with two horses.

On some houses, there are blue plaques. They tell you that a famous person lived there.

Who are the heroes in your country?`,
    questions: [
      { q: "Where does Grace live?", options: ["In Liverpool", "*In London", "In Bristol"] },
      { q: "What is in Trafalgar Square?", options: ["A big wheel", "*A very tall column", "A palace"] },
      { q: "Whose statue is at the top?", options: ["Boudica", "*Admiral Nelson", "Queen Victoria"] },
      { q: "Where was Nelson a hero?", options: ["On land", "*At sea", "In the air"] },
      { q: "What happened to Nelson in the big battle?", options: ["He lost", "*He won, but he died", "He ran away"] },
      { q: "Where is the statue of Boudica?", options: ["*Near the Houses of Parliament", "In Trafalgar Square", "In a museum"] },
      { q: "Who was Boudica?", options: ["A king", "*A queen", "A teacher"] },
      { q: "Who did she fight against?", options: ["The French", "*The Romans", "The Vikings"] },
      { q: "What is she in, in the statue?", options: ["A boat", "*A chariot with two horses", "A car"] },
      { q: "What do blue plaques tell you?", options: ["*That a famous person lived there", "The name of the street", "The time"] }
    ],
    finish: [
      "In my city, there are lots of statues | of famous people.",
      "He won a big battle, | but he died in it.",
      "She fought against the Romans | two thousand years ago.",
      "In the statue, she's in a chariot | with two horses.",
      "On some houses, | there are blue plaques."
    ]
  },

  {
    id: "heroes-a2",
    title: "Heroes and Heroines",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Past Simple", "Passive", "Relative Clauses"],
    intro: "Grace on statues, plaques and places named after famous Britons.",
    text: `Hi, I'm Grace. Every country has its heroes and heroines, and in Britain, you can see them everywhere: in statues, on buildings and even in the names of airports.

The most famous statue in London is at the top of Nelson's Column, in Trafalgar Square. Admiral Nelson defeated the French navy at the Battle of Trafalgar in eighteen oh five, but he was killed during the battle.

Near Parliament, there's a statue of Boudica, a British queen who led a rebellion against the Romans. My favourite, though, is a newer statue in Parliament Square. It shows Millicent Fawcett, who fought for women's right to vote. It was the first statue of a woman in that square.

Places are named after heroes too. Liverpool's airport is called John Lennon Airport, after the singer from the Beatles. In Bristol, there's a university named after Isambard Kingdom Brunel, a brilliant engineer who built bridges, tunnels, railways and ships.

And look out for blue plaques on houses. They show where famous writers, scientists and artists lived.`,
    questions: [
      { q: "Where can you see heroes and heroines in Britain?", options: ["*In statues, on buildings and in the names of airports", "Only in museums", "Only in books"] },
      { q: "Who did Nelson defeat at Trafalgar?", options: ["*The French navy", "The Spanish army", "The Romans"] },
      { q: "When was the Battle of Trafalgar?", options: ["*In eighteen oh five", "In nineteen oh five", "In seventeen oh five"] },
      { q: "What happened to Nelson during the battle?", options: ["He was injured", "*He was killed", "He escaped"] },
      { q: "Who did Boudica lead a rebellion against?", options: ["The French", "*The Romans", "The Vikings"] },
      { q: "What did Millicent Fawcett fight for?", options: ["Free schools", "*Women's right to vote", "Clean water"] },
      { q: "What was special about her statue?", options: ["It was the biggest", "*It was the first statue of a woman in Parliament Square", "It was gold"] },
      { q: "What is Liverpool's airport called?", options: ["*John Lennon Airport", "Beatles Airport", "Paul McCartney Airport"] },
      { q: "What was Brunel?", options: ["A singer", "*A brilliant engineer", "A queen"] },
      { q: "What do blue plaques show?", options: ["*Where famous people lived", "The way to the station", "Old shops"] }
    ],
    finish: [
      "Every country has its heroes and heroines, and | in Britain, you can see them everywhere",
      "Admiral Nelson defeated the French navy at the Battle of Trafalgar in eighteen oh five, but | he was killed during the battle.",
      "It shows Millicent Fawcett, | who fought for women's right to vote.",
      "Liverpool's airport is called John Lennon Airport, | after the singer from the Beatles.",
      "They show where famous writers, scientists and artists | lived."
    ]
  },

  {
    id: "heroes-b1",
    title: "Heroes and Heroines",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Passive", "Past Simple", "Relative Clauses"],
    intro: "Grace on how Britain remembers its heroes, and who gets left out.",
    text: `Hi, I'm Grace. Walk around any British town, and you'll be surrounded by heroes, even if you don't notice them. They're on columns, on banknotes and on the walls of ordinary houses.

The most famous example is Nelson's Column in London's Trafalgar Square, built to honour Admiral Horatio Nelson, who defeated the French and Spanish fleets in eighteen oh five but was killed by a sniper's bullet during the battle. Not far away stands a dramatic statue of Boudica, the warrior queen who led a rebellion against Roman rule nearly two thousand years ago.

Heroes also give their names to places. Liverpool's airport is named after John Lennon, and a university in London carries the name of Isambard Kingdom Brunel, the engineer behind some of Britain's most famous railways and bridges. Queen Victoria, who reigned for over sixty years, probably has more statues, streets and stations named after her than anyone else.

Then there are the blue plaques. Since the eighteen sixties, these round signs have been placed on buildings where notable people lived or worked, from Charles Dickens to Jimi Hendrix.

However, people have started asking who's missing. Most statues show men, often soldiers or politicians. That's slowly changing. In twenty eighteen, a statue of the campaigner Millicent Fawcett became the first of a woman in Parliament Square.`,
    questions: [
      { q: "Where are British heroes, according to Grace?", options: ["*On columns, banknotes and the walls of houses", "Only in London", "In schools"] },
      { q: "Who did Nelson defeat in eighteen oh five?", options: ["*The French and Spanish fleets", "The Romans", "The Germans"] },
      { q: "How was Nelson killed?", options: ["*By a sniper's bullet", "In a storm", "By illness"] },
      { q: "Who was Boudica?", options: ["*A warrior queen who rebelled against Roman rule", "A Roman general", "A singer"] },
      { q: "What is Liverpool's airport named after?", options: ["*John Lennon", "Charles Dickens", "Queen Victoria"] },
      { q: "What did Brunel build?", options: ["Statues", "*Railways and bridges", "Airports"] },
      { q: "How long did Queen Victoria reign?", options: ["Twenty years", "*Over sixty years", "Ten years"] },
      { q: "Who probably has the most statues, streets and stations named after them?", options: ["Nelson", "*Queen Victoria", "Brunel"] },
      { q: "Since when have blue plaques been placed on buildings?", options: ["*Since the eighteen sixties", "Since the nineteen sixties", "Since last year"] },
      { q: "What do most statues show?", options: ["*Men, often soldiers or politicians", "Women", "Animals"] },
      { q: "What happened in twenty eighteen?", options: ["*A statue of Millicent Fawcett became the first of a woman in Parliament Square", "Nelson's Column was cleaned", "A new plaque was invented"] }
    ],
    finish: [
      "Walk around any British town, and you'll be surrounded by heroes, | even if you don't notice them.",
      "Not far away stands a dramatic statue of Boudica, | the warrior queen who led a rebellion against Roman rule nearly two thousand years ago.",
      "Queen Victoria, who reigned for over sixty years, | probably has more statues, streets and stations named after her than anyone else.",
      "Since the eighteen sixties, these round signs have been placed on buildings | where notable people lived or worked",
      "However, | people have started asking who's missing."
    ]
  },

  {
    id: "heroes-b2",
    title: "Heroes and Heroines",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Passive", "Past Simple", "Present Perfect", "Relative Clauses"],
    intro: "Grace asks who Britain chooses to celebrate in stone, and why that's changing.",
    text: `Hi, I'm Grace. For a history project last term, I spent a Saturday walking around central London with a notebook, counting statues. By lunchtime, I'd noticed something that's hard to unsee: the people we choose to put on pedestals say as much about us as they do about them.

The obvious starting point is Trafalgar Square. Towering above it is Nelson's Column, completed in the eighteen forties to commemorate Admiral Horatio Nelson. In eighteen oh five, off the coast of Spain, his fleet defeated the combined French and Spanish navies at the Battle of Trafalgar, ending any serious threat of a French invasion. Nelson himself was fatally wounded during the battle, which turned him into a national legend almost overnight. The column, guarded by four enormous bronze lions, was designed to send a clear message about British naval power.

Down by the river, near the Houses of Parliament, stands a very different figure: Boudica, queen of the Iceni tribe, riding a chariot with her daughters. In around AD sixty, after being brutally mistreated by Roman officials, she led a rebellion that destroyed several Roman towns, including early London, before her army was defeated. The statue was put up in Victorian times, when Britain was building its own empire, which is slightly ironic given that she's famous for fighting against one.

Heroes don't only appear in bronze. Places are often named after them. Liverpool's airport bears the name of John Lennon, while Brunel University honours Isambard Kingdom Brunel, the Victorian engineer whose railway, bridges and steamships transformed travel. And then there are the blue plaques, introduced in the eighteen sixties and now found on hundreds of London buildings, marking the homes of scientists, writers, musicians and campaigners. They're my favourite, because they make history feel personal: a real door that a real person once walked through.

But here's what my notebook showed. The overwhelming majority of statues in London depict men, and many of the women commemorated are queens or allegorical figures rather than real individuals with their own achievements. Few statues recognise people from ethnic minority backgrounds, despite their contributions to British history. In recent years, this has prompted a lively national debate. Some statues of people connected to the slave trade have been removed or relocated, while new ones have been commissioned. In twenty eighteen, a statue of Millicent Fawcett, who campaigned for women's right to vote, became the first statue of a woman in Parliament Square.

Personally, I don't think the answer is to erase history. But I do think we should keep asking who deserves to be remembered, and why. After all, every statue was once a decision.`,
    questions: [
      { q: "What did Grace do for her history project?", options: ["Read books", "*Walked around central London counting statues", "Interviewed people"] },
      { q: "What did she notice?", options: ["*The people we put on pedestals say as much about us as about them", "There are too many statues", "All statues are the same"] },
      { q: "When was Nelson's Column completed?", options: ["*In the eighteen forties", "In eighteen oh five", "In the nineteen forties"] },
      { q: "What did the victory at Trafalgar end?", options: ["*Any serious threat of a French invasion", "The war with Rome", "The empire"] },
      { q: "What turned Nelson into a national legend?", options: ["*Being fatally wounded during the battle", "Writing a book", "Building a ship"] },
      { q: "What guards Nelson's Column?", options: ["Soldiers", "*Four enormous bronze lions", "Horses"] },
      { q: "Which tribe was Boudica queen of?", options: ["The Romans", "*The Iceni", "The Celts of Scotland"] },
      { q: "Why is the Boudica statue slightly ironic?", options: ["*It was put up while Britain was building an empire, and she fought against one", "It's in the wrong place", "She lost"] },
      { q: "Why are blue plaques Grace's favourite?", options: ["They're colourful", "*They make history feel personal", "They're new"] },
      { q: "What did Grace's notebook show?", options: ["*The overwhelming majority of statues in London depict men", "Most statues are of queens", "There are no statues of men"] },
      { q: "What has happened to some statues of people connected to the slave trade?", options: ["*They've been removed or relocated", "They've been painted", "Nothing"] },
      { q: "What does Grace think?", options: ["*We shouldn't erase history, but keep asking who deserves to be remembered", "All statues should go", "Nothing should change"] }
    ],
    finish: [
      "By lunchtime, I'd noticed something that's hard to unsee: | the people we choose to put on pedestals say as much about us as they do about them.",
      "Nelson himself was fatally wounded during the battle, | which turned him into a national legend almost overnight.",
      "The statue was put up in Victorian times, when Britain was building its own empire, | which is slightly ironic given that she's famous for fighting against one.",
      "They're my favourite, because they make history feel personal: | a real door that a real person once walked through.",
      "Some statues of people connected to the slave trade have been removed or relocated, | while new ones have been commissioned.",
      "After all, | every statue was once a decision."
    ]
  },

  /* ============================== 18  HEROES OF BRITISH FILM */
  {
    id: "british-film-a1",
    title: "Heroes of British Film",
    level: "A1",
    topic: "Films",
    grammar: ["Present Simple"],
    intro: "Ben's four favourite British film characters.",
    text: `Hi, I'm Ben. I love British films. Here are my favourite characters.

James Bond is a secret agent. He has fast cars and cool gadgets. His number is double-oh-seven.

Sherlock Holmes is a detective. He is very clever. He lives in London with his friend, Doctor Watson.

Harry Potter is a young wizard. He goes to a school for wizards called Hogwarts. His best friends are Ron and Hermione.

Wallace and Gromit are a man and his dog. Wallace is an inventor. Gromit is very clever, but he doesn't talk! They are made of plasticine.

Who is your favourite film hero?`,
    questions: [
      { q: "What does Ben love?", options: ["American films", "*British films", "Cartoons"] },
      { q: "What is James Bond's job?", options: ["A detective", "*A secret agent", "A teacher"] },
      { q: "What does James Bond have?", options: ["*Fast cars and cool gadgets", "A dog", "A magic wand"] },
      { q: "What is Sherlock Holmes?", options: ["A wizard", "*A detective", "An inventor"] },
      { q: "Where does Sherlock Holmes live?", options: ["*In London", "In Oxford", "In Scotland"] },
      { q: "Who is his friend?", options: ["*Doctor Watson", "Ron", "Gromit"] },
      { q: "Where does Harry Potter go to school?", options: ["*Hogwarts", "London", "Oxford"] },
      { q: "Who are Harry's best friends?", options: ["*Ron and Hermione", "Wallace and Gromit", "Sherlock and Watson"] },
      { q: "What is Wallace's job?", options: ["A detective", "*An inventor", "A wizard"] },
      { q: "What are Wallace and Gromit made of?", options: ["Paper", "Wood", "*Plasticine"] }
    ],
    finish: [
      "He has fast cars | and cool gadgets.",
      "He lives in London | with his friend, Doctor Watson.",
      "He goes to a school for wizards | called Hogwarts.",
      "Gromit is very clever, but | he doesn't talk!",
      "They are made | of plasticine."
    ]
  },

  {
    id: "british-film-a2",
    title: "Heroes of British Film",
    level: "A2",
    topic: "Films",
    grammar: ["Past Simple", "Present Perfect"],
    intro: "Where four famous British film heroes came from.",
    text: `Hi, I'm Ben. Some of the most famous film characters in the world are British, and lots of them started life in books.

James Bond, the secret agent, first appeared in a novel by Ian Fleming in the nineteen fifties. Ten years later, he was in his first film, and since then, several actors have played him.

Sherlock Holmes is even older. Arthur Conan Doyle created the detective in the eighteen eighties. Holmes has appeared in hundreds of films, more than almost any other character, and there's a modern TV series too.

Harry Potter began in J.K. Rowling's books in the nineteen nineties. The films made the young actors famous all over the world.

My favourites, though, are Wallace and Gromit. Nick Park created them as a student. Wallace is a cheerful inventor who loves cheese, and Gromit is his clever, silent dog. Every model is made of plasticine, and the animators move it by hand, a tiny bit for each frame. Their films have won several Oscars.`,
    questions: [
      { q: "Where did lots of famous British film characters start life?", options: ["On TV", "*In books", "In comics"] },
      { q: "Who wrote the first James Bond novel?", options: ["*Ian Fleming", "Arthur Conan Doyle", "Nick Park"] },
      { q: "When did James Bond first appear in a novel?", options: ["*In the nineteen fifties", "In the eighteen eighties", "In the nineteen nineties"] },
      { q: "Who created Sherlock Holmes?", options: ["Ian Fleming", "*Arthur Conan Doyle", "J.K. Rowling"] },
      { q: "How many films has Holmes appeared in?", options: ["About ten", "*Hundreds", "Two"] },
      { q: "When did Harry Potter begin?", options: ["*In the nineteen nineties", "In the nineteen fifties", "In the eighteen eighties"] },
      { q: "When did Nick Park create Wallace and Gromit?", options: ["*When he was a student", "When he was a child", "Last year"] },
      { q: "What does Wallace love?", options: ["*Cheese", "Football", "Books"] },
      { q: "How do the animators move the models?", options: ["With computers", "*By hand, a tiny bit for each frame", "With strings"] },
      { q: "What have their films won?", options: ["*Several Oscars", "Nothing", "One football cup"] }
    ],
    finish: [
      "Some of the most famous film characters in the world are British, and | lots of them started life in books.",
      "Ten years later, he was in his first film, and | since then, several actors have played him.",
      "Holmes has appeared in hundreds of films, | more than almost any other character",
      "Wallace is a cheerful inventor who loves cheese, and | Gromit is his clever, silent dog.",
      "Every model is made of plasticine, and | the animators move it by hand, a tiny bit for each frame."
    ]
  },

  {
    id: "british-film-b1",
    title: "Heroes of British Film",
    level: "B1",
    topic: "Films",
    grammar: ["Present Perfect", "Past Simple"],
    intro: "Ben asks why British characters have conquered cinema.",
    text: `Hi, I'm Ben. Hollywood might make the most films, but if you look at the most famous characters in cinema, a surprising number of them are British.

Take James Bond. Ian Fleming created the stylish secret agent in a novel in the early nineteen fifties, and the film series has now been running for more than sixty years. Each new actor has given Bond a slightly different personality, which is probably why he's never gone out of fashion.

Sherlock Holmes is older still. Arthur Conan Doyle introduced the detective in the eighteen eighties, and Holmes has since appeared in more films than almost any other fictional character. He's been reinvented again and again, including as a modern detective with a smartphone.

Then there's Harry Potter, who went from a children's book to a global film franchise in just a few years.

Britain is also famous behind the camera. Many big Hollywood films are actually shot in studios near London, because of the skilled crews and special effects companies based there.

My personal favourites are Wallace and Gromit, the absent-minded inventor and his silent but brilliant dog. Nick Park and his team animate the plasticine models frame by frame, so a single minute of film can take weeks to make. That patience has paid off with several Oscars.

What these heroes have in common, I think, is a mix of cleverness and very British humour.`,
    questions: [
      { q: "What does Hollywood make, according to Ben?", options: ["*The most films", "The best films", "Only cartoons"] },
      { q: "When did Ian Fleming create James Bond?", options: ["*In the early nineteen fifties", "In the eighteen eighties", "In the nineteen nineties"] },
      { q: "How long has the Bond film series been running?", options: ["About twenty years", "*More than sixty years", "Ten years"] },
      { q: "Why has Bond never gone out of fashion, according to Ben?", options: ["*Each actor has given him a slightly different personality", "The films are short", "He never changes"] },
      { q: "When did Arthur Conan Doyle introduce Sherlock Holmes?", options: ["*In the eighteen eighties", "In the nineteen fifties", "In the nineteen nineties"] },
      { q: "How has Holmes been reinvented?", options: ["*As a modern detective with a smartphone", "As a wizard", "As a secret agent"] },
      { q: "What happened to Harry Potter in just a few years?", options: ["*He went from a children's book to a global film franchise", "He became a TV series", "He was forgotten"] },
      { q: "How is Gromit described?", options: ["*Silent but brilliant", "Noisy and lazy", "Small and scared"] },
      { q: "How long can a single minute of Wallace and Gromit film take to make?", options: ["A few hours", "A day", "*Weeks"] },
      { q: "What do these heroes have in common, according to Ben?", options: ["*Cleverness and very British humour", "Fast cars", "Magic"] },
      { q: "Why are many Hollywood films shot near London?", options: ["*Because of the skilled crews and special effects companies there", "Because it's cheaper to fly there", "Because of the weather"] }
    ],
    finish: [
      "Hollywood might make the most films, but | if you look at the most famous characters in cinema, a surprising number of them are British.",
      "Each new actor has given Bond a slightly different personality, which | is probably why he's never gone out of fashion.",
      "He's been reinvented again and again, | including as a modern detective with a smartphone.",
      "Nick Park and his team animate the plasticine models frame by frame, so | a single minute of film can take weeks to make.",
      "What these heroes have in common, I think, | is a mix of cleverness and very British humour."
    ]
  },

  {
    id: "british-film-b2",
    title: "Heroes of British Film",
    level: "B2",
    topic: "Films",
    grammar: ["Present Perfect", "Past Simple", "Passive", "Relative Clauses"],
    intro: "Ben explores why British characters have conquered world cinema.",
    text: `Hi, I'm Ben, and I'm slightly obsessed with films. One evening, I made a list of the most famous fictional characters in cinema history, and I noticed something odd. Hollywood dominates the global film industry, yet a remarkable number of the names on my list were British: a spy, a detective, a boy wizard, and an inventor with a very clever dog. So I decided to find out why.

Let's start with James Bond. The character was created by Ian Fleming, a former naval intelligence officer who drew on his own wartime experiences. The first novel was published in nineteen fifty-three, and the first film followed about a decade later. Since then, the series has become one of the longest-running in cinema history, with a succession of actors playing the role. Each has reshaped the character to fit his era, from the smooth, confident Bond of the nineteen sixties to the darker, more emotionally damaged version of recent films. That ability to reinvent himself is arguably why Bond has never gone out of fashion.

Sherlock Holmes is even older. Arthur Conan Doyle, who was a doctor as well as a writer, introduced him in eighteen eighty-seven. Holmes's method of solving crimes through careful observation and logical deduction was revolutionary at the time and influenced real police work. He's been portrayed on screen more often than almost any other fictional human character, appearing in hundreds of films and series, and he's been reimagined in every possible setting, including modern-day London, where he solves crimes with a smartphone.

Harry Potter followed a very different path. J.K. Rowling's first book, published in the late nineteen nineties, was rejected by several publishers before becoming a global phenomenon. The eight films that followed turned a group of unknown child actors into international stars and helped to make studios near London one of the world's busiest centres for film production.

My personal favourites, though, are Wallace and Gromit, created by the animator Nick Park, who began developing them while he was still a student. Wallace is a cheerful, cheese-loving inventor whose machines always go wrong, and Gromit is his silent, long-suffering and far more intelligent dog. Their films are made using stop-motion animation, which means the plasticine models are moved by hand, a tiny amount at a time, and photographed frame by frame. A few seconds of film can take a whole day to shoot. That painstaking craft has been rewarded with several Oscars.

So what do these characters have in common? I think it's a particular combination of brains over brawn and a dry, understated sense of humour. Bond solves problems with a raised eyebrow, Holmes with his mind, Harry with friendship, and Gromit with a single look. Perhaps that's what audiences around the world find so appealing.`,
    questions: [
      { q: "What did Ben notice about his list of famous characters?", options: ["*A remarkable number were British", "They were all American", "They were all from books"] },
      { q: "Who was Ian Fleming?", options: ["*A former naval intelligence officer", "A film director", "An actor"] },
      { q: "When was the first Bond novel published?", options: ["*In nineteen fifty-three", "In nineteen sixty-three", "In eighteen eighty-seven"] },
      { q: "Why has Bond never gone out of fashion, according to Ben?", options: ["*His ability to reinvent himself", "The car chases", "The music"] },
      { q: "What else was Arthur Conan Doyle?", options: ["*A doctor", "A detective", "A police officer"] },
      { q: "What did Holmes's methods influence?", options: ["*Real police work", "Medicine", "Science fiction"] },
      { q: "What happened to J.K. Rowling's first book before it became a phenomenon?", options: ["*It was rejected by several publishers", "It was made into a film", "It was banned"] },
      { q: "What did the Harry Potter films help to do?", options: ["*Make studios near London one of the busiest centres for film production", "Close British cinemas", "Start the Bond series"] },
      { q: "When did Nick Park begin developing Wallace and Gromit?", options: ["*While he was still a student", "After winning an Oscar", "When he was a child"] },
      { q: "What is stop-motion animation?", options: ["*Models are moved by hand and photographed frame by frame", "Computer animation", "Drawings on paper"] },
      { q: "How long can a few seconds of film take to shoot?", options: ["An hour", "*A whole day", "A month"] },
      { q: "What does Ben think these characters have in common?", options: ["*Brains over brawn and a dry sense of humour", "Fast cars", "Magic powers"] }
    ],
    finish: [
      "Hollywood dominates the global film industry, | yet a remarkable number of the names on my list were British",
      "Each has reshaped the character to fit his era, | from the smooth, confident Bond of the nineteen sixties to the darker, more emotionally damaged version of recent films.",
      "Holmes's method of solving crimes through careful observation and logical deduction | was revolutionary at the time and influenced real police work.",
      "J.K. Rowling's first book, published in the late nineteen nineties, | was rejected by several publishers before becoming a global phenomenon.",
      "A few seconds of film | can take a whole day to shoot.",
      "Bond solves problems with a raised eyebrow, Holmes with his mind, | Harry with friendship, and Gromit with a single look."
    ]
  },

  /* ============================== 19  IN A HUNDRED YEARS */
  {
    id: "hundred-years-a1",
    title: "In a Hundred Years",
    level: "A1",
    topic: "The future",
    grammar: ["Future"],
    intro: "Kai imagines life in a hundred years.",
    text: `Hi, I'm Kai. What will life be like in a hundred years? Here are my ideas.

Robots will do the housework. They'll cook, clean and wash the dishes. People won't have much work at home.

Cars will fly, and they won't need drivers. They won't use petrol. They'll use clean energy from the sun.

People will live on the moon and maybe on Mars. Some people will go there on holiday!

Doctors will have new medicines, and people will live longer. Maybe I'll be a hundred and thirteen!

But some things won't change. People will still love music, sport and pizza.`,
    questions: [
      { q: "What will robots do?", options: ["*The housework", "Go to school", "Drive buses"] },
      { q: "What will people not have much of at home?", options: ["Food", "*Work", "Fun"] },
      { q: "What will cars do?", options: ["Swim", "*Fly", "Talk"] },
      { q: "Will cars need drivers?", options: ["*No, they won't", "Yes, they will", "Only at night"] },
      { q: "What energy will cars use?", options: ["Petrol", "*Clean energy from the sun", "Coal"] },
      { q: "Where will people live?", options: ["*On the moon and maybe on Mars", "Under the sea", "In the sky"] },
      { q: "Why will some people go there?", options: ["*On holiday", "For school", "To work"] },
      { q: "What will doctors have?", options: ["*New medicines", "Robots", "Flying cars"] },
      { q: "How old will Kai maybe be?", options: ["One hundred", "*A hundred and thirteen", "Ninety"] },
      { q: "What won't change?", options: ["*People will still love music, sport and pizza", "Schools", "Cars"] }
    ],
    finish: [
      "Robots will | do the housework.",
      "Cars will fly, and | they won't need drivers.",
      "People will live on the moon | and maybe on Mars.",
      "Doctors will have new medicines, and | people will live longer.",
      "People will still love music, | sport and pizza."
    ]
  },

  {
    id: "hundred-years-a2",
    title: "In a Hundred Years",
    level: "A2",
    topic: "The future",
    grammar: ["Future", "Modal Verbs"],
    intro: "Kai's predictions for robots, AI, cities and space.",
    text: `Hi, I'm Kai. I'm thirteen now, and in a hundred years, I probably won't be here. But it's fun to imagine what the world will be like.

First, I think robots and artificial intelligence will be everywhere. Robots will do dangerous jobs, like working in mines or putting out fires. AI will help doctors find illnesses much earlier, so people will live longer and healthier lives.

Cities will be greener. There will be trees on roofs and walls, and most cars will be electric and drive themselves. Maybe there won't be any traffic jams!

People might live on the moon or on Mars. I'm not sure we'll go there on holiday, but scientists are going to build bases there.

Of course, there will be problems too. Some jobs will disappear, and we'll need to learn new skills. But humans are good at solving problems.

I hope people will still meet in real life, not just online. A robot can't give you a real hug!`,
    questions: [
      { q: "How old is Kai now?", options: ["Twelve", "*Thirteen", "Fifteen"] },
      { q: "What does Kai think will be everywhere?", options: ["*Robots and artificial intelligence", "Flying cars", "Animals"] },
      { q: "What kind of jobs will robots do?", options: ["*Dangerous jobs", "Teaching jobs", "Cooking jobs"] },
      { q: "How will AI help doctors?", options: ["*Find illnesses much earlier", "Build hospitals", "Make medicine cheaper"] },
      { q: "What will cities be like?", options: ["*Greener", "Bigger and dirtier", "Empty"] },
      { q: "Where will there be trees?", options: ["*On roofs and walls", "Only in parks", "Nowhere"] },
      { q: "What will most cars be like?", options: ["*Electric and self-driving", "Flying", "Very old"] },
      { q: "Where might people live?", options: ["*On the moon or on Mars", "Under the sea", "In the clouds"] },
      { q: "What are scientists going to build?", options: ["*Bases", "Hotels", "Schools"] },
      { q: "What problem does Kai mention?", options: ["*Some jobs will disappear", "There will be no food", "Robots will be angry"] },
      { q: "What does Kai hope?", options: ["*People will still meet in real life", "Robots will give hugs", "Everyone will live on Mars"] }
    ],
    finish: [
      "I'm thirteen now, and in a hundred years, | I probably won't be here.",
      "AI will help doctors find illnesses much earlier, | so people will live longer and healthier lives.",
      "There will be trees on roofs and walls, and | most cars will be electric and drive themselves.",
      "I'm not sure we'll go there on holiday, but | scientists are going to build bases there.",
      "I hope people will still meet in real life, | not just online."
    ]
  },

  {
    id: "hundred-years-b1",
    title: "In a Hundred Years",
    level: "B1",
    topic: "The future",
    grammar: ["Future", "Modal Verbs"],
    intro: "Kai's balanced predictions about technology, work and the planet.",
    text: `Hi, I'm Kai. Predicting the future is risky. A hundred years ago, people imagined we'd all have flying cars by now, but nobody predicted smartphones. Still, I'd like to try.

I'm fairly sure that artificial intelligence will be part of almost everything. AI assistants will probably help doctors diagnose diseases earlier, teachers adapt lessons to each student, and scientists discover new materials. Robots will be doing many dangerous or repetitive jobs, from deep-sea repairs to sorting waste.

Our cities will look different, too. I expect they'll be greener and quieter, with electric, self-driving vehicles and buildings covered in plants that help keep them cool.

Space is harder to predict. There might be permanent bases on the moon, and a small number of people might live on Mars, but I don't think ordinary people will be moving to space.

Not everything will be easy. Many jobs will change or disappear, so people will need to keep learning throughout their lives. We'll also have to decide carefully how AI is used and who controls it.

But here's my most confident prediction: whatever technology we have, people will still want friendship, stories and good food. Those haven't changed in thousands of years, and I don't think a hundred more will change them.`,
    questions: [
      { q: "Why is predicting the future risky?", options: ["*People get things wrong", "It's expensive", "It's boring"] },
      { q: "What did people imagine a hundred years ago?", options: ["Smartphones", "*Flying cars", "Robots"] },
      { q: "What does Kai think AI will help teachers do?", options: ["Mark homework", "*Adapt lessons to each student", "Leave school early"] },
      { q: "What kind of jobs will robots be doing?", options: ["*Dangerous or repetitive jobs", "Creative jobs", "Teaching jobs"] },
      { q: "What will cities be like?", options: ["*Greener and quieter", "Bigger and noisier", "Empty"] },
      { q: "What will buildings be covered in?", options: ["Glass", "*Plants", "Solar panels only"] },
      { q: "What might there be on the moon?", options: ["*Permanent bases", "Hotels for everyone", "Schools"] },
      { q: "Does Kai think ordinary people will move to space?", options: ["*No", "Yes", "Only rich people"] },
      { q: "What will people need to do because jobs will change?", options: ["*Keep learning throughout their lives", "Work longer hours", "Move to Mars"] },
      { q: "What will we have to decide carefully?", options: ["*How AI is used and who controls it", "Where to build cities", "What to eat"] },
      { q: "What is Kai's most confident prediction?", options: ["*People will still want friendship, stories and good food", "Everyone will have a robot", "Cars will fly"] }
    ],
    finish: [
      "A hundred years ago, people imagined we'd all have flying cars by now, | but nobody predicted smartphones.",
      "Robots will be doing many dangerous or repetitive jobs, | from deep-sea repairs to sorting waste.",
      "There might be permanent bases on the moon, and | a small number of people might live on Mars",
      "Many jobs will change or disappear, | so people will need to keep learning throughout their lives.",
      "Those haven't changed in thousands of years, and | I don't think a hundred more will change them."
    ]
  },

  {
    id: "hundred-years-b2",
    title: "In a Hundred Years",
    level: "B2",
    topic: "The future",
    grammar: ["Future", "Conditionals", "Passive"],
    intro: "Kai considers how AI, medicine, cities and space might have changed life by the twenty-second century.",
    text: `Hi, I'm Kai. If I'm lucky, I'll be about a hundred and thirteen in a hundred years' time, which sounds absurd, but by then it might not be. Trying to predict the next century is a humbling exercise. In the early nineteen hundreds, people confidently imagined that we'd be travelling by personal airship and eating meals in pill form. Nobody imagined the internet. So I'll try to be honest about which predictions I'm confident about and which are pure speculation.

Let's start with what seems very likely. By the end of this century, artificial intelligence will have become as ordinary as electricity: invisible, everywhere and taken for granted. AI systems will be analysing medical scans, managing energy grids and helping scientists design new medicines in a fraction of the time it takes today. Robots will probably be doing much of the dangerous, dirty and repetitive work humans do now, from repairing underwater cables to dismantling old nuclear plants.

Medicine is where I'm most optimistic. Thanks to advances in genetics, many diseases that are currently incurable will probably have been treated or even prevented. Treatments will be personalised to each patient's DNA, and people will be living significantly longer, healthier lives. That raises its own questions, of course. How will societies support a much older population? Will these treatments be available to everyone, or only to the rich?

Cities will almost certainly look different. I imagine streets with far fewer private cars, as shared, electric, self-driving vehicles take over. Buildings will be designed to produce more energy than they use, and many will be covered in plants to cool the air and absorb pollution. By twenty-one twenty-five, I hope we'll have stopped burning fossil fuels entirely.

Space is where my predictions become more speculative. It's quite possible that there will be permanent research stations on the moon, and perhaps a small settlement on Mars. But living on Mars would be incredibly hard: no breathable air, deadly radiation and temperatures far below freezing. I suspect most humans will still be living on Earth, which is a good reason to look after it.

The biggest uncertainty isn't technological at all. It's how we choose to use these tools. AI could reduce inequality or increase it. Automation could free people from boring work or leave millions without jobs. These outcomes aren't decided by machines; they're decided by laws, values and the choices of ordinary people, including the generation listening to this now.

So, will the future be better? I genuinely think it can be. But it won't happen automatically. We'll have to build it.`,
    questions: [
      { q: "Why might being a hundred and thirteen not be absurd in a hundred years?", options: ["*People might live much longer by then", "Kai is very healthy", "Time will move slower"] },
      { q: "What did people in the early nineteen hundreds imagine?", options: ["*Travelling by personal airship and eating meals in pill form", "The internet", "Smartphones"] },
      { q: "Why does Kai call predicting the next century humbling?", options: ["*People are often wrong", "It's easy", "It's exciting"] },
      { q: "What does Kai say AI will have become by the end of the century?", options: ["*As ordinary as electricity", "Dangerous", "Forgotten"] },
      { q: "What kind of work will robots probably be doing?", options: ["*Dangerous, dirty and repetitive work", "Creative work", "Teaching"] },
      { q: "Where is Kai most optimistic?", options: ["Space", "*Medicine", "Transport"] },
      { q: "What will treatments be personalised to?", options: ["*Each patient's DNA", "Each country", "Each hospital"] },
      { q: "What question does a longer life raise?", options: ["*How societies will support a much older population", "How to build more schools", "What to eat"] },
      { q: "Why will many buildings be covered in plants?", options: ["*To cool the air and absorb pollution", "To look pretty", "To grow food"] },
      { q: "Why would living on Mars be incredibly hard?", options: ["*No breathable air, deadly radiation and very low temperatures", "It's too far", "It's too expensive"] },
      { q: "What is the biggest uncertainty, according to Kai?", options: ["Technology", "*How we choose to use these tools", "The weather"] },
      { q: "What is Kai's final message?", options: ["*The future can be better, but we'll have to build it", "The future will be terrible", "Robots will decide everything"] }
    ],
    finish: [
      "In the early nineteen hundreds, people confidently imagined | that we'd be travelling by personal airship and eating meals in pill form.",
      "By the end of this century, artificial intelligence will have become as ordinary as electricity: | invisible, everywhere and taken for granted.",
      "Thanks to advances in genetics, many diseases that are currently incurable | will probably have been treated or even prevented.",
      "By twenty-one twenty-five, I hope | we'll have stopped burning fossil fuels entirely.",
      "I suspect most humans will still be living on Earth, | which is a good reason to look after it.",
      "These outcomes aren't decided by machines; | they're decided by laws, values and the choices of ordinary people"
    ]
  },

  /* ============================== 20  INTERESTING PLANTS */
  {
    id: "plants-a1",
    title: "Interesting Plants",
    level: "A1",
    topic: "Science",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Maya shares surprising facts about plants.",
    text: `Hi, I'm Maya. Plants don't walk or talk, but they are amazing! Here are some facts.

Some plants eat insects. The Venus flytrap has leaves like a mouth. When a fly walks inside, the leaves close. The fly can't get out!

Bamboo grows very fast. Some bamboo grows almost one metre in one day!

Young sunflowers follow the sun. In the morning, they look east. In the evening, they look west.

Trees talk to each other! Under the ground, there are very thin mushroom threads. They connect the trees, and the trees send food and messages to each other.

Plants are cleverer than you think!`,
    questions: [
      { q: "Do plants walk or talk?", options: ["Yes, they do", "*No, they don't", "Only some plants"] },
      { q: "What does the Venus flytrap eat?", options: ["Water", "*Insects", "Fish"] },
      { q: "What are its leaves like?", options: ["*A mouth", "A hand", "A flower"] },
      { q: "What happens when a fly walks inside?", options: ["*The leaves close", "The plant sings", "Nothing"] },
      { q: "Which plant grows very fast?", options: ["Sunflowers", "*Bamboo", "Venus flytrap"] },
      { q: "How much can some bamboo grow in one day?", options: ["One centimetre", "*Almost one metre", "Ten metres"] },
      { q: "What do young sunflowers follow?", options: ["The moon", "*The sun", "The rain"] },
      { q: "Where do they look in the morning?", options: ["West", "*East", "North"] },
      { q: "What connects the trees under the ground?", options: ["Roots only", "*Thin mushroom threads", "Water pipes"] },
      { q: "What do the trees send to each other?", options: ["*Food and messages", "Leaves", "Seeds"] }
    ],
    finish: [
      "Plants don't walk or talk, | but they are amazing!",
      "When a fly walks inside, | the leaves close.",
      "In the morning, they look east. | In the evening, they look west.",
      "They connect the trees, and | the trees send food and messages to each other.",
      "Plants are cleverer | than you think!"
    ]
  },

  {
    id: "plants-a2",
    title: "Interesting Plants",
    level: "A2",
    topic: "Science",
    grammar: ["Present Simple", "Modal Verbs"],
    intro: "Plants that count, warn their neighbours and share food underground.",
    text: `Hi, I'm Maya. Most people think plants are boring. They just stand there, right? Wrong! Plants do some incredible things.

Take the Venus flytrap. It catches insects, but it doesn't close every time something touches it. It counts! An insect has to touch the tiny hairs inside twice, quickly, before the trap closes. This way, the plant doesn't waste energy on raindrops.

Plants can also warn each other. When caterpillars start eating some plants, the plants release special chemicals into the air. Nearby plants "smell" these chemicals and prepare to defend themselves.

But my favourite fact is about forests. Under our feet, there's a huge network of very thin threads made by fungi, the family of mushrooms. These threads connect the roots of trees. The fungi give the trees water and minerals, and the trees give the fungi sugar. Scientists call it the "Wood Wide Web".

So next time you walk through a forest, remember: it's a lot busier than it looks.`,
    questions: [
      { q: "What do most people think about plants?", options: ["*They're boring", "They're dangerous", "They're clever"] },
      { q: "Does the Venus flytrap close every time something touches it?", options: ["Yes, always", "*No, it counts first", "It never closes"] },
      { q: "How many times must an insect touch the hairs?", options: ["Once", "*Twice", "Five times"] },
      { q: "Why does the plant count?", options: ["*So it doesn't waste energy on raindrops", "It's fun", "To catch big animals"] },
      { q: "What do some plants do when caterpillars eat them?", options: ["*Release special chemicals into the air", "Close their leaves", "Grow faster"] },
      { q: "What do nearby plants do?", options: ["*Prepare to defend themselves", "Die", "Grow flowers"] },
      { q: "What makes the thin threads under the ground?", options: ["Worms", "*Fungi", "Roots"] },
      { q: "What do the fungi give the trees?", options: ["Sugar", "*Water and minerals", "Light"] },
      { q: "What do the trees give the fungi?", options: ["*Sugar", "Water", "Leaves"] },
      { q: "What do scientists call this network?", options: ["*The Wood Wide Web", "The Tree Internet", "The Green Net"] }
    ],
    finish: [
      "Most people think plants are boring. | They just stand there, right?",
      "An insect has to touch the tiny hairs inside twice, quickly, | before the trap closes.",
      "Nearby plants \"smell\" these chemicals | and prepare to defend themselves.",
      "The fungi give the trees water and minerals, and | the trees give the fungi sugar.",
      "So next time you walk through a forest, remember: | it's a lot busier than it looks."
    ]
  },

  {
    id: "plants-b1",
    title: "Interesting Plants",
    level: "B1",
    topic: "Science",
    grammar: ["Present Simple", "Passive", "Relative Clauses"],
    intro: "Maya on plant communication and the hidden fungal networks beneath forests.",
    text: `Hi, I'm Maya. Plants can't run away, shout for help or chase their food, so it's easy to think of them as passive. But the more scientists learn, the more surprisingly active plants turn out to be.

For a start, plants communicate. When a plant is attacked by insects, it can release chemicals into the air. Neighbouring plants detect these signals and begin producing substances that make their leaves taste bad or harder to digest. Some plants even release scents that attract the predators of the insects eating them, which is basically calling for a bodyguard.

But the most fascinating discovery is underground. Most plants live in partnership with fungi. Fungi produce networks of incredibly thin threads, called mycelium, that spread through the soil and connect to plant roots. The fungi help the plants absorb water and nutrients, and in return they receive sugars that the plants make through photosynthesis.

In forests, these networks can link many trees together. Some researchers believe trees can even pass resources to each other through them, although scientists are still debating how much this happens.

These networks can be enormous. One honey fungus in Oregon covers an area bigger than a thousand football pitches. Forests, it seems, are not collections of individual trees, but communities.`,
    questions: [
      { q: "Why is it easy to think of plants as passive?", options: ["*They can't run away, shout or chase food", "They're green", "They're quiet"] },
      { q: "What can a plant do when it's attacked by insects?", options: ["*Release chemicals into the air", "Move away", "Close its flowers"] },
      { q: "What do neighbouring plants begin producing?", options: ["Flowers", "*Substances that make their leaves taste bad", "Seeds"] },
      { q: "Why do some plants release scents?", options: ["*To attract the predators of the insects eating them", "To smell nice", "To find water"] },
      { q: "What does Maya compare this to?", options: ["Calling a doctor", "*Calling for a bodyguard", "Calling a friend"] },
      { q: "What is mycelium?", options: ["*Networks of very thin fungal threads", "A type of tree", "A kind of insect"] },
      { q: "What do fungi help plants do?", options: ["*Absorb water and nutrients", "Grow flowers", "Make sugar"] },
      { q: "What do fungi receive in return?", options: ["Water", "*Sugars", "Light"] },
      { q: "What are scientists still debating?", options: ["*How much trees pass resources to each other", "Whether fungi exist", "How tall trees grow"] },
      { q: "How big is the honey fungus in Oregon?", options: ["As big as a house", "*Bigger than a thousand football pitches", "As big as a city park"] },
      { q: "What are forests, according to Maya?", options: ["Collections of individual trees", "*Communities", "Dangerous places"] }
    ],
    finish: [
      "But the more scientists learn, | the more surprisingly active plants turn out to be.",
      "Neighbouring plants detect these signals and | begin producing substances that make their leaves taste bad or harder to digest.",
      "The fungi help the plants absorb water and nutrients, and | in return they receive sugars that the plants make through photosynthesis.",
      "Some researchers believe trees can even pass resources to each other through them, | although scientists are still debating how much this happens.",
      "Forests, it seems, are not collections of individual trees, | but communities."
    ]
  },

  {
    id: "plants-b2",
    title: "Interesting Plants",
    level: "B2",
    topic: "Science",
    grammar: ["Present Simple", "Passive", "Present Perfect", "Relative Clauses"],
    intro: "Maya explores how plants sense, signal and cooperate, and what the \"Wood Wide Web\" really is.",
    text: `Hi, I'm Maya. Ask most people what makes an organism intelligent, and they'll mention a brain. Plants don't have one. They don't have eyes, ears or a nervous system either. And yet, over the past few decades, botanists have discovered that plants are constantly sensing their environment, making what look remarkably like decisions, and even exchanging information. I'd like to share a few discoveries that completely changed the way I look at a houseplant.

Let's start with sensing. Plants can detect light, gravity, moisture, temperature and touch. Young sunflowers, for instance, follow the sun across the sky during the day and then turn back to face east overnight, ready for sunrise. The Venus flytrap goes a step further: it can effectively count. Its trap is triggered only if the tiny sensitive hairs inside are touched twice within a short period, which prevents it from wasting precious energy on a falling leaf or a raindrop. A few more touches and it starts producing digestive juices.

Then there's communication. When some plants are damaged by insects, they release chemical compounds into the air. Nearby plants can pick up these airborne signals and respond by producing defensive chemicals before they're attacked themselves. In some cases, the injured plant releases a scent that attracts predatory insects, such as parasitic wasps, which then hunt the caterpillars responsible. It's a sophisticated defence system, and it all happens without a single sound.

But perhaps the most remarkable story is happening beneath our feet. The vast majority of land plants form partnerships with fungi. These fungi produce a dense web of microscopic threads, known as mycelium, which wraps around and even enters plant roots. The relationship is a trade. The fungi, which can reach much further into the soil than roots can, supply the plant with water and minerals such as phosphorus. In exchange, the plant provides the fungi with sugars produced by photosynthesis. Without these partnerships, many forests simply couldn't exist.

Because a single fungus can connect to several trees, these underground networks have been nicknamed the "Wood Wide Web". Some studies suggest that carbon and nutrients may pass between trees through them, and that older trees might support young seedlings growing in the shade. However, I think it's important to say that this is an area of active debate. Some scientists argue that the evidence for trees deliberately "sharing" has been exaggerated in popular books, and that more research is needed.

What isn't in doubt is the scale of fungi. One honey fungus in Oregon spreads across nearly ten square kilometres and is estimated to be thousands of years old, making it one of the largest living organisms on Earth.

So the next time you walk through a forest, remember that you're walking on top of one of the most complex networks on the planet.`,
    questions: [
      { q: "What don't plants have, according to Maya?", options: ["Roots", "*A brain, eyes, ears or a nervous system", "Leaves"] },
      { q: "What have botanists discovered?", options: ["*Plants are constantly sensing their environment", "Plants can walk", "Plants have tiny brains"] },
      { q: "What do young sunflowers do overnight?", options: ["*Turn back to face east", "Close their petals", "Grow very fast"] },
      { q: "When is the Venus flytrap's trap triggered?", options: ["*Only if the hairs are touched twice within a short period", "Every time something touches it", "Only at night"] },
      { q: "What does the flytrap start producing after a few more touches?", options: ["Seeds", "*Digestive juices", "Scent"] },
      { q: "How do nearby plants respond to airborne signals?", options: ["*By producing defensive chemicals", "By growing taller", "By dropping leaves"] },
      { q: "What do parasitic wasps do?", options: ["*Hunt the caterpillars", "Eat the plants", "Pollinate flowers"] },
      { q: "Why can fungi supply plants with water and minerals?", options: ["*They can reach much further into the soil than roots", "They live in water", "They are bigger than trees"] },
      { q: "What does the plant give the fungi?", options: ["Water", "Phosphorus", "*Sugars produced by photosynthesis"] },
      { q: "What might older trees do, according to some studies?", options: ["*Support young seedlings growing in the shade", "Stop young trees growing", "Move their roots"] },
      { q: "What do some scientists argue?", options: ["*The evidence for trees deliberately sharing has been exaggerated", "Fungi are dangerous", "Trees can think"] },
      { q: "What is special about the honey fungus in Oregon?", options: ["*It's one of the largest living organisms on Earth", "It's poisonous", "It glows"] }
    ],
    finish: [
      "And yet, over the past few decades, botanists have discovered that plants are constantly sensing their environment, | making what look remarkably like decisions, and even exchanging information.",
      "Its trap is triggered only if the tiny sensitive hairs inside are touched twice within a short period, | which prevents it from wasting precious energy on a falling leaf or a raindrop.",
      "It's a sophisticated defence system, and | it all happens without a single sound.",
      "The relationship is | a trade.",
      "Without these partnerships, | many forests simply couldn't exist.",
      "However, I think it's important to say | that this is an area of active debate."
    ]
  },

  /* ============================== 21  JUST BE YOURSELF? */
  {
    id: "just-be-yourself-a1",
    title: "Just Be Yourself?",
    level: "A1",
    topic: "Growing up",
    grammar: ["Past Simple", "Present Simple"],
    intro: "Marek is new at school. He says he loves football, but he doesn't.",
    text: `Hi, I'm Marek. I'm thirteen. Last year, I went to a new school. I didn't have any friends there.

The boys in my class love football. I said, I love football too! But it wasn't true. I don't like football very much.

I love drawing. I draw funny animals. My animals can fly, and they are very strong. But my drawings were in my bag. Nobody saw them.

One day, my sketchbook fell on the floor. A girl in my class looked at my drawings. She said, wow, they're great! Can you draw a cat for my little brother?

Now I have lots of friends. We draw together after school. It's good to be you!`,
    questions: [
      { q: "How old is Marek?", options: ["Twelve", "*Thirteen", "Fourteen"] },
      { q: "When did he go to a new school?", options: ["*Last year", "Last week", "Today"] },
      { q: "What do the boys in his class love?", options: ["Drawing", "*Football", "Music"] },
      { q: "Does Marek like football very much?", options: ["Yes, he does", "*No, he doesn't", "He doesn't know"] },
      { q: "What does Marek love?", options: ["*Drawing", "Swimming", "Singing"] },
      { q: "What can his animals do?", options: ["Swim and sing", "*Fly, and they are very strong", "Talk and dance"] },
      { q: "Where were his drawings?", options: ["*In his bag", "On the wall", "At home"] },
      { q: "What fell on the floor?", options: ["His phone", "*His sketchbook", "His bag"] },
      { q: "What does the girl want for her little brother?", options: ["A dog", "*A cat", "A bird"] },
      { q: "What do they do after school now?", options: ["Play football", "*Draw together", "Watch TV"] }
    ],
    finish: [
      "Last year, | I went to a new school.",
      "I didn't have | any friends there.",
      "I love drawing. I draw | funny animals.",
      "One day, my sketchbook | fell on the floor.",
      "We draw together | after school."
    ]
  },

  {
    id: "just-be-yourself-a2",
    title: "Just Be Yourself?",
    level: "A2",
    topic: "Growing up",
    grammar: ["Past Simple", "Reported Speech"],
    intro: "Marek hides his comics at his new school. Then his sketchbook falls on the floor.",
    text: `People often say, just be yourself. But it isn't always easy. My name is Marek, and this is my story.

Last year, I started at a new school. I wanted the other students to like me. Most of the boys in my class loved football, so I said I loved it too. But it wasn't true.

I really love drawing. I draw comics about funny animals with superpowers. But I never showed anyone. I was afraid that people would laugh.

One day in class, my sketchbook fell on the floor. A girl picked it up and looked at my comics. I wanted to disappear! But she didn't laugh. She said my comics were great, and she asked me to draw one for her little brother.

Now lots of people like my comics, and we have a comic club after school. Being yourself is scary at first, but it's easier than pretending.`,
    questions: [
      { q: "When did Marek start at a new school?", options: ["*Last year", "Last month", "Two years ago"] },
      { q: "What did Marek want?", options: ["*The other students to like him", "To be the best at football", "To change school again"] },
      { q: "What did most of the boys love?", options: ["Drawing", "*Football", "Music"] },
      { q: "What does Marek really love?", options: ["*Drawing", "Football", "Computer games"] },
      { q: "What are his comics about?", options: ["*Funny animals with superpowers", "Football players", "His teachers"] },
      { q: "Why didn't he show his comics to anyone?", options: ["*He was afraid people would laugh", "They weren't finished", "His teacher said no"] },
      { q: "Where did his sketchbook fall?", options: ["*On the floor in class", "On the bus", "In the park"] },
      { q: "What did the girl say?", options: ["His comics were boring", "*His comics were great", "He should play football"] },
      { q: "Who did the girl want a comic for?", options: ["Her sister", "*Her little brother", "Her friend"] },
      { q: "What do they have after school now?", options: ["*A comic club", "A football club", "A music club"] }
    ],
    finish: [
      "Most of the boys in my class loved football, | so I said I loved it too.",
      "I draw comics about | funny animals with superpowers.",
      "I was afraid that | people would laugh.",
      "A girl picked it up | and looked at my comics.",
      "Being yourself is scary at first, but | it's easier than pretending."
    ]
  },

  {
    id: "just-be-yourself-b1",
    title: "Just Be Yourself?",
    level: "B1",
    topic: "Growing up",
    grammar: ["Past Simple", "Reported Speech"],
    intro: "Marek pretends to love football at his new school. Then his secret falls on the floor.",
    text: `People often tell teenagers to just be themselves. It sounds easy, but I don't think it is. My name is Marek, and here is my story.

When I started at a new school last year, I really wanted to fit in. Most of the boys in my class loved football, so I pretended to love it too. I watched matches I didn't care about.

The truth is, I'm much more interested in drawing. I draw comics about strange animals with superpowers. But I kept my sketchbook in my bag because I was worried people would laugh.

Then one day, during a boring lesson, my sketchbook fell on the floor. A girl from my class picked it up and started looking through it. I wanted to disappear. But instead of laughing, she said my comics were brilliant. She asked me to draw one for her little brother.

I also noticed something surprising. Two of the football fans in my class secretly loved drawing too. One of them, Tom, had been hiding a notebook full of cars and robots. He told me he'd been too embarrassed to show anyone, because he thought people expected him to be "sporty". So I wasn't the only one pretending.

Soon, other people wanted to see my drawings too. Now we even have a small comic club after school.

I still watch football sometimes, but only when I want to. Being yourself is scary at first. But it's much less tiring than pretending.`,
    questions: [
      { q: "What do people often tell teenagers?", options: ["*To be themselves", "To work harder", "To play more sport"] },
      { q: "When did Marek start at a new school?", options: ["This year", "*Last year", "Two years ago"] },
      { q: "Why did he pretend to love football?", options: ["*He wanted to fit in", "His father is a football coach", "He was very good at it"] },
      { q: "What is Marek really interested in?", options: ["Music", "*Drawing", "Computer games"] },
      { q: "What are his comics about?", options: ["Football players", "His teachers", "*Strange animals with superpowers"] },
      { q: "Why did he keep his sketchbook in his bag?", options: ["It was very old", "*He was worried people would laugh", "His teacher told him to"] },
      { q: "When did the sketchbook fall on the floor?", options: ["*During a boring lesson", "On the bus", "In the lunch break"] },
      { q: "How did Marek feel when the girl picked it up?", options: ["Proud", "*He wanted to disappear", "Angry"] },
      { q: "What did the girl ask him to do?", options: ["Teach her to draw", "Join the football team", "*Draw a comic for her little brother"] },
      { q: "What do they have now?", options: ["*A small comic club after school", "A school magazine", "A new football team"] },
      { q: "What does Marek think about being yourself?", options: ["*It's scary at first, but less tiring than pretending", "It's easy for everyone", "It's only important at a new school"] },
      { q: "What did Marek discover about Tom?", options: ["*He secretly loved drawing too", "He hated football", "He wanted to leave the school"] },
      { q: "Why hadn't Tom shown anyone his notebook?", options: ["*He thought people expected him to be sporty", "It was full of homework", "He'd lost it"] }
    ],
    finish: [
      "When I started at a new school last year, | I really wanted to fit in.",
      "Most of the boys in my class loved football, | so I pretended to love it too.",
      "I draw comics about | strange animals with superpowers.",
      "But instead of laughing, | she said my comics were brilliant.",
      "Being yourself is scary at first. But it's much less tiring | than pretending."
    ]
  },

  {
    id: "just-be-yourself-b2",
    title: "Just Be Yourself?",
    level: "B2",
    topic: "Growing up",
    grammar: ["Past Simple", "Past Perfect", "Past Continuous", "Conditionals"],
    intro: "Marek looks back on a year of pretending, and asks what \"being yourself\" really means.",
    text: `My name is Marek, and I've always found the advice "just be yourself" slightly irritating. Adults say it as if it were the simplest thing in the world, like tying your shoelaces. But when you're a teenager, you're still working out who "yourself" actually is. And even if you know, showing it can feel like a risk.

When I moved to a new school last year, I made a decision on the very first day. Most of the boys in my class were obsessed with football, so I became obsessed with football too, or at least I pretended to be. I memorised players' names and transfer fees, watched matches I found painfully dull and nodded enthusiastically at conversations I didn't really follow. It worked, in a way. People accepted me. But I came home every evening feeling exhausted, as though I'd spent the whole day acting in a play.

What nobody knew was that my real passion is drawing. I'd been creating comics since I was small, mostly about bizarre animals with ridiculous superpowers, like a hedgehog who could control the weather. I carried my sketchbook everywhere, but it never left my bag. I was convinced that if anyone saw it, I'd be labelled as childish or weird.

Then, one afternoon, during a particularly boring geography lesson, the sketchbook slipped out of my bag and landed open on the floor. Before I could grab it, a girl called Eliška picked it up and started flicking through the pages. I remember my face burning. I genuinely wanted the ground to swallow me. But instead of laughing, she looked up and said, "Did you draw all of these? They're brilliant." Then she asked whether I'd draw a comic for her little brother's birthday.

Word spread surprisingly quickly. Within a couple of weeks, people I'd barely spoken to were asking to see my work. And here's the part that really surprised me: two of the most dedicated football fans in my class turned out to be secret artists too. One of them had been hiding a notebook full of robots, because he thought everyone expected him to be "the sporty one". All of us had been pretending, each of us assuming we were the only one.

Today, we run a comic club after school, with about ten regular members. I still watch football occasionally, but only when I actually want to.

So, what have I learned? I don't think being yourself means ignoring what other people think. That's impossible, and probably not even healthy. For me, it means not wasting energy hiding the things that make you happy. Pretending is tiring. Being honest is frightening at first, but it gets easier, and it's the only way to find people who like you for who you really are.`,
    questions: [
      { q: "Why does Marek find the advice \"just be yourself\" irritating?", options: ["*Teenagers are still working out who they are", "He thinks it's old-fashioned", "His parents say it too often"] },
      { q: "What did Marek decide on his first day at the new school?", options: ["*To pretend to be obsessed with football", "To join the art club", "To sit alone"] },
      { q: "How did Marek feel every evening?", options: ["*Exhausted, as though he'd been acting in a play", "Happy and relaxed", "Angry with his classmates"] },
      { q: "What were Marek's comics mostly about?", options: ["Football players", "*Bizarre animals with ridiculous superpowers", "His teachers"] },
      { q: "Why did Marek never take his sketchbook out of his bag?", options: ["*He thought he'd be labelled as childish or weird", "It was too big", "His teacher didn't allow it"] },
      { q: "When did the sketchbook fall out?", options: ["During a football match", "*During a boring geography lesson", "On the bus"] },
      { q: "What did Eliška ask Marek to do?", options: ["*Draw a comic for her little brother's birthday", "Join her football team", "Give her the sketchbook"] },
      { q: "What did Marek discover about two of the football fans?", options: ["*They were secret artists too", "They didn't like football", "They wanted to leave the school"] },
      { q: "Why had one boy hidden his notebook?", options: ["*He thought everyone expected him to be sporty", "He'd stolen it", "It was full of homework"] },
      { q: "How many regular members does the comic club have?", options: ["Three", "*About ten", "About thirty"] },
      { q: "What does being yourself NOT mean, according to Marek?", options: ["*Ignoring what other people think", "Being honest", "Doing what makes you happy"] },
      { q: "What is the only way to find people who like you for who you are?", options: ["*Being honest", "Pretending", "Staying quiet"] }
    ],
    finish: [
      "Adults say it as if it were the simplest thing in the world, | like tying your shoelaces.",
      "But I came home every evening feeling exhausted, | as though I'd spent the whole day acting in a play.",
      "I was convinced that if anyone saw it, | I'd be labelled as childish or weird.",
      "But instead of laughing, she looked up and said, | \"Did you draw all of these? They're brilliant.\"",
      "All of us had been pretending, | each of us assuming we were the only one.",
      "For me, it means not wasting energy | hiding the things that make you happy."
    ]
  },

  /* ============================== 22  LESS WASTE */
  {
    id: "less-waste-a1",
    title: "Less Waste",
    level: "A1",
    topic: "The environment",
    grammar: ["Present Simple"],
    intro: "Amir and his family try to throw away less.",
    text: `Hi, I'm Amir. My family throws away a lot of things. We want to change that.

First, we recycle. We have three bins at home. One bin is for paper, one is for plastic, and one is for glass.

Second, we buy less. We don't buy water in plastic bottles. I have a metal bottle, and I take it to school every day.

Third, we don't waste food. We eat old bread for breakfast. We make soup from old vegetables.

Now our big bin is almost empty. It's easy, and it's good for the planet!`,
    questions: [
      { q: "What does Amir's family want to change?", options: ["*They throw away a lot of things", "They watch too much TV", "They eat too much"] },
      { q: "How many bins do they have at home?", options: ["Two", "*Three", "Four"] },
      { q: "What is one bin for?", options: ["Clothes", "*Paper", "Toys"] },
      { q: "What don't they buy?", options: ["Bread", "*Water in plastic bottles", "Vegetables"] },
      { q: "What kind of bottle does Amir have?", options: ["Plastic", "Glass", "*Metal"] },
      { q: "Where does he take it every day?", options: ["To the park", "*To school", "To the shop"] },
      { q: "What do they eat for breakfast?", options: ["*Old bread", "Eggs", "Cake"] },
      { q: "What do they make from old vegetables?", options: ["Salad", "*Soup", "Juice"] },
      { q: "What is their big bin like now?", options: ["Full", "*Almost empty", "Broken"] },
      { q: "What does Amir say at the end?", options: ["It's difficult", "*It's easy", "It's boring"] }
    ],
    finish: [
      "My family throws away a lot of things. | We want to change that.",
      "One bin is for paper, one is for plastic, | and one is for glass.",
      "I have a metal bottle, and | I take it to school every day.",
      "We make soup | from old vegetables.",
      "It's easy, and | it's good for the planet!"
    ]
  },

  {
    id: "less-waste-a2",
    title: "Less Waste",
    level: "A2",
    topic: "The environment",
    grammar: ["Past Simple", "Present Simple"],
    intro: "Amir's family challenge: one month with less rubbish.",
    text: `Hi, I'm Amir. Last month, my family did a challenge. We tried to produce as little rubbish as possible.

At first, we looked at what we threw away. We were shocked! There were plastic bags, food packaging, coffee cups and lots of old food.

So we made some rules. We take cloth bags to the supermarket, and we buy fruit and vegetables without plastic. My dad stopped buying coffee in paper cups and now uses his own cup. We also plan our meals, so we don't buy food we don't need.

The hardest part was saying no to things. I wanted new trainers, but my old ones were still fine. So I didn't buy them.

At the end of the month, our rubbish bin was half as full as before. Recycling is good, but the best thing is not to create waste in the first place.`,
    questions: [
      { q: "What did Amir's family do last month?", options: ["*A challenge", "A holiday", "A party"] },
      { q: "What did they try to do?", options: ["Save money", "*Produce as little rubbish as possible", "Eat less meat"] },
      { q: "How did they feel when they looked at their rubbish?", options: ["Happy", "*Shocked", "Bored"] },
      { q: "What do they take to the supermarket now?", options: ["Plastic bags", "*Cloth bags", "Boxes"] },
      { q: "How do they buy fruit and vegetables?", options: ["In plastic", "*Without plastic", "Online"] },
      { q: "What does Amir's dad use now?", options: ["Paper cups", "*His own cup", "No cup"] },
      { q: "Why do they plan their meals?", options: ["To eat healthily", "*So they don't buy food they don't need", "To cook faster"] },
      { q: "What was the hardest part?", options: ["Recycling", "*Saying no to things", "Cooking"] },
      { q: "Why didn't Amir buy new trainers?", options: ["They were too expensive", "*His old ones were still fine", "The shop was closed"] },
      { q: "What is the best thing, according to Amir?", options: ["Recycling everything", "*Not creating waste in the first place", "Buying new bins"] }
    ],
    finish: [
      "We tried to produce | as little rubbish as possible.",
      "We take cloth bags to the supermarket, and | we buy fruit and vegetables without plastic.",
      "We also plan our meals, so | we don't buy food we don't need.",
      "I wanted new trainers, but | my old ones were still fine.",
      "Recycling is good, but | the best thing is not to create waste in the first place."
    ]
  },

  {
    id: "less-waste-b1",
    title: "Less Waste",
    level: "B1",
    topic: "The environment",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Amir argues that buying less matters more than recycling.",
    text: `Hi, I'm Amir. Most of us think we're doing our part for the environment because we put our bottles in the recycling bin. I used to think so too, until I learned how little plastic actually gets recycled. A lot of it ends up in landfill, or is shipped abroad, or finds its way into the ocean.

That's why people talk about the three Rs: reduce, reuse, recycle. The order matters. Recycling is the last option, not the first. The most effective thing is to reduce what we buy in the first place.

So last year, I tried an experiment. Before buying anything that wasn't food, I waited thirty days. Surprisingly, I forgot about most of the things I'd wanted. I saved money, and my room is less cluttered.

At school, we started a swap shop. Once a month, students bring clothes, books and games they don't use any more and exchange them for something someone else has brought. Nobody pays anything, and whatever is left over goes to a charity shop. It's become surprisingly popular, especially before birthdays.

My family has made changes too. We buy loose fruit and vegetables, carry refillable bottles and plan meals to avoid throwing food away.

None of this is about being perfect. It's about questioning our habits. Next time you want something new, ask yourself one simple question: do I really need it?`,
    questions: [
      { q: "Why do most people think they're doing their part?", options: ["*They recycle their bottles", "They don't use cars", "They plant trees"] },
      { q: "What did Amir learn?", options: ["*How little plastic actually gets recycled", "How to make plastic", "Where bins come from"] },
      { q: "Where does a lot of plastic end up?", options: ["*In landfill, abroad or in the ocean", "In new clothes", "In schools"] },
      { q: "What are the three Rs?", options: ["*Reduce, reuse, recycle", "Read, write, repeat", "Repair, rent, return"] },
      { q: "What does Amir say about recycling?", options: ["It's the first option", "*It's the last option", "It doesn't work at all"] },
      { q: "What is the most effective thing to do?", options: ["*Reduce what we buy", "Recycle more", "Buy bigger bins"] },
      { q: "How long did Amir wait before buying things?", options: ["A week", "*Thirty days", "A year"] },
      { q: "What happened during the experiment?", options: ["*He forgot about most of the things he'd wanted", "He bought more", "He got bored"] },
      { q: "What does his family carry?", options: ["Plastic bags", "*Refillable bottles", "Paper cups"] },
      { q: "What question should we ask ourselves?", options: ["Is it cheap?", "*Do I really need it?", "Is it new?"] },
      { q: "What happens at the school swap shop?", options: ["*Students exchange things they don't use any more", "Students sell old clothes", "Teachers give away books"] },
      { q: "What happens to things that are left over?", options: ["They're thrown away", "*They go to a charity shop", "Students take them home"] }
    ],
    finish: [
      "I used to think so too, until | I learned how little plastic actually gets recycled.",
      "Recycling is the last option, | not the first.",
      "Surprisingly, I forgot about | most of the things I'd wanted.",
      "None of this is about being perfect. | It's about questioning our habits.",
      "Next time you want something new, | ask yourself one simple question: do I really need it?"
    ]
  },

  {
    id: "less-waste-b2",
    title: "Less Waste",
    level: "B2",
    topic: "The environment",
    grammar: ["Present Perfect", "Passive", "Present Simple", "Conditionals"],
    intro: "Amir questions the myth of recycling and explains why reducing matters most.",
    text: `Hi, I'm Amir. For years, I thought I was an environmental hero. Every evening, I rinsed out yoghurt pots, flattened cardboard boxes and carefully sorted everything into the right coloured bins. Then, during a school project, I discovered something that completely changed my thinking: recycling, on its own, is nowhere near enough.

Here's the uncomfortable truth. Only a small fraction of all the plastic ever produced has actually been recycled. Much of it has been buried in landfill sites, burned, or simply lost in the environment, where it can take hundreds of years to break down. Even when plastic is collected for recycling, it isn't always processed locally. For many years, wealthy countries shipped huge amounts of it abroad, where some was dumped or burned rather than reused. And unlike glass or aluminium, most plastic can't be recycled endlessly. Each time, its quality gets worse, until eventually it becomes waste anyway.

That's why environmental experts talk about a waste hierarchy, often summarised as the three Rs: reduce, reuse, recycle. The order isn't random. Reducing is the most effective step, because a product that's never made doesn't need raw materials, energy, transport or disposal. Reusing comes next, and recycling, although useful, is really the last option before throwing something away.

Once I understood this, I decided to experiment with my own habits. I introduced what I call my thirty-day rule. Whenever I want to buy something that isn't food or a genuine necessity, I write it down and wait a month. If I still want it after thirty days, I'm allowed to buy it. What surprised me was how rarely that happened. Most of the things I was desperate for one week had been completely forgotten a few weeks later. I've saved a fair amount of money, and my room, which used to be overflowing with stuff, finally has some space in it.

My family has joined in too. We buy loose fruit and vegetables instead of packaged ones, take refillable bottles and coffee cups everywhere, and plan our meals for the week so that we don't end up throwing food away. Food waste is a bigger problem than many people realise. When food rots in landfill, it releases methane, a powerful greenhouse gas.

At school, a group of us set up a monthly swap shop, where students exchange clothes, books and games they no longer use. It's become surprisingly popular, and it's changed the way some of my friends think about "new".

I want to be clear about one thing, though. This isn't about being perfect or making anyone feel guilty. Large companies and governments have a much bigger responsibility than individual teenagers. But our choices still send a message, and habits spread. So, before you buy something, try asking a simple question: do I need this, or do I just want it right now?`,
    questions: [
      { q: "What did Amir think he was for years?", options: ["*An environmental hero", "A bad recycler", "A scientist"] },
      { q: "What did Amir discover during a school project?", options: ["*Recycling on its own is nowhere near enough", "Recycling is useless", "Plastic breaks down quickly"] },
      { q: "What has happened to much of the plastic ever produced?", options: ["*It's been buried, burned or lost in the environment", "It's all been recycled", "It's been turned into glass"] },
      { q: "What did wealthy countries do with plastic for many years?", options: ["*Shipped huge amounts of it abroad", "Turned it into fuel", "Stopped using it"] },
      { q: "What happens to plastic each time it's recycled?", options: ["*Its quality gets worse", "It gets stronger", "Nothing changes"] },
      { q: "Why is reducing the most effective step?", options: ["*A product that's never made needs no materials, energy or disposal", "It's the cheapest", "It's the easiest"] },
      { q: "What is Amir's thirty-day rule?", options: ["*He waits a month before buying something that isn't a necessity", "He doesn't buy anything for a month", "He recycles for thirty days"] },
      { q: "What usually happened after thirty days?", options: ["*He'd forgotten about most of the things", "He bought everything", "He gave the money away"] },
      { q: "Why does Amir's family plan meals for the week?", options: ["*To avoid throwing food away", "To save time", "To eat healthily"] },
      { q: "What does food release when it rots in landfill?", options: ["*Methane, a powerful greenhouse gas", "Oxygen", "Plastic"] },
      { q: "What do students do at the swap shop?", options: ["*Exchange things they no longer use", "Sell old clothes", "Repair bikes"] },
      { q: "Who has a much bigger responsibility, according to Amir?", options: ["*Large companies and governments", "Teenagers", "Teachers"] }
    ],
    finish: [
      "Then, during a school project, I discovered something that completely changed my thinking: | recycling, on its own, is nowhere near enough.",
      "And unlike glass or aluminium, | most plastic can't be recycled endlessly.",
      "Reducing is the most effective step, because a product that's never made | doesn't need raw materials, energy, transport or disposal.",
      "Most of the things I was desperate for one week | had been completely forgotten a few weeks later.",
      "When food rots in landfill, | it releases methane, a powerful greenhouse gas.",
      "So, before you buy something, try asking a simple question: | do I need this, or do I just want it right now?"
    ]
  },

  /* ============================== 23  MAKING A FILM */
  {
    id: "making-a-film-a1",
    title: "Making a Film",
    level: "A1",
    topic: "Media studies",
    grammar: ["Past Simple"],
    intro: "Sam and his friends make a short film. The star is his dog!",
    text: `Hi, I'm Sam. For a school project, my friends and I made a short film. It was really fun!

First, we had an idea. Our film is about a dog. The dog finds a lost phone in the park.

Then we wrote the story. We drew pictures of every scene, too.

We used my phone to film. My dog, Max, was the star! But he didn't listen to us. We filmed one scene ten times!

After that, we put the scenes together on the computer. We added music.

Our film is three minutes long. Our class watched it, and everybody laughed. I want to make another film!`,
    questions: [
      { q: "Why did Sam make a film?", options: ["*For a school project", "For his birthday", "For a competition"] },
      { q: "Who made the film with Sam?", options: ["His family", "*His friends", "His teacher"] },
      { q: "What is the film about?", options: ["A cat", "*A dog", "A phone shop"] },
      { q: "What does the dog find?", options: ["A ball", "*A lost phone", "A bag"] },
      { q: "What did they draw?", options: ["*Pictures of every scene", "A poster", "A map"] },
      { q: "What did they use to film?", options: ["A big camera", "*Sam's phone", "A computer"] },
      { q: "What is the dog's name?", options: ["Sam", "*Max", "Ben"] },
      { q: "How many times did they film one scene?", options: ["Two", "Five", "*Ten"] },
      { q: "What did they add on the computer?", options: ["*Music", "Photos", "Words"] },
      { q: "How long is the film?", options: ["One minute", "*Three minutes", "Ten minutes"] }
    ],
    finish: [
      "For a school project, my friends and I | made a short film.",
      "The dog finds a lost phone | in the park.",
      "My dog, Max, | was the star!",
      "After that, we put the scenes together | on the computer.",
      "Our class watched it, and | everybody laughed."
    ]
  },

  {
    id: "making-a-film-a2",
    title: "Making a Film",
    level: "A2",
    topic: "Media studies",
    grammar: ["Past Simple"],
    intro: "Sam thought making a film would be easy. He was wrong!",
    text: `Hi, I'm Sam. Last term, our media studies teacher asked us to make a short film in groups. I thought it would be easy. I was wrong!

First, we needed an idea. We chose a comedy about a dog that steals things from people in the park. Then we wrote a script and drew a storyboard. A storyboard is like a comic, with a picture for every scene.

We filmed everything on my phone. My dog, Max, played the main character, but he didn't understand that he was in a film. One scene took us almost an hour!

Editing was the longest part. We cut the boring bits, added music and put the title at the start.

When our class watched the film, everyone laughed at Max. Our teacher said the camera work was great. Next time, though, I think we'll choose an actor who listens to us!`,
    questions: [
      { q: "Who asked them to make a film?", options: ["*Their media studies teacher", "Sam's parents", "A friend"] },
      { q: "What did Sam think at first?", options: ["*It would be easy", "It would be boring", "It would take a year"] },
      { q: "What kind of film did they make?", options: ["A horror film", "*A comedy", "A film about nature"] },
      { q: "What does the dog in the film do?", options: ["*It steals things from people", "It finds a lost child", "It wins a race"] },
      { q: "What is a storyboard like?", options: ["*A comic, with a picture for every scene", "A list of actors", "A short video"] },
      { q: "What did they film on?", options: ["A school camera", "*Sam's phone", "A laptop"] },
      { q: "How long did one scene take?", options: ["Five minutes", "*Almost an hour", "Two days"] },
      { q: "Which part took the longest?", options: ["Writing", "Filming", "*Editing"] },
      { q: "What did the teacher say?", options: ["*The camera work was great", "The film was too long", "The music was too loud"] },
      { q: "What will they do next time?", options: ["*Choose an actor who listens", "Make a horror film", "Work alone"] }
    ],
    finish: [
      "Last term, our media studies teacher asked us | to make a short film in groups.",
      "Then we wrote a script | and drew a storyboard.",
      "We filmed everything | on my phone.",
      "Editing was | the longest part.",
      "When our class watched the film, | everyone laughed at Max."
    ]
  },

  {
    id: "making-a-film-b1",
    title: "Making a Film",
    level: "B1",
    topic: "Media studies",
    grammar: ["Past Simple", "Comparatives & Superlatives"],
    intro: "Sam explains how his group made a short film, step by step.",
    text: `Hi, I'm Sam. In media studies this term, we had to make a short film in groups, and I learned that making films is a lot harder than watching them.

Every film starts with an idea, and ours was a comedy about a dog who secretly steals people's sandwiches in the park. Once we had the idea, we wrote a short script and made a storyboard, which is a series of simple drawings showing what each shot will look like. It sounds like extra work, but it saved us hours later.

We filmed on a phone. The trick is to keep it steady and to film each scene from a few different angles. My dog, Max, was the star, and he refused to follow the script, so we had to be patient.

Sound turned out to be just as important as the pictures. In our first version, you could hardly hear the actors because of the wind and the traffic. So we filmed some scenes again indoors, and we recorded the dialogue separately with the phone held close to the speaker's mouth.

Then came editing. We cut out the boring parts, added music and sound effects, and checked that the story still made sense.

The best moment was watching it with the class. Hearing people laugh at the right moments made all the hard work worth it.`,
    questions: [
      { q: "What did Sam learn?", options: ["*Making films is harder than watching them", "Films are easy to make", "Dogs are good actors"] },
      { q: "What was their film about?", options: ["*A dog who secretly steals sandwiches", "A lost phone", "A school trip"] },
      { q: "What is a storyboard?", options: ["*A series of simple drawings showing each shot", "A list of actors", "The music for the film"] },
      { q: "Why was the storyboard useful?", options: ["*It saved them hours later", "The teacher wanted it", "It was fun to draw"] },
      { q: "What did they film on?", options: ["*A phone", "A professional camera", "A tablet"] },
      { q: "What is the trick when filming?", options: ["*Keep it steady and film from different angles", "Film everything only once", "Film only at night"] },
      { q: "Why did they have to be patient?", options: ["*Max refused to follow the script", "The phone broke", "It rained"] },
      { q: "What did they add when editing?", options: ["*Music and sound effects", "New actors", "Photos of the park"] },
      { q: "What did they check during editing?", options: ["*That the story still made sense", "That the film was long enough", "That Max looked good"] },
      { q: "What was the best moment for Sam?", options: ["*Watching the film with the class", "Filming with Max", "Writing the script"] },
      { q: "What made the hard work worth it?", options: ["*Hearing people laugh at the right moments", "Getting a good mark", "Winning a prize"] },
      { q: "What was the problem with the sound in the first version?", options: ["*You could hardly hear the actors because of the wind and traffic", "The music was too loud", "There was no sound"] },
      { q: "How did they record the dialogue?", options: ["*Separately, with the phone close to the speaker's mouth", "With a professional microphone", "They didn't record any"] }
    ],
    finish: [
      "Every film starts with an idea, and ours was a comedy | about a dog who secretly steals people's sandwiches in the park.",
      "It sounds like extra work, but | it saved us hours later.",
      "The trick is to keep it steady and | to film each scene from a few different angles.",
      "We cut out the boring parts, | added music and sound effects",
      "Hearing people laugh at the right moments | made all the hard work worth it."
    ]
  },

  {
    id: "making-a-film-b2",
    title: "Making a Film",
    level: "B2",
    topic: "Media studies",
    grammar: ["Past Simple", "Passive", "Modal Verbs", "Relative Clauses"],
    intro: "Sam takes us behind the scenes of a school film project, from script to screening.",
    text: `Hi, I'm Sam. This term in media studies, our class was split into groups and given a challenge: produce a short film of no more than five minutes in six weeks. I assumed it would be the easiest project of the year. After all, I'd watched hundreds of films. How hard could it be? By the end, I had a completely new respect for everyone whose name appears in the credits.

Filmmaking is usually divided into three stages: pre-production, production and post-production. Our teacher warned us that the first stage would decide whether the whole project succeeded or failed, and she was absolutely right.

Pre-production is everything that happens before you start filming. First, we needed an idea. After a long and slightly heated argument, we settled on a comedy about a dog who secretly steals people's sandwiches in the park while his owner remains completely unaware. Then we wrote a script, which went through about five drafts, each one shorter than the last. Next, we created a storyboard, a sequence of simple sketches showing what each shot would look like, from which angle, and how long it would last. It seemed tedious at the time, but it turned out to be invaluable. On the day of filming, we knew exactly what we needed and didn't waste time arguing.

Production is the filming itself. We didn't have professional equipment, just a smartphone and a small tripod. We learned some basic techniques, like filming each scene from several angles so that we'd have choices when editing, using wide shots to show the location and close-ups to show emotion. The biggest challenge was our star, my dog Max. He had no interest in following the script. In one scene, he was supposed to grab a sandwich and run. Instead, he lay down and fell asleep. It took us nineteen attempts and an entire packet of ham to get it right.

We also learned, the hard way, that sound is just as important as the image. When we watched our first recordings, the dialogue was almost drowned out by wind and traffic. We had to reshoot several scenes and record the speech separately, closer to the actors.

Post-production was where the film really came together. During editing, we cut out anything that slowed the story down, which meant losing some shots we were secretly proud of. We added music, sound effects and titles, and adjusted the colours so that every scene looked consistent. Our teacher's advice was to "kill your darlings", which means being willing to remove things you love if they don't help the story.

Finally, there was the screening. Sitting in a dark classroom while thirty people watched something we'd made was nerve-racking. But when they laughed at exactly the right moments, especially at the sleeping dog, which we'd decided to keep in, every frustrating hour suddenly felt worthwhile.`,
    questions: [
      { q: "What was the challenge?", options: ["*Produce a short film of no more than five minutes in six weeks", "Write a film review", "Watch a hundred films"] },
      { q: "What did Sam assume at first?", options: ["*It would be the easiest project of the year", "It would be impossible", "It would take a year"] },
      { q: "Which stage did the teacher say would decide whether the project succeeded?", options: ["*Pre-production", "Production", "Post-production"] },
      { q: "What happened to the script?", options: ["*It went through about five drafts, each one shorter", "It was written in one day", "The teacher wrote it"] },
      { q: "What is a storyboard?", options: ["*A sequence of simple sketches showing each shot", "A list of actors", "A poster for the film"] },
      { q: "Why did they film each scene from several angles?", options: ["*To have choices when editing", "Because the phone was broken", "To make the film longer"] },
      { q: "What are close-ups used for?", options: ["*To show emotion", "To show the location", "To show the weather"] },
      { q: "How many attempts did the sandwich scene take?", options: ["Five", "*Nineteen", "Ninety"] },
      { q: "What was the problem with the first recordings?", options: ["*The dialogue was almost drowned out by wind and traffic", "The pictures were dark", "The phone ran out of battery"] },
      { q: "What does \"kill your darlings\" mean?", options: ["*Being willing to remove things you love if they don't help the story", "Removing all the music", "Making a darker film"] },
      { q: "How did Sam feel during the screening?", options: ["*Nervous", "Bored", "Angry"] },
      { q: "What did the group decide to keep in the film?", options: ["*The sleeping dog", "The first draft of the script", "The wind noise"] }
    ],
    finish: [
      "By the end, I had a completely new respect | for everyone whose name appears in the credits.",
      "Then we wrote a script, which went through about five drafts, | each one shorter than the last.",
      "It seemed tedious at the time, | but it turned out to be invaluable.",
      "It took us nineteen attempts | and an entire packet of ham to get it right.",
      "During editing, we cut out anything that slowed the story down, | which meant losing some shots we were secretly proud of.",
      "Sitting in a dark classroom while thirty people watched something we'd made | was nerve-racking."
    ]
  },

  /* ============================== 24  MEALTIMES IN BRITAIN */
  {
    id: "mealtimes-a1",
    title: "Mealtimes in Britain",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Present Simple"],
    intro: "Amira tells us what her family eats every day.",
    text: `Hi, I'm Amira. I'm thirteen, and I live in London. Let me tell you about meals in my house.

On school days, I have cereal or toast for breakfast. At the weekend, my dad cooks a big English breakfast. There are eggs, sausages, beans, tomatoes and toast. It's delicious!

At school, I have lunch at half past twelve. I usually have a sandwich and an apple.

We have dinner at six o'clock. My mum makes pasta or curry.

On Sundays, we have a roast dinner. We eat chicken, potatoes and vegetables with gravy.

And on Fridays, we sometimes get fish and chips. Yum!`,
    questions: [
      { q: "Where does Amira live?", options: ["*In London", "In York", "In Scotland"] },
      { q: "What does she have for breakfast on school days?", options: ["*Cereal or toast", "Eggs and sausages", "Nothing"] },
      { q: "Who cooks a big breakfast at the weekend?", options: ["Her mum", "*Her dad", "Amira"] },
      { q: "What time does she have lunch at school?", options: ["At twelve o'clock", "*At half past twelve", "At one o'clock"] },
      { q: "What does she usually have for lunch?", options: ["*A sandwich and an apple", "Pizza", "Soup"] },
      { q: "When do they have dinner?", options: ["*At six o'clock", "At eight o'clock", "At five o'clock"] },
      { q: "What does her mum make?", options: ["*Pasta or curry", "Fish and chips", "Pancakes"] },
      { q: "When do they have a roast dinner?", options: ["On Fridays", "*On Sundays", "On Mondays"] },
      { q: "What do they eat with the chicken?", options: ["Rice", "*Potatoes and vegetables with gravy", "Bread"] },
      { q: "What do they sometimes get on Fridays?", options: ["Pizza", "*Fish and chips", "Burgers"] }
    ],
    finish: [
      "On school days, I have | cereal or toast for breakfast.",
      "At the weekend, my dad cooks | a big English breakfast.",
      "I usually have | a sandwich and an apple.",
      "My mum makes | pasta or curry.",
      "And on Fridays, we sometimes get | fish and chips."
    ]
  },

  {
    id: "mealtimes-a2",
    title: "Mealtimes in Britain",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Is British food just fish and chips? Amira says no.",
    text: `Hi, I'm Amira, and I live in London. People think British food is just fish and chips, but meals here are more interesting than that.

On weekdays, most people have a quick breakfast, like cereal or toast. A full English breakfast, with eggs, bacon, sausages, beans and mushrooms, is usually a weekend treat.

Lunch is often small. Lots of people eat a sandwich at work or at school. My school has a canteen, but I usually take a packed lunch.

The main meal is in the evening. Some people call it dinner, but in the north of England many people call it tea. That confused me when I visited my cousins in Leeds!

On Sundays, lots of families have a roast dinner, with meat, roast potatoes, vegetables and gravy. My favourite part is the Yorkshire pudding.

British people also eat food from all over the world. Curry is one of the most popular dishes in the country.`,
    questions: [
      { q: "What do people think British food is?", options: ["*Just fish and chips", "Very healthy", "Very spicy"] },
      { q: "What do most people have for breakfast on weekdays?", options: ["*Something quick, like cereal or toast", "A full English breakfast", "Nothing"] },
      { q: "When do people usually have a full English breakfast?", options: ["*At the weekend", "Every day", "Only at Christmas"] },
      { q: "What do lots of people eat for lunch?", options: ["*A sandwich", "A roast dinner", "Curry"] },
      { q: "What does Amira usually take to school?", options: ["Money for the canteen", "*A packed lunch", "Only fruit"] },
      { q: "When is the main meal?", options: ["At lunchtime", "*In the evening", "In the morning"] },
      { q: "What do many people in the north call the evening meal?", options: ["Supper", "*Tea", "Lunch"] },
      { q: "Where do Amira's cousins live?", options: ["In London", "*In Leeds", "In Scotland"] },
      { q: "What is Amira's favourite part of a roast dinner?", options: ["The gravy", "The potatoes", "*The Yorkshire pudding"] },
      { q: "Which dish is very popular in Britain?", options: ["*Curry", "Sushi", "Tacos"] }
    ],
    finish: [
      "A full English breakfast, with eggs, bacon, sausages, beans and mushrooms, | is usually a weekend treat.",
      "Lots of people eat a sandwich | at work or at school.",
      "The main meal is | in the evening.",
      "That confused me when I visited | my cousins in Leeds!",
      "British people also eat food | from all over the world."
    ]
  },

  {
    id: "mealtimes-b1",
    title: "Mealtimes in Britain",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Present Continuous", "Relative Clauses"],
    intro: "Amira explains how British people really eat, from breakfast to Sunday lunch.",
    text: `Hi, I'm Amira. I live in London, and I'm a bit tired of hearing that British food is boring. Let me explain how we really eat.

Breakfast on a school day is quick, usually cereal or toast, eaten standing up in the kitchen. The famous full English breakfast, with eggs, bacon, sausages, beans, mushrooms and fried bread, is something most families save for the weekend.

Lunch tends to be light. A sandwich, some crisps and a piece of fruit is a typical packed lunch, although many schools serve hot meals too.

The main meal is in the evening, and even its name depends on where you live. In the south, it's usually dinner, but in the north many people call it tea, which can be confusing if you're expecting a cup of tea!

Then there's afternoon tea, which sounds very traditional but is now mostly a treat for special occasions. It usually means small sandwiches without crusts, scones with jam and cream, and little cakes, all served with a pot of tea. People still argue about whether you should put the jam or the cream on first.

Sunday lunch is still a tradition in lots of homes, with roast meat, crispy potatoes, Yorkshire puddings and plenty of gravy.

And because Britain is so multicultural, we eat food from everywhere. In my street alone, you can find Indian, Turkish, Chinese and Polish food.`,
    questions: [
      { q: "What is Amira tired of hearing?", options: ["*That British food is boring", "That London is expensive", "That she eats too much"] },
      { q: "How do many people eat breakfast on a school day?", options: ["*Quickly, standing up in the kitchen", "At a café", "In the car"] },
      { q: "When do most families have a full English breakfast?", options: ["Every morning", "*At the weekend", "Only on holiday"] },
      { q: "What is a typical packed lunch?", options: ["*A sandwich, crisps and fruit", "Soup and bread", "Pasta and salad"] },
      { q: "What do many schools serve?", options: ["*Hot meals", "Only sandwiches", "Only breakfast"] },
      { q: "What does the name of the evening meal depend on?", options: ["Your age", "*Where you live", "The time"] },
      { q: "What do many people in the north call the evening meal?", options: ["Dinner", "Supper", "*Tea"] },
      { q: "Why can that be confusing?", options: ["*You might expect a cup of tea", "Tea is in the morning", "Nobody drinks tea"] },
      { q: "Which meal is still a tradition in lots of homes?", options: ["*Sunday lunch", "Friday breakfast", "Saturday dinner"] },
      { q: "Why does Britain have food from everywhere?", options: ["*It's very multicultural", "It's an island", "British food is boring"] },
      { q: "Which food does Amira NOT mention in her street?", options: ["Indian", "Polish", "*Mexican"] },
      { q: "What is afternoon tea now mostly?", options: ["*A treat for special occasions", "A daily meal", "A school lunch"] },
      { q: "What do people argue about with scones?", options: ["*Whether to put the jam or the cream on first", "Whether to eat them hot or cold", "How big they should be"] }
    ],
    finish: [
      "Breakfast on a school day is quick, | usually cereal or toast, eaten standing up in the kitchen.",
      "Lunch | tends to be light.",
      "The main meal is in the evening, and even its name | depends on where you live.",
      "Sunday lunch is still | a tradition in lots of homes",
      "In my street alone, you can find | Indian, Turkish, Chinese and Polish food."
    ]
  },

  {
    id: "mealtimes-b2",
    title: "Mealtimes in Britain",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Passive", "Comparatives & Superlatives", "Relative Clauses"],
    intro: "Amira explains how Britain really eats, and why the word \"tea\" can cause confusion.",
    text: `Hi, I'm Amira, and I live in East London. Whenever I tell people from abroad that I love British food, they look at me with sympathy, as if I'd confessed to something embarrassing. The stereotype of British cooking as grey, overcooked and bland is remarkably persistent. So I'd like to give you a more accurate picture of how people here actually eat, and why mealtimes reveal so much about British society.

Let's start with breakfast. On a typical school or work day, it's quick and practical: a bowl of cereal, a slice of toast with butter and marmalade, or maybe porridge in winter, often eaten standing up or on the way out of the door. The famous full English breakfast, with fried eggs, bacon, sausages, baked beans, grilled tomatoes, mushrooms and sometimes black pudding, is a weekend treat or something you'd order in a café. Interestingly, it's often associated with working-class tradition, because it was designed to fuel people through long days of hard physical labour.

Lunch is generally light. Many people grab a sandwich, which is perhaps Britain's greatest contribution to world cuisine, having reportedly been named after an eighteenth-century aristocrat, the Earl of Sandwich, who wanted to eat without leaving the card table. School lunches have improved a lot in recent years, with more fresh vegetables and fewer chips, partly thanks to public campaigns.

The evening meal is where things get confusing, because the name depends on where you're from and, traditionally, on your social class. In much of the south, it's called dinner. But in the north of England and in parts of Scotland, many people call it tea. So if a friend from Manchester invites you round for tea, don't expect a cup and a biscuit; expect a full meal. Some people also use the word supper, either for the evening meal or for a small snack before bed. The language of food in Britain is a minefield.

Then there's Sunday lunch, which many families still treat as a sacred ritual. It usually involves roast beef, chicken or lamb, crispy roast potatoes, seasonal vegetables and gravy, along with Yorkshire puddings, which are light, puffy batter cases traditionally served with beef. It's less about the food than about the whole family sitting around one table for a few hours.

Most importantly, though, British food has been transformed by immigration. Curry houses opened by South Asian families have become so popular that chicken tikka masala has been called a national dish. In my street alone, there's a Turkish grill, a Polish bakery, a Chinese takeaway and a Caribbean café. To me, that's the real story of British eating: a mix of old traditions and new influences, all sharing the same table.`,
    questions: [
      { q: "How do people from abroad react when Amira says she loves British food?", options: ["*They look at her with sympathy", "They agree", "They laugh"] },
      { q: "What is the stereotype of British cooking?", options: ["*Grey, overcooked and bland", "Spicy and colourful", "Expensive"] },
      { q: "What is a typical school-day breakfast?", options: ["*Cereal, toast or porridge", "A full English", "Soup"] },
      { q: "Why is the full English associated with working-class tradition?", options: ["*It was designed to fuel people through hard physical labour", "It's cheap", "Factory workers invented it"] },
      { q: "Who was the sandwich reportedly named after?", options: ["A famous chef", "*An eighteenth-century aristocrat", "A town in Scotland"] },
      { q: "Why did the Earl of Sandwich want this food?", options: ["*To eat without leaving the card table", "Because he was poor", "For his horses"] },
      { q: "Why have school lunches improved?", options: ["*Partly thanks to public campaigns", "Because students complained", "Because they're more expensive"] },
      { q: "What do many people in the north of England call the evening meal?", options: ["Dinner", "*Tea", "Lunch"] },
      { q: "What does supper sometimes mean?", options: ["Breakfast", "*A small snack before bed", "Sunday lunch"] },
      { q: "What are Yorkshire puddings?", options: ["*Light, puffy batter cases", "Sweet desserts", "A type of sausage"] },
      { q: "What is Sunday lunch really about, according to Amira?", options: ["*The family sitting around one table", "The quality of the meat", "Saving money"] },
      { q: "What has been called a national dish?", options: ["Fish and chips", "*Chicken tikka masala", "The full English"] }
    ],
    finish: [
      "The stereotype of British cooking as grey, overcooked and bland | is remarkably persistent.",
      "Interestingly, it's often associated with working-class tradition, because it was designed | to fuel people through long days of hard physical labour.",
      "So if a friend from Manchester invites you round for tea, don't expect a cup and a biscuit; | expect a full meal.",
      "The language of food in Britain | is a minefield.",
      "It's less about the food than about the whole family | sitting around one table for a few hours.",
      "To me, that's the real story of British eating: | a mix of old traditions and new influences, all sharing the same table."
    ]
  },

  /* ============================== 25  MY BEST BIRTHDAY PRESENT EVER */
  {
    id: "birthday-present-a1",
    title: "My Best Birthday Present Ever",
    level: "A1",
    topic: "Pets",
    grammar: ["Present Simple"],
    intro: "Amelia's birthday present is a cat with no fur.",
    text: `Hi, I'm Amelia. My best birthday present ever is my cat, Noodle.

I love cats, but I'm allergic to cats. Cat hair makes me sneeze. So my parents found a special cat. Noodle is a sphynx cat. She has no fur!

Noodle is pink and grey, and her skin is soft and warm. She has big ears and big blue eyes. Some people think she looks strange, but I think she's beautiful.

She doesn't like the cold, so she wears a little jumper in winter. She sleeps in my bed every night.

I don't sneeze very much now. Noodle is my best friend.`,
    questions: [
      { q: "What is Amelia's best birthday present?", options: ["A dog", "*A cat", "A bike"] },
      { q: "What is the cat's name?", options: ["Nala", "*Noodle", "Nugget"] },
      { q: "What is Amelia's problem?", options: ["*She's allergic to cats", "She's scared of cats", "She has no time"] },
      { q: "What does cat hair make her do?", options: ["Cry", "*Sneeze", "Laugh"] },
      { q: "What kind of cat is Noodle?", options: ["*A sphynx cat", "A Persian cat", "A black cat"] },
      { q: "What is special about Noodle?", options: ["She's very big", "*She has no fur", "She can swim"] },
      { q: "What is her skin like?", options: ["Hard and cold", "*Soft and warm", "Wet"] },
      { q: "What colour are her eyes?", options: ["Green", "*Blue", "Brown"] },
      { q: "What does Noodle wear in winter?", options: ["A hat", "*A little jumper", "Socks"] },
      { q: "Where does she sleep?", options: ["In the kitchen", "*In Amelia's bed", "In the garden"] }
    ],
    finish: [
      "I love cats, but | I'm allergic to cats.",
      "Noodle is a sphynx cat. | She has no fur!",
      "She has big ears | and big blue eyes.",
      "Some people think she looks strange, but | I think she's beautiful.",
      "She doesn't like the cold, | so she wears a little jumper in winter."
    ]
  },

  {
    id: "birthday-present-a2",
    title: "My Best Birthday Present Ever",
    level: "A2",
    topic: "Pets",
    grammar: ["Present Simple", "Past Simple"],
    intro: "How Amelia got a pet even though she's allergic.",
    text: `Hi, I'm Amelia. For years, I wanted a cat more than anything. There was just one problem: I'm allergic. When I visit my aunt and her two fluffy cats, my eyes get red and I can't stop sneezing.

So on my twelfth birthday, I didn't expect a pet. But my parents gave me a small box with a note inside. It said, "Your present is waiting in the kitchen." And there she was: a tiny sphynx kitten with no fur, big ears and wrinkly skin. I screamed!

My parents did a lot of research before they got her. Sphynx cats aren't completely allergy-free, but many allergic people react much less to them. I'm one of those people. I sneeze sometimes, but it's not a big problem.

Noodle needs special care. Because she has no fur, her skin gets oily, so I give her a bath every week. She also gets cold easily, so she has a collection of jumpers.

She follows me everywhere, like a dog. She's the best present I've ever had.`,
    questions: [
      { q: "What did Amelia want for years?", options: ["A dog", "*A cat", "A horse"] },
      { q: "What happens at her aunt's house?", options: ["*Her eyes get red and she sneezes", "She feels sick", "She sleeps badly"] },
      { q: "How old was she on that birthday?", options: ["Ten", "*Twelve", "Fourteen"] },
      { q: "What was in the small box?", options: ["A kitten", "*A note", "A key"] },
      { q: "Where was the present waiting?", options: ["In the garden", "*In the kitchen", "In her bedroom"] },
      { q: "What did the kitten have?", options: ["Long fur", "*No fur, big ears and wrinkly skin", "Black spots"] },
      { q: "What did Amelia do?", options: ["She cried", "*She screamed", "She ran away"] },
      { q: "What is true about sphynx cats?", options: ["*They aren't completely allergy-free", "Nobody is allergic to them", "They never sneeze"] },
      { q: "How often does Amelia bath Noodle?", options: ["Every day", "*Every week", "Never"] },
      { q: "Why does Noodle need a bath?", options: ["*Her skin gets oily", "She likes water", "She plays in mud"] },
      { q: "Why does Noodle have jumpers?", options: ["They look funny", "*She gets cold easily", "For photos"] },
      { q: "What does Noodle do, like a dog?", options: ["Barks", "*Follows Amelia everywhere", "Plays with a ball"] }
    ],
    finish: [
      "When I visit my aunt and her two fluffy cats, | my eyes get red and I can't stop sneezing.",
      "But my parents gave me a small box | with a note inside.",
      "Sphynx cats aren't completely allergy-free, but | many allergic people react much less to them.",
      "Because she has no fur, her skin gets oily, | so I give her a bath every week.",
      "She follows me everywhere, | like a dog."
    ]
  },

  {
    id: "birthday-present-b1",
    title: "My Best Birthday Present Ever",
    level: "B1",
    topic: "Pets",
    grammar: ["Past Simple", "Present Simple"],
    intro: "Amelia on her hairless cat and the research behind the surprise.",
    text: `Hi, I'm Amelia. Ever since I was little, I've begged my parents for a cat. The answer was always no, and not because they didn't like animals. I'm allergic, and one afternoon at a friend's house with a long-haired cat once left me with swollen eyes for two days.

So when I turned twelve, a pet was the last thing I expected. Instead, my parents handed me an envelope with a photo of a strange, wrinkly creature and the words "She's waiting for you." It was a sphynx kitten, a breed with almost no fur.

What I didn't know was how much research my parents had done. Sphynx cats aren't truly hypoallergenic, because the thing people react to is actually a protein in cats' saliva and skin, not the fur itself. But fur spreads it around the house, so many allergic people cope much better with a hairless cat. Before buying her, I even spent a few hours with a sphynx at a breeder's to test my reaction.

Owning Noodle is a lot of work. She needs a weekly bath, warm jumpers in winter and protection from strong sun. But she's incredibly affectionate and follows me from room to room.

Every time she curls up on my lap, I realise it wasn't just a present. It was a lot of love and planning.`,
    questions: [
      { q: "How long has Amelia wanted a cat?", options: ["Since last year", "*Ever since she was little", "Since she started school"] },
      { q: "What happened at a friend's house?", options: ["*Her eyes were swollen for two days", "She was scratched", "She lost the cat"] },
      { q: "What was in the envelope?", options: ["Money", "A ticket", "*A photo of a wrinkly creature"] },
      { q: "What is a sphynx?", options: ["*A breed with almost no fur", "A kind of dog", "A wild cat"] },
      { q: "What do people actually react to?", options: ["The fur itself", "*A protein in cats' saliva and skin", "Cat food"] },
      { q: "Why do many allergic people cope better with a hairless cat?", options: ["It's smaller", "*There's no fur to spread the protein around", "It sleeps more"] },
      { q: "What did Amelia do before they bought the kitten?", options: ["*She spent time with a sphynx to test her reaction", "She read a book", "She asked her doctor for medicine"] },
      { q: "What does Noodle need every week?", options: ["A haircut", "*A bath", "A walk"] },
      { q: "What does Noodle need protection from?", options: ["Water", "*Strong sun", "Other cats"] },
      { q: "What is Noodle like?", options: ["Shy", "*Incredibly affectionate", "Lazy"] },
      { q: "What does Amelia realise?", options: ["Cats are expensive", "*The present was a lot of love and planning", "She should get a dog"] }
    ],
    finish: [
      "The answer was always no, and | not because they didn't like animals.",
      "So when I turned twelve, | a pet was the last thing I expected.",
      "But fur spreads it around the house, | so many allergic people cope much better with a hairless cat.",
      "She needs a weekly bath, warm jumpers in winter | and protection from strong sun.",
      "Every time she curls up on my lap, | I realise it wasn't just a present."
    ]
  },

  {
    id: "birthday-present-b2",
    title: "My Best Birthday Present Ever",
    level: "B2",
    topic: "Pets",
    grammar: ["Past Perfect", "Past Simple", "Present Perfect"],
    intro: "Amelia tells the story of a carefully planned surprise and the realities of owning a hairless cat.",
    text: `Hi, I'm Amelia, and I'd like to tell you about the best birthday present I've ever received. It wasn't a phone or a trip. It was a slightly odd-looking, very demanding and completely wonderful cat called Noodle.

For as long as I can remember, I'd wanted a cat. I'd collected cat posters, watched cat videos for hours and even named imaginary cats. The problem was that I'm allergic. Whenever I'd visited friends with cats, I'd ended up with itchy, streaming eyes and a constant sneeze. My parents had made it clear that a pet just wasn't possible, and eventually I'd stopped asking.

So on my twelfth birthday, I wasn't expecting anything unusual. After breakfast, my dad handed me an envelope. Inside was a photo of a pinkish-grey kitten with enormous ears, no fur at all and skin like a crumpled peach. Underneath, my mum had written, "Ready to meet her?" Apparently, I didn't say anything for about ten seconds, and then I burst into tears.

It turned out that my parents had been planning this for months. They'd discovered that cat allergies aren't really caused by fur. Most people actually react to a protein produced in a cat's saliva and skin glands. Cats spread it when they lick their fur, and loose hairs carry it all over the house. A sphynx still produces the protein, so it isn't truly hypoallergenic, but with no fur to scatter it, many allergic people react far less. To be safe, my parents had taken me to visit a breeder "just to look at kittens", which was secretly a test of my reaction. I'd had no idea.

Living with a sphynx is different from having an ordinary cat. Without fur to absorb natural oils, Noodle's skin gets greasy, so she needs a bath every week, which she tolerates with great dignity. Her ears collect dirt and need cleaning. She feels the cold, so she owns more jumpers than I do, and in summer she can actually get sunburnt. She also eats a lot, because she burns energy keeping herself warm.

In return, she's the most affectionate animal I've ever met. She greets me at the door, sleeps under my duvet and follows me around like a puppy.

Looking back, what makes this the best present isn't just Noodle herself. It's knowing that my parents had found a way to make the impossible possible, simply because they'd listened to what I wanted.`,
    questions: [
      { q: "What does Amelia say Noodle is like?", options: ["*Odd-looking, very demanding and completely wonderful", "Quiet and lazy", "Big and fluffy"] },
      { q: "What had Amelia collected?", options: ["Stuffed toys", "*Cat posters", "Photos of dogs"] },
      { q: "What had happened when she visited friends with cats?", options: ["*She'd ended up with itchy eyes and a constant sneeze", "She'd been scratched", "She'd felt scared"] },
      { q: "What had Amelia eventually done?", options: ["Bought a cat secretly", "*Stopped asking", "Moved out"] },
      { q: "What did the kitten's skin look like?", options: ["*A crumpled peach", "Smooth glass", "A tiger"] },
      { q: "How did Amelia react?", options: ["She laughed", "*She was silent, then burst into tears", "She screamed and ran"] },
      { q: "How long had her parents been planning this?", options: ["A few days", "*For months", "For a year"] },
      { q: "What do most allergic people actually react to?", options: ["Cat fur", "*A protein produced in a cat's saliva and skin glands", "Cat food"] },
      { q: "Why did her parents take her to a breeder?", options: ["To buy food", "*To secretly test her reaction", "To learn about breeding"] },
      { q: "Why does Noodle's skin get greasy?", options: ["*There's no fur to absorb natural oils", "She eats oily food", "She swims"] },
      { q: "Why does Noodle eat a lot?", options: ["*She burns energy keeping herself warm", "She's very big", "She's bored"] },
      { q: "What makes this the best present, according to Amelia?", options: ["It was expensive", "*Her parents listened and made the impossible possible", "It was a surprise party"] }
    ],
    finish: [
      "For as long as I can remember, | I'd wanted a cat.",
      "My parents had made it clear that a pet just wasn't possible, and | eventually I'd stopped asking.",
      "It turned out that my parents | had been planning this for months.",
      "A sphynx still produces the protein, | so it isn't truly hypoallergenic",
      "She feels the cold, so she owns more jumpers than I do, and | in summer she can actually get sunburnt.",
      "It's knowing that my parents had found a way to make the impossible possible, | simply because they'd listened to what I wanted."
    ]
  },

  /* ============================== 26  MY BEST FRIEND */
  {
    id: "my-best-friend-a1",
    title: "My Best Friend",
    level: "A1",
    topic: "Friends",
    grammar: ["Present Simple"],
    intro: "Tereza tells us about her best friend, Lily.",
    audio: "audio/my-best-friend-a1.mp3",
    audioCredit: "Voice made with ElevenLabs (elevenlabs.io)",
    text: `Hello! My name is Tereza. I am twelve years old, and I live in a small town with my mum, my dad and my brother.

My best friend is called Lily. She is in my class at school. Lily has long red hair and green eyes. She is very funny, and she always helps me with maths.

After school, we often go to the park. We sit on a bench, eat ice cream and talk. Lily likes chocolate ice cream, but I like strawberry.

At the weekend, we sometimes make videos together. Lily sings, and I play the piano. Our videos are not very good, but we laugh a lot!

Lily has a cat called Pepper. Pepper is black and white, and he sleeps all day. I don't have a pet, but I want a dog.

Who is your best friend? What do you do together?`,
    questions: [
      { q: "How old is Tereza?", options: ["Ten", "*Twelve", "Fourteen"] },
      { q: "Where does Tereza live?", options: ["In a big city", "*In a small town", "In a village by the sea"] },
      { q: "Who is Lily?", options: ["Her sister", "*Her best friend", "Her teacher"] },
      { q: "What colour is Lily's hair?", options: ["Brown", "Black", "*Red"] },
      { q: "What does Lily help Tereza with?", options: ["English", "*Maths", "Music"] },
      { q: "Where do they go after school?", options: ["*To the park", "To the cinema", "To the shops"] },
      { q: "What ice cream does Tereza like?", options: ["Chocolate", "*Strawberry", "Vanilla"] },
      { q: "What does Tereza do in their videos?", options: ["She sings", "She dances", "*She plays the piano"] },
      { q: "What is Pepper?", options: ["A dog", "*A cat", "A rabbit"] },
      { q: "What pet does Tereza want?", options: ["A cat", "*A dog", "A fish"] }
    ],
    finish: [
      "She is very funny, and | she always helps me with maths.",
      "After school, | we often go to the park.",
      "Lily likes chocolate ice cream, | but I like strawberry.",
      "Our videos are not very good, | but we laugh a lot!",
      "I don't have a pet, | but I want a dog."
    ]
  },

  {
    id: "my-best-friend-a2",
    title: "My Best Friend",
    level: "A2",
    topic: "Friends",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Tereza tells us how she met her best friend, Lily.",
    text: `Hello! My name is Tereza. I'm twelve, and I live in a small town with my parents and my older brother.

My best friend is Lily. We met on our first day at school, when we were both lost and couldn't find our classroom. Lily has long red hair, and she's very funny. She's also really good at maths, and she often helps me with my homework.

After school, we usually go to the park. We sit on our favourite bench, eat ice cream and talk about everything. Lily always chooses chocolate, but I prefer strawberry.

At the weekend, we sometimes make music videos. Lily sings and I play the piano. Our videos aren't very good, but we laugh so much!

Lily has a lazy black and white cat called Pepper. I'd love a pet too, but my mum says no.

What about you? Who is your best friend?`,
    questions: [
      { q: "Who does Tereza live with?", options: ["*Her parents and her older brother", "Her grandmother", "Her mum and her sister"] },
      { q: "When did Tereza and Lily meet?", options: ["*On their first day at school", "On holiday", "At a birthday party"] },
      { q: "What was the problem that day?", options: ["It was raining", "*They couldn't find their classroom", "They were late"] },
      { q: "What is Lily really good at?", options: ["English", "*Maths", "Sport"] },
      { q: "Where do they usually go after school?", options: ["To the cinema", "*To the park", "To Lily's house"] },
      { q: "What do they eat there?", options: ["Pizza", "*Ice cream", "Sandwiches"] },
      { q: "Which ice cream does Tereza prefer?", options: ["Chocolate", "*Strawberry", "Vanilla"] },
      { q: "What do they make at the weekend?", options: ["Cakes", "*Music videos", "Comics"] },
      { q: "What is Pepper like?", options: ["Small and noisy", "*Lazy, black and white", "Young and brown"] },
      { q: "Why doesn't Tereza have a pet?", options: ["*Her mum says no", "She doesn't like animals", "She is allergic"] }
    ],
    finish: [
      "We met on our first day | at school",
      "She's also really good at maths, and | she often helps me with my homework.",
      "Lily always chooses chocolate, but | I prefer strawberry.",
      "Our videos aren't very good, but | we laugh so much!",
      "I'd love a pet too, but | my mum says no."
    ]
  },

  {
    id: "my-best-friend-b1",
    title: "My Best Friend",
    level: "B1",
    topic: "Friends",
    grammar: ["Present Simple", "Past Simple", "Relative Clauses"],
    intro: "Tereza explains what makes Lily such a good friend.",
    text: `Hi, I'm Tereza. I'm twelve, and I want to tell you about my best friend, Lily.

We met in a slightly embarrassing way. On our first day at secondary school, we both got lost and ended up in the teachers' kitchen. A teacher found us eating biscuits there! We laughed so much that we've been friends ever since.

Lily is the kind of person who makes everyone feel comfortable. She's incredibly patient, especially with me and maths. Whenever I'm stuck on a problem, she explains it again without making me feel stupid.

After school, we usually head to the park and sit on our favourite bench. We can talk for hours about anything, from music to our weird dreams.

Last year, Lily's family moved to the other side of town, and I was terrified that our friendship would end. But we found ways to stay close. We video call while doing homework, and every Saturday we take the bus to meet halfway, at a little café that serves the best hot chocolate in town.

Of course, we don't agree on everything. She thinks chocolate ice cream is the best, and I'm sure strawberry is better. We once argued about it for a whole afternoon.

A good friend isn't someone who's perfect. It's someone who makes ordinary days feel special.`,
    questions: [
      { q: "How did Tereza and Lily meet?", options: ["*They got lost on their first day at secondary school", "Their mothers are friends", "They were in the same sports team"] },
      { q: "Where did they end up?", options: ["In the wrong classroom", "*In the teachers' kitchen", "In the head teacher's office"] },
      { q: "What were they doing when a teacher found them?", options: ["Crying", "*Eating biscuits", "Making coffee"] },
      { q: "What kind of person is Lily?", options: ["*She makes everyone feel comfortable", "She is very shy", "She is often angry"] },
      { q: "What is Lily especially patient with?", options: ["*Tereza and maths", "Her little brother", "Her cat"] },
      { q: "What does Lily do when Tereza is stuck on a problem?", options: ["She gives her the answer", "*She explains it again", "She tells the teacher"] },
      { q: "Where do they usually go after school?", options: ["*To the park", "To a café", "To the library"] },
      { q: "What do they talk about?", options: ["Only school", "*Anything, from music to weird dreams", "Only films"] },
      { q: "What don't they agree on?", options: ["*Which ice cream is the best", "Which film is the best", "Which school is the best"] },
      { q: "How long did they once argue about it?", options: ["Five minutes", "*A whole afternoon", "A whole week"] },
      { q: "What is a good friend, according to Tereza?", options: ["*Someone who makes ordinary days feel special", "Someone who is perfect", "Someone who always agrees with you"] },
      { q: "What happened to Lily's family last year?", options: ["*They moved to the other side of town", "They moved abroad", "They got a dog"] },
      { q: "Where do the girls meet every Saturday?", options: ["*At a café halfway between their homes", "At school", "At Lily's house"] }
    ],
    finish: [
      "On our first day at secondary school, | we both got lost and ended up in the teachers' kitchen.",
      "She's incredibly patient, | especially with me and maths.",
      "We can talk for hours about anything, | from music to our weird dreams.",
      "Of course, | we don't agree on everything.",
      "A good friend isn't | someone who's perfect."
    ]
  },

  {
    id: "my-best-friend-b2",
    title: "My Best Friend",
    level: "B2",
    topic: "Friends",
    grammar: ["Past Simple", "Present Perfect", "Present Simple", "Comparatives & Superlatives"],
    intro: "Tereza reflects on her friendship with Lily and what makes a friendship last.",
    text: `Hi, I'm Tereza. They say you can't choose your family, but you can choose your friends. In my case, though, I'm not sure I chose my best friend at all. I think it was more of an accident, involving a wrong turn, a staff kitchen and a packet of chocolate biscuits.

It was our first day at secondary school. The building was enormous, and the corridors all looked the same. I'd been sent to find a classroom on the second floor and got hopelessly lost. I opened a door, hoping for the best, and found myself in the teachers' kitchen, where another girl, equally lost, was already standing. Her name was Lily. We were so relieved not to be alone that we sat down to work out where we were, and somehow ended up eating a few biscuits from an open packet on the table. That's exactly when a teacher walked in. She was more amused than angry, but we were mortified, and we laughed about it for the rest of the week. We've been inseparable ever since.

Lily and I are very different. I'm loud, impatient and tend to say whatever comes into my head. Lily is calm and thoughtful, and she listens far more than she talks. She has an amazing ability to make people feel comfortable, whether it's a nervous new student or someone's elderly grandmother. She's also unbelievably patient, especially with me and maths, a subject I've struggled with for years. She never makes me feel stupid when I don't understand something; she just finds another way to explain it.

People sometimes assume that best friends agree about everything, but we argue all the time, mostly about unimportant things. Is chocolate ice cream better than strawberry? Should you read the last page of a book first? Are cats smarter than dogs? Our record is a debate that lasted an entire afternoon and was only resolved when we both forgot what we'd been arguing about.

The real test of our friendship came last year, when Lily's family moved to the other side of the city. It meant changing buses twice to reach her, and I was genuinely afraid we'd drift apart, as I'd seen happen to other friends. But we made an effort. We video call while doing homework, we send each other ridiculous voice messages, and every Saturday we meet halfway at a tiny café that does the best hot chocolate in town.

What I've learned is that friendships don't survive on their own. Like anything valuable, they need looking after. A true friend isn't someone who's perfect, or someone who always agrees with you. It's someone who knows all your flaws and still chooses to spend their Saturday with you.`,
    questions: [
      { q: "How does Tereza think she found her best friend?", options: ["*More by accident than by choice", "Through her parents", "Online"] },
      { q: "Why was Tereza lost on the first day?", options: ["*The building was enormous and corridors looked the same", "She was late", "She didn't have a map"] },
      { q: "What were the girls doing when the teacher walked in?", options: ["*Eating biscuits from an open packet", "Making tea", "Crying"] },
      { q: "How did the teacher react?", options: ["*She was more amused than angry", "She was furious", "She called their parents"] },
      { q: "How does Tereza describe herself?", options: ["Calm and thoughtful", "*Loud and impatient", "Shy and quiet"] },
      { q: "What amazing ability does Lily have?", options: ["*She makes people feel comfortable", "She can draw very well", "She speaks many languages"] },
      { q: "How does Lily help with maths?", options: ["*She finds another way to explain it", "She does Tereza's homework", "She gives her the answers"] },
      { q: "How was their longest debate resolved?", options: ["*They both forgot what they'd been arguing about", "Lily won", "A teacher decided"] },
      { q: "What was the real test of their friendship?", options: ["*Lily's family moving to the other side of the city", "A big argument", "A new student"] },
      { q: "What was Tereza afraid of?", options: ["*That they'd drift apart", "That Lily would find a new best friend", "That she'd get lost again"] },
      { q: "Where do they meet every Saturday?", options: ["At school", "*At a café halfway between them", "At the park"] },
      { q: "What is a true friend, according to Tereza?", options: ["*Someone who knows your flaws and still chooses you", "Someone perfect", "Someone who always agrees"] }
    ],
    finish: [
      "I think it was more of an accident, | involving a wrong turn, a staff kitchen and a packet of chocolate biscuits.",
      "She was more amused than angry, but we were mortified, | and we laughed about it for the rest of the week.",
      "She never makes me feel stupid when I don't understand something; | she just finds another way to explain it.",
      "Our record is a debate that lasted an entire afternoon and was only resolved | when we both forgot what we'd been arguing about.",
      "Like anything valuable, | they need looking after.",
      "It's someone who knows all your flaws | and still chooses to spend their Saturday with you."
    ]
  },

  /* ============================== 27  MY COMFORT FOOD */
  {
    id: "comfort-food-a1",
    title: "My Comfort Food",
    level: "A1",
    topic: "Food",
    grammar: ["Countability", "Present Simple", "Past Simple"],
    intro: "Grace's grandma makes a very special soup.",
    text: `Hi, I'm Grace. My comfort food is chicken soup. I eat it when I'm sad or ill.

My grandma makes the best chicken soup. There are some carrots, some potatoes and some chicken in it. There isn't any rice, and there aren't any onions. I don't like onions!

Last winter, I was ill for a week. I stayed in bed, and I didn't go to school. My grandma came to my house. She made some chicken soup for me. It was hot and delicious. The next day, I felt better!

What is your comfort food?`,
    questions: [
      { q: "What is Grace's comfort food?", options: ["Pizza", "*Chicken soup", "Chocolate cake"] },
      { q: "When does she eat it?", options: ["*When she's sad or ill", "On her birthday", "Every morning"] },
      { q: "Who makes the best soup?", options: ["Her mum", "*Her grandma", "Her dad"] },
      { q: "What is in the soup?", options: ["*Carrots, potatoes and chicken", "Rice and fish", "Onions and beans"] },
      { q: "Is there any rice in the soup?", options: ["Yes, there is", "*No, there isn't", "Sometimes"] },
      { q: "Why aren't there any onions?", options: ["*Grace doesn't like onions", "They are expensive", "Grandma forgot them"] },
      { q: "When was Grace ill?", options: ["Last summer", "*Last winter", "Last week"] },
      { q: "How long was she ill?", options: ["One day", "*A week", "A month"] },
      { q: "What was the soup like?", options: ["Cold", "*Hot and delicious", "Too salty"] },
      { q: "How did Grace feel the next day?", options: ["Worse", "*Better", "Tired"] }
    ],
    finish: [
      "I eat it | when I'm sad or ill.",
      "There are some carrots, some potatoes | and some chicken in it.",
      "There isn't any rice, and | there aren't any onions.",
      "I stayed in bed, and | I didn't go to school.",
      "The next day, | I felt better!"
    ]
  },

  {
    id: "comfort-food-a2",
    title: "My Comfort Food",
    level: "A2",
    topic: "Food",
    grammar: ["Countability", "Present Simple", "Past Simple"],
    intro: "Grace explains why her grandma's soup makes her feel better.",
    text: `Hi, I'm Grace. Everyone has a comfort food, something that makes them feel better on a bad day. Mine is my grandma's chicken soup.

She doesn't use a recipe. She just puts some chicken, some carrots, some celery and a few potatoes in a big pot, and she cooks it slowly for hours. She never adds any spicy food, because she says soup should be gentle. If there isn't any fresh bread in the house, she always sends someone to buy some.

Last winter, I had a terrible cold. I couldn't go to school for a week, and I felt miserable. On the second day, Grandma arrived with a huge pot of soup. She sat next to my bed while I ate it, and she told me stories about when she was a girl.

I don't know if the soup made me better, but I felt happier immediately. Now, whenever I smell chicken soup, I think of her.`,
    questions: [
      { q: "What is a comfort food?", options: ["*Something that makes you feel better on a bad day", "Food you eat at parties", "Very healthy food"] },
      { q: "Does Grandma use a recipe?", options: ["Yes, always", "*No, she doesn't", "Only sometimes"] },
      { q: "How does she cook the soup?", options: ["*Slowly for hours", "Quickly", "In the oven"] },
      { q: "Why doesn't she add anything spicy?", options: ["She doesn't like it", "*She says soup should be gentle", "It's too expensive"] },
      { q: "What does she do if there isn't any fresh bread?", options: ["*She sends someone to buy some", "She makes some", "She uses old bread"] },
      { q: "What was wrong with Grace last winter?", options: ["She broke her leg", "*She had a terrible cold", "She was sad"] },
      { q: "How long couldn't she go to school?", options: ["Two days", "*A week", "A month"] },
      { q: "When did Grandma arrive?", options: ["On the first day", "*On the second day", "At the weekend"] },
      { q: "What did Grandma do while Grace was eating?", options: ["She cooked more soup", "*She told her stories", "She watched TV"] },
      { q: "What happens when Grace smells chicken soup now?", options: ["She feels ill", "*She thinks of her grandma", "She gets hungry"] }
    ],
    finish: [
      "Everyone has a comfort food, | something that makes them feel better on a bad day.",
      "She just puts some chicken, some carrots, some celery and a few potatoes in a big pot, and | she cooks it slowly for hours.",
      "If there isn't any fresh bread in the house, | she always sends someone to buy some.",
      "I couldn't go to school for a week, and | I felt miserable.",
      "Now, whenever I smell chicken soup, | I think of her."
    ]
  },

  {
    id: "comfort-food-b1",
    title: "My Comfort Food",
    level: "B1",
    topic: "Food",
    grammar: ["Countability", "Present Simple", "Past Simple"],
    intro: "For Grace, comfort food is about memories, not taste.",
    text: `Hi, I'm Grace. Comfort food isn't really about taste. It's about memories, and mine is my grandma's chicken soup.

Grandma has never owned a cookbook. She simply throws some chicken, a handful of carrots, some celery and a few potatoes into an enormous pot and lets it simmer all afternoon. She refuses to add any spices, because, in her opinion, a good soup shouldn't need any help. And if anyone dares to serve it without some fresh bread, she's genuinely offended.

Last winter, I finally asked Grandma to teach me. Standing next to her in the kitchen, I realised there were no measurements at all. She just added things until it "looked right". I wrote everything down anyway, and when my little brother was ill a few months later, I made it for him myself.

The soup became important to me two winters ago, when I caught a nasty flu. I was stuck in bed for over a week, bored and feeling sorry for myself. On the second evening, Grandma turned up with a pot so heavy that Dad had to carry it upstairs. While I ate, she told me stories I'd never heard about her own childhood.

Some people believe hot soup helps you recover from a cold, but I'm not sure that's why I got better. I think it was the company. That's what comfort food really is.`,
    questions: [
      { q: "What is comfort food really about, according to Grace?", options: ["Taste", "*Memories", "Health"] },
      { q: "Has Grandma ever owned a cookbook?", options: ["Yes, many", "*No, never", "Only one"] },
      { q: "How long does the soup simmer?", options: ["Ten minutes", "*All afternoon", "All night"] },
      { q: "Why doesn't Grandma add any spices?", options: ["*She thinks a good soup shouldn't need any help", "She's allergic", "Grace doesn't like them"] },
      { q: "What offends Grandma?", options: ["*Serving the soup without fresh bread", "Adding salt", "Eating it cold"] },
      { q: "When did the soup become important to Grace?", options: ["Last summer", "*Two winters ago", "When she was a baby"] },
      { q: "What was wrong with Grace?", options: ["A broken arm", "*A nasty flu", "A bad cough"] },
      { q: "Why did Dad have to carry the pot upstairs?", options: ["*It was very heavy", "Grandma was tired", "It was very hot"] },
      { q: "What did Grandma tell Grace?", options: ["*Stories about her own childhood", "How to make the soup", "Jokes"] },
      { q: "What does Grace think helped her recover?", options: ["The vegetables", "The medicine", "*The company"] },
      { q: "What did Grace realise when Grandma taught her?", options: ["*There were no measurements", "The recipe was very complicated", "Grandma used a cookbook"] },
      { q: "Who did Grace make the soup for?", options: ["*Her little brother", "Her grandma", "Her friends"] }
    ],
    finish: [
      "Comfort food isn't really about taste. | It's about memories",
      "She refuses to add any spices, because, in her opinion, | a good soup shouldn't need any help.",
      "I was stuck in bed for over a week, | bored and feeling sorry for myself.",
      "While I ate, she told me stories | I'd never heard about her own childhood.",
      "I think it was | the company."
    ]
  },

  {
    id: "comfort-food-b2",
    title: "My Comfort Food",
    level: "B2",
    topic: "Food",
    grammar: ["Present Simple", "Past Simple", "Modal Verbs", "Comparatives & Superlatives"],
    intro: "Grace explores why some foods make us feel better, through her grandma's soup.",
    text: `Hi, I'm Grace. Everyone has a comfort food, something they crave when they're tired, sad, ill or homesick. For some people, it's a bowl of pasta, for others, it's chocolate or a particular takeaway. Mine is my grandma's chicken soup. But I've recently started wondering why certain foods have such a powerful effect on us, and the answer turns out to be more interesting than I expected.

First, let me describe the soup. My grandma has never owned a cookbook, and she doesn't believe in measuring anything. She puts a whole chicken into the biggest pot I've ever seen, adds carrots, celery, onions and potatoes, covers everything with water and leaves it to simmer gently for hours, until the whole house smells of it. She refuses to add spices, insisting that good ingredients don't need disguising. The only thing she's strict about is the bread. Serving it without a thick slice of fresh bread is, in her eyes, practically a crime.

The soup became truly special to me two winters ago, when I had a terrible bout of flu. I was in bed for over a week, aching, feverish and miserable. On the second evening, Grandma arrived with a pot so heavy that my dad had to carry it upstairs. She sat on the edge of my bed while I ate and told me stories about her own childhood that I'd never heard before, like the time she and her sister got stuck on the roof of a barn. I don't remember much else about that week, but I remember that evening clearly.

So, why do we find certain foods comforting? Psychologists who study this suggest that, for many people, comfort food is less about the food itself and more about the memories and relationships connected to it. Eating something that reminds us of being cared for can make us feel safe and less lonely. Some research suggests that people are especially likely to reach for comfort food when they feel isolated or stressed. Of course, there may be physical effects too. A warm drink or a hot bowl of soup can soothe a sore throat and help you stay hydrated when you're ill, but scientists are careful not to claim it cures anything.

Last winter, I finally asked Grandma to teach me the recipe. It was a funny experience, because she kept adding things "until it looked right", which isn't very helpful when you're trying to write instructions. I did my best to record everything anyway. A few months later, my little brother caught a cold, and I made the soup for him myself. It wasn't quite as good as Grandma's, but he finished the whole bowl.

I think that's when I understood what comfort food really is. It's a way of passing care from one person to another, one bowl at a time.`,
    questions: [
      { q: "When do people crave comfort food?", options: ["*When they're tired, sad, ill or homesick", "Only at parties", "When they're on a diet"] },
      { q: "What doesn't Grandma believe in?", options: ["*Measuring anything", "Cooking with chicken", "Using vegetables"] },
      { q: "Why does Grandma refuse to add spices?", options: ["*She thinks good ingredients don't need disguising", "She's allergic", "They're too expensive"] },
      { q: "What is Grandma strict about?", options: ["The type of chicken", "*Serving the soup with fresh bread", "The size of the bowl"] },
      { q: "What happened two winters ago?", options: ["*Grace had a terrible bout of flu", "Grandma was ill", "The family moved house"] },
      { q: "Why did Dad have to carry the pot upstairs?", options: ["*It was very heavy", "Grandma was tired", "Grace asked him to"] },
      { q: "What did Grandma do while Grace ate?", options: ["*Told stories about her own childhood", "Read a book", "Watched television"] },
      { q: "According to psychologists, what is comfort food more about?", options: ["*Memories and relationships connected to it", "The taste", "The price"] },
      { q: "When are people especially likely to reach for comfort food?", options: ["*When they feel isolated or stressed", "When they're happy", "In summer"] },
      { q: "What are scientists careful not to claim about soup?", options: ["*That it cures anything", "That it's warm", "That it helps you stay hydrated"] },
      { q: "Who did Grace make the soup for?", options: ["*Her little brother", "Her grandma", "Her best friend"] },
      { q: "What does Grace think comfort food really is?", options: ["*A way of passing care from one person to another", "A healthy meal", "A family secret"] }
    ],
    finish: [
      "She puts a whole chicken into the biggest pot I've ever seen, | adds carrots, celery, onions and potatoes",
      "Serving it without a thick slice of fresh bread is, | in her eyes, practically a crime.",
      "I don't remember much else about that week, | but I remember that evening clearly.",
      "Eating something that reminds us of being cared for | can make us feel safe and less lonely.",
      "It wasn't quite as good as Grandma's, | but he finished the whole bowl.",
      "It's a way of passing care from one person to another, | one bowl at a time."
    ]
  },

  /* ============================== 28  MY DREAM JOB */
  {
    id: "my-dream-job-a1",
    title: "My Dream Job",
    level: "A1",
    topic: "The future",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Nina loves animals. What does she want to be?",
    text: `Hi! I'm Nina. I'm thirteen. I love animals. I have a dog, two cats and a fish! I want to be a vet.

In the summer, I helped at an animal home. I cleaned the cages, and I washed the bowls. It was hard work.

One day, a little cat came. She had a bad leg. The vet helped her, and I helped the vet. Three weeks later, the cat was happy. She could run and play again!

A vet must study a lot. I study every day. My favourite subject is biology.

What do you want to be?`,
    questions: [
      { q: "How old is Nina?", options: ["Twelve", "*Thirteen", "Fifteen"] },
      { q: "How many cats does Nina have?", options: ["One", "*Two", "Three"] },
      { q: "What does she want to be?", options: ["A teacher", "*A vet", "A singer"] },
      { q: "When did she help at an animal home?", options: ["In the winter", "*In the summer", "At the weekend"] },
      { q: "What did she wash?", options: ["The dogs", "*The bowls", "The car"] },
      { q: "How was the work?", options: ["*Hard", "Easy", "Boring"] },
      { q: "What came one day?", options: ["A big dog", "*A little cat", "A fish"] },
      { q: "What was wrong with the cat?", options: ["*She had a bad leg", "She was hungry", "She was cold"] },
      { q: "What could the cat do three weeks later?", options: ["*Run and play", "Only sleep", "Only eat"] },
      { q: "What is Nina's favourite subject?", options: ["Maths", "*Biology", "English"] }
    ],
    finish: [
      "I have a dog, | two cats and a fish!",
      "I cleaned the cages, and | I washed the bowls.",
      "One day, | a little cat came.",
      "The vet helped her, and | I helped the vet.",
      "A vet must | study a lot."
    ]
  },

  {
    id: "my-dream-job-a2",
    title: "My Dream Job",
    level: "A2",
    topic: "The future",
    grammar: ["Past Simple", "Modal Verbs"],
    intro: "Nina wants to be a vet. A summer at an animal shelter teaches her a lot.",
    text: `When people ask me about my dream job, I always say the same thing. I want to be a vet. My name is Nina, I'm thirteen, and I love animals.

Last summer, I helped at an animal shelter near my house. I thought I would play with puppies all day. But I mostly cleaned cages, washed bowls and carried heavy bags of food. It was hard work, and some days were sad.

Then one day, a small cat arrived with a hurt leg. I held her while the vet looked at it. A few weeks later, she could run again. I was so happy!

I know it isn't easy to become a vet. You have to study for a long time, and I need to be better at chemistry. Some people say computers will do many jobs in the future. But can a computer help a scared dog? I don't think so!`,
    questions: [
      { q: "What is Nina's dream job?", options: ["*A vet", "A doctor", "A teacher"] },
      { q: "How old is Nina?", options: ["*Thirteen", "Twelve", "Fifteen"] },
      { q: "Where did she help last summer?", options: ["*At an animal shelter", "At a zoo", "At a hospital"] },
      { q: "What did she think she would do there?", options: ["*Play with puppies all day", "Clean cages", "Walk dogs"] },
      { q: "How was the work?", options: ["Easy", "*Hard", "Boring"] },
      { q: "What arrived one day?", options: ["A big dog", "*A small cat with a hurt leg", "A rabbit"] },
      { q: "What did Nina do?", options: ["*She held the cat", "She took the cat home", "She gave the cat food"] },
      { q: "What happened a few weeks later?", options: ["*The cat could run again", "The cat went to a new home", "The cat was still ill"] },
      { q: "What does Nina need to be better at?", options: ["Maths", "English", "*Chemistry"] },
      { q: "What does Nina think?", options: ["*A computer can't help a scared dog", "Computers will do all jobs", "Vets don't need to study"] }
    ],
    finish: [
      "My name is Nina, I'm thirteen, and | I love animals.",
      "Last summer, I helped at an animal shelter | near my house.",
      "It was hard work, and | some days were sad.",
      "I held her while | the vet looked at it.",
      "You have to study for a long time, and | I need to be better at chemistry."
    ]
  },

  {
    id: "my-dream-job-b1",
    title: "My Dream Job",
    level: "B1",
    topic: "The future",
    grammar: ["Past Simple", "Future"],
    intro: "Nina has always wanted to be a vet. Will computers do that job one day?",
    text: `Every time an adult asks me what I want to be, I give the same answer. I want to be a vet. My name is Nina, I'm thirteen, and I've loved animals for as long as I can remember.

Last summer, I volunteered at an animal shelter near my home. I thought I'd spend all day playing with puppies. In fact, I mostly cleaned cages, washed bowls and carried heavy bags of food. It was hard work, and some days it was really sad.

But one moment changed everything. A tiny cat arrived with an injured leg, and I helped the vet hold her while he checked it. A few weeks later, she was running around again. I'll never forget that feeling.

I've also discovered that there are lots of different kinds of vets. Some look after pets in towns, some work with farm animals, and some travel to wildlife parks to treat elephants or rhinos. My dream is to work with wild animals one day, perhaps helping to protect endangered species.

I know it won't be easy. Vets have to study for years, and I need to get much better at chemistry. Some people say that computers will do lots of jobs in the future. Maybe they will, but I don't think a computer can calm down a frightened dog.

What about you? Do you know what you want to be?`,
    questions: [
      { q: "What does Nina want to be?", options: ["A doctor", "*A vet", "A teacher"] },
      { q: "How old is Nina?", options: ["Twelve", "*Thirteen", "Fourteen"] },
      { q: "Where did she volunteer last summer?", options: ["At a zoo", "*At an animal shelter", "On a farm"] },
      { q: "What did she think she would do there?", options: ["*Play with puppies all day", "Clean cages", "Help the vet"] },
      { q: "What did she mostly do?", options: ["*Clean cages, wash bowls and carry food", "Walk dogs", "Answer the phone"] },
      { q: "How were some days?", options: ["Boring", "*Really sad", "Very funny"] },
      { q: "What arrived at the shelter?", options: ["*A tiny cat with an injured leg", "A big dog", "A bird"] },
      { q: "How did Nina help?", options: ["She took the cat home", "*She held the cat while the vet checked it", "She fed the cat"] },
      { q: "What happened a few weeks later?", options: ["*The cat was running around again", "The cat went to a new home", "Nina left the shelter"] },
      { q: "Which subject does Nina need to get better at?", options: ["Maths", "*Chemistry", "English"] },
      { q: "What does Nina think a computer can't do?", options: ["Study for years", "*Calm down a frightened dog", "Clean cages"] },
      { q: "Which kind of vet does Nina dream of becoming?", options: ["*One who works with wild animals", "One who works with pets in a town", "One who works on a farm"] },
      { q: "What might Nina do one day?", options: ["*Help to protect endangered species", "Open a pet shop", "Write books about cats"] }
    ],
    finish: [
      "I've loved animals | for as long as I can remember.",
      "In fact, I mostly cleaned cages, washed bowls | and carried heavy bags of food.",
      "It was hard work, and | some days it was really sad.",
      "Vets have to study for years, and | I need to get much better at chemistry.",
      "I don't think a computer can | calm down a frightened dog."
    ]
  },

  {
    id: "my-dream-job-b2",
    title: "My Dream Job",
    level: "B2",
    topic: "The future",
    grammar: ["Present Perfect", "Past Simple", "Modal Verbs", "Future"],
    intro: "Nina describes the reality behind her dream of becoming a vet.",
    text: `Every time an adult asks me what I want to be when I grow up, I give exactly the same answer, and I've been giving it since I was about five: I want to be a vet. My name is Nina, and I'm thirteen. For most of my life, I imagined my future job as a sort of endless cuddle, surrounded by grateful puppies and kittens. Last summer, I discovered how different the reality is, and, oddly, it made me want the job even more.

I spent four weeks volunteering at an animal shelter not far from where I live. On my first morning, I turned up expecting to play with dogs all day. Instead, I was handed a pair of rubber gloves and a mop. Most of my time was spent cleaning cages, scrubbing food bowls, carrying heavy sacks of dry food and doing endless loads of washing. Some of the animals had been abandoned or badly treated, and they were frightened of people. A few were too ill to be saved. There were days when I came home and cried.

But there was one moment I'll never forget. A tiny grey cat was brought in with a badly injured back leg after being hit by a car. The vet who visited the shelter asked me to hold her gently while he examined her. She was trembling, and so was I. A few weeks later, after an operation and lots of care, she was running around the yard, chasing leaves. Seeing that recovery and knowing that I'd played a small part in it was the best feeling I've ever had.

Since then, I've done a lot of research, and I've realised that becoming a vet is a serious commitment. In most countries, you need to study at university for five or six years, and the courses are extremely competitive. You need excellent grades in science subjects, particularly biology and chemistry. Chemistry is definitely my weakest subject at the moment, so I've started going to extra lessons, which I've been surprised to find I actually enjoy.

I've also learned that the profession is much broader than I thought. Some vets work in town practices, treating cats, dogs and rabbits. Others specialise in farm animals and spend their days driving between farms in all weathers. Some work in zoos or wildlife parks, and some carry out research, develop vaccines or work in conservation, helping to protect endangered species. That last option is my real dream.

People sometimes tell me that technology will take over many jobs in the future, and they might be right. Artificial intelligence may help vets to diagnose illnesses faster. But I can't imagine a machine calming down a terrified dog or comforting a family whose pet is ill. Some things will always need a human being.

So my answer hasn't changed. It's just become more realistic.`,
    questions: [
      { q: "How long has Nina been giving the same answer?", options: ["*Since she was about five", "Since last summer", "Since she was ten"] },
      { q: "How did Nina imagine her future job?", options: ["*As an endless cuddle with puppies and kittens", "As very hard work", "As boring"] },
      { q: "How long did Nina volunteer at the shelter?", options: ["One week", "*Four weeks", "Four months"] },
      { q: "What was Nina handed on her first morning?", options: ["A puppy", "*Rubber gloves and a mop", "A uniform"] },
      { q: "Why were some animals frightened of people?", options: ["*They had been abandoned or badly treated", "They were wild", "They were new"] },
      { q: "What had happened to the tiny grey cat?", options: ["*She'd been hit by a car", "She'd fallen from a tree", "She'd been in a fight"] },
      { q: "What was the best feeling Nina has ever had?", options: ["*Seeing the cat recover and knowing she'd played a part", "Getting good grades", "Playing with puppies"] },
      { q: "How long do you usually study to become a vet?", options: ["Two or three years", "*Five or six years", "Ten years"] },
      { q: "What has Nina started doing to improve her weakest subject?", options: ["*Going to extra chemistry lessons", "Reading biology books", "Watching videos"] },
      { q: "What do some vets do in conservation?", options: ["*Help to protect endangered species", "Sell pet food", "Train dogs"] },
      { q: "What does Nina think AI may help vets to do?", options: ["*Diagnose illnesses faster", "Perform operations", "Talk to animals"] },
      { q: "How has Nina's answer changed?", options: ["It's completely different", "*It's become more realistic", "She doesn't know any more"] }
    ],
    finish: [
      "Last summer, I discovered how different the reality is, and, oddly, | it made me want the job even more.",
      "Instead, I was handed | a pair of rubber gloves and a mop.",
      "She was trembling, | and so was I.",
      "Chemistry is definitely my weakest subject at the moment, so I've started going to extra lessons, | which I've been surprised to find I actually enjoy.",
      "But I can't imagine a machine calming down a terrified dog | or comforting a family whose pet is ill.",
      "So my answer hasn't changed. | It's just become more realistic."
    ]
  },

  /* ============================== 29  MY FAMILY */
  {
    id: "my-family-a1",
    title: "My Family",
    level: "A1",
    topic: "Family",
    grammar: ["Present Simple"],
    intro: "Jakub talks about his favourite TV family, the Simpsons.",
    text: `Hi, I'm Jakub. My favourite TV family is the Simpsons. They're yellow, and they live in a town called Springfield.

There are five people in the family. Homer is the dad. He works at a power station, and he loves doughnuts. He's lazy, but he loves his family.

Marge is the mum. She has very tall blue hair. She's kind and patient.

They have three children. Bart is ten. He's naughty, and he likes skateboarding. Lisa is eight. She's very clever, and she plays the saxophone. Maggie is the baby.

They also have a dog and a cat. The Simpsons aren't perfect, but they're very funny!`,
    questions: [
      { q: "What is Jakub's favourite TV family?", options: ["*The Simpsons", "The Addams Family", "The Griffins"] },
      { q: "What colour are the Simpsons?", options: ["Green", "*Yellow", "Blue"] },
      { q: "Where do they live?", options: ["*In Springfield", "In London", "In New York"] },
      { q: "How many people are in the family?", options: ["Four", "*Five", "Six"] },
      { q: "Where does Homer work?", options: ["*At a power station", "At a school", "At a shop"] },
      { q: "What does Homer love?", options: ["Pizza", "*Doughnuts", "Football"] },
      { q: "What is Marge's hair like?", options: ["Short and red", "*Very tall and blue", "Long and black"] },
      { q: "How old is Bart?", options: ["Eight", "*Ten", "Twelve"] },
      { q: "What instrument does Lisa play?", options: ["The guitar", "The piano", "*The saxophone"] },
      { q: "What pets do they have?", options: ["Two dogs", "*A dog and a cat", "A fish"] }
    ],
    finish: [
      "They're yellow, and | they live in a town called Springfield.",
      "He's lazy, | but he loves his family.",
      "She has very tall | blue hair.",
      "She's very clever, and | she plays the saxophone.",
      "The Simpsons aren't perfect, | but they're very funny!"
    ]
  },

  {
    id: "my-family-a2",
    title: "My Family",
    level: "A2",
    topic: "Family",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Jakub compares two famous TV families with his own.",
    text: `Hi, I'm Jakub. People often say there's no such thing as a normal family, and TV families prove it.

Take the Simpsons. Homer, the dad, is lazy and makes lots of mistakes, but he always tries to do the right thing in the end. Marge, the mum, keeps everyone together. Bart, their son, is always in trouble, and Lisa, his younger sister, is the cleverest person in the house. And there's baby Maggie, who never speaks.

Then there's the Addams Family. They live in a dark, spooky house, they love thunderstorms, and their daughter Wednesday never smiles. Most people think they're strange. But here's the thing: the parents, Gomez and Morticia, love each other and their children more than any other TV family I know.

My own family isn't on TV, but it's a bit unusual too. My parents are divorced, so I have two homes and two bedrooms. My dad's girlfriend has a son, Max, who's like a little brother to me.

I think a family isn't about being normal. It's about people who care about you.`,
    questions: [
      { q: "What do people often say about families?", options: ["*There's no such thing as a normal family", "All families are the same", "TV families are boring"] },
      { q: "What does Homer always try to do in the end?", options: ["Eat doughnuts", "*Do the right thing", "Go to work"] },
      { q: "Who keeps the Simpson family together?", options: ["Homer", "*Marge", "Lisa"] },
      { q: "Who is the cleverest person in the Simpson house?", options: ["Bart", "*Lisa", "Homer"] },
      { q: "What does Maggie never do?", options: ["Sleep", "*Speak", "Cry"] },
      { q: "Where does the Addams Family live?", options: ["*In a dark, spooky house", "In a flat", "In Springfield"] },
      { q: "What does Wednesday never do?", options: ["Speak", "*Smile", "Sleep"] },
      { q: "What does Jakub say about Gomez and Morticia?", options: ["*They love each other and their children very much", "They argue a lot", "They're very strict"] },
      { q: "Why does Jakub have two homes?", options: ["*His parents are divorced", "His family is rich", "He goes to boarding school"] },
      { q: "Who is Max?", options: ["His cousin", "*His dad's girlfriend's son", "His best friend"] },
      { q: "What is a family about, according to Jakub?", options: ["Being normal", "*People who care about you", "Living in one house"] }
    ],
    finish: [
      "People often say there's no such thing as a normal family, and | TV families prove it.",
      "Homer, the dad, is lazy and makes lots of mistakes, but | he always tries to do the right thing in the end.",
      "Most people think they're strange. | But here's the thing",
      "My parents are divorced, so | I have two homes and two bedrooms.",
      "I think a family isn't about being normal. | It's about people who care about you."
    ]
  },

  {
    id: "my-family-b1",
    title: "My Family",
    level: "B1",
    topic: "Family",
    grammar: ["Present Simple", "Past Simple", "Present Perfect"],
    intro: "Jakub describes his patchwork family and why it works.",
    text: `Hi, I'm Jakub. When teachers ask us to draw a family tree, mine always needs extra paper. It isn't a simple tree; it's more like a forest.

My parents divorced when I was seven. I was upset at the time, of course, but they made sure I knew it wasn't my fault and that they both still loved me. Now I live with my mum during the week and spend weekends with my dad, who lives about twenty minutes away.

Two years ago, my mum remarried, so I have a stepdad, Pavel. He isn't trying to replace my dad, which I really appreciate. He's just another adult on my side, and he makes amazing pancakes. Pavel has a daughter, Ema, so I also have a stepsister. We argued a lot at first, but now we're a team, especially when we want to stay up late.

Then there's my grandma, who's a widow; my grandad died before I was born. She lives nearby and collects me from school on Wednesdays. And I have a godmother, Lucie, my mum's best friend, who always remembers my birthday and sends me postcards from her travels.

It's complicated, but I've realised that more family means more people who've got your back.`,
    questions: [
      { q: "Why does Jakub's family tree need extra paper?", options: ["*His family is big and complicated", "He draws badly", "He has many pets"] },
      { q: "How old was Jakub when his parents divorced?", options: ["Five", "*Seven", "Ten"] },
      { q: "What did his parents make sure he knew?", options: ["*It wasn't his fault and they both still loved him", "They would get back together", "He would move away"] },
      { q: "When does he stay with his dad?", options: ["During the week", "*At weekends", "In the holidays only"] },
      { q: "Who is Pavel?", options: ["His uncle", "*His stepdad", "His teacher"] },
      { q: "What does Jakub appreciate about Pavel?", options: ["*He isn't trying to replace his dad", "He's rich", "He's strict"] },
      { q: "What is Ema to Jakub?", options: ["His cousin", "*His stepsister", "His friend"] },
      { q: "What were Jakub and Ema like at first?", options: ["*They argued a lot", "They were best friends", "They never spoke"] },
      { q: "Why is his grandma a widow?", options: ["*His grandad died before Jakub was born", "She never married", "She's divorced"] },
      { q: "What does his grandma do on Wednesdays?", options: ["*She collects him from school", "She cooks dinner", "She visits him"] },
      { q: "Who is Lucie?", options: ["His aunt", "*His godmother", "His stepmum"] },
      { q: "What has Jakub realised?", options: ["*More family means more people who've got your back", "Big families are difficult", "Divorce is always bad"] }
    ],
    finish: [
      "It isn't a simple tree; | it's more like a forest.",
      "I was upset at the time, of course, but | they made sure I knew it wasn't my fault and that they both still loved me.",
      "He's just another adult on my side, and | he makes amazing pancakes.",
      "We argued a lot at first, | but now we're a team",
      "It's complicated, but I've realised | that more family means more people who've got your back."
    ]
  },

  {
    id: "my-family-b2",
    title: "My Family",
    level: "B2",
    topic: "Family",
    grammar: ["Past Simple", "Present Perfect", "Past Perfect", "Reported Speech"],
    intro: "Jakub reflects on growing up in a blended family and what he's learned about belonging.",
    text: `Hi, I'm Jakub. A few years ago, if you'd asked me to describe my family, I'd have mumbled something and changed the subject. These days, I quite enjoy explaining it, mostly because people's faces when I get to the end are priceless.

Let's start with my parents. They divorced when I was seven. I remember feeling as if the floor had disappeared, and for a while, I secretly believed I must have done something to cause it. What helped most was that they sat me down together, more than once, and told me clearly that it wasn't my fault, that they'd both always be my parents, and that I wouldn't have to choose between them. They've kept that promise. They still come to my school events together, and they've never once criticised each other in front of me. I know not everyone is that lucky, and I'm grateful.

These days, I spend weekdays with my mum and weekends with my dad. Having two homes has its downsides. I've lost count of the times I've left my PE kit at the wrong house. But it also means two bedrooms, two sets of traditions and, at Christmas, two dinners.

Two years ago, my mum married Pavel, so I gained a stepdad. I was suspicious of him at first, and I'll admit I wasn't always polite. But he never tried to act like my father. Instead, he just quietly showed up: helping with maths, driving me to football, making ridiculous amounts of pancakes on Sundays. Somewhere along the way, I started to trust him. He also brought his daughter, Ema, who's a year younger than me. We fought constantly for the first six months, mainly about the bathroom. Now she's the person I'd call first if something went wrong.

Then there's the wider family. My grandma, my mum's mum, was widowed before I was born, and she's one of the strongest people I know. She collects me from school every Wednesday and has opinions about absolutely everything. And there's my godmother, Lucie, my mum's best friend since primary school. She isn't related to me at all, yet she's been at every birthday I've ever had.

If I've learned anything, it's that family isn't defined by blood or by who lives under one roof. It's defined by who turns up. Divorce changed the shape of my family, but it didn't make it smaller. If anything, it made it bigger, louder and, most days, better.`,
    questions: [
      { q: "How did Jakub use to react when asked about his family?", options: ["*He mumbled something and changed the subject", "He told everyone proudly", "He made something up"] },
      { q: "What does Jakub enjoy now?", options: ["*People's faces when he finishes explaining", "Hiding the truth", "Talking about his grades"] },
      { q: "What did Jakub secretly believe when his parents divorced?", options: ["*That he must have done something to cause it", "That they would get back together", "That he would move abroad"] },
      { q: "What did his parents tell him clearly?", options: ["*It wasn't his fault and he wouldn't have to choose between them", "He would live with his grandma", "They would never see each other"] },
      { q: "What have his parents never done?", options: ["Come to school events", "*Criticised each other in front of him", "Talked to each other"] },
      { q: "What downside of two homes does Jakub mention?", options: ["*Leaving his PE kit at the wrong house", "Having no friends", "Travelling far"] },
      { q: "What does he get at Christmas?", options: ["*Two dinners", "No presents", "A holiday"] },
      { q: "How did Jakub behave towards Pavel at first?", options: ["*He was suspicious and not always polite", "He loved him immediately", "He ignored him completely"] },
      { q: "How did Pavel earn Jakub's trust?", options: ["*By quietly showing up and helping", "By buying presents", "By being strict"] },
      { q: "What did Jakub and Ema fight about?", options: ["Money", "*The bathroom", "The TV"] },
      { q: "Who is Lucie?", options: ["*His godmother, his mum's best friend", "His aunt", "His stepsister"] },
      { q: "How does Jakub define family?", options: ["*By who turns up", "By blood", "By who lives under one roof"] }
    ],
    finish: [
      "These days, I quite enjoy explaining it, | mostly because people's faces when I get to the end are priceless.",
      "I remember feeling as if the floor had disappeared, and | for a while, I secretly believed I must have done something to cause it.",
      "Having two homes has its downsides. | I've lost count of the times I've left my PE kit at the wrong house.",
      "But he never tried to act like my father. | Instead, he just quietly showed up",
      "She isn't related to me at all, | yet she's been at every birthday I've ever had.",
      "Divorce changed the shape of my family, | but it didn't make it smaller."
    ]
  },

  /* ============================== 30  MY FAVOURITE BOOK */
  {
    id: "favourite-book-a1",
    title: "My Favourite Book",
    level: "A1",
    topic: "Books",
    grammar: ["Present Simple"],
    intro: "Chloe tells us about a book called Wonder.",
    text: `Hi, I'm Chloe. My favourite book is Wonder. It's about a boy called Auggie.

Auggie is ten years old. His face is different from other children's faces. He doesn't go to school. He learns at home with his mum.

Then Auggie starts at a new school. Some children are unkind to him. But some children are his friends. His best friend is Jack.

The book is sad, but it's also funny. I read it in three days! I think everyone can learn from Auggie. Be kind to people!

What's your favourite book?`,
    questions: [
      { q: "What is Chloe's favourite book?", options: ["Matilda", "*Wonder", "Harry Potter"] },
      { q: "Who is the book about?", options: ["*A boy called Auggie", "A girl called Chloe", "A dog"] },
      { q: "How old is Auggie?", options: ["Eight", "*Ten", "Twelve"] },
      { q: "What is different about Auggie?", options: ["His hair", "*His face", "His voice"] },
      { q: "Where does Auggie learn at first?", options: ["At school", "*At home with his mum", "At his grandma's house"] },
      { q: "What happens then?", options: ["*He starts at a new school", "He moves to a new country", "He gets a dog"] },
      { q: "What are some children like?", options: ["*Unkind to him", "Very quiet", "Afraid of him"] },
      { q: "Who is Auggie's best friend?", options: ["Julian", "*Jack", "Chloe"] },
      { q: "How long did Chloe take to read the book?", options: ["One day", "*Three days", "Three weeks"] },
      { q: "What does Chloe say we can learn from Auggie?", options: ["*Be kind to people", "Work hard at school", "Read more books"] }
    ],
    finish: [
      "My favourite book is Wonder. | It's about a boy called Auggie.",
      "His face is different | from other children's faces.",
      "He learns at home | with his mum.",
      "Some children are unkind to him. | But some children are his friends.",
      "The book is sad, but | it's also funny."
    ]
  },

  {
    id: "favourite-book-a2",
    title: "My Favourite Book",
    level: "A2",
    topic: "Books",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Why Chloe still thinks about the book Wonder.",
    text: `Hi, I'm Chloe. My favourite book is Wonder. I read it last summer, and I still think about it.

The book is about Auggie Pullman, a ten-year-old boy from New York. Auggie was born with a face that looks very different, and he's had lots of operations. Because of this, he has always studied at home. But now his parents want him to go to a real school for the first time.

At school, some students stare at him, and one boy, Julian, is really mean. But Auggie also makes true friends, like Jack and Summer, and slowly people start to see who he really is.

What I like most is that different chapters are told by different characters. So you understand how Auggie's sister and friends feel too.

The message of the book is simple. If you can choose between being right and being kind, choose kind.`,
    questions: [
      { q: "When did Chloe read Wonder?", options: ["*Last summer", "Last week", "Two years ago"] },
      { q: "Where is Auggie from?", options: ["London", "*New York", "Chicago"] },
      { q: "How old is Auggie?", options: ["*Ten", "Twelve", "Fourteen"] },
      { q: "What has Auggie had lots of?", options: ["Holidays", "*Operations", "Pets"] },
      { q: "Where has Auggie always studied?", options: ["*At home", "At a big school", "Abroad"] },
      { q: "What do his parents want?", options: ["*Him to go to a real school", "Him to move house", "Him to stay at home"] },
      { q: "What do some students do?", options: ["*They stare at him", "They help him with homework", "They ignore Julian"] },
      { q: "Who is really mean?", options: ["Jack", "*Julian", "Summer"] },
      { q: "What does Chloe like most about the book?", options: ["*Different chapters are told by different characters", "It's very short", "It has pictures"] },
      { q: "What is the message of the book?", options: ["*Choose kind", "Always be right", "Study hard"] }
    ],
    finish: [
      "I read it last summer, and | I still think about it.",
      "But now his parents want him to go to a real school | for the first time.",
      "At school, some students stare at him, and | one boy, Julian, is really mean.",
      "What I like most is that | different chapters are told by different characters.",
      "If you can choose between being right and being kind, | choose kind."
    ]
  },

  {
    id: "favourite-book-b1",
    title: "My Favourite Book",
    level: "B1",
    topic: "Books",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Chloe explains why Wonder is the book she recommends to everyone.",
    text: `Hi, I'm Chloe. I've read a lot of books, but the one I recommend to everyone is Wonder.

It tells the story of Auggie Pullman, a ten-year-old boy from New York who was born with a rare condition that affects the way his face looks. After years of surgery and home-schooling, he starts fifth grade at a real school, where everyone notices him for the wrong reasons.

What makes the book special is the way it's written. It doesn't stay inside Auggie's head the whole time. Instead, some chapters are told by his sister, his classmates and even his sister's boyfriend. Seeing the same events from different points of view made me realise that everyone is fighting some kind of battle, even people who seem fine.

My favourite character, though, isn't Auggie. It's Jack, a boy who becomes his friend but then says something cruel behind his back. Jack's mistake, and the way he tries to fix it, felt very real to me. It shows that good people sometimes do the wrong thing, and what matters is what they do next.

The book could easily have been depressing, but it's actually full of humour. Auggie is clever and sarcastic, and some scenes made me laugh out loud.

I finished it in one weekend, and it changed the way I behave at school. Now, when I see someone sitting alone, I think about Auggie and go and talk to them.`,
    questions: [
      { q: "What does Chloe do with Wonder?", options: ["*She recommends it to everyone", "She reads it every year", "She wants to write one like it"] },
      { q: "What is Auggie's condition?", options: ["*A rare condition that affects how his face looks", "He can't hear", "He can't walk"] },
      { q: "What happens after years of surgery and home-schooling?", options: ["*He starts fifth grade at a real school", "He moves to a new city", "He goes to hospital again"] },
      { q: "Why does everyone notice him?", options: ["He's very tall", "*For the wrong reasons", "He's famous"] },
      { q: "What makes the book special, according to Chloe?", options: ["*The way it's written", "The pictures", "Its length"] },
      { q: "Who tells some of the chapters?", options: ["*His sister, his classmates and his sister's boyfriend", "Only Auggie", "His teacher"] },
      { q: "What did Chloe realise?", options: ["*Everyone is fighting some kind of battle", "School is easy", "Books are better than films"] },
      { q: "What is Auggie like?", options: ["Shy and quiet", "*Clever and sarcastic", "Angry and rude"] },
      { q: "How long did it take Chloe to read the book?", options: ["One day", "*One weekend", "One month"] },
      { q: "What does Chloe do now when she sees someone sitting alone?", options: ["*She goes and talks to them", "She tells a teacher", "She ignores them"] },
      { q: "Who is Chloe's favourite character?", options: ["Auggie", "*Jack", "Auggie's sister"] },
      { q: "What does Jack's story show?", options: ["*Good people sometimes do the wrong thing, and what matters is what they do next", "You can't trust anyone", "Friends never argue"] }
    ],
    finish: [
      "I've read a lot of books, but | the one I recommend to everyone is Wonder.",
      "It doesn't stay inside Auggie's head | the whole time.",
      "The book could easily have been depressing, but | it's actually full of humour.",
      "Auggie is clever and sarcastic, and | some scenes made me laugh out loud.",
      "I finished it in one weekend, and | it changed the way I behave at school."
    ]
  },

  {
    id: "favourite-book-b2",
    title: "My Favourite Book",
    level: "B2",
    topic: "Books",
    grammar: ["Present Simple", "Present Perfect", "Conditionals", "Relative Clauses"],
    intro: "Chloe explains why Wonder changed the way she treats other people.",
    text: `Hi, I'm Chloe. I read a lot, probably three or four books a month, so choosing a single favourite felt almost impossible. But when I asked myself which book had actually changed the way I behave, the answer was obvious: Wonder, by the American author R.J. Palacio.

The novel follows Auggie Pullman, a ten-year-old boy living in New York. He was born with a rare genetic condition that affects how his face developed, and he's had dozens of operations. Because of this, he's been home-schooled by his mother his whole life. The story begins when his parents decide he should start fifth grade at a real school. Auggie is funny, clever and obsessed with science fiction, but he knows that when people see him for the first time, they often stare, look away or, worst of all, pretend not to notice.

What makes the book stand out is its structure. If it were told entirely from Auggie's point of view, it would be a moving story about one boy. Instead, the author switches between several narrators: Auggie himself, his older sister Via, his classmates Jack and Summer, and a few others. Each section shows the same events from a different angle. Through Via, for instance, we realise how hard it is to be the sibling of someone who needs so much attention. She loves Auggie deeply, yet she sometimes feels invisible at home. Reading that made me think about my own family and how rarely I consider things from my brother's perspective.

The character I connected with most, though, was Jack. He becomes one of Auggie's first friends, but at one point he says something cruel about him behind his back, mainly to fit in with a more popular boy. Auggie overhears it, and it devastates him. I found this part painful to read, because, if I'm honest, I've done something similar. Jack's guilt and his clumsy attempts to put things right felt incredibly realistic. The book doesn't pretend that good people never make mistakes. It suggests that what defines you is how you respond afterwards.

Some people might expect a book like this to be heavy or depressing, but it's surprisingly funny. Auggie has a sharp, sarcastic sense of humour, and there are several scenes that made me laugh out loud. The writing is simple, but that simplicity is part of its power.

One phrase from a teacher in the book has stayed with me: the idea that, when you have a choice between being right and being kind, you should choose kind. Since reading it, I've tried to act on that. When I see someone sitting alone in the canteen, I think of Auggie, and I go and sit with them. It's a small thing. But I think the book's whole message is that small things matter much more than we realise.`,
    questions: [
      { q: "How many books does Chloe read a month?", options: ["One", "*Three or four", "Ten"] },
      { q: "How did Chloe choose her favourite book?", options: ["*She asked which book had changed the way she behaves", "She picked the longest", "Her teacher chose it"] },
      { q: "Why has Auggie been home-schooled?", options: ["*Because of his condition and many operations", "Because he lives far from school", "Because he's very clever"] },
      { q: "What is Auggie obsessed with?", options: ["Football", "*Science fiction", "Music"] },
      { q: "What makes the book stand out, according to Chloe?", options: ["*Its structure, with several narrators", "Its length", "Its pictures"] },
      { q: "What do we realise through Via?", options: ["*How hard it is to be the sibling of someone who needs so much attention", "That Auggie is selfish", "That school is difficult"] },
      { q: "How does Via sometimes feel at home?", options: ["*Invisible", "Angry", "Bored"] },
      { q: "Why does Jack say something cruel about Auggie?", options: ["*To fit in with a more popular boy", "Because he hates him", "By accident"] },
      { q: "Why was this part painful for Chloe to read?", options: ["*She's done something similar", "She was bullied", "She didn't understand it"] },
      { q: "What does the book suggest defines you?", options: ["*How you respond after a mistake", "Never making mistakes", "Being popular"] },
      { q: "What is the teacher's idea?", options: ["*When you can choose between being right and being kind, choose kind", "Always be right", "Never argue"] },
      { q: "What does Chloe do when she sees someone alone in the canteen?", options: ["*She goes and sits with them", "She tells a teacher", "She ignores them"] }
    ],
    finish: [
      "But when I asked myself which book had actually changed the way I behave, | the answer was obvious",
      "If it were told entirely from Auggie's point of view, | it would be a moving story about one boy.",
      "She loves Auggie deeply, | yet she sometimes feels invisible at home.",
      "The book doesn't pretend that good people never make mistakes. | It suggests that what defines you is how you respond afterwards.",
      "The writing is simple, | but that simplicity is part of its power.",
      "It's a small thing. But I think the book's whole message is that | small things matter much more than we realise."
    ]
  },

  /* ============================== 31  MY FAVOURITE FILM */
  {
    id: "favourite-film-a1",
    title: "My Favourite Film",
    level: "A1",
    topic: "Films",
    grammar: ["Present Simple"],
    intro: "Daniel loves a cartoon film about a young Spider-Man.",
    text: `Hi, I'm Daniel. My favourite film is Spider-Man: Into the Spider-Verse. It's a cartoon film, and it looks like a comic book.

The main character is Miles. He is a teenager, and he lives in New York. He goes to a new school, and he likes art and music.

One day, a spider bites Miles. Now he can climb walls! But he doesn't know how to be a hero. Other Spider-People come and help him.

I like the film because it is funny and exciting. The music is great too. I watch it with my brother every Christmas.

What is your favourite film?`,
    questions: [
      { q: "What kind of film is it?", options: ["*A cartoon film", "A horror film", "A film about animals"] },
      { q: "What does the film look like?", options: ["*A comic book", "A video game", "An old photo"] },
      { q: "Who is the main character?", options: ["Peter", "*Miles", "Daniel"] },
      { q: "Where does Miles live?", options: ["In London", "*In New York", "In Paris"] },
      { q: "What does Miles like?", options: ["Sport and games", "*Art and music", "Maths and science"] },
      { q: "What bites Miles?", options: ["A dog", "*A spider", "A snake"] },
      { q: "What can Miles do now?", options: ["Fly", "*Climb walls", "Swim fast"] },
      { q: "Who helps Miles?", options: ["His teacher", "*Other Spider-People", "His mother"] },
      { q: "Why does Daniel like the film?", options: ["*It's funny and exciting", "It's short", "It's sad"] },
      { q: "When does Daniel watch it with his brother?", options: ["Every weekend", "On his birthday", "*Every Christmas"] }
    ],
    finish: [
      "It's a cartoon film, and | it looks like a comic book.",
      "He is a teenager, and | he lives in New York.",
      "One day, | a spider bites Miles.",
      "But he doesn't know | how to be a hero.",
      "The music | is great too."
    ]
  },

  {
    id: "favourite-film-a2",
    title: "My Favourite Film",
    level: "A2",
    topic: "Films",
    grammar: ["Present Simple"],
    intro: "Why an animated Spider-Man film isn't only for children.",
    text: `Hi, I'm Daniel. My favourite film is Spider-Man: Into the Spider-Verse. I know it's an animated film, but it isn't only for children. It looks like a comic book that moves, and every scene is full of colour.

The film is about Miles Morales, a teenager from Brooklyn in New York. He starts at a new school, and he feels like he doesn't fit in. One night, a strange spider bites him, and he gets amazing powers.

Then something crazy happens. Spider-People from other worlds arrive in his city, and they need his help. The problem is that Miles doesn't know how to use his powers yet.

I love this film because Miles is a normal teenager with normal problems. He makes mistakes, but he never gives up. I watch it every time I need some motivation.`,
    questions: [
      { q: "What kind of film is it?", options: ["*An animated film", "A horror film", "A romantic comedy"] },
      { q: "What does the film look like?", options: ["*A comic book that moves", "A video game", "An old black and white film"] },
      { q: "Where is Miles from?", options: ["*Brooklyn in New York", "London", "Los Angeles"] },
      { q: "How does Miles feel at his new school?", options: ["Happy and popular", "*Like he doesn't fit in", "Bored"] },
      { q: "When does the spider bite him?", options: ["*One night", "One morning", "At school"] },
      { q: "Who arrives in his city?", options: ["His cousins", "*Spider-People from other worlds", "A famous singer"] },
      { q: "What is Miles's problem?", options: ["He can't see", "*He doesn't know how to use his powers", "He doesn't have any friends"] },
      { q: "Why does Daniel love the film?", options: ["*Miles is a normal teenager with normal problems", "It's very long", "It has lots of songs"] },
      { q: "What does Miles do when he makes mistakes?", options: ["He stops trying", "*He never gives up", "He goes home"] },
      { q: "When does Daniel watch the film?", options: ["Every weekend", "*When he needs some motivation", "When he's ill"] }
    ],
    finish: [
      "I know it's an animated film, but | it isn't only for children.",
      "He starts at a new school, and | he feels like he doesn't fit in.",
      "One night, a strange spider bites him, and | he gets amazing powers.",
      "Spider-People from other worlds arrive in his city, and | they need his help.",
      "He makes mistakes, but | he never gives up."
    ]
  },

  {
    id: "favourite-film-b1",
    title: "My Favourite Film",
    level: "B1",
    topic: "Films",
    grammar: ["Present Simple", "Relative Clauses"],
    intro: "Daniel explains why one animated film changed his mind about cartoons.",
    text: `Hi, I'm Daniel. People are often surprised when I say that my favourite film is an animated one, but Spider-Man: Into the Spider-Verse isn't a typical cartoon. It even won an Oscar for the best animated film.

The story follows Miles Morales, a teenager from Brooklyn who is bitten by a radioactive spider. Just as he starts to understand his new powers, he discovers that Spider-People from several other universes have been pulled into his world. Each one looks completely different, and each one has a different style of animation.

I also love the relationship between Miles and his dad, who is a police officer. They don't always understand each other, and his dad is a bit embarrassing at times. But in one scene, he speaks to Miles through a closed door, without knowing that Miles can hear him, and tells him how proud he is.

What I love most is the message. Miles keeps doubting himself, because he thinks a real hero should be perfect. By the end, he realises that anyone can be a hero, as long as they keep getting up after they fall.

The soundtrack is brilliant too, and the visuals are so detailed that I notice something new every time I watch it. If you think animated films are only for kids, this one will change your mind.`,
    questions: [
      { q: "Why are people often surprised?", options: ["*Daniel's favourite film is an animated one", "Daniel doesn't like films", "The film is very old"] },
      { q: "What did the film win?", options: ["A music prize", "*An Oscar for the best animated film", "Nothing"] },
      { q: "Where is Miles from?", options: ["Manhattan", "*Brooklyn", "Chicago"] },
      { q: "What bites Miles?", options: ["*A radioactive spider", "A strange dog", "A bat"] },
      { q: "What does Miles discover?", options: ["*Spider-People from other universes are in his world", "His father is Spider-Man", "He can't use his powers"] },
      { q: "What is different about each Spider-Person?", options: ["Only their age", "*Their look and their style of animation", "Their language"] },
      { q: "Why does Miles keep doubting himself?", options: ["*He thinks a real hero should be perfect", "His friends laugh at him", "He is afraid of spiders"] },
      { q: "What does Miles realise by the end?", options: ["Only adults can be heroes", "*Anyone can be a hero if they keep getting up", "He wants a normal life"] },
      { q: "What does Daniel say about the visuals?", options: ["They are simple", "*He notices something new every time", "They are too dark"] },
      { q: "What does Daniel say to people who think animated films are only for kids?", options: ["*This one will change your mind", "They are right", "Watch it with a child"] },
      { q: "What is Miles's dad's job?", options: ["*A police officer", "A teacher", "A scientist"] },
      { q: "What does Miles's dad tell him through a closed door?", options: ["*How proud he is", "That he must stay at home", "That he's angry"] }
    ],
    finish: [
      "It even won an Oscar | for the best animated film.",
      "Each one looks completely different, and | each one has a different style of animation.",
      "Miles keeps doubting himself, because | he thinks a real hero should be perfect.",
      "The soundtrack | is brilliant too",
      "If you think animated films are only for kids, | this one will change your mind."
    ]
  },

  {
    id: "favourite-film-b2",
    title: "My Favourite Film",
    level: "B2",
    topic: "Films",
    grammar: ["Present Simple", "Present Perfect", "Passive", "Relative Clauses"],
    intro: "Daniel explains why an animated superhero film is, in his view, a masterpiece.",
    text: `Hi, I'm Daniel. Whenever people ask me about my favourite film, I can see them preparing to be impressed, perhaps expecting a black-and-white classic or a serious drama. When I tell them it's Spider-Man: Into the Spider-Verse, an animated superhero film, they often look slightly disappointed. So I've had a lot of practice explaining why I think it's one of the most original films of the last decade.

The plot centres on Miles Morales, a teenager from Brooklyn with a Black father and a Puerto Rican mother. Miles has just started at an elite boarding school that he doesn't really want to attend, and he feels as if he doesn't belong anywhere. Then he's bitten by a radioactive spider and develops powers he doesn't know how to control. Before he can work out what's happening, he witnesses the death of the Spider-Man of his own world and learns that a villain's experiment has torn holes between different universes. Several other Spider-People are pulled into Miles's reality, including a weary, middle-aged Peter Parker, a confident girl called Gwen, a detective from a black-and-white world and even a cartoon pig.

What makes this so clever is that each character is drawn in a completely different animation style. One looks like a Japanese cartoon, another like an old film noir, another like a classic children's cartoon, and they all appear in the same scene. The animators also borrowed techniques from printed comic books, such as visible dots of colour, speech bubbles and text boxes that show what characters are thinking. They even animated Miles at a slightly lower frame rate at the start of the film, so that his movements look a bit clumsy. As he gains confidence, his movements gradually become smoother. I didn't notice this the first time, but once someone pointed it out, I couldn't stop seeing it.

The emotional heart of the film, though, is Miles's struggle with self-doubt. He's surrounded by more experienced heroes who keep telling him he isn't ready, and he begins to believe them. There's a beautiful scene in which his father, a police officer who doesn't know Miles's secret, talks to him through a closed bedroom door, admitting his own mistakes and telling his son how much potential he has. It's the moment Miles finally decides to trust himself.

The central message is that anyone can wear the mask. Being a hero isn't about being chosen or being perfect. It's about getting back up, again and again, every time you fall.

The film won an Oscar for best animated feature and has influenced many animated films since. More than anything, though, it proved that animation isn't a genre for children; it's an art form that can tell any kind of story. If you've never seen it, I'd strongly recommend giving it a chance.`,
    questions: [
      { q: "Why do people look disappointed when Daniel names his favourite film?", options: ["*They expect something serious, not an animated superhero film", "They've never heard of it", "They don't like superheroes"] },
      { q: "Where is Miles Morales from?", options: ["*Brooklyn", "London", "Puerto Rico"] },
      { q: "How does Miles feel at his new school?", options: ["*As if he doesn't belong anywhere", "Very popular", "Bored"] },
      { q: "What has a villain's experiment done?", options: ["*Torn holes between different universes", "Created a new spider", "Destroyed New York"] },
      { q: "Which of these Spider-People appears in the film?", options: ["*A cartoon pig", "A talking dog", "A robot"] },
      { q: "What is special about how the characters are drawn?", options: ["*Each one has a completely different animation style", "They're all in black and white", "They're drawn by children"] },
      { q: "What did the animators borrow from printed comic books?", options: ["*Dots of colour, speech bubbles and text boxes", "Real actors", "Old music"] },
      { q: "Why is Miles animated at a lower frame rate at the start?", options: ["*So that his movements look clumsy", "To save money", "By mistake"] },
      { q: "What is the emotional heart of the film?", options: ["*Miles's struggle with self-doubt", "A love story", "A fight with a villain"] },
      { q: "What doesn't Miles's father know?", options: ["*Miles's secret", "Where Miles lives", "That Miles goes to school"] },
      { q: "What is the central message of the film?", options: ["*Anyone can wear the mask", "Only the chosen can be heroes", "Heroes must be perfect"] },
      { q: "What did the film prove, according to Daniel?", options: ["*Animation is an art form that can tell any kind of story", "Animation is only for children", "Superhero films are the best"] }
    ],
    finish: [
      "So I've had a lot of practice explaining why I think it's | one of the most original films of the last decade.",
      "Before he can work out what's happening, he witnesses the death of the Spider-Man of his own world | and learns that a villain's experiment has torn holes between different universes.",
      "As he gains confidence, | his movements gradually become smoother.",
      "He's surrounded by more experienced heroes who keep telling him he isn't ready, | and he begins to believe them.",
      "It's about getting back up, again and again, | every time you fall.",
      "More than anything, though, it proved that animation isn't a genre for children; | it's an art form that can tell any kind of story."
    ]
  },

  /* ============================== 32  MY FAVOURITE GAME */
  {
    id: "favourite-game-a1",
    title: "My Favourite Game",
    level: "A1",
    topic: "Games",
    grammar: ["Present Simple"],
    intro: "Lukas builds a house and meets monsters in Minecraft.",
    text: `Hi, I'm Lukas. My favourite game is Minecraft. I play it on my computer at the weekend.

In Minecraft, the world is made of blocks. You can build houses, castles and bridges. I have a big house by the sea.

At night, monsters come out. There are zombies, spiders and creepers. Creepers are green, and they explode!

I play with my friends online. We build things together, and we talk and laugh.

My mum says I play too much. I play for one hour on Saturday and one hour on Sunday. I think that's OK!`,
    questions: [
      { q: "What is Lukas's favourite game?", options: ["Chess", "*Minecraft", "A football game"] },
      { q: "When does he play?", options: ["Every day", "*At the weekend", "At school"] },
      { q: "What is the Minecraft world made of?", options: ["*Blocks", "Water", "Cards"] },
      { q: "What can you build?", options: ["*Houses, castles and bridges", "Cars and planes", "Robots"] },
      { q: "Where is Lukas's house in the game?", options: ["In the mountains", "*By the sea", "In a city"] },
      { q: "When do monsters come out?", options: ["In the morning", "*At night", "On Sundays"] },
      { q: "What colour are creepers?", options: ["Red", "*Green", "Black"] },
      { q: "What do creepers do?", options: ["Fly", "*Explode", "Sing"] },
      { q: "Who does Lukas play with?", options: ["His dad", "*His friends", "His sister"] },
      { q: "How long does he play on Saturday?", options: ["*One hour", "Two hours", "All day"] }
    ],
    finish: [
      "I play it on my computer | at the weekend.",
      "In Minecraft, the world | is made of blocks.",
      "I have a big house | by the sea.",
      "Creepers are green, and | they explode!",
      "We build things together, and | we talk and laugh."
    ]
  },

  {
    id: "favourite-game-a2",
    title: "My Favourite Game",
    level: "A2",
    topic: "Games",
    grammar: ["Present Simple", "Modal Verbs", "Past Simple"],
    intro: "Creative mode, survival mode and a family rule.",
    text: `Hi, I'm Lukas. My favourite game is Minecraft. It's more than ten years old, but millions of people still play it, and I can understand why.

The whole world is made of blocks, and you can use them to build almost anything. In creative mode, you have every block you need, so you can just build. I once spent three weekends building a copy of our school, with every classroom!

In survival mode, it's harder. You have to find food, collect materials and build a shelter before night comes. At night, zombies, skeletons and creepers appear. Creepers are the worst, because they creep up silently and then explode.

The best thing about Minecraft is playing with friends. We all join the same world and work together on huge projects.

My parents worried that I played too much, so now we have a rule. I can play for two hours at the weekend, but only after my homework is finished.`,
    questions: [
      { q: "How old is Minecraft?", options: ["One year", "Five years", "*More than ten years"] },
      { q: "What is the world made of?", options: ["*Blocks", "Cards", "Water"] },
      { q: "What do you have in creative mode?", options: ["*Every block you need", "No blocks", "Only a few tools"] },
      { q: "What did Lukas build once?", options: ["A castle", "*A copy of his school", "A ship"] },
      { q: "How long did it take him?", options: ["One day", "*Three weekends", "A month"] },
      { q: "What do you have to do in survival mode?", options: ["*Find food, collect materials and build a shelter", "Win races", "Answer questions"] },
      { q: "Which monsters appear at night?", options: ["*Zombies, skeletons and creepers", "Dragons and ghosts", "Wolves and bears"] },
      { q: "Why are creepers the worst?", options: ["They're very big", "*They creep up silently and explode", "They steal your blocks"] },
      { q: "What is the best thing about Minecraft for Lukas?", options: ["The music", "*Playing with friends", "Winning"] },
      { q: "What is the family rule?", options: ["*Two hours at the weekend, after homework", "One hour every day", "No games at all"] }
    ],
    finish: [
      "It's more than ten years old, but | millions of people still play it",
      "The whole world is made of blocks, and | you can use them to build almost anything.",
      "At night, zombies, skeletons | and creepers appear.",
      "The best thing about Minecraft is | playing with friends.",
      "I can play for two hours at the weekend, but | only after my homework is finished."
    ]
  },

  {
    id: "favourite-game-b1",
    title: "My Favourite Game",
    level: "B1",
    topic: "Games",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Lukas argues that Minecraft is one of the most impressive games ever made.",
    text: `Hi, I'm Lukas. My favourite game is Minecraft, and before you say it's for little kids, let me explain why I think it's one of the most impressive games ever made.

On the surface, it's simple. The world is made of blocks, and you can dig, collect and build with them. But that simplicity is exactly what makes it so creative. Players have built entire cities, working computers and huge copies of real places, block by block. I spent three weekends recreating my school, and I'm still proud of it.

Survival mode adds a different challenge. You start with nothing and have to find food, gather materials and build a shelter before night falls, when creepers and zombies come out. It teaches you to plan ahead and to manage resources, even if you don't notice you're learning.

My favourite thing, though, is playing with my cousin, who lives in another country. We share a world online and build things together at weekends. Last month, we designed a castle with a secret library behind a moving bookcase. It took us about two weeks, and we had to plan every room carefully.

Some schools even use a special education version to teach subjects like history and coding.

Of course, it's easy to lose track of time, so my parents and I agreed on a limit. Honestly, though, I think it's made me more creative, not less.`,
    questions: [
      { q: "What does Lukas say some people think about Minecraft?", options: ["*It's for little kids", "It's too violent", "It's too expensive"] },
      { q: "What makes the game so creative, according to Lukas?", options: ["Its graphics", "*Its simplicity", "Its music"] },
      { q: "What have players built?", options: ["*Cities, working computers and copies of real places", "Only houses", "Real robots"] },
      { q: "What did Lukas recreate?", options: ["His house", "*His school", "His town"] },
      { q: "What do you start with in survival mode?", options: ["*Nothing", "Lots of tools", "A house"] },
      { q: "When do creepers and zombies come out?", options: ["*When night falls", "In the morning", "When it rains"] },
      { q: "What does survival mode teach you?", options: ["*To plan ahead and manage resources", "To fight", "To draw"] },
      { q: "What do some schools use?", options: ["*A special education version of the game", "Minecraft tests", "Minecraft books"] },
      { q: "What did Lukas and his parents agree on?", options: ["A new computer", "*A limit", "A gaming club"] },
      { q: "How does Lukas think the game has changed him?", options: ["*It's made him more creative", "It's made him lazy", "It hasn't changed him"] },
      { q: "Who does Lukas play with online?", options: ["*His cousin, who lives in another country", "His teacher", "His little sister"] },
      { q: "What was hidden behind a moving bookcase?", options: ["*A secret library", "A treasure chest", "A zombie"] }
    ],
    finish: [
      "On the surface, | it's simple.",
      "But that simplicity is | exactly what makes it so creative.",
      "I spent three weekends recreating my school, and | I'm still proud of it.",
      "It teaches you to plan ahead and to manage resources, | even if you don't notice you're learning.",
      "Honestly, though, I think | it's made me more creative, not less."
    ]
  },

  {
    id: "favourite-game-b2",
    title: "My Favourite Game",
    level: "B2",
    topic: "Games",
    grammar: ["Present Simple", "Passive", "Modal Verbs", "Comparatives & Superlatives"],
    intro: "Lukas argues that Minecraft is a game about creativity, planning and cooperation.",
    text: `Hi, I'm Lukas. My favourite game is Minecraft, and I'm used to the reaction that usually follows: a raised eyebrow and the comment that it's "for little kids". I understand why people think that. The graphics are deliberately blocky, and there are no complicated storylines or realistic explosions. But I'd argue that this simplicity is precisely what makes it one of the most creative and influential games ever made, and the sales figures support me: it's frequently described as the best-selling video game of all time.

The basic concept couldn't be simpler. The game world is made entirely of cubes, each representing a different material such as soil, stone, wood, sand or iron. You can break blocks, collect them and place them wherever you like. The world is generated randomly, so no two players start in exactly the same place, and it's practically endless. You could walk in one direction for days without reaching the edge.

There are two main ways to play. In creative mode, you have unlimited resources and can fly, so the only limit is your imagination. Players have used it to construct astonishing things: full-scale models of famous buildings, entire fictional cities and even working computers built from a special material that behaves like electrical wiring. A few years ago, I spent three weekends recreating my school, including the slightly crooked bike shed. My friends were impressed. My teachers were slightly alarmed.

Survival mode is a completely different experience. You start with nothing at all, and you have to find food, gather materials and craft tools before the sun goes down. At night, hostile creatures appear, including zombies, skeletons and the infamous creepers, which creep up silently and explode. Survival forces you to think strategically. You have to plan ahead, prioritise what you need and manage limited resources carefully. When I mention this to my parents, I like to point out that it's basically economics.

Minecraft has also found its way into classrooms. There's a special education edition that teachers use for subjects as varied as history, maths, chemistry and computer programming. Students can explore historical sites, build models of cells or learn to code by programming robots inside the game.

For me, though, the social side matters most. My cousin lives abroad, and we rarely see each other in person. But almost every weekend, we meet in a shared world and work on joint projects. Our latest creation is a castle with a hidden library behind a moving bookcase. It required weeks of planning, countless arguments and a lot of compromise.

I'll admit it's easy to lose track of time, so my parents and I have agreed on clear limits. But I'm convinced the game has made me more creative, patient and cooperative, not less.`,
    questions: [
      { q: "What reaction is Lukas used to?", options: ["*A raised eyebrow and the comment that it's for little kids", "Excitement", "Jealousy"] },
      { q: "What is Minecraft frequently described as?", options: ["*The best-selling video game of all time", "The most violent game", "The newest game"] },
      { q: "What is the game world made of?", options: ["*Cubes representing different materials", "Water", "Real photos"] },
      { q: "Why do no two players start in the same place?", options: ["*The world is generated randomly", "Players choose their place", "The game is online"] },
      { q: "What can you do in creative mode?", options: ["*Use unlimited resources and fly", "Fight other players", "Only collect food"] },
      { q: "What have players built from a special material like electrical wiring?", options: ["*Working computers", "Cars", "Phones"] },
      { q: "How did Lukas's teachers react to his model of the school?", options: ["They were impressed", "*They were slightly alarmed", "They gave him a prize"] },
      { q: "What must you do before the sun goes down in survival mode?", options: ["*Find food, gather materials and craft tools", "Build a castle", "Find your cousin"] },
      { q: "What do creepers do?", options: ["*Creep up silently and explode", "Steal food", "Build houses"] },
      { q: "Why does Lukas say survival mode is basically economics?", options: ["*You have to manage limited resources", "You can buy things", "It has money"] },
      { q: "What do students do with the education edition?", options: ["*Explore historical sites, build cells or learn to code", "Play against teachers", "Take tests"] },
      { q: "How has the game affected Lukas, in his opinion?", options: ["*It's made him more creative, patient and cooperative", "It's made him lazy", "It's made him tired"] }
    ],
    finish: [
      "The graphics are deliberately blocky, and there are no | complicated storylines or realistic explosions.",
      "You could walk in one direction for days | without reaching the edge.",
      "My friends were impressed. | My teachers were slightly alarmed.",
      "When I mention this to my parents, | I like to point out that it's basically economics.",
      "It required weeks of planning, | countless arguments and a lot of compromise.",
      "But I'm convinced the game has made me more creative, patient and cooperative, | not less."
    ]
  },

  /* ============================== 33  MY FAVOURITE HOLIDAY */
  {
    id: "favourite-holiday-a1",
    title: "My Favourite Holiday",
    level: "A1",
    topic: "Culture: the USA",
    grammar: ["Present Simple"],
    intro: "Ethan from the USA loves Thanksgiving.",
    text: `Hi, I'm Ethan, and I live in the USA. My favourite holiday is Thanksgiving. It's in November, on a Thursday.

On Thanksgiving, my family comes to our house. My grandparents, my aunts and my cousins come. There are twenty people!

We eat a big dinner. We have turkey, potatoes and vegetables. For dessert, we have pumpkin pie. It's my favourite!

Before dinner, we say thank you for good things in our lives. I say thank you for my family and my dog.

In the morning, we watch a big parade on TV. In the afternoon, we watch football. I love Thanksgiving!`,
    questions: [
      { q: "Where does Ethan live?", options: ["In England", "*In the USA", "In Australia"] },
      { q: "What is his favourite holiday?", options: ["Christmas", "Halloween", "*Thanksgiving"] },
      { q: "When is it?", options: ["In December", "*In November", "In October"] },
      { q: "On which day of the week is it?", options: ["On a Monday", "*On a Thursday", "On a Sunday"] },
      { q: "How many people come to his house?", options: ["Ten", "*Twenty", "Fifty"] },
      { q: "What do they eat?", options: ["*Turkey, potatoes and vegetables", "Pizza and pasta", "Fish and chips"] },
      { q: "What is Ethan's favourite dessert?", options: ["Chocolate cake", "*Pumpkin pie", "Ice cream"] },
      { q: "What do they do before dinner?", options: ["*They say thank you for good things", "They open presents", "They sing songs"] },
      { q: "What do they watch in the morning?", options: ["A film", "*A big parade", "Football"] },
      { q: "What do they watch in the afternoon?", options: ["*Football", "Cartoons", "The news"] }
    ],
    finish: [
      "It's in November, | on a Thursday.",
      "My grandparents, my aunts | and my cousins come.",
      "For dessert, | we have pumpkin pie.",
      "Before dinner, we say thank you | for good things in our lives.",
      "In the afternoon, | we watch football."
    ]
  },

  {
    id: "favourite-holiday-a2",
    title: "My Favourite Holiday",
    level: "A2",
    topic: "Culture: the USA",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Parades, football and pumpkin pie: Ethan's Thanksgiving.",
    text: `Hi, I'm Ethan, and I'm from Ohio in the USA. For many Americans, Thanksgiving is as important as Christmas, and it's definitely my favourite holiday.

Thanksgiving is on the fourth Thursday in November. Most people don't go to work or school, and families travel across the country to be together. It's one of the busiest travel days of the year.

The day starts with the famous parade in New York, which we watch on TV. There are marching bands and giant balloons of cartoon characters. Then, in the afternoon, my dad and my uncles watch American football while everyone else cooks.

The dinner is huge, with turkey, stuffing, mashed potatoes, cranberry sauce and, of course, pumpkin pie. Before we eat, everyone says one thing they're thankful for.

The next day is called Black Friday, when shops have big sales. My mum loves it. I prefer to stay at home and eat the leftovers!`,
    questions: [
      { q: "Where is Ethan from?", options: ["*Ohio in the USA", "New York", "Canada"] },
      { q: "When is Thanksgiving?", options: ["*On the fourth Thursday in November", "On the first Monday in November", "At the end of December"] },
      { q: "Why is it one of the busiest travel days?", options: ["*Families travel across the country to be together", "Everyone goes on holiday abroad", "Schools have trips"] },
      { q: "Where is the famous parade?", options: ["In Ohio", "*In New York", "In Washington"] },
      { q: "What can you see in the parade?", options: ["*Marching bands and giant balloons", "Old cars and planes", "Animals from the zoo"] },
      { q: "What do Ethan's dad and uncles do in the afternoon?", options: ["They cook", "*They watch American football", "They go for a walk"] },
      { q: "Which food is NOT in the dinner Ethan describes?", options: ["Turkey", "Cranberry sauce", "*Roast beef"] },
      { q: "What does everyone do before they eat?", options: ["*Says one thing they're thankful for", "Sings a song", "Opens presents"] },
      { q: "What happens on Black Friday?", options: ["*Shops have big sales", "Everyone goes back to school", "There's another parade"] },
      { q: "What does Ethan prefer to do on Black Friday?", options: ["Go shopping", "*Stay at home and eat the leftovers", "Visit friends"] }
    ],
    finish: [
      "Thanksgiving is on | the fourth Thursday in November.",
      "Most people don't go to work or school, and | families travel across the country to be together.",
      "There are marching bands | and giant balloons of cartoon characters.",
      "Before we eat, | everyone says one thing they're thankful for.",
      "I prefer to stay at home | and eat the leftovers!"
    ]
  },

  {
    id: "favourite-holiday-b1",
    title: "My Favourite Holiday",
    level: "B1",
    topic: "Culture: the USA",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Ethan explains what Thanksgiving means to his family, and its history.",
    text: `Hi, I'm Ethan, and I live in Ohio. If you ask Americans about their favourite holiday, a lot of them will say Thanksgiving, and I'm one of them.

The holiday is celebrated on the fourth Thursday in November. Its story usually begins more than four hundred years ago, when English settlers and Native Americans shared a harvest meal. Today, historians point out that the real history is more complicated and painful, especially for Native American communities, and we talked about that a lot in class this year.

For my family, though, the day is about being together. Relatives drive for hours to reach us, and by lunchtime the house is full of noise. In the morning, we watch the parade from New York, with its giant balloons floating between skyscrapers. Then the cooking begins, with turkey, stuffing, sweet potatoes, cranberry sauce and at least three kinds of pie.

After dinner, most families are far too full to move. Lots of people watch American football on television, and my uncle always falls asleep on the sofa halfway through. The next day, Black Friday, many shops start their Christmas sales, but my family prefers to stay at home and eat the leftovers.

Before we eat, each person says what they're grateful for this year. It sounds simple, but it's the moment I look forward to most.

What I love about Thanksgiving is that it isn't about presents. It's about slowing down and noticing what you already have.`,
    questions: [
      { q: "What do a lot of Americans say about Thanksgiving?", options: ["*It's their favourite holiday", "It's boring", "It's too long"] },
      { q: "When is it celebrated?", options: ["*On the fourth Thursday in November", "On the last Friday in October", "On the first Sunday in December"] },
      { q: "How does the traditional story begin?", options: ["*English settlers and Native Americans shared a harvest meal", "A king started a festival", "Farmers had a big party in New York"] },
      { q: "What do historians point out?", options: ["*The real history is more complicated and painful", "The story is completely true", "It started in Canada"] },
      { q: "Whose experience did Ethan's class talk about?", options: ["*Native American communities", "English kings", "Farmers in Ohio"] },
      { q: "What is the day about for Ethan's family?", options: ["Presents", "*Being together", "Sport"] },
      { q: "What floats between skyscrapers?", options: ["Fireworks", "*Giant balloons", "Birds"] },
      { q: "How many kinds of pie do they have?", options: ["One", "Two", "*At least three"] },
      { q: "What is the moment Ethan looks forward to most?", options: ["*When each person says what they're grateful for", "Eating the pie", "Watching the parade"] },
      { q: "What does Ethan love about Thanksgiving?", options: ["*It isn't about presents", "It's a long holiday", "There's lots of shopping"] },
      { q: "What do lots of people watch after the Thanksgiving dinner?", options: ["*American football", "A film", "The news"] },
      { q: "What does Ethan's family do on Black Friday?", options: ["Go shopping", "*Stay at home and eat the leftovers", "Visit friends"] }
    ],
    finish: [
      "The holiday is celebrated | on the fourth Thursday in November.",
      "For my family, though, | the day is about being together.",
      "Relatives drive for hours to reach us, and | by lunchtime the house is full of noise.",
      "It sounds simple, but | it's the moment I look forward to most.",
      "What I love about Thanksgiving is | that it isn't about presents."
    ]
  },

  {
    id: "favourite-holiday-b2",
    title: "My Favourite Holiday",
    level: "B2",
    topic: "Culture: the USA",
    grammar: ["Present Simple", "Past Simple", "Past Perfect", "Passive"],
    intro: "Ethan describes Thanksgiving in Ohio, from its complicated history to his family's traditions.",
    text: `Hi, I'm Ethan, and I live in a suburb of Columbus, Ohio. If you ask Americans to name their favourite holiday, many will choose Thanksgiving over Christmas, and I'm one of them. It's a day that combines enormous amounts of food, family chaos and a surprisingly thoughtful tradition. But it also has a history that's more complicated than the version I learned in elementary school.

Thanksgiving falls on the fourth Thursday of November. The traditional story goes back to sixteen twenty-one, when English settlers, now often called the Pilgrims, shared a three-day harvest feast with members of the Wampanoag people in what is now Massachusetts. The settlers had arrived the year before on a ship called the Mayflower, and many of them had died during their first brutal winter. The Wampanoag had shown the survivors how to grow corn and where to fish. In school, this was presented to us as a friendly meal that symbolised peace.

As I've got older, though, my teachers have encouraged us to look at the fuller picture. The relationship between the settlers and Native American nations soon turned into decades of conflict, disease and loss of land. For some Native Americans, the fourth Thursday of November is a day of mourning rather than celebration. I think it's important to know this. Being grateful for what you have doesn't mean ignoring how it was gained.

Thanksgiving didn't become an official national holiday until eighteen sixty-three, during the Civil War, when President Abraham Lincoln declared a national day of thanks. Since then, it's grown into one of the busiest travel periods of the year, as millions of people cross the country to be with their families.

In my house, preparations start days in advance. My grandparents drive over from Pennsylvania, and my aunt arrives with my three young cousins, who seem to have unlimited energy. On Thursday morning, we watch the famous parade in New York on television, with its gigantic balloons of cartoon characters floating between skyscrapers. Meanwhile, my mum and grandma take over the kitchen. The turkey goes into the oven early and needs to be checked constantly. There's also stuffing, mashed potatoes, sweet potatoes baked with marshmallows on top, green bean casserole, cranberry sauce, and at least three kinds of pie: pumpkin, apple and pecan.

Before we eat, we go around the table and everyone says one thing they're thankful for that year. My cousins usually say something like "my dog" or "pie", which makes everyone laugh. But sometimes people say things that are unexpectedly moving.

After dinner, almost everyone collapses. The adults watch American football, my uncle falls asleep, and the kitchen looks like a battlefield. And I can honestly say there's nowhere I'd rather be.`,
    questions: [
      { q: "Where does Ethan live?", options: ["*In a suburb of Columbus, Ohio", "In New York", "In Massachusetts"] },
      { q: "When does Thanksgiving fall?", options: ["*On the fourth Thursday of November", "On the last Monday of November", "On the first of December"] },
      { q: "Who shared a harvest feast with the settlers in sixteen twenty-one?", options: ["*Members of the Wampanoag people", "The British army", "French traders"] },
      { q: "What had happened to many settlers during their first winter?", options: ["*They had died", "They had gone back to England", "They had moved west"] },
      { q: "How did the Wampanoag help the survivors?", options: ["*They showed them how to grow corn and where to fish", "They gave them money", "They built houses for them"] },
      { q: "How was the story presented in elementary school?", options: ["*As a friendly meal that symbolised peace", "As a war", "As a myth"] },
      { q: "What is the fourth Thursday of November for some Native Americans?", options: ["*A day of mourning", "A day of games", "A normal working day"] },
      { q: "Who declared a national day of thanks in eighteen sixty-three?", options: ["*Abraham Lincoln", "George Washington", "The Pilgrims"] },
      { q: "What does Ethan's family watch on Thursday morning?", options: ["*The parade in New York", "A football match", "A film"] },
      { q: "What is baked on top of the sweet potatoes?", options: ["Cheese", "*Marshmallows", "Cranberries"] },
      { q: "What does everyone do before eating?", options: ["*Says one thing they're thankful for", "Sings a song", "Opens presents"] },
      { q: "What does the kitchen look like after dinner?", options: ["*A battlefield", "A restaurant", "A museum"] }
    ],
    finish: [
      "But it also has a history that's more complicated | than the version I learned in elementary school.",
      "The settlers had arrived the year before on a ship called the Mayflower, | and many of them had died during their first brutal winter.",
      "Being grateful for what you have | doesn't mean ignoring how it was gained.",
      "Since then, it's grown into one of the busiest travel periods of the year, | as millions of people cross the country to be with their families.",
      "My cousins usually say something like \"my dog\" or \"pie\", | which makes everyone laugh.",
      "And I can honestly say | there's nowhere I'd rather be."
    ]
  },

  /* ============================== 34  MY FAVOURITE ROOM */
  {
    id: "favourite-room-a1",
    title: "My Favourite Room",
    level: "A1",
    topic: "Home",
    grammar: ["There is / There are", "Prepositions"],
    intro: "Ava describes her bedroom in the attic.",
    text: `Hi, I'm Ava. My favourite room is my bedroom. It's at the top of the house, in the attic.

My room is small, but it's cosy. The walls are light green. There's a big window in the roof. At night, I can see the stars from my bed!

My bed is under the window. Next to the bed, there's a small table with a lamp. There's a desk in the corner, and my computer is on the desk.

There are lots of books on the shelves, and there are photos of my friends on the wall. My cat often sleeps on my bed.

I love my room. It's my little world.`,
    questions: [
      { q: "What is Ava's favourite room?", options: ["The kitchen", "*Her bedroom", "The living room"] },
      { q: "Where is it?", options: ["Downstairs", "*In the attic", "In the garden"] },
      { q: "What is the room like?", options: ["Big and cold", "*Small, but cosy", "Dark"] },
      { q: "What colour are the walls?", options: ["Blue", "*Light green", "White"] },
      { q: "Where is the big window?", options: ["*In the roof", "Next to the door", "Behind the desk"] },
      { q: "What can she see at night?", options: ["The moon", "*The stars", "The street"] },
      { q: "Where is her bed?", options: ["*Under the window", "In the corner", "Next to the door"] },
      { q: "What is next to the bed?", options: ["*A small table with a lamp", "A desk", "A chair"] },
      { q: "What is on the wall?", options: ["Posters", "*Photos of her friends", "A clock"] },
      { q: "Who often sleeps on her bed?", options: ["Her dog", "*Her cat", "Her sister"] }
    ],
    finish: [
      "My room is small, | but it's cosy.",
      "At night, I can see the stars | from my bed!",
      "Next to the bed, | there's a small table with a lamp.",
      "There are lots of books on the shelves, and | there are photos of my friends on the wall.",
      "I love my room. | It's my little world."
    ]
  },

  {
    id: "favourite-room-a2",
    title: "My Favourite Room",
    level: "A2",
    topic: "Home",
    grammar: ["There is / There are", "Prepositions", "Past Simple"],
    intro: "Why Ava's attic bedroom is the best place in the house.",
    text: `Hi, I'm Ava. Last year, we moved to a new house, and I got the attic as my bedroom. My brother wanted it too, but I'm older, so I won!

It isn't a big room, and the ceiling is low on one side, so tall people always hit their heads. But I think that makes it special. There's a window in the roof, right above my bed, and when it rains, the sound on the glass helps me sleep.

I painted the walls light green myself, with help from my dad. There's a desk under the low part of the ceiling, where I do my homework, and there's a beanbag in the corner for reading. On one wall, I've got lots of photos of my friends and some drawings I made.

The best thing about my room is that it's far from everyone else. When the house is noisy, I go upstairs, close the door and put on some music.

My mum says it's always messy. She's right, but it's my mess!`,
    questions: [
      { q: "When did Ava's family move to a new house?", options: ["*Last year", "Last month", "Five years ago"] },
      { q: "Why did Ava get the attic and not her brother?", options: ["*She's older", "She asked first", "Her brother didn't want it"] },
      { q: "What happens to tall people in her room?", options: ["*They hit their heads", "They can't see", "They fall"] },
      { q: "What helps Ava sleep?", options: ["Music", "*The sound of rain on the glass", "A lamp"] },
      { q: "Who helped her paint the walls?", options: ["Her mum", "*Her dad", "Her brother"] },
      { q: "What colour are the walls?", options: ["Pink", "*Light green", "Yellow"] },
      { q: "Where is the desk?", options: ["Next to the door", "*Under the low part of the ceiling", "Under the window"] },
      { q: "What is in the corner?", options: ["A bed", "*A beanbag", "A TV"] },
      { q: "What is the best thing about her room?", options: ["*It's far from everyone else", "It's big", "It has a TV"] },
      { q: "What does she do when the house is noisy?", options: ["*Goes upstairs, closes the door and puts on music", "Goes outside", "Shouts"] },
      { q: "What does her mum say about the room?", options: ["It's beautiful", "*It's always messy", "It's too small"] }
    ],
    finish: [
      "My brother wanted it too, but | I'm older, so I won!",
      "There's a window in the roof, right above my bed, and | when it rains, the sound on the glass helps me sleep.",
      "There's a desk under the low part of the ceiling, | where I do my homework",
      "When the house is noisy, I go upstairs, | close the door and put on some music.",
      "She's right, | but it's my mess!"
    ]
  },

  {
    id: "favourite-room-b1",
    title: "My Favourite Room",
    level: "B1",
    topic: "Home",
    grammar: ["There is / There are", "Prepositions", "Past Simple"],
    intro: "Ava explains how she turned a dusty attic into her favourite place.",
    text: `Hi, I'm Ava. When we moved house last year, the attic was full of dusty boxes and broken furniture. Everyone else saw a storage room, but I saw a bedroom, and after weeks of persuading, my parents finally agreed.

The room is quite narrow, and the ceiling slopes down steeply on one side, so you can only stand up straight in the middle. At first, that seemed like a problem. Then I realised it meant every corner felt cosy. I put my bed right under the skylight, which means I can watch the clouds in the morning and, on clear nights, the stars.

My dad and I painted the walls a pale green that makes the room feel calm. Under the lowest part of the ceiling, where nobody could stand anyway, there's a long, low desk he built from old floorboards we found up there. There's a beanbag by the radiator, where I spend most weekends reading, and a string of lights along the beams.

What I love most isn't how it looks, though. It's the feeling of having my own space at the top of a busy house. With two younger brothers, that's rare. When I climb the stairs and close the door, the noise fades away, and I can finally think.`,
    questions: [
      { q: "What was the attic like when they moved in?", options: ["*Full of dusty boxes and broken furniture", "Empty and clean", "Already a bedroom"] },
      { q: "What did everyone else see?", options: ["*A storage room", "A bedroom", "An office"] },
      { q: "Where can you stand up straight?", options: ["Everywhere", "*Only in the middle", "Nowhere"] },
      { q: "Why did the slope stop being a problem?", options: ["*It made every corner feel cosy", "Ava got used to it", "They changed the roof"] },
      { q: "Where is Ava's bed?", options: ["*Right under the skylight", "Next to the door", "Under the desk"] },
      { q: "What colour are the walls?", options: ["Pale blue", "*Pale green", "White"] },
      { q: "What did her dad build the desk from?", options: ["*Old floorboards they found up there", "New wood", "Boxes"] },
      { q: "Where does Ava spend most weekends reading?", options: ["In bed", "*On a beanbag by the radiator", "At her desk"] },
      { q: "What is along the beams?", options: ["Books", "*A string of lights", "Photos"] },
      { q: "What does Ava love most about the room?", options: ["*Having her own space at the top of a busy house", "The colour", "The furniture"] },
      { q: "How many younger brothers does she have?", options: ["One", "*Two", "Three"] }
    ],
    finish: [
      "Everyone else saw a storage room, but | I saw a bedroom",
      "At first, that seemed like a problem. | Then I realised it meant every corner felt cosy.",
      "My dad and I painted the walls a pale green | that makes the room feel calm.",
      "There's a beanbag by the radiator, | where I spend most weekends reading",
      "When I climb the stairs and close the door, the noise fades away, | and I can finally think."
    ]
  },

  {
    id: "favourite-room-b2",
    title: "My Favourite Room",
    level: "B2",
    topic: "Home",
    grammar: ["Relative Clauses", "Prepositions", "Past Simple", "Present Perfect"],
    intro: "Ava describes the attic room she designed and why having your own space matters.",
    text: `Hi, I'm Ava. They say you can learn a lot about someone from their room. If that's true, then my attic bedroom probably tells you more about me than I could explain myself, because almost everything in it was chosen, found or made by me.

When we moved into our current house last year, the attic was the one space nobody wanted. It was dark, dusty and stuffed with boxes left behind by the previous owners. The ceiling slopes so sharply on one side that you can only stand up properly along a narrow strip in the middle. My parents planned to use it for storage. I, on the other hand, had found my future bedroom, and I spent about a month building my case. I measured the floor, drew plans and even calculated how much paint we'd need. Eventually, I think they agreed mainly to stop me talking about it.

Clearing it out turned into a kind of treasure hunt. Among the junk, we found a pile of old floorboards, an iron bed frame and a wooden trunk with someone's initials carved on the lid. My dad, who's surprisingly good with his hands, helped me turn the floorboards into a long, low desk that fits perfectly under the lowest part of the slope, where no one could stand anyway. The bed frame, sanded and painted white, now sits directly beneath the skylight. The trunk, which still has those mysterious initials, holds my sketchbooks.

We painted the walls a soft, pale green, which makes the room feel calm even when it's messy, which, honestly, is most of the time. A string of warm lights runs along the wooden beams, and in the corner by the radiator, there's an enormous beanbag that has become the most important piece of furniture in my life. On the one wall that's tall enough, I've covered a board with photos, concert tickets and drawings.

But the thing that makes this my favourite room isn't really the furniture or the view of the stars. It's the privacy. I have two younger brothers, which means our house is rarely quiet. Having a space at the very top, where I can shut the door and hear the noise fade away, has made a real difference to me. It's where I recharge, think things through and figure out who I am.

So, if you really want to know me, don't just ask me questions. Come up to the attic and look around.`,
    questions: [
      { q: "What does Ava say her room probably tells you?", options: ["*More about her than she could explain herself", "Nothing at all", "Where she shops"] },
      { q: "What was the attic like when they moved in?", options: ["*Dark, dusty and stuffed with boxes", "Bright and empty", "Already decorated"] },
      { q: "What did her parents plan to use it for?", options: ["A guest room", "*Storage", "An office"] },
      { q: "How did Ava build her case?", options: ["*She measured the floor, drew plans and calculated the paint", "She cried", "She asked her grandparents"] },
      { q: "Why does Ava think her parents agreed?", options: ["*Mainly to stop her talking about it", "Because it was cheap", "Because her brothers didn't want it"] },
      { q: "What did clearing out the attic turn into?", options: ["A disaster", "*A kind of treasure hunt", "A party"] },
      { q: "What is carved on the lid of the trunk?", options: ["A date", "*Someone's initials", "A heart"] },
      { q: "Where does the desk fit?", options: ["*Under the lowest part of the slope", "Next to the window", "In the middle"] },
      { q: "What does the trunk hold now?", options: ["Clothes", "*Her sketchbooks", "Toys"] },
      { q: "What is the most important piece of furniture in her life?", options: ["Her bed", "*The beanbag", "The desk"] },
      { q: "What makes it her favourite room?", options: ["The view of the stars", "*The privacy", "The colour"] },
      { q: "What does Ava invite you to do at the end?", options: ["Ask her questions", "*Come up to the attic and look around", "Paint your own room"] }
    ],
    finish: [
      "If that's true, then my attic bedroom probably tells you more about me than I could explain myself, | because almost everything in it was chosen, found or made by me.",
      "The ceiling slopes so sharply on one side that | you can only stand up properly along a narrow strip in the middle.",
      "Eventually, I think they agreed | mainly to stop me talking about it.",
      "The bed frame, sanded and painted white, | now sits directly beneath the skylight.",
      "Having a space at the very top, where I can shut the door and hear the noise fade away, | has made a real difference to me.",
      "So, if you really want to know me, don't just ask me questions. | Come up to the attic and look around."
    ]
  },

  /* ============================== 35  MY FAVOURITE SINGER */
  {
    id: "favourite-singer-a1",
    title: "My Favourite Singer",
    level: "A1",
    topic: "Music",
    grammar: ["Present Simple"],
    intro: "Dan tells us about Ed Sheeran.",
    text: `Hi, I'm Dan. My favourite singer is Ed Sheeran. He's from England.

Ed has red hair, and he usually wears jeans and a T-shirt. He sings, and he plays the guitar. He writes his songs, too.

On stage, Ed is often alone. He has a guitar and a special machine called a loop pedal. With the pedal, he plays one part of a song again and again, and he sings over it. It sounds like a big band!

I listen to his songs every day on the bus to school. I can play two of his songs on my guitar. One day, I want to see him in concert.`,
    questions: [
      { q: "Who is Dan's favourite singer?", options: ["Harry Styles", "*Ed Sheeran", "Adele"] },
      { q: "Where is Ed from?", options: ["America", "*England", "Ireland"] },
      { q: "What colour is his hair?", options: ["Black", "Brown", "*Red"] },
      { q: "What does he usually wear?", options: ["*Jeans and a T-shirt", "A suit", "Sports clothes"] },
      { q: "Which instrument does he play?", options: ["The piano", "*The guitar", "The drums"] },
      { q: "Who writes his songs?", options: ["His friends", "*Ed", "His band"] },
      { q: "What is a loop pedal?", options: ["A bike", "*A special machine", "A guitar"] },
      { q: "What does it sound like?", options: ["*A big band", "A quiet song", "A radio"] },
      { q: "When does Dan listen to his songs?", options: ["At night", "*On the bus to school", "At lunch"] },
      { q: "What does Dan want to do one day?", options: ["Meet Ed", "Write a song", "*See him in concert"] }
    ],
    finish: [
      "Ed has red hair, and | he usually wears jeans and a T-shirt.",
      "He sings, and | he plays the guitar.",
      "On stage, | Ed is often alone.",
      "I listen to his songs every day | on the bus to school.",
      "One day, | I want to see him in concert."
    ]
  },

  {
    id: "favourite-singer-a2",
    title: "My Favourite Singer",
    level: "A2",
    topic: "Music",
    grammar: ["Past Simple"],
    intro: "How Ed Sheeran went from small cafés to huge stadiums.",
    text: `Hi, I'm Dan. My favourite singer is Ed Sheeran, and I like him for his music and for his story.

Ed grew up in a small town in the east of England. He started playing the guitar when he was a child, and he wrote his first songs as a young teenager. When he was a boy, he had a stammer, so speaking was sometimes difficult. He practised by rapping along to fast songs, and it helped him a lot.

At seventeen, Ed moved to London. He didn't have much money, and sometimes he slept on friends' sofas. He played in small cafés and pubs almost every night, often for very few people.

Then a song he put online became popular, and everything changed. Now he plays in huge stadiums, alone on stage with his guitar and a loop pedal.

His story shows that if you work hard and don't give up, your dreams can come true.`,
    questions: [
      { q: "Why does Dan like Ed Sheeran?", options: ["Only for his music", "*For his music and his story", "For his clothes"] },
      { q: "Where did Ed grow up?", options: ["In London", "*In a small town in the east of England", "In Scotland"] },
      { q: "When did he write his first songs?", options: ["*As a young teenager", "When he was thirty", "At university"] },
      { q: "What problem did he have as a boy?", options: ["He couldn't hear well", "*He had a stammer", "He was very shy"] },
      { q: "How did he practise?", options: ["*By rapping along to fast songs", "By reading books", "By singing in a choir"] },
      { q: "How old was Ed when he moved to London?", options: ["Fifteen", "*Seventeen", "Twenty"] },
      { q: "Where did he sometimes sleep?", options: ["In hotels", "*On friends' sofas", "In his car"] },
      { q: "Where did he play almost every night?", options: ["In stadiums", "*In small cafés and pubs", "On TV"] },
      { q: "What changed everything?", options: ["*A song he put online became popular", "He won a competition", "He met a famous singer"] },
      { q: "What does his story show?", options: ["Money is important", "*If you work hard and don't give up, your dreams can come true", "London is expensive"] }
    ],
    finish: [
      "He started playing the guitar when he was a child, and | he wrote his first songs as a young teenager.",
      "He practised by rapping along to fast songs, and | it helped him a lot.",
      "He didn't have much money, and | sometimes he slept on friends' sofas.",
      "Then a song he put online became popular, and | everything changed.",
      "His story shows that if you work hard and don't give up, | your dreams can come true."
    ]
  },

  {
    id: "favourite-singer-b1",
    title: "My Favourite Singer",
    level: "B1",
    topic: "Music",
    grammar: ["Past Simple"],
    intro: "Dan explains why Ed Sheeran's success wasn't luck.",
    text: `Hi, I'm Dan. My favourite singer is Ed Sheeran. Some people say he's just an ordinary guy with a guitar who got lucky, but I think his story proves the opposite.

Ed grew up in Suffolk, a quiet part of eastern England. As a child, he had a stammer, which made speaking in front of others really hard. He's said that rapping along to a famous album, word for word, helped him control it. Meanwhile, he was teaching himself guitar and writing songs constantly.

As a teenager, he moved to London with a backpack and a guitar. For years, he played hundreds of tiny gigs, sometimes several in one night, and often slept on friends' sofas. He recorded his own music and sold it at concerts. It was hard work, not luck, that built his first fans.

What makes him special on stage is the loop pedal. He records a beat, a guitar part and some backing vocals live, layers them on top of each other and then sings over them, so one person sounds like a whole band.

I play guitar too, and when practice feels pointless, I remember how many empty cafés Ed played in before anyone knew his name.`,
    questions: [
      { q: "What do some people say about Ed Sheeran?", options: ["*He's an ordinary guy who got lucky", "He can't sing", "He's too famous"] },
      { q: "Where did Ed grow up?", options: ["*In Suffolk", "In London", "In Ireland"] },
      { q: "What made speaking in front of others hard?", options: ["*A stammer", "A cold", "His accent"] },
      { q: "What helped him control it?", options: ["Singing lessons", "*Rapping along to a famous album", "Speaking slowly"] },
      { q: "How did he learn guitar?", options: ["At music school", "*He taught himself", "From his dad"] },
      { q: "What did he bring to London?", options: ["*A backpack and a guitar", "A car", "Lots of money"] },
      { q: "How many gigs did he play?", options: ["A few", "*Hundreds", "None"] },
      { q: "What did he sell at concerts?", options: ["T-shirts", "*His own music", "Tickets"] },
      { q: "What built his first fans, according to Dan?", options: ["Luck", "*Hard work", "TV shows"] },
      { q: "What does Ed record live with the loop pedal?", options: ["*A beat, a guitar part and backing vocals", "Only his voice", "The audience"] },
      { q: "What does he sound like with the pedal?", options: ["A radio", "*A whole band", "A choir"] },
      { q: "What does Dan remember when practice feels pointless?", options: ["*How many empty cafés Ed played in", "Ed's best song", "His teacher's advice"] }
    ],
    finish: [
      "Some people say he's just an ordinary guy with a guitar who got lucky, but | I think his story proves the opposite.",
      "As a child, he had a stammer, | which made speaking in front of others really hard.",
      "For years, he played hundreds of tiny gigs, | sometimes several in one night",
      "It was hard work, not luck, | that built his first fans.",
      "I play guitar too, and when practice feels pointless, | I remember how many empty cafés Ed played in before anyone knew his name."
    ]
  },

  {
    id: "favourite-singer-b2",
    title: "My Favourite Singer",
    level: "B2",
    topic: "Music",
    grammar: ["Past Simple", "Relative Clauses"],
    intro: "Dan on Ed Sheeran's long road to success and what it teaches young musicians.",
    text: `Hi, I'm Dan. My favourite singer is Ed Sheeran, and I know that's not the coolest answer. He's hugely popular, and people sometimes dismiss him as too ordinary or too commercial. But when you look closely at how he got where he is, it's one of the most impressive stories in modern music.

Ed grew up in Suffolk, in a creative family. As a child, he had a noticeable stammer, and speaking in class was a real struggle. He's explained that what helped most was learning a very fast rap album by heart and rapping along to it, which forced him to control his speech. It's a small detail, but I find it inspiring: he didn't avoid the thing he found hardest; he practised it until it became a strength.

By his early teens, he was teaching himself guitar and writing songs obsessively. Later, when he moved to London, he had very little money and no record deal. Instead of waiting to be discovered, he played an extraordinary number of gigs, in pubs, cafés and tiny clubs, sometimes several in a single night. He slept on friends' sofas, burned his own CDs and sold them after shows. He also posted videos online and built a loyal audience long before any big label noticed him.

His live shows are another reason I admire him. Most stadium artists perform with a full band, dancers and huge screens. Ed often walks on alone with a guitar and a loop pedal. He records short sections live, such as a beat tapped on the guitar, a rhythm part and harmonies, and layers them in real time until one person sounds like an entire group. If he makes a mistake, everyone hears it, which takes real confidence.

Of course, not every critic loves his music, and that's fine. Taste is personal. What I take from his career is something more practical. Talent matters, but so do discipline, persistence and the willingness to perform to three people in an empty café before you ever perform to eighty thousand.

I've been learning guitar for three years, and whenever I feel like giving up, I think about all those half-empty rooms he played in, and I pick up my guitar again.`,
    questions: [
      { q: "Why does Dan say Ed isn't \"the coolest answer\"?", options: ["*He's hugely popular and sometimes dismissed as ordinary", "He's too old", "He doesn't play guitar"] },
      { q: "What kind of family did Ed grow up in?", options: ["A sporty family", "*A creative family", "A very rich family"] },
      { q: "What was a real struggle for him as a child?", options: ["Maths", "*Speaking in class", "Making friends"] },
      { q: "What helped him most with his stammer?", options: ["*Learning a fast rap album by heart and rapping along", "Taking singing lessons", "Staying quiet"] },
      { q: "What does Dan find inspiring about this?", options: ["*He practised the thing he found hardest until it became a strength", "He became a rapper", "He changed schools"] },
      { q: "What did Ed do instead of waiting to be discovered?", options: ["Went to music college", "*Played an extraordinary number of gigs", "Entered TV talent shows"] },
      { q: "How did he sell his music at first?", options: ["In shops", "*He burned his own CDs and sold them after shows", "Online only"] },
      { q: "When did he build a loyal audience?", options: ["*Long before any big label noticed him", "After his first stadium concert", "After winning an award"] },
      { q: "How are Ed's live shows different from most stadium artists'?", options: ["*He often performs alone with a guitar and a loop pedal", "He uses lots of dancers", "He doesn't sing live"] },
      { q: "Why does performing this way take real confidence?", options: ["The stage is very big", "*If he makes a mistake, everyone hears it", "He doesn't practise"] },
      { q: "What does Dan take from Ed's career?", options: ["Talent is all you need", "*Discipline and persistence matter too", "Fame is easy"] },
      { q: "What does Dan do when he feels like giving up?", options: ["*He thinks of the half-empty rooms Ed played in and picks up his guitar", "He listens to a different singer", "He stops for a month"] }
    ],
    finish: [
      "He's hugely popular, and | people sometimes dismiss him as too ordinary or too commercial.",
      "he didn't avoid the thing he found hardest; | he practised it until it became a strength.",
      "Instead of waiting to be discovered, | he played an extraordinary number of gigs",
      "He also posted videos online and | built a loyal audience long before any big label noticed him.",
      "If he makes a mistake, | everyone hears it, which takes real confidence.",
      "Talent matters, | but so do discipline, persistence and the willingness to perform to three people in an empty café before you ever perform to eighty thousand."
    ]
  },

  /* ============================== 36  MY FAVOURITE SPORT */
  {
    id: "favourite-sport-a1",
    title: "My Favourite Sport",
    level: "A1",
    topic: "Sport",
    grammar: ["Present Simple"],
    intro: "Ruby tells us about parkour.",
    text: `Hi, I'm Ruby. My favourite sport is parkour. Do you know it?

In parkour, you run, jump and climb in the city. You jump over walls and run up stairs. You don't need a ball or a team. You only need good shoes.

I go to a parkour class every Tuesday and Thursday. It's in a big gym. We have soft mats, so it's safe. My teacher is called Sam. He is very strong, and he can jump really far.

Parkour is hard, but it's fun. I feel strong and free. My mum is a bit scared, but I always wear the right clothes and I'm careful.`,
    questions: [
      { q: "What is Ruby's favourite sport?", options: ["Football", "*Parkour", "Swimming"] },
      { q: "Where do people do parkour?", options: ["In the sea", "*In the city", "In the mountains"] },
      { q: "What do you do in parkour?", options: ["*Run, jump and climb", "Kick a ball", "Ride a bike"] },
      { q: "What do you need?", options: ["A ball", "A team", "*Good shoes"] },
      { q: "When is Ruby's class?", options: ["*On Tuesday and Thursday", "On Saturday", "Every day"] },
      { q: "Where is the class?", options: ["In a park", "*In a big gym", "At school"] },
      { q: "Why is it safe?", options: ["*They have soft mats", "It's slow", "There's no jumping"] },
      { q: "What is her teacher called?", options: ["Tom", "*Sam", "Max"] },
      { q: "How does Ruby feel?", options: ["Tired and sad", "*Strong and free", "Scared"] },
      { q: "Who is a bit scared?", options: ["Ruby", "*Her mum", "Her teacher"] }
    ],
    finish: [
      "You jump over walls | and run up stairs.",
      "You don't need a ball or a team. | You only need good shoes.",
      "We have soft mats, | so it's safe.",
      "He is very strong, and | he can jump really far.",
      "Parkour is hard, | but it's fun."
    ]
  },

  {
    id: "favourite-sport-a2",
    title: "My Favourite Sport",
    level: "A2",
    topic: "Sport",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Ruby explains what parkour is and how she started.",
    text: `Hi, I'm Ruby. Two years ago, I saw a video of people jumping between buildings, and I thought, "I want to do that!" That's how I discovered parkour.

Parkour started in France, in the suburbs of Paris. The idea is to move from one place to another as quickly and smoothly as possible, using only your body. People who do parkour are called traceurs. You jump over walls, climb up rails and land softly, like a cat.

It looks dangerous in videos, but beginners don't start on roofs! In my class, we practise on low walls and soft mats first. We learn how to land properly and how to roll, so we don't hurt our knees.

What I love is that it isn't a competition. Nobody wins or loses. You just try to do a little better than last time. And when I walk around town now, I see the city differently. A wall isn't just a wall. It's a challenge.`,
    questions: [
      { q: "How did Ruby discover parkour?", options: ["*She saw a video", "Her friend told her", "At school"] },
      { q: "Where did parkour start?", options: ["In London", "*In France", "In the USA"] },
      { q: "What is the idea of parkour?", options: ["*To move as quickly and smoothly as possible", "To win races", "To climb mountains"] },
      { q: "What are people who do parkour called?", options: ["Runners", "*Traceurs", "Climbers"] },
      { q: "How do traceurs land?", options: ["*Softly, like a cat", "On their hands", "On a mat only"] },
      { q: "Where do beginners practise in Ruby's class?", options: ["On roofs", "*On low walls and soft mats", "In the street"] },
      { q: "What do they learn?", options: ["*How to land properly and how to roll", "How to fly", "How to swim"] },
      { q: "What does Ruby love about parkour?", options: ["*It isn't a competition", "She wins prizes", "It's easy"] },
      { q: "What do you try to do?", options: ["Beat other people", "*Do a little better than last time", "Be the fastest"] },
      { q: "How does Ruby see a wall now?", options: ["As something boring", "*As a challenge", "As a danger"] }
    ],
    finish: [
      "Two years ago, I saw a video | of people jumping between buildings",
      "The idea is to move from one place to another | as quickly and smoothly as possible, using only your body.",
      "It looks dangerous in videos, but | beginners don't start on roofs!",
      "We learn how to land properly and how to roll, | so we don't hurt our knees.",
      "Nobody | wins or loses."
    ]
  },

  {
    id: "favourite-sport-b1",
    title: "My Favourite Sport",
    level: "B1",
    topic: "Sport",
    grammar: ["Present Simple"],
    intro: "Ruby on the history, the moves and the mindset of parkour.",
    text: `Hi, I'm Ruby. Whenever I tell people my favourite sport is parkour, they look at me as if I'm crazy. They imagine people leaping across rooftops, and to be fair, that's what you see online. But the reality is very different.

Parkour began in the late nineteen eighties in the suburbs of Paris, where a group of teenagers started using walls, railings and stairs as an obstacle course. The aim is simple: get from A to B in the most efficient way, using nothing but your body. There's no ball, no equipment and no expensive membership. You just need trainers and somewhere to move.

I've been training for two years. In my class, we spend most of the time on basics: landing quietly, rolling to protect our joints, and precision jumps, where you land exactly on a narrow spot. We always start low and only go higher when the movement is perfect.

The thing I love most is the mindset. There are no winners or losers, so you only compete with yourself. Every time you manage something that scared you last week, you feel amazing.

Parkour has also made me fitter and more confident. And honestly, I'll never walk past a wall in the same way again.`,
    questions: [
      { q: "How do people react when Ruby talks about parkour?", options: ["*They look at her as if she's crazy", "They want to try it", "They aren't interested"] },
      { q: "When did parkour begin?", options: ["*In the late nineteen eighties", "In the nineteen fifties", "Ten years ago"] },
      { q: "Who started it?", options: ["*A group of teenagers in the suburbs of Paris", "Olympic athletes", "Soldiers"] },
      { q: "What is the aim of parkour?", options: ["*To get from A to B in the most efficient way", "To jump as high as possible", "To do tricks for videos"] },
      { q: "What do you need?", options: ["Expensive equipment", "*Just trainers and somewhere to move", "A team"] },
      { q: "What do they spend most of the time on in class?", options: ["Climbing roofs", "*Basics", "Running races"] },
      { q: "Why do they roll?", options: ["It looks cool", "*To protect their joints", "To go faster"] },
      { q: "What is a precision jump?", options: ["A very high jump", "*A jump where you land exactly on a narrow spot", "A jump with a flip"] },
      { q: "When do they go higher?", options: ["*When the movement is perfect", "On their first day", "Never"] },
      { q: "Who do you compete with in parkour?", options: ["Your teammates", "*Yourself", "Other clubs"] },
      { q: "How do you feel when you manage something that scared you?", options: ["Tired", "*Amazing", "Worried"] },
      { q: "What else has parkour given Ruby?", options: ["*Fitness and confidence", "New friends only", "Money"] }
    ],
    finish: [
      "They imagine people leaping across rooftops, and | to be fair, that's what you see online.",
      "There's no ball, no equipment | and no expensive membership.",
      "We always start low and | only go higher when the movement is perfect.",
      "There are no winners or losers, | so you only compete with yourself.",
      "And honestly, I'll never walk past a wall | in the same way again."
    ]
  },

  {
    id: "favourite-sport-b2",
    title: "My Favourite Sport",
    level: "B2",
    topic: "Sport",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Ruby argues that parkour is less about danger and more about discipline.",
    text: `Hi, I'm Ruby, and my sport is parkour. If you've only seen it in action films or viral clips, you probably think it's about teenagers risking their lives on rooftops for likes. I'd like to change your mind.

Parkour grew out of the suburbs south of Paris in the late nineteen eighties. A small group of young people, inspired partly by military obstacle training, began treating their concrete neighbourhood as a giant training ground. Their philosophy was efficiency: getting past any obstacle as smoothly as possible, using nothing but your own body. Over time, a more acrobatic style called freerunning developed, with flips and spins added for creativity, but many traceurs, as practitioners are called, still see the original focus on efficiency as the heart of the discipline.

What surprises people most is how slow and careful real training is. I've been practising for two years, and I'd estimate that ninety percent of it happens less than a metre off the ground. We drill landings until they're silent, because a quiet landing means your legs are absorbing the impact rather than your joints. We practise rolls on grass, balance on low rails, and precision jumps onto lines painted on the floor. Only when a movement is completely reliable at a low height do we even consider trying it higher. Coaches call this "progressive training", and it's the reason serious traceurs get injured surprisingly rarely.

There's also a strong ethical side. Good traceurs respect public spaces, never damage property and leave if someone asks them to. The community has a saying: "Be strong to be useful." The idea is that you train not to show off, but so that you're capable of helping others.

For me personally, parkour has been about fear. At first, I froze in front of jumps that were easily within my ability. Gradually, I learned to recognise the difference between real danger and nerves, and to break a frightening challenge into small, manageable steps. That skill has helped me far beyond training, in exams and even in public speaking.

So, next time you see someone vaulting a wall in the park, don't assume they're being reckless. They've probably spent months preparing for that one smooth movement.`,
    questions: [
      { q: "What does Ruby think most people believe about parkour?", options: ["*It's about risking your life on rooftops for likes", "It's a team sport", "It's only for adults"] },
      { q: "Where did parkour grow out of?", options: ["*The suburbs south of Paris", "The centre of London", "American cities"] },
      { q: "What partly inspired the first group?", options: ["Ballet", "*Military obstacle training", "Video games"] },
      { q: "What was their philosophy?", options: ["Showing off", "*Efficiency", "Speed at any cost"] },
      { q: "How is freerunning different?", options: ["*It adds flips and spins for creativity", "It's done indoors only", "It doesn't use walls"] },
      { q: "How much of Ruby's training happens less than a metre off the ground?", options: ["About half", "*About ninety percent", "Very little"] },
      { q: "Why do they practise silent landings?", options: ["*Their legs absorb the impact rather than their joints", "To avoid waking neighbours", "Because coaches like silence"] },
      { q: "When do they try a movement higher?", options: ["After one attempt", "*Only when it's completely reliable at a low height", "Never"] },
      { q: "Why do serious traceurs get injured surprisingly rarely?", options: ["They wear helmets", "*Because of progressive training", "They only train indoors"] },
      { q: "What do good traceurs do if someone asks them to leave?", options: ["Argue", "Ignore them", "*Leave"] },
      { q: "What does \"Be strong to be useful\" mean?", options: ["*You train so you can help others", "You must be the strongest", "You should win competitions"] },
      { q: "How has parkour helped Ruby beyond training?", options: ["It got her a job", "*It helped in exams and public speaking", "It made her famous"] }
    ],
    finish: [
      "If you've only seen it in action films or viral clips, | you probably think it's about teenagers risking their lives on rooftops for likes.",
      "Their philosophy was efficiency: | getting past any obstacle as smoothly as possible, using nothing but your own body.",
      "We drill landings until they're silent, because | a quiet landing means your legs are absorbing the impact rather than your joints.",
      "Good traceurs respect public spaces, | never damage property and leave if someone asks them to.",
      "The idea is that you train not to show off, but | so that you're capable of helping others.",
      "They've probably spent months preparing | for that one smooth movement."
    ]
  },

  /* ============================== 37  MY FAVOURITE THING */
  {
    id: "favourite-thing-a1",
    title: "My Favourite Thing",
    level: "A1",
    topic: "Things I love",
    grammar: ["Present Simple"],
    intro: "Mia's favourite thing is very old.",
    text: `Hi, I'm Mia. My favourite thing is an old camera. It was my grandad's camera, and now it's mine.

The camera is black and silver. It's heavy, and it's older than my mum! It doesn't have a screen. I can't see my photos at once.

I take photos of my friends, my cat and the sky. Then my grandad and I take the film to a shop. After a week, I get my photos.

I love my camera because it's special. Every photo is a surprise.

What is your favourite thing?`,
    questions: [
      { q: "What is Mia's favourite thing?", options: ["A phone", "*An old camera", "A watch"] },
      { q: "Whose camera was it?", options: ["*Her grandad's", "Her mum's", "Her teacher's"] },
      { q: "What colour is the camera?", options: ["Red and white", "*Black and silver", "Blue"] },
      { q: "What is the camera like?", options: ["Light and new", "*Heavy and old", "Small and pink"] },
      { q: "Does the camera have a screen?", options: ["Yes, it does", "*No, it doesn't", "It has two screens"] },
      { q: "What does Mia take photos of?", options: ["*Her friends, her cat and the sky", "Cars and buses", "Food"] },
      { q: "Where do they take the film?", options: ["*To a shop", "To school", "To the post office"] },
      { q: "When does Mia get her photos?", options: ["The same day", "*After a week", "After a month"] },
      { q: "Why does she love the camera?", options: ["It's expensive", "*It's special", "It's new"] },
      { q: "What is every photo?", options: ["*A surprise", "Perfect", "Black and white"] }
    ],
    finish: [
      "It was my grandad's camera, | and now it's mine.",
      "The camera is | black and silver.",
      "It doesn't have | a screen.",
      "Then my grandad and I | take the film to a shop.",
      "Every photo | is a surprise."
    ]
  },

  {
    id: "favourite-thing-a2",
    title: "My Favourite Thing",
    level: "A2",
    topic: "Things I love",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Why Mia prefers an old film camera to her phone.",
    text: `Hi, I'm Mia. Most of my friends say their favourite thing is their phone. Mine is my grandad's old film camera.

It's black and silver, it's heavy, and it's about fifty years old. It doesn't have a screen, so I never know if my photos are good until they come back from the shop. Each film has only thirty-six photos, so I think carefully before I press the button.

Usually, I take pictures of ordinary things, like my cat sleeping in the sun, my friends laughing at the bus stop, or the sky before a storm. My grandad always comes with me to collect the photos, and we look at them together over a cup of hot chocolate.

I love this camera because it makes me slow down. With my phone, I take a hundred photos and look at none of them. With the camera, every photo matters.`,
    questions: [
      { q: "What do most of Mia's friends say?", options: ["*Their favourite thing is their phone", "They don't like cameras", "They want a camera"] },
      { q: "How old is the camera?", options: ["About ten years old", "*About fifty years old", "About a hundred years old"] },
      { q: "Why doesn't Mia know if her photos are good?", options: ["*The camera doesn't have a screen", "She doesn't look at them", "Her grandad keeps them"] },
      { q: "How many photos does each film have?", options: ["Twelve", "*Thirty-six", "A hundred"] },
      { q: "What does Mia do before she presses the button?", options: ["*She thinks carefully", "She asks her grandad", "She checks the screen"] },
      { q: "What does she usually take pictures of?", options: ["Famous places", "*Ordinary things", "Only her family"] },
      { q: "What is her cat doing in the photos?", options: ["Eating", "*Sleeping in the sun", "Playing"] },
      { q: "Who goes with her to collect the photos?", options: ["Her mum", "*Her grandad", "Her friends"] },
      { q: "What do they drink?", options: ["Tea", "*Hot chocolate", "Lemonade"] },
      { q: "Why does Mia love the camera?", options: ["It's expensive", "*It makes her slow down", "It takes perfect photos"] }
    ],
    finish: [
      "Most of my friends say | their favourite thing is their phone.",
      "It doesn't have a screen, so | I never know if my photos are good until they come back from the shop.",
      "Each film has only thirty-six photos, so | I think carefully before I press the button.",
      "My grandad always comes with me | to collect the photos",
      "With the camera, | every photo matters."
    ]
  },

  {
    id: "favourite-thing-b1",
    title: "My Favourite Thing",
    level: "B1",
    topic: "Things I love",
    grammar: ["Present Simple", "Past Simple", "Conditionals"],
    intro: "Mia's grandad's camera taught her how to look.",
    text: `Hi, I'm Mia. If you asked my classmates about their favourite possession, most of them would hold up their phones. Mine is a heavy, slightly scratched film camera that belonged to my grandad.

He bought it about fifty years ago and used it to photograph everything from family holidays to my mum's first steps. When he gave it to me last year, he told me that a camera doesn't just record what you see. It teaches you how to look.

At first, I found it frustrating. There's no screen, each film has only thirty-six shots, and developing the photos costs money. But those limits are exactly what I've come to love. I wait for the light to be right, I think about what's in the frame, and then I take one picture instead of twenty.

Some of my favourite pictures are actually mistakes. Once, I forgot to wind the film on, so two photos were taken on top of each other: my cat and a tree in the park. It looks like a cat made of leaves. Grandad says that the best photos sometimes happen when you lose control.

The best moment is collecting the prints. Grandad and I spread them across the kitchen table, and he tells me what he would have done differently.

My phone holds thousands of photos I never look at. The camera holds a few that I'll keep forever.`,
    questions: [
      { q: "What would most of Mia's classmates show as their favourite possession?", options: ["*Their phones", "Their bikes", "Their books"] },
      { q: "Who did the camera belong to?", options: ["*Mia's grandad", "Mia's mum", "A neighbour"] },
      { q: "What did grandad photograph with it?", options: ["Only landscapes", "*Everything from family holidays to her mum's first steps", "Only animals"] },
      { q: "When did he give Mia the camera?", options: ["*Last year", "Five years ago", "Last week"] },
      { q: "What did grandad say a camera teaches you?", options: ["How to be patient", "*How to look", "How to save money"] },
      { q: "How did Mia feel about the camera at first?", options: ["*Frustrated", "Excited", "Bored"] },
      { q: "What costs money?", options: ["The camera", "*Developing the photos", "The lessons"] },
      { q: "What does Mia do now before she takes a picture?", options: ["*She waits for the right light and thinks about the frame", "She takes twenty pictures", "She asks for help"] },
      { q: "Where do Mia and grandad look at the prints?", options: ["*On the kitchen table", "In the shop", "On her phone"] },
      { q: "What does Mia say about the camera's photos?", options: ["They're better than phone photos", "*She'll keep them forever", "She'll put them online"] },
      { q: "What happened when Mia forgot to wind the film on?", options: ["*Two photos were taken on top of each other", "The camera broke", "The film was lost"] },
      { q: "What does Grandad say about the best photos?", options: ["*They sometimes happen when you lose control", "They need an expensive camera", "They're always planned"] }
    ],
    finish: [
      "Mine is a heavy, slightly scratched film camera | that belonged to my grandad.",
      "At first, | I found it frustrating.",
      "But those limits are | exactly what I've come to love.",
      "The best moment is | collecting the prints.",
      "My phone holds thousands of photos | I never look at."
    ]
  },

  {
    id: "favourite-thing-b2",
    title: "My Favourite Thing",
    level: "B2",
    topic: "Things I love",
    grammar: ["Past Simple", "Present Perfect", "Modal Verbs", "Conditionals"],
    intro: "Mia explains how her grandad's old film camera taught her to see the world differently.",
    text: `Hi, I'm Mia. If you asked my classmates to name their most precious possession, I'm fairly sure most of them would hold up their phones. Mine is a heavy, slightly battered film camera with a scratched leather strap. It belonged to my grandad, and I wouldn't swap it for the newest phone on the market.

Grandad bought the camera about fifty years ago, when he was a young man, saving up for months from his wages at a printing factory. For decades, it went everywhere with him. It recorded his wedding, countless family holidays by the sea, my mum's first wobbly steps and, much later, my own first birthday. Last year, when his eyesight started to deteriorate, he decided to pass it on to me. As he put it into my hands, he said something I've thought about ever since: "A camera doesn't just record what you see. It teaches you how to look."

To be honest, my first few weeks with it were incredibly frustrating. There's no screen, so you can't check a picture after you've taken it. You have to set the focus and the exposure yourself, which means thinking about how much light is reaching the film. Each roll of film holds only thirty-six exposures, and getting it developed isn't cheap. My first roll came back mostly blurry, dark or accidentally featuring my own thumb.

Gradually, though, I began to appreciate those limits. Because every shot costs money and you can't delete anything, you become much more deliberate. Before pressing the shutter, I now notice things I would once have ignored: the direction of the light, the shapes of shadows, what's at the edge of the frame. I'll often wait several minutes for someone to walk into exactly the right spot. With my phone, I'd take twenty photos without thinking. With the camera, I take one, and I care about it.

Some of my favourite images are actually happy accidents. Once, I forgot to wind the film on, and two pictures were exposed on top of each other: my cat curled up on the windowsill and a tree in the park. The result looks like a cat made of leaves. Grandad laughed and said that some of the best photographs happen when you lose a bit of control.

The best part of the whole process is collecting the prints from a small shop in town. Grandad and I spread them across the kitchen table, and he examines each one through a magnifying glass. He tells me what works, what he would have done differently, and stories about the places in his own old photos.

My phone contains thousands of images I've never looked at a second time. This camera has given me a few dozen that I'll treasure forever, along with hours of conversations with my grandad that I'll treasure even more.`,
    questions: [
      { q: "What would most of Mia's classmates name as their most precious possession?", options: ["*Their phones", "Their bikes", "Their books"] },
      { q: "How did Grandad pay for the camera?", options: ["*He saved up for months from his wages", "His parents bought it", "He won it"] },
      { q: "Why did Grandad pass the camera on?", options: ["*His eyesight started to deteriorate", "He bought a new one", "He didn't like it any more"] },
      { q: "What did Grandad say a camera teaches you?", options: ["*How to look", "How to be patient", "How to save money"] },
      { q: "Why can't Mia check a picture after taking it?", options: ["*There's no screen", "The camera is broken", "She doesn't have time"] },
      { q: "What does setting the exposure mean thinking about?", options: ["*How much light is reaching the film", "How far away something is", "How many photos are left"] },
      { q: "What was wrong with Mia's first roll?", options: ["*It came back mostly blurry, dark or with her thumb", "It was lost", "It was perfect"] },
      { q: "Why does Mia become more deliberate with the camera?", options: ["*Every shot costs money and she can't delete anything", "Grandad watches her", "The camera is heavy"] },
      { q: "How many photos does Mia take with the camera, compared to her phone?", options: ["*One instead of twenty", "The same number", "More than with her phone"] },
      { q: "What happened when Mia forgot to wind the film on?", options: ["*Two pictures were exposed on top of each other", "The film broke", "Nothing"] },
      { q: "How does Grandad examine the prints?", options: ["*Through a magnifying glass", "On a computer", "With his glasses off"] },
      { q: "What will Mia treasure even more than the photos?", options: ["*The conversations with her grandad", "The camera itself", "Her phone"] }
    ],
    finish: [
      "Mine is a heavy, slightly battered film camera | with a scratched leather strap.",
      "\"A camera doesn't just record what you see. | It teaches you how to look.\"",
      "My first roll came back mostly blurry, dark | or accidentally featuring my own thumb.",
      "With my phone, I'd take twenty photos without thinking. | With the camera, I take one, and I care about it.",
      "Grandad laughed and said that some of the best photographs happen | when you lose a bit of control.",
      "This camera has given me a few dozen that I'll treasure forever, | along with hours of conversations with my grandad that I'll treasure even more."
    ]
  },

  /* ============================== 38  MY FIRST DATE */
  {
    id: "first-date-a1",
    title: "My First Date",
    level: "A1",
    topic: "Friends",
    grammar: ["Past Simple"],
    intro: "Leon's first date goes wrong, but it ends well.",
    text: `Hi, I'm Leon. I'm fifteen. Last month, I had my first date. Her name is Mia, and she's in my English class.

We went to the cinema. I was very nervous. I bought popcorn and two big drinks.

Then I tripped on the stairs. The popcorn flew everywhere! It was in my hair and on Mia's shoes. Everybody looked at me. My face was red.

But Mia laughed, and then I laughed too. She helped me, and we sat down.

After the film, we went for pizza and talked for two hours. Now we're good friends, and we laugh about the popcorn every day!`,
    questions: [
      { q: "How old is Leon?", options: ["Thirteen", "*Fifteen", "Seventeen"] },
      { q: "When was his first date?", options: ["Last year", "*Last month", "Last week"] },
      { q: "Where is Mia from?", options: ["His football team", "*His English class", "His street"] },
      { q: "Where did they go?", options: ["To a party", "*To the cinema", "To the park"] },
      { q: "How did Leon feel?", options: ["Happy", "*Nervous", "Bored"] },
      { q: "What did he buy?", options: ["*Popcorn and two big drinks", "Sweets", "Ice cream"] },
      { q: "What happened on the stairs?", options: ["*He tripped", "He lost his phone", "He met a friend"] },
      { q: "Where was the popcorn?", options: ["*In his hair and on Mia's shoes", "In the bag", "On the screen"] },
      { q: "What did Mia do?", options: ["She went home", "*She laughed", "She was angry"] },
      { q: "Where did they go after the film?", options: ["Home", "*For pizza", "To the park"] }
    ],
    finish: [
      "I was very | nervous.",
      "Then I tripped on the stairs. | The popcorn flew everywhere!",
      "Everybody looked at me. | My face was red.",
      "But Mia laughed, and | then I laughed too.",
      "After the film, we went for pizza and | talked for two hours."
    ]
  },

  {
    id: "first-date-a2",
    title: "My First Date",
    level: "A2",
    topic: "Friends",
    grammar: ["Past Simple", "Past Continuous"],
    intro: "A cinema trip, a flying bucket of popcorn and a happy ending.",
    text: `Hi, I'm Leon. I want to tell you about my first date. It was really embarrassing, but it has a happy end.

For weeks, I wanted to ask Mia from my English class to the cinema. Every time I saw her, I said something stupid, like "Nice weather!" when it was raining. Finally, my best friend said, "Just send her a message!" So I did, and she said yes.

On Saturday, I arrived thirty minutes early because I was so nervous. I bought the biggest popcorn and two drinks. We were walking up the stairs to our seats when I tripped. The popcorn went everywhere, and one of the drinks landed on Mia's new white trainers. Everybody in the cinema turned around.

I wanted to disappear. But then Mia started laughing so much that she couldn't stop. She said, "Well, this is a date I'll never forget!"

After the film, we walked to a café and talked about everything. Now we see each other most weekends, and she still calls me "Popcorn".`,
    questions: [
      { q: "What does Leon say about his first date?", options: ["*It was embarrassing, but it has a happy end", "It was boring", "It was perfect"] },
      { q: "What did Leon say when it was raining?", options: ["*Nice weather!", "Let's go out!", "I like rain!"] },
      { q: "Who told him to send a message?", options: ["His mum", "*His best friend", "His teacher"] },
      { q: "When was the date?", options: ["On Friday", "*On Saturday", "On Sunday"] },
      { q: "Why did he arrive early?", options: ["*He was nervous", "His bus was early", "He wanted good seats"] },
      { q: "What happened on the stairs?", options: ["*He tripped", "He dropped his phone", "He met his teacher"] },
      { q: "Where did one drink land?", options: ["On the screen", "*On Mia's new white trainers", "On Leon's jacket"] },
      { q: "What did everybody in the cinema do?", options: ["Laughed", "*Turned around", "Left"] },
      { q: "What did Mia do?", options: ["*She started laughing", "She went home", "She cried"] },
      { q: "What did Mia say?", options: ["*Well, this is a date I'll never forget!", "Let's go home!", "Be careful!"] },
      { q: "Where did they go after the film?", options: ["*To a café", "To a party", "Home"] },
      { q: "What does Mia call Leon now?", options: ["Leo", "*Popcorn", "Clumsy"] }
    ],
    finish: [
      "Every time I saw her, | I said something stupid",
      "On Saturday, I arrived thirty minutes early | because I was so nervous.",
      "We were walking up the stairs to our seats | when I tripped.",
      "But then Mia started laughing so much | that she couldn't stop.",
      "Now we see each other most weekends, | and she still calls me \"Popcorn\"."
    ]
  },

  {
    id: "first-date-b1",
    title: "My First Date",
    level: "B1",
    topic: "Friends",
    grammar: ["Past Simple", "Past Continuous", "Past Perfect"],
    intro: "Leon on the most embarrassing evening of his life, and why he's glad it happened.",
    text: `Hi, I'm Leon. People say first dates are always awkward, but mine was on a completely different level. Luckily, it has a happy ending.

I'd liked Mia from my English class for most of the year, but whenever I tried to talk to her, my brain stopped working. Once I told her I liked her pencil case. That was the whole conversation. Eventually, my best friend got tired of hearing about it and practically forced me to send her a message. To my amazement, she agreed to go to the cinema.

I was so nervous that I arrived half an hour early and spent the time practising things to say. I bought the largest popcorn they had and two drinks, thinking it would look generous. While we were climbing the dark stairs to our seats, I missed a step. The popcorn exploded into the air, and one of the drinks landed directly on Mia's brand-new white trainers. A whole row of people turned around to stare.

I genuinely wanted the floor to swallow me. But instead of being angry, Mia laughed so hard she had to sit down on the steps. Somehow, that broke the tension completely. After the film, we went for hot chocolate and talked for hours, without any of my practised lines.

We've been together for three months now. She still calls me "Popcorn", and honestly, I don't mind.`,
    questions: [
      { q: "What was Leon's first date like?", options: ["Normal", "*Awkward on a completely different level", "Boring"] },
      { q: "What happened whenever Leon tried to talk to Mia?", options: ["*His brain stopped working", "He laughed", "He ran away"] },
      { q: "What did he once tell her?", options: ["*He liked her pencil case", "He liked her shoes", "He liked her hair"] },
      { q: "Who forced him to send a message?", options: ["His sister", "*His best friend", "His mum"] },
      { q: "What did he do while he waited?", options: ["Played on his phone", "*Practised things to say", "Ate popcorn"] },
      { q: "Why did he buy the largest popcorn?", options: ["*He thought it would look generous", "He was hungry", "It was cheap"] },
      { q: "What happened on the stairs?", options: ["*He missed a step", "He dropped his ticket", "He met a friend"] },
      { q: "Where did the drink land?", options: ["*On Mia's brand-new white trainers", "On a stranger", "On the floor"] },
      { q: "How did Mia react?", options: ["*She laughed so hard she had to sit down", "She left", "She was angry"] },
      { q: "What did that do?", options: ["*It broke the tension completely", "It made things worse", "Nothing"] },
      { q: "How long have they been together?", options: ["One week", "*Three months", "A year"] }
    ],
    finish: [
      "I'd liked Mia from my English class for most of the year, but | whenever I tried to talk to her, my brain stopped working.",
      "Eventually, my best friend got tired of hearing about it and | practically forced me to send her a message.",
      "While we were climbing the dark stairs to our seats, | I missed a step.",
      "But instead of being angry, | Mia laughed so hard she had to sit down on the steps.",
      "She still calls me \"Popcorn\", | and honestly, I don't mind."
    ]
  },

  {
    id: "first-date-b2",
    title: "My First Date",
    level: "B2",
    topic: "Friends",
    grammar: ["Past Simple", "Past Continuous", "Past Perfect", "Conditionals"],
    intro: "Leon tells the story of a disastrous cinema date and what it taught him about being yourself.",
    text: `Hi, I'm Leon. If you'd told me a year ago that I'd be telling the story of my first date to anyone, let alone recording it, I'd never have believed you. It was, without exaggeration, the most embarrassing evening of my life. But it also turned out to be one of the best, so I've decided it's worth sharing.

I'd had a crush on Mia, a girl in my English class, for months. The problem was that whenever she was nearby, I completely lost the ability to speak like a normal human being. On one memorable occasion, after weeks of planning what to say, the only thing I managed was, "Your pencil case is nice." She smiled politely and walked off, and I spent the rest of the day replaying it in my head.

In the end, my best friend got so fed up with me talking about her that he took my phone and said he wouldn't give it back until I'd sent her a message. I typed and deleted it about twenty times before pressing send. When she replied that she'd love to see a film, I had to read it three times to make sure I hadn't misunderstood.

On the night itself, I arrived at the cinema half an hour early and paced up and down outside, rehearsing conversation topics I'd written down. When Mia arrived, I decided to make a good impression by buying the biggest bucket of popcorn on the menu and two large drinks. That was my first mistake.

The screen was already dark when we went in. As we were climbing the steps to our row, balancing everything, I misjudged a step and fell forward. The popcorn shot into the air like confetti, and one of the drinks landed directly on Mia's brand-new white trainers. Dozens of faces turned round to look. I remember thinking that if I could have disappeared at that moment, I'd have happily done so.

But then something unexpected happened. Mia burst out laughing. She laughed so hard she had to sit down on the steps, and after a few seconds, I couldn't help laughing too. Somehow, all the pressure I'd been feeling simply vanished.

After the film, we went for hot chocolate and talked for nearly three hours. I didn't use a single one of my rehearsed topics, and it didn't matter. We've been together ever since. She still calls me "Popcorn", and the lesson I took from it is simple: people don't fall for a perfect performance. They connect with the real, slightly clumsy you.`,
    questions: [
      { q: "How does Leon describe the evening?", options: ["*The most embarrassing evening of his life", "A normal evening", "A boring evening"] },
      { q: "What happened whenever Mia was nearby?", options: ["*He lost the ability to speak normally", "He became very confident", "He ignored her"] },
      { q: "What did Leon say on one memorable occasion?", options: ["*Your pencil case is nice.", "Do you like films?", "Nice shoes!"] },
      { q: "What did his best friend do?", options: ["*Took his phone until Leon sent a message", "Asked Mia for him", "Told the teacher"] },
      { q: "How many times did Leon type and delete the message?", options: ["Twice", "*About twenty times", "Never"] },
      { q: "Why did he read Mia's reply three times?", options: ["It was very long", "*To make sure he hadn't misunderstood", "He couldn't read it"] },
      { q: "What did he do before Mia arrived?", options: ["Bought tickets", "*Paced up and down, rehearsing conversation topics", "Called his friend"] },
      { q: "What was his \"first mistake\"?", options: ["Arriving early", "*Buying the biggest popcorn and two large drinks", "Choosing the wrong film"] },
      { q: "What did the popcorn look like in the air?", options: ["Snow", "*Confetti", "Rain"] },
      { q: "How did Mia react?", options: ["*She burst out laughing", "She went home", "She was embarrassed"] },
      { q: "How long did they talk after the film?", options: ["Ten minutes", "*Nearly three hours", "All night"] },
      { q: "What lesson did Leon take from it?", options: ["Never buy popcorn", "*People connect with the real you, not a perfect performance", "Always rehearse"] }
    ],
    finish: [
      "The problem was that whenever she was nearby, | I completely lost the ability to speak like a normal human being.",
      "I typed and deleted it about twenty times | before pressing send.",
      "When Mia arrived, I decided to make a good impression | by buying the biggest bucket of popcorn on the menu and two large drinks.",
      "As we were climbing the steps to our row, balancing everything, | I misjudged a step and fell forward.",
      "Somehow, all the pressure I'd been feeling | simply vanished.",
      "people don't fall for a perfect performance. | They connect with the real, slightly clumsy you."
    ]
  },

  /* ============================== 39  MY FUTURE PARTNER */
  {
    id: "future-partner-a1",
    title: "My Future Partner",
    level: "A1",
    topic: "Personality",
    grammar: ["Present Simple", "Modal Verbs"],
    intro: "Nora describes her perfect partner.",
    text: `Hi, I'm Nora. I'm fourteen, so I don't have a partner. But I know what my future partner is like!

My future partner is kind and funny. He makes me laugh every day. He is friendly to my family and my friends.

He is honest. He doesn't tell lies. He is also clever, and he likes reading books.

He isn't lazy. He helps at home, and he cooks dinner sometimes.

He isn't perfect. Nobody is perfect! Maybe he is a bit messy, or he's always late. That's OK. But he must love animals, because I want three dogs!`,
    questions: [
      { q: "How old is Nora?", options: ["Twelve", "*Fourteen", "Sixteen"] },
      { q: "Does Nora have a partner now?", options: ["Yes, she does", "*No, she doesn't", "Yes, for one year"] },
      { q: "What is her future partner like?", options: ["*Kind and funny", "Quiet and serious", "Rich and famous"] },
      { q: "What does he do every day?", options: ["*He makes her laugh", "He buys flowers", "He calls her"] },
      { q: "Who is he friendly to?", options: ["*Her family and her friends", "Only Nora", "Nobody"] },
      { q: "Does he tell lies?", options: ["Yes, he does", "*No, he doesn't", "Sometimes"] },
      { q: "What does he like?", options: ["Football", "*Reading books", "Video games"] },
      { q: "What does he do sometimes?", options: ["*He cooks dinner", "He sings", "He drives"] },
      { q: "What could his bad points be?", options: ["*He's a bit messy or always late", "He's unkind", "He's lazy"] },
      { q: "Why must he love animals?", options: ["*Nora wants three dogs", "Nora is a vet", "He has a farm"] }
    ],
    finish: [
      "He makes me laugh | every day.",
      "He is honest. | He doesn't tell lies.",
      "He helps at home, and | he cooks dinner sometimes.",
      "He isn't perfect. | Nobody is perfect!",
      "But he must love animals, | because I want three dogs!"
    ]
  },

  {
    id: "future-partner-a2",
    title: "My Future Partner",
    level: "A2",
    topic: "Personality",
    grammar: ["Modal Verbs", "Relative Clauses", "Future"],
    intro: "The qualities Nora wants in a partner, and the ones she doesn't.",
    text: `Hi, I'm Nora. My friends and I sometimes talk about the kind of person we'd like to be with in the future. It's a fun conversation, because we all want very different things.

For me, the most important quality is kindness. I don't care if someone is good-looking or rich. If they're mean to waiters or animals, I'm not interested.

Second, I want someone with a good sense of humour, someone who can laugh at themselves. Life is more fun when you can laugh together.

My future partner should also be honest and reliable. If they promise something, they should do it.

But I know nobody's perfect. Maybe my partner will be a bit untidy, or a bit stubborn, or terrible at cooking. I can live with that.

What I don't want is someone who is jealous or controlling, someone who checks my phone or tells me who I can see. That's a red flag.

My best friend says I'm too fussy. I say I just know what I want!`,
    questions: [
      { q: "What do Nora and her friends sometimes talk about?", options: ["Their teachers", "*The kind of person they'd like to be with", "Their holidays"] },
      { q: "What is the most important quality for Nora?", options: ["Good looks", "*Kindness", "Money"] },
      { q: "When is Nora not interested?", options: ["*If someone is mean to waiters or animals", "If someone is shy", "If someone is poor"] },
      { q: "What kind of sense of humour does she want?", options: ["*Someone who can laugh at themselves", "Someone who tells lots of jokes", "Someone serious"] },
      { q: "What else should her partner be?", options: ["*Honest and reliable", "Famous", "Sporty"] },
      { q: "What should a partner do if they promise something?", options: ["Forget it", "*Do it", "Say sorry"] },
      { q: "Which bad points can Nora live with?", options: ["Being jealous", "*Being untidy, stubborn or terrible at cooking", "Being controlling"] },
      { q: "What doesn't she want?", options: ["*Someone jealous or controlling", "Someone untidy", "Someone quiet"] },
      { q: "What is a red flag for Nora?", options: ["Bad cooking", "*Checking her phone", "Being late"] },
      { q: "What does her best friend say?", options: ["*Nora is too fussy", "Nora is right", "Nora is funny"] }
    ],
    finish: [
      "It's a fun conversation, because | we all want very different things.",
      "I don't care if someone is good-looking or rich. | If they're mean to waiters or animals, I'm not interested.",
      "Life is more fun | when you can laugh together.",
      "If they promise something, | they should do it.",
      "What I don't want is someone who is jealous or controlling, | someone who checks my phone or tells me who I can see."
    ]
  },

  {
    id: "future-partner-b1",
    title: "My Future Partner",
    level: "B1",
    topic: "Personality",
    grammar: ["Conditionals", "Relative Clauses"],
    intro: "Nora on deal-breakers, small faults and what really matters.",
    text: `Hi, I'm Nora. When my friends and I talk about future partners, the conversation usually starts with looks and quickly gets much more serious. I've realised that I actually have quite clear ideas about what matters to me.

The quality I'd put first is kindness, and I mean real kindness, not just being nice when people are watching. Someone who is polite to me but rude to a waiter isn't kind; they're just good at performing.

Next would be a sense of humour. I'd want someone who can laugh at themselves and doesn't take every little thing personally. Arguments happen, and being able to laugh afterwards makes a huge difference.

I'd also want someone honest and dependable. If they say they'll be somewhere, they'll be there. That probably sounds boring, but trust is built on boring things done consistently.

Then there are the faults I could easily accept. If my partner were messy, a bit forgetful or hopeless at cooking, I'd survive.

But some things would be deal-breakers. Jealousy, constant criticism and controlling behaviour, like checking someone's messages or deciding who they can see, aren't signs of love. They're warning signs.

My friends say I've basically described a golden retriever. Maybe they're right!`,
    questions: [
      { q: "How does the conversation about partners usually start?", options: ["*With looks", "With money", "With jobs"] },
      { q: "What does Nora mean by real kindness?", options: ["Being nice when people are watching", "*Being kind to everyone, not just performing", "Buying presents"] },
      { q: "What does Nora say about someone polite to her but rude to a waiter?", options: ["They're kind", "*They're just good at performing", "They're shy"] },
      { q: "What kind of sense of humour does she want?", options: ["*Someone who can laugh at themselves", "Someone who tells jokes all day", "Someone who never laughs"] },
      { q: "What makes a huge difference after arguments?", options: ["Saying sorry", "*Being able to laugh", "Not talking"] },
      { q: "What is trust built on, according to Nora?", options: ["Big promises", "*Boring things done consistently", "Presents"] },
      { q: "Which faults could Nora accept?", options: ["Jealousy", "*Being messy, forgetful or hopeless at cooking", "Controlling behaviour"] },
      { q: "What are deal-breakers for Nora?", options: ["*Jealousy, constant criticism and controlling behaviour", "Untidiness", "Bad cooking"] },
      { q: "What does Nora say controlling behaviour is?", options: ["A sign of love", "*A warning sign", "Normal"] },
      { q: "What do her friends say she has described?", options: ["*A golden retriever", "A film star", "A teacher"] }
    ],
    finish: [
      "I've realised that I actually have | quite clear ideas about what matters to me.",
      "Someone who is polite to me but rude to a waiter isn't kind; | they're just good at performing.",
      "Arguments happen, and | being able to laugh afterwards makes a huge difference.",
      "That probably sounds boring, but | trust is built on boring things done consistently.",
      "If my partner were messy, a bit forgetful or hopeless at cooking, | I'd survive."
    ]
  },

  {
    id: "future-partner-b2",
    title: "My Future Partner",
    level: "B2",
    topic: "Personality",
    grammar: ["Conditionals", "Relative Clauses", "Present Perfect"],
    intro: "Nora weighs up positive and negative traits and explains her red flags.",
    text: `Hi, I'm Nora. I'm fourteen, so finding a life partner is not exactly at the top of my to-do list. But my friends and I talk about relationships a lot, partly because of films and series, and partly because some older friends have been in relationships that looked great from the outside and turned out to be pretty unhealthy. So I've thought quite carefully about what I'd want, and just as importantly, what I wouldn't.

If I had to choose one quality above all others, it would be kindness. But I've learned to be specific about what that means. Plenty of people are charming when they want something. Genuine kindness shows up in how someone treats people who can't do anything for them: a tired shop assistant, a younger sibling, an elderly neighbour. If a person is lovely to me but dismissive towards a waiter, that tells me everything.

Close behind would be a sense of humour, particularly the ability to laugh at yourself. Someone who can admit they've made a mistake and see the funny side is usually secure enough not to turn every disagreement into a battle. And disagreements are inevitable. What matters is whether you can talk them through and still be on the same side afterwards.

I'd also value reliability, which isn't the most glamorous trait, I admit. But I'd much rather be with someone who turns up when they say they will than someone who makes grand romantic gestures and then forgets my birthday.

Of course, nobody's perfect, including me. I'm stubborn and I talk too much when I'm nervous. So I'd happily accept a partner who's messy, a little disorganised, terrible at cooking or obsessed with a sport I find boring. Those are quirks, not problems.

What I wouldn't accept is any form of control. Things like constant jealousy, checking someone's phone, criticising their friends or making them feel guilty for spending time with other people are often presented in films as signs of passion. In reality, they're warning signs. A healthy relationship should make both people's lives bigger, not smaller.

So, to sum up, my ideal partner would be kind, funny, honest and dependable, and would want me to keep being myself. When I explained this to my friends, one of them said I'd basically described the perfect best friend. And actually, I think that's exactly the point.`,
    questions: [
      { q: "Why do Nora and her friends talk about relationships a lot?", options: ["*Because of films and series, and older friends' experiences", "Because their teachers ask them to", "Because they're all in relationships"] },
      { q: "What does Nora say about some older friends' relationships?", options: ["*They looked great from the outside but were unhealthy", "They were perfect", "They lasted for years"] },
      { q: "How does genuine kindness show up, according to Nora?", options: ["*In how someone treats people who can't do anything for them", "In expensive presents", "In compliments"] },
      { q: "What tells Nora \"everything\"?", options: ["*Someone being lovely to her but dismissive towards a waiter", "Someone being late", "Someone's clothes"] },
      { q: "Why is laughing at yourself important?", options: ["It's attractive", "*People who can do it don't turn every disagreement into a battle", "It makes you popular"] },
      { q: "What matters about disagreements?", options: ["*Whether you can talk them through and still be on the same side", "Who wins", "That they never happen"] },
      { q: "What does Nora say about reliability?", options: ["*It isn't glamorous, but she values it", "It's boring and unimportant", "It's the most exciting trait"] },
      { q: "What would she prefer to grand romantic gestures?", options: ["Expensive presents", "*Someone who turns up when they say they will", "Surprise trips"] },
      { q: "What are Nora's own faults?", options: ["*She's stubborn and talks too much when nervous", "She's lazy", "She's always late"] },
      { q: "What does she call messiness and bad cooking?", options: ["Problems", "*Quirks", "Deal-breakers"] },
      { q: "How are jealousy and control often presented in films?", options: ["*As signs of passion", "As jokes", "As warning signs"] },
      { q: "What should a healthy relationship do?", options: ["*Make both people's lives bigger, not smaller", "Take up all your time", "Replace your friends"] }
    ],
    finish: [
      "If a person is lovely to me but dismissive towards a waiter, | that tells me everything.",
      "What matters is whether you can talk them through | and still be on the same side afterwards.",
      "But I'd much rather be with someone who turns up when they say they will | than someone who makes grand romantic gestures and then forgets my birthday.",
      "Those are quirks, | not problems.",
      "In reality, | they're warning signs.",
      "A healthy relationship should make both people's lives bigger, | not smaller."
    ]
  },

  /* ============================== 40  MY FUTURE SCHOOL */
  {
    id: "future-school-a1",
    title: "My Future School",
    level: "A1",
    topic: "School",
    grammar: ["Future"],
    intro: "Zoe talks about her plans and promises for her new school.",
    text: `Hi, I'm Zoe. I'm fourteen. Next year, I'm going to start at a new school. It's a big school in the town centre.

I'm going to take the bus every morning. My best friend is going to come to the same school, so I'm happy.

I'm going to learn French and computer science. I think the lessons will be difficult, but they will be interesting.

I also have some resolutions. I will do my homework every day. I will go to bed early. And I will try a new sport. Maybe I will play basketball!

My new school will start in September. I will be fifteen then. I can't wait!`,
    questions: [
      { q: "How old is Zoe?", options: ["Eleven", "*Fourteen", "Sixteen"] },
      { q: "Where is the new school?", options: ["Near the beach", "*In the town centre", "In another country"] },
      { q: "How is she going to travel to school?", options: ["By car", "On foot", "*By bus"] },
      { q: "Who is going to come to the same school?", options: ["Her brother", "*Her best friend", "Her cousin"] },
      { q: "What is she going to learn?", options: ["*French and computer science", "Spanish and art", "German and music"] },
      { q: "What does she think about the lessons?", options: ["They will be easy", "*They will be difficult but interesting", "They will be boring"] },
      { q: "What will she do every day?", options: ["*Her homework", "Sport", "Cook dinner"] },
      { q: "When will she go to bed?", options: ["Late", "*Early", "At midnight"] },
      { q: "Which sport will she maybe play?", options: ["Football", "Tennis", "*Basketball"] },
      { q: "When will the new school start?", options: ["In January", "*In September", "In June"] }
    ],
    finish: [
      "Next year, | I'm going to start at a new school.",
      "I'm going to take the bus | every morning.",
      "I think the lessons will be difficult, but | they will be interesting.",
      "I will do my homework | every day.",
      "My new school will start | in September."
    ]
  },

  {
    id: "future-school-a2",
    title: "My Future School",
    level: "A2",
    topic: "School",
    grammar: ["Future"],
    intro: "Zoe's plans, predictions and decisions before she changes school.",
    text: `Hi, I'm Zoe, and I'm fourteen. In September, I'm going to start at a new school. It's much bigger than my old one, and I'm a bit nervous.

I've already made some plans. I'm going to cycle to school, because it's only fifteen minutes from my house. I'm going to join the drama club, too, because I love acting.

I'm not sure what it will be like. I think the work will be harder, and I probably won't know anyone in my class at first. But my mum says I'll make new friends quickly.

Yesterday, I made a decision. I'll stop using my phone after nine o'clock, so I can get enough sleep. I've also made some promises to myself. I'll be more organised, and I won't leave my homework until the last minute.

School will start on the third of September. I'll be ready!`,
    questions: [
      { q: "How does Zoe feel about the new school?", options: ["Very excited", "*A bit nervous", "Bored"] },
      { q: "How is she going to travel to school?", options: ["*By bike", "By bus", "By car"] },
      { q: "How long does it take to get to school?", options: ["Five minutes", "*Fifteen minutes", "Half an hour"] },
      { q: "Which club is she going to join?", options: ["The football club", "*The drama club", "The chess club"] },
      { q: "Why is she going to join it?", options: ["Her friend is in it", "*She loves acting", "Her mum wants her to"] },
      { q: "What does she think about the work?", options: ["*It will be harder", "It will be easier", "It will be the same"] },
      { q: "What does her mum say?", options: ["*She'll make new friends quickly", "She should change school", "She'll get good marks"] },
      { q: "What did Zoe decide yesterday?", options: ["To get up earlier", "*To stop using her phone after nine o'clock", "To learn a new language"] },
      { q: "What won't she do?", options: ["Join a club", "*Leave her homework until the last minute", "Cycle to school"] },
      { q: "When will school start?", options: ["On the first of September", "*On the third of September", "In October"] }
    ],
    finish: [
      "It's much bigger than my old one, and | I'm a bit nervous.",
      "I'm going to join the drama club, too, | because I love acting.",
      "I think the work will be harder, and | I probably won't know anyone in my class at first.",
      "I'll stop using my phone after nine o'clock, | so I can get enough sleep.",
      "I'll be more organised, and | I won't leave my homework until the last minute."
    ]
  },

  {
    id: "future-school-b1",
    title: "My Future School",
    level: "B1",
    topic: "School",
    grammar: ["Future"],
    intro: "Plans, predictions, decisions and resolutions: Zoe gets ready for a new school.",
    text: `Hi, I'm Zoe. I'm fourteen, and in September I'm going to move to a new school. It's a big school on the other side of town, and I'm feeling both excited and nervous.

I've thought carefully about my plans. I'm going to cycle there every day, partly to keep fit and partly because the bus is always late. I'm also going to audition for the school play, because acting is the thing I enjoy most.

Nobody knows exactly what the year will bring. I imagine the lessons will be more demanding, and I probably won't recognise a single face on the first morning. My older cousin says it'll feel strange for about two weeks and then completely normal.

I've already visited the school twice. During the open day, I saw the science labs, which are much better equipped than the ones at my current school, and a drama studio with real stage lights. I also met a girl who's going to be in my class. We've been messaging ever since, so at least I'll know one person.

Last night, I made a decision. I'll keep my phone downstairs after nine o'clock, so I actually get some sleep. I've also written a few resolutions on a sticky note above my desk. I'll plan my week every Sunday, and I won't leave essays until the night before.

The term will begin on the third of September. Whatever happens, I'll be ready.`,
    questions: [
      { q: "Where is Zoe's new school?", options: ["*On the other side of town", "Next to her house", "In another city"] },
      { q: "How does Zoe feel?", options: ["Only excited", "*Both excited and nervous", "Completely calm"] },
      { q: "Why is she going to cycle?", options: ["*To keep fit and because the bus is always late", "Because she has no money", "Because her friends cycle"] },
      { q: "What is she going to audition for?", options: ["The school choir", "*The school play", "The football team"] },
      { q: "What does she imagine about the lessons?", options: ["*They will be more demanding", "They will be very easy", "They will be shorter"] },
      { q: "What does she think will happen on the first morning?", options: ["*She probably won't recognise anyone", "She will be late", "She will be with her best friend"] },
      { q: "What does her older cousin say?", options: ["*It'll feel strange for about two weeks", "She'll hate it", "It's very easy"] },
      { q: "What did Zoe decide last night?", options: ["*To keep her phone downstairs after nine", "To get up at six", "To stop acting"] },
      { q: "Where has she written her resolutions?", options: ["In her diary", "*On a sticky note above her desk", "On her phone"] },
      { q: "When will she plan her week?", options: ["*Every Sunday", "Every Friday", "Every evening"] },
      { q: "What did Zoe see during the open day?", options: ["*Well-equipped science labs and a drama studio", "A swimming pool", "A new library"] },
      { q: "Who has Zoe been messaging?", options: ["*A girl who's going to be in her class", "Her old teacher", "Her cousin"] }
    ],
    finish: [
      "It's a big school on the other side of town, and | I'm feeling both excited and nervous.",
      "I'm also going to audition for the school play, | because acting is the thing I enjoy most.",
      "Nobody knows exactly | what the year will bring.",
      "I'll keep my phone downstairs after nine o'clock, | so I actually get some sleep.",
      "I'll plan my week every Sunday, and | I won't leave essays until the night before."
    ]
  },

  {
    id: "future-school-b2",
    title: "My Future School",
    level: "B2",
    topic: "School",
    grammar: ["Future", "Modal Verbs", "Present Perfect", "Conditionals"],
    intro: "Zoe shares her plans, predictions and worries before starting at a new school.",
    text: `Hi, I'm Zoe, and I'm fourteen. In September, I'm going to start at a new school on the other side of town, and if I'm honest, my feelings change about every ten minutes. One moment, I'm excited about a fresh start. The next, I'm lying awake imagining every possible disaster, from getting lost on the first morning to sitting alone at lunch for an entire year.

So, to calm myself down, I've tried to separate the things I can control from the things I can't. My mum, who is very practical, suggested making two lists: plans and predictions.

Let's start with my plans, the things I've already decided. First, I'm going to cycle to school every day. Partly, that's because I want to keep fit, and partly it's because the bus on that route has a reputation for being late. My dad and I have already done the route twice at weekends to check how long it takes. Second, I'm going to audition for the school drama group. Acting is what I love most, and the new school has a proper drama studio with real stage lights. That was one of the main reasons I chose it.

Then there are the predictions, which are much harder. I think the lessons will be considerably more demanding, especially science and languages. I'll probably feel a bit overwhelmed for the first few weeks. My cousin, who went through the same thing a couple of years ago, says it'll feel strange for about a fortnight and then completely normal. I hope she's right. I suspect I won't recognise a single face on the first morning, although that's not entirely true any more. During the open day, I met a girl who'll be in my class, and we've been messaging ever since. By the time term starts, we'll have been chatting for almost three months, so at least I'll have one friend.

I've also made a few resolutions, which I've written on a sticky note above my desk. I'll leave my phone downstairs after nine o'clock, because I know I won't sleep properly otherwise. I'll plan my week every Sunday evening. And I won't leave essays until the night before they're due, which, according to my mum, would be a historic achievement.

Of course, plans and predictions don't always come true. Perhaps I'll hate drama and fall in love with chemistry. Maybe the bus will turn out to be perfectly reliable. That's fine. What I'm learning is that you can't predict everything, but you can prepare for it.

Term will begin on the third of September. By the end of that first day, I'll have survived the part I'm most nervous about. And whatever happens after that, I'm going to try to enjoy it.`,
    questions: [
      { q: "How often do Zoe's feelings change?", options: ["*About every ten minutes", "Once a week", "Never"] },
      { q: "What did Zoe's mum suggest?", options: ["*Making two lists: plans and predictions", "Staying at her old school", "Talking to a teacher"] },
      { q: "Why is Zoe going to cycle to school?", options: ["*To keep fit and because the bus is often late", "Because she has no money", "Because her friends cycle"] },
      { q: "What have Zoe and her dad already done?", options: ["*Done the route twice at weekends", "Bought a new bike", "Met the head teacher"] },
      { q: "What was one of the main reasons Zoe chose the school?", options: ["*Its drama studio with real stage lights", "Its science labs", "It's near her house"] },
      { q: "Which subjects does Zoe think will be more demanding?", options: ["*Science and languages", "Art and music", "Sport and history"] },
      { q: "What does Zoe's cousin say about starting a new school?", options: ["*It'll feel strange for about a fortnight, then normal", "It's terrible", "It's easy"] },
      { q: "Who did Zoe meet during the open day?", options: ["*A girl who'll be in her class", "A teacher", "Her cousin"] },
      { q: "What will Zoe do with her phone after nine o'clock?", options: ["*Leave it downstairs", "Switch it off", "Give it to her mum"] },
      { q: "According to her mum, what would be a historic achievement?", options: ["*Not leaving essays until the night before", "Waking up early", "Getting top grades"] },
      { q: "What is Zoe learning?", options: ["*You can't predict everything, but you can prepare for it", "Plans always come true", "Predictions are useless"] },
      { q: "When will term begin?", options: ["*On the third of September", "On the first of September", "In October"] }
    ],
    finish: [
      "One moment, I'm excited about a fresh start. | The next, I'm lying awake imagining every possible disaster",
      "So, to calm myself down, I've tried to separate the things I can control | from the things I can't.",
      "My cousin, who went through the same thing a couple of years ago, | says it'll feel strange for about a fortnight and then completely normal.",
      "By the time term starts, we'll have been chatting for almost three months, | so at least I'll have one friend.",
      "Perhaps I'll hate drama | and fall in love with chemistry.",
      "What I'm learning is that you can't predict everything, | but you can prepare for it."
    ]
  },

  /* ============================== 41  MY IDEAL JOB */
  {
    id: "ideal-job-a1",
    title: "My Ideal Job",
    level: "A1",
    topic: "Work",
    grammar: ["Present Simple"],
    intro: "Jonas wants to be a pilot. Is it a good job?",
    text: `Hi, I'm Jonas. My ideal job is a pilot. Is it a good job? Let's see.

Why do I want to be a pilot? I love planes. Pilots travel to lots of countries. They see beautiful places from the sky. And pilots get good money.

But there are some problems, too. Pilots study for a long time. They work at night and at the weekend. They are often away from their family.

So, is it a good job for me? Yes, I think it is. I don't mind hard work, and I love travelling. One day, I want to fly a big plane!`,
    questions: [
      { q: "What is Jonas's ideal job?", options: ["A doctor", "*A pilot", "A teacher"] },
      { q: "What does Jonas love?", options: ["Cars", "*Planes", "Trains"] },
      { q: "Where do pilots travel?", options: ["*To lots of countries", "Only to one city", "To the moon"] },
      { q: "What do pilots see from the sky?", options: ["*Beautiful places", "Their friends", "Nothing"] },
      { q: "What do pilots get?", options: ["*Good money", "Free food", "A new car"] },
      { q: "How long do pilots study?", options: ["*For a long time", "For one week", "They don't study"] },
      { q: "When do pilots work?", options: ["Only in the morning", "*At night and at the weekend", "Only on Mondays"] },
      { q: "Who are pilots often away from?", options: ["*Their family", "Their teachers", "Their pets"] },
      { q: "Does Jonas think it is a good job for him?", options: ["*Yes, he does", "No, he doesn't", "He doesn't know"] },
      { q: "What does Jonas want to do one day?", options: ["*Fly a big plane", "Build a plane", "Buy a plane"] }
    ],
    finish: [
      "My ideal job | is a pilot.",
      "Pilots travel | to lots of countries.",
      "But there are | some problems, too.",
      "They work at night | and at the weekend.",
      "I don't mind hard work, and | I love travelling."
    ]
  },

  {
    id: "ideal-job-a2",
    title: "My Ideal Job",
    level: "A2",
    topic: "Work",
    grammar: ["Present Simple", "Modal Verbs"],
    intro: "Jonas looks at the good and bad sides of being a pilot.",
    text: `Hi, I'm Jonas. Everyone asks me what I want to be, and my answer is always the same. I want to be a pilot. But is it really the perfect job? I want to look at both sides.

First, the good things. Pilots travel all over the world, and they often have a few days to explore new cities. The view from the cockpit is amazing. Also, pilots earn a good salary, and the job is never boring.

However, there are some disadvantages. To become a pilot, you have to study and train for years, and the training is very expensive. Pilots also work strange hours, so they often miss birthdays and holidays with their families. And flying across the world can make you very tired.

In conclusion, being a pilot isn't easy. But I love planes, and I'm ready to work hard. For me, the advantages are bigger than the disadvantages.`,
    questions: [
      { q: "What does Jonas want to look at?", options: ["*Both sides of the job", "Only the good things", "Only the money"] },
      { q: "What do pilots often have time to do?", options: ["*Explore new cities", "Visit their families", "Sleep all day"] },
      { q: "What is amazing, according to Jonas?", options: ["The food on planes", "*The view from the cockpit", "The uniform"] },
      { q: "What do pilots earn?", options: ["*A good salary", "Very little money", "Nothing"] },
      { q: "What is true about the training?", options: ["It's short and cheap", "*It takes years and it's very expensive", "It's free"] },
      { q: "Why do pilots miss birthdays and holidays?", options: ["*They work strange hours", "They don't like parties", "They live abroad"] },
      { q: "What can make pilots very tired?", options: ["*Flying across the world", "Studying", "Driving to the airport"] },
      { q: "How does Jonas start his last paragraph?", options: ["Finally", "*In conclusion", "Anyway"] },
      { q: "Is being a pilot easy, according to Jonas?", options: ["Yes, it is", "*No, it isn't", "He doesn't say"] },
      { q: "What does Jonas think in the end?", options: ["*The advantages are bigger than the disadvantages", "He wants a different job", "The disadvantages are bigger"] }
    ],
    finish: [
      "Pilots travel all over the world, and | they often have a few days to explore new cities.",
      "Also, pilots earn a good salary, and | the job is never boring.",
      "However, | there are some disadvantages.",
      "Pilots also work strange hours, so | they often miss birthdays and holidays with their families.",
      "For me, the advantages are bigger | than the disadvantages."
    ]
  },

  {
    id: "ideal-job-b1",
    title: "My Ideal Job",
    level: "B1",
    topic: "Work",
    grammar: ["Present Simple", "Modal Verbs", "Present Perfect"],
    intro: "Introduction, arguments for and against, conclusion: should Jonas become a pilot?",
    text: `Hi, I'm Jonas. Ever since my first flight, I've wanted to be a pilot. But before I decide anything, I think it's worth looking honestly at the arguments for and against.

Let's start with the advantages. Pilots get to see the world, often with time to explore a new city between flights. The job is challenging and responsible, so it's never routine, and experienced airline pilots are usually well paid. On top of that, very few people can say their office has a view above the clouds.

There's also a lot of responsibility. A pilot is in charge of hundreds of passengers, and they must stay calm in an emergency. Every pilot has to pass regular medical checks and flight tests throughout their career, so the learning never really ends. Personally, I find that exciting rather than frightening.

On the other hand, the path to the cockpit is long. Training can take several years and is extremely expensive, and there's no guarantee of a job at the end. The lifestyle is demanding, too. Pilots work early mornings, nights and holidays, so family life can suffer. Jet lag and long periods of sitting aren't great for your health either.

In conclusion, it's clearly not an easy career. Still, I'd rather choose a difficult job I love than an easy one that bores me. So, for now, my answer hasn't changed.`,
    questions: [
      { q: "When did Jonas start wanting to be a pilot?", options: ["*After his first flight", "When he was very small", "Last year"] },
      { q: "What does Jonas want to do before he decides?", options: ["*Look honestly at the arguments for and against", "Ask his parents", "Visit an airport"] },
      { q: "Why is the job never routine?", options: ["It's always in the same place", "*It's challenging and responsible", "Pilots fly a different plane every day"] },
      { q: "Which pilots are usually well paid?", options: ["All pilots", "*Experienced airline pilots", "Young pilots"] },
      { q: "What is special about a pilot's office?", options: ["It's very big", "*It has a view above the clouds", "It's at home"] },
      { q: "What is true about pilot training?", options: ["*It can take several years and is extremely expensive", "It's quick and free", "It only takes a few weeks"] },
      { q: "Is a job guaranteed after training?", options: ["Yes, always", "*No, there's no guarantee", "Only for the best students"] },
      { q: "What can suffer because of the lifestyle?", options: ["*Family life", "School marks", "Friendships at work"] },
      { q: "What isn't great for your health?", options: ["The food", "*Jet lag and long periods of sitting", "The uniform"] },
      { q: "What would Jonas rather choose?", options: ["*A difficult job he loves", "An easy job that pays well", "A job near home"] },
      { q: "What does every pilot have to pass regularly?", options: ["*Medical checks and flight tests", "Language exams", "Driving tests"] },
      { q: "How does Jonas feel about the learning never ending?", options: ["*He finds it exciting", "He finds it frightening", "He finds it boring"] }
    ],
    finish: [
      "Pilots get to see the world, | often with time to explore a new city between flights.",
      "On the other hand, | the path to the cockpit is long.",
      "Training can take several years and is extremely expensive, and | there's no guarantee of a job at the end.",
      "In conclusion, | it's clearly not an easy career.",
      "Still, I'd rather choose a difficult job I love | than an easy one that bores me."
    ]
  },

  {
    id: "ideal-job-b2",
    title: "My Ideal Job",
    level: "B2",
    topic: "Work",
    grammar: ["Modal Verbs", "Present Simple", "Conditionals", "Comparatives & Superlatives"],
    intro: "Jonas weighs up the advantages and disadvantages of becoming an airline pilot.",
    text: `Hi, I'm Jonas. Ever since my first flight, when I was seven and pressed my face against the window for the entire journey, I've wanted to be a pilot. But I've also learned that a childhood dream isn't always a sensible career choice. So before I commit to anything, I've decided to examine the idea as objectively as possible, the way you might in a debate, by looking at the arguments for and against.

Let's begin with the advantages. The most obvious one is travel. Airline pilots who fly long-distance routes often have rest periods in other countries, which means they can explore new cities between flights. Imagine finishing work and then having a free afternoon in Tokyo or Cape Town. Secondly, the job is genuinely challenging. Every flight is different, with changing weather, technical issues and air traffic to manage, so it's never routine. Thirdly, experienced captains at major airlines are generally well paid. And finally, there's something I find hard to put into words: very few people can say that their office has a view above the clouds.

There's also the responsibility, which I see as a positive, although some people might not. A pilot is in charge of the safety of hundreds of passengers. They must be able to make calm, quick decisions under pressure. That requires discipline and constant learning. Throughout their career, pilots have to pass regular medical examinations and complete practice sessions in flight simulators, including handling emergencies. Personally, I find the idea that the learning never ends exciting rather than intimidating.

Now for the disadvantages, and there are quite a few. The path to becoming a pilot is long and expensive. In many countries, training can take a couple of years or more, and if you pay for it yourself, it can cost as much as a house. Although some airlines offer sponsored training programmes, places are extremely competitive. Furthermore, the aviation industry is very sensitive to world events. During a crisis, airlines may stop hiring altogether, and pilots can lose their jobs.

The lifestyle is another serious consideration. Pilots often work early mornings, nights, weekends and public holidays, and they can spend several days at a time away from home. That can put a strain on family life and friendships. There are health issues too. Crossing time zones regularly leads to jet lag and disrupted sleep, and sitting for many hours isn't ideal for your body. Some people also wonder whether, in the long term, aircraft might be flown with fewer pilots on board as technology develops.

So, where does that leave me? Weighing everything up, it's clear that this isn't an easy career, and I'd need to be absolutely sure before investing so much time and money. However, I'd rather choose a difficult job that I'm passionate about than an easy one that bores me. For now, at least, my answer remains the same.`,
    questions: [
      { q: "How old was Jonas on his first flight?", options: ["Five", "*Seven", "Ten"] },
      { q: "How has Jonas decided to examine the idea?", options: ["*Objectively, by looking at the arguments for and against", "By asking his parents", "By flying a plane"] },
      { q: "What can long-distance pilots often do between flights?", options: ["*Explore new cities", "Go home", "Work in an office"] },
      { q: "Why is the job never routine?", options: ["*Every flight is different", "Pilots change airlines", "Planes are always new"] },
      { q: "What does Jonas find hard to put into words?", options: ["*Having an office with a view above the clouds", "The salary", "The uniform"] },
      { q: "What must pilots be able to do under pressure?", options: ["*Make calm, quick decisions", "Speak many languages", "Repair the engines"] },
      { q: "What do pilots practise in flight simulators?", options: ["*Handling emergencies", "Serving food", "Learning languages"] },
      { q: "How much can self-funded training cost?", options: ["*As much as a house", "Nothing", "As much as a bike"] },
      { q: "What may airlines do during a crisis?", options: ["*Stop hiring altogether", "Hire more pilots", "Train pilots for free"] },
      { q: "What can put a strain on family life?", options: ["*Working nights, weekends and holidays, and being away", "The salary", "The training"] },
      { q: "What does crossing time zones regularly lead to?", options: ["*Jet lag and disrupted sleep", "Better health", "More holidays"] },
      { q: "What would Jonas rather choose?", options: ["*A difficult job he's passionate about", "An easy job", "A well-paid job"] }
    ],
    finish: [
      "But I've also learned that a childhood dream | isn't always a sensible career choice.",
      "Imagine finishing work | and then having a free afternoon in Tokyo or Cape Town.",
      "Personally, I find the idea that the learning never ends | exciting rather than intimidating.",
      "In many countries, training can take a couple of years or more, and if you pay for it yourself, | it can cost as much as a house.",
      "Some people also wonder whether, in the long term, | aircraft might be flown with fewer pilots on board as technology develops.",
      "However, I'd rather choose a difficult job that I'm passionate about | than an easy one that bores me."
    ]
  },

  /* ============================== 42  MY PART-TIME JOB */
  {
    id: "part-time-job-a1",
    title: "My Part-time Job",
    level: "A1",
    topic: "Work",
    grammar: ["Present Simple"],
    intro: "Ollie works in a café every Saturday.",
    text: `Hi, I'm Ollie. I'm fifteen, and I have a part-time job. I work in a small café near my house.

I work on Saturdays. I start at nine o'clock and finish at one o'clock. I don't work on school days.

At the café, I clean the tables, and I wash the cups. Sometimes I make toast and sandwiches. I don't make coffee. That's my boss's job!

My boss is nice, and the customers are friendly. Some old people come every Saturday. They always say hello.

I like my job because I earn money. I want to buy a new bike. Do you have a job?`,
    questions: [
      { q: "How old is Ollie?", options: ["Thirteen", "*Fifteen", "Seventeen"] },
      { q: "Where does Ollie work?", options: ["In a shop", "*In a café", "In a hotel"] },
      { q: "When does he work?", options: ["*On Saturdays", "On Sundays", "On school days"] },
      { q: "What time does he start?", options: ["At eight o'clock", "*At nine o'clock", "At ten o'clock"] },
      { q: "What time does he finish?", options: ["At twelve o'clock", "*At one o'clock", "At five o'clock"] },
      { q: "What does Ollie wash?", options: ["The floor", "*The cups", "The windows"] },
      { q: "What does he sometimes make?", options: ["Coffee", "*Toast and sandwiches", "Cakes"] },
      { q: "Who makes the coffee?", options: ["Ollie", "*His boss", "The customers"] },
      { q: "Who comes every Saturday?", options: ["His friends", "*Some old people", "His parents"] },
      { q: "What does Ollie want to buy?", options: ["A phone", "*A new bike", "A computer game"] }
    ],
    finish: [
      "I work in a small café | near my house.",
      "I start at nine o'clock and | finish at one o'clock.",
      "At the café, I clean the tables, and | I wash the cups.",
      "My boss is nice, and | the customers are friendly.",
      "I like my job because | I earn money."
    ]
  },

  {
    id: "part-time-job-a2",
    title: "My Part-time Job",
    level: "A2",
    topic: "Work",
    grammar: ["Present Simple", "Present Continuous"],
    intro: "Ollie's Saturday mornings in a busy café.",
    text: `Hi, I'm Ollie, and I'm fifteen. Every Saturday morning, while my friends are still in bed, I work in a little café on our high street.

My shift starts at nine o'clock. First, I put the chairs out and clean the tables. When customers arrive, I take their orders and carry the food to their tables. I don't make the coffee, because the machine is complicated, but I'm learning.

The best part of the job is the people. We have lots of regular customers. There's an old man who always orders tea and a scone, and he always tells me a joke. The worst part is washing up after lunch. There are always piles of plates!

I earn some money every week, and I'm saving for a new bike. My parents say the job teaches me to be responsible. I think it teaches me to be patient!`,
    questions: [
      { q: "What are Ollie's friends doing on Saturday mornings?", options: ["*They're still in bed", "They're playing football", "They're at school"] },
      { q: "Where is the café?", options: ["Near the beach", "*On the high street", "At the station"] },
      { q: "What time does his shift start?", options: ["At eight o'clock", "*At nine o'clock", "At ten o'clock"] },
      { q: "What does he do first?", options: ["*He puts the chairs out and cleans the tables", "He makes coffee", "He washes up"] },
      { q: "Why doesn't he make the coffee?", options: ["*The machine is complicated", "He doesn't like coffee", "His boss says no"] },
      { q: "What is the best part of the job?", options: ["The money", "*The people", "The food"] },
      { q: "What does the old man always order?", options: ["Coffee and cake", "*Tea and a scone", "A sandwich"] },
      { q: "What is the worst part?", options: ["*Washing up after lunch", "Getting up early", "Talking to customers"] },
      { q: "What is Ollie saving for?", options: ["A phone", "*A new bike", "A holiday"] },
      { q: "What do his parents say the job teaches him?", options: ["To be patient", "*To be responsible", "To cook"] }
    ],
    finish: [
      "My shift starts | at nine o'clock.",
      "First, I put the chairs out | and clean the tables.",
      "We have lots of | regular customers.",
      "The worst part is | washing up after lunch.",
      "I earn some money every week, and | I'm saving for a new bike."
    ]
  },

  {
    id: "part-time-job-b1",
    title: "My Part-time Job",
    level: "B1",
    topic: "Work",
    grammar: ["Present Simple", "Present Continuous", "Present Perfect"],
    intro: "What Ollie has learned from six months of Saturday work.",
    text: `Hi, I'm Ollie. I'm fifteen, and for the past six months I've worked every Saturday in a small café on our high street. In Britain, teenagers my age can do light work for a few hours, as long as it doesn't affect school.

My shift starts at nine. I set up the tables, take orders and serve customers. I'm not allowed to use the coffee machine on my own yet, but the owner is teaching me how it works.

What surprised me most is how much I enjoy the customers. Some of them come in at exactly the same time every week and order exactly the same thing. One elderly man insists on telling me a terrible joke every Saturday, and I've started looking forward to it.

Working has also taught me a lot about money. When I spend a whole morning earning enough for a pair of trainers, I think much more carefully before buying them. I've started writing down what I spend each week, and I'm saving about half of everything I earn.

Of course, it isn't always fun. Washing up after the lunch rush is exhausting, and I sometimes wish I could sleep in like my friends.

But earning my own money feels great. I'm saving for a bike, and I've learned to stay calm when everything happens at once.`,
    questions: [
      { q: "How long has Ollie worked at the café?", options: ["Two weeks", "*Six months", "Two years"] },
      { q: "What can teenagers his age do in Britain?", options: ["Work full-time", "*Do light work for a few hours", "Work only in the summer"] },
      { q: "What is the condition?", options: ["*The work mustn't affect school", "They must be sixteen", "They need a car"] },
      { q: "What isn't Ollie allowed to do yet?", options: ["Take orders", "*Use the coffee machine on his own", "Serve customers"] },
      { q: "Who is teaching him?", options: ["*The owner", "His mother", "Another teenager"] },
      { q: "What surprised Ollie most?", options: ["*How much he enjoys the customers", "How much money he earns", "How busy the café is"] },
      { q: "What do some customers do every week?", options: ["*Come at the same time and order the same thing", "Leave big tips", "Complain about the food"] },
      { q: "What does the elderly man do every Saturday?", options: ["He brings Ollie a present", "*He tells Ollie a terrible joke", "He orders a big lunch"] },
      { q: "What is exhausting?", options: ["Taking orders", "*Washing up after the lunch rush", "Opening the café"] },
      { q: "What has Ollie learned?", options: ["To make cakes", "*To stay calm when everything happens at once", "To speak French"] },
      { q: "How has working changed the way Ollie spends money?", options: ["*He thinks more carefully before buying things", "He spends more", "He doesn't care about money"] },
      { q: "How much of what he earns does Ollie save?", options: ["*About half", "All of it", "Nothing"] }
    ],
    finish: [
      "I set up the tables, | take orders and serve customers.",
      "I'm not allowed to use the coffee machine on my own yet, but | the owner is teaching me how it works.",
      "What surprised me most is | how much I enjoy the customers.",
      "Washing up after the lunch rush is exhausting, and | I sometimes wish I could sleep in like my friends.",
      "But earning my own money | feels great."
    ]
  },

  {
    id: "part-time-job-b2",
    title: "My Part-time Job",
    level: "B2",
    topic: "Work",
    grammar: ["Present Simple", "Present Perfect", "Modal Verbs", "Passive"],
    intro: "Ollie talks about his Saturday café job, the rules for working teenagers and what he's learned.",
    text: `Hi, I'm Ollie, and I'm fifteen. For the last six months, I've spent every Saturday working in a small independent café on our high street. When I first told my friends, some of them thought I was mad. Why would anyone give up their weekend lie-in to wipe tables? But I've learned more from this job than from almost anything else I've done.

First, a bit about the rules, because a lot of people don't realise that teenagers in Britain can legally work at all. In general, young people can start doing part-time work from the age of thirteen, but there are strict limits designed to protect their education and health. You can't work during school hours, and on school days the number of hours is very limited. On Saturdays and during the holidays, you're allowed to work longer, but there's still a weekly maximum, and you must have a proper break. Certain jobs, such as those involving dangerous machinery, are off-limits entirely. In many areas, employers also need a permit from the local council before a young person can start. Honestly, I found it reassuring that someone had thought about all this.

My shift begins at nine. I arrive a few minutes early, put on my apron and help set up: wiping tables, filling sugar bowls, arranging cakes in the display cabinet and writing the day's specials on the chalkboard outside. Then the doors open. I take orders, serve food and drinks, clear tables and, at the end of the day, help to clean up. I'm not yet allowed to operate the professional coffee machine on my own, but the owner, Maria, has started teaching me. Apparently, a good cappuccino requires much more skill than I'd imagined.

The part I enjoy most is something I never expected: the customers. A café, I've discovered, is a small community. There's a group of retired women who meet at exactly ten thirty every week and always order the same thing. There's a young dad who comes in with twin toddlers and an expression of total exhaustion. And there's an elderly man called Frank, who tells me a dreadful joke every single Saturday. I've started writing them down.

Of course, it isn't all fun. The lunchtime rush can be chaotic, with a queue at the counter, orders piling up and someone inevitably spilling a drink. Washing up afterwards is exhausting. And there are mornings when I'd give anything to stay in bed like my friends.

But the benefits far outweigh the disadvantages. Earning my own money has changed the way I think about spending it. When a pair of trainers costs a whole morning of work, you start asking whether you really need them. I'm saving about half of my wages for a new bike. More importantly, I've become more confident talking to adults, better at staying calm under pressure, and much more patient. And I've gained huge respect for everyone who works in hospitality.`,
    questions: [
      { q: "What did some of Ollie's friends think when he got the job?", options: ["*That he was mad", "That he was lucky", "That he was lazy"] },
      { q: "From what age can young people in Britain generally start part-time work?", options: ["*Thirteen", "Ten", "Sixteen"] },
      { q: "Why are there strict limits on teenage work?", options: ["*To protect their education and health", "To help employers", "To save money"] },
      { q: "What do employers in many areas need?", options: ["*A permit from the local council", "A letter from the school", "A doctor's note"] },
      { q: "How did Ollie feel about all the rules?", options: ["*Reassured", "Annoyed", "Confused"] },
      { q: "What does Ollie do before the doors open?", options: ["*Wipes tables, fills sugar bowls and arranges cakes", "Makes coffee", "Counts money"] },
      { q: "What is Ollie not yet allowed to do on his own?", options: ["*Operate the professional coffee machine", "Take orders", "Clean tables"] },
      { q: "What has Ollie discovered a café is?", options: ["*A small community", "A boring place", "A difficult business"] },
      { q: "What does Frank do every Saturday?", options: ["*Tells Ollie a dreadful joke", "Orders a cappuccino", "Brings his twins"] },
      { q: "What happens during the lunchtime rush?", options: ["*It can be chaotic", "Nothing", "The café closes"] },
      { q: "How much of his wages is Ollie saving?", options: ["*About half", "All of it", "None"] },
      { q: "What has Ollie gained huge respect for?", options: ["*Everyone who works in hospitality", "His teachers", "His parents"] }
    ],
    finish: [
      "When I first told my friends, some of them thought I was mad. | Why would anyone give up their weekend lie-in to wipe tables?",
      "In general, young people can start doing part-time work from the age of thirteen, | but there are strict limits designed to protect their education and health.",
      "Apparently, a good cappuccino requires | much more skill than I'd imagined.",
      "There's a young dad who comes in with twin toddlers | and an expression of total exhaustion.",
      "When a pair of trainers costs a whole morning of work, | you start asking whether you really need them.",
      "And I've gained huge respect | for everyone who works in hospitality."
    ]
  },

  /* ============================== 43  MY PHONE AND ME */
  {
    id: "my-phone-and-me-a1",
    title: "My Phone and Me",
    level: "A1",
    topic: "Technology",
    grammar: ["Present Simple", "Past Simple"],
    intro: "Lucy uses her phone a lot. Now she has new rules.",
    text: `Hi! I'm Lucy. I'm fourteen years old. I love my phone. I watch videos on it every day.

Last month, my phone told me my screen time. It was five hours a day! That is a lot.

Now I have new rules. When I do my homework, my phone is in the kitchen. At nine o'clock, I turn my phone off.

The first days were hard. But now I sleep better, and I finish my homework fast. I play the guitar again, too. I love music!

I still like my phone. But I don't use it all the time. How many hours do you use your phone?`,
    questions: [
      { q: "How old is Lucy?", options: ["*Fourteen", "Twelve", "Four"] },
      { q: "What does Lucy watch on her phone?", options: ["*Videos", "Films", "The news"] },
      { q: "How many hours a day was her screen time?", options: ["Two", "Three", "*Five"] },
      { q: "Where is her phone when she does her homework?", options: ["*In the kitchen", "In her bedroom", "In her bag"] },
      { q: "When does she turn her phone off?", options: ["At eight o'clock", "*At nine o'clock", "At ten o'clock"] },
      { q: "How were the first days?", options: ["*Hard", "Easy", "Boring"] },
      { q: "How does she sleep now?", options: ["*Better", "Worse", "The same"] },
      { q: "What does she play again?", options: ["Football", "*The guitar", "Computer games"] },
      { q: "What does Lucy love?", options: ["*Music", "Sport", "Dogs"] },
      { q: "Does Lucy still like her phone?", options: ["*Yes, she does", "No, she doesn't", "She hasn't got a phone"] }
    ],
    finish: [
      "I watch videos | on it every day.",
      "When I do my homework, | my phone is in the kitchen.",
      "At nine o'clock, | I turn my phone off.",
      "But now I sleep better, | and I finish my homework fast.",
      "But I don't use it | all the time."
    ]
  },

  {
    id: "my-phone-and-me-a2",
    title: "My Phone and Me",
    level: "A2",
    topic: "Technology",
    grammar: ["Past Simple"],
    intro: "Lucy is surprised by her screen time, so she tries something new.",
    text: `Hi, I'm Lucy, and I'm fourteen. Last month, my phone showed me my screen time for the week. I was really surprised. I was on my phone for almost five hours every day! Most of the time, I watched short videos.

The problem is that the videos never stop. When one finishes, another one starts. Then suddenly it's eleven o'clock at night.

So I tried something new for two weeks. When I did my homework, I left my phone in the kitchen. I also turned it off one hour before bed. The first few days were very difficult.

But then things got better. I finished my homework faster, and I slept better too. I also started playing the guitar again.

I still love my phone, but now I decide when I use it. Why don't you check your screen time today?`,
    questions: [
      { q: "How old is Lucy?", options: ["Twelve", "*Fourteen", "Sixteen"] },
      { q: "How long was she on her phone every day?", options: ["About two hours", "*Almost five hours", "Eleven hours"] },
      { q: "What did she watch most of the time?", options: ["Films", "*Short videos", "Music videos"] },
      { q: "What happens when one video finishes?", options: ["*Another one starts", "The phone turns off", "She goes to sleep"] },
      { q: "How long did she try something new?", options: ["One week", "*Two weeks", "One month"] },
      { q: "Where did she leave her phone when she did her homework?", options: ["In her bag", "*In the kitchen", "In the bathroom"] },
      { q: "When did she turn her phone off?", options: ["*One hour before bed", "After dinner", "At eleven o'clock"] },
      { q: "How were the first few days?", options: ["Easy", "*Very difficult", "Fun"] },
      { q: "Which instrument does she play?", options: ["The piano", "The drums", "*The guitar"] },
      { q: "What does she ask you to do?", options: ["*Check your screen time", "Turn off your phone forever", "Watch fewer films"] }
    ],
    finish: [
      "Most of the time, | I watched short videos.",
      "When one finishes, | another one starts.",
      "When I did my homework, | I left my phone in the kitchen.",
      "I finished my homework faster, | and I slept better too.",
      "I still love my phone, but now | I decide when I use it."
    ]
  },

  {
    id: "my-phone-and-me-b1",
    title: "My Phone and Me",
    level: "B1",
    topic: "Technology",
    grammar: ["Past Simple"],
    intro: "Lucy finds out how much time she really spends on her phone.",
    audio: "audio/my-phone-and-me-b1.mp3",
    audioCredit: "Voice made with ElevenLabs (elevenlabs.io)",
    text: `Hi, I'm Lucy, and I'm fourteen. Last month, my phone showed me a weekly report of my screen time. I was shocked. I was spending almost five hours a day on my phone, and most of that time was on short videos.

At first, I didn't believe it. But the videos never stop. One finishes and another one starts, and suddenly it's eleven o'clock at night.

So I decided to try an experiment. For two weeks, I left my phone in the kitchen when I did my homework, and I turned it off one hour before bed. The first few days were really hard. I kept reaching for my phone without thinking.

But then something changed. I finished my homework much faster, and I started sleeping better. I even picked up my guitar again, which I hadn't played for months.

I still love my phone, and I still watch videos. But now I decide when to use it. It doesn't decide for me. Maybe you could check your screen time today. You might be surprised too.`,
    questions: [
      { q: "How old is Lucy?", options: ["Thirteen", "*Fourteen", "Fifteen"] },
      { q: "What showed Lucy her screen time?", options: ["Her teacher", "*A weekly report on her phone", "Her parents"] },
      { q: "How much time was she spending on her phone?", options: ["About two hours a day", "*Almost five hours a day", "Eleven hours a day"] },
      { q: "What did she spend most of that time doing?", options: ["Chatting with friends", "Playing games", "*Watching short videos"] },
      { q: "Why is it easy to watch too many videos?", options: ["*When one finishes, another one starts", "The videos are very long", "Her friends keep sending her videos"] },
      { q: "How long did her experiment last?", options: ["One week", "*Two weeks", "One month"] },
      { q: "Where did she leave her phone when she did her homework?", options: ["In her bedroom", "*In the kitchen", "At school"] },
      { q: "When did she turn her phone off?", options: ["*One hour before bed", "Straight after school", "At eleven o'clock"] },
      { q: "How were the first few days?", options: ["*Really hard", "Very easy", "Boring but easy"] },
      { q: "What did she start doing again?", options: ["Drawing", "*Playing the guitar", "Playing football"] },
      { q: "What does Lucy suggest at the end?", options: ["Stop using your phone completely", "*Check your own screen time", "Buy a new phone"] }
    ],
    finish: [
      "Last month, my phone showed me | a weekly report of my screen time.",
      "One finishes and | another one starts.",
      "For two weeks, I left my phone in the kitchen | when I did my homework.",
      "I kept reaching for my phone | without thinking.",
      "I finished my homework much faster, | and I started sleeping better."
    ]
  },

  {
    id: "my-phone-and-me-b2",
    title: "My Phone and Me",
    level: "B2",
    topic: "Technology",
    grammar: ["Past Simple", "Past Continuous", "Past Perfect", "Conditionals"],
    intro: "Lucy investigates why phones are so hard to put down, and how she took back control.",
    text: `Hi, I'm Lucy, and I'm fourteen. A few months ago, my phone sent me its usual weekly screen-time report, and for once I actually read it. I was spending an average of almost five hours a day on my phone. That's roughly thirty-five hours a week, nearly as long as a full-time job. Most of it was on short-video apps. What disturbed me most was that I couldn't remember a single thing I'd watched.

My first reaction was denial. Surely the report was wrong. But when I started paying attention, I noticed how often I picked up my phone without deciding to. I'd unlock it to check the time and look up twenty minutes later, having forgotten why I'd opened it.

So I decided to find out why it's so hard to stop. It turns out that many apps are designed, quite deliberately, to keep us scrolling. Their business model depends on our attention, because the longer we stay, the more adverts they can show us. One technique is the endless feed: there's no natural stopping point, so the next video simply starts. Another is unpredictability. You never know whether the next clip will be boring or hilarious, and psychologists have long known that unpredictable rewards are particularly hard to resist. Notifications, likes and streaks all play on our desire for social approval and our fear of missing out.

Once I understood this, I stopped feeling quite so guilty and started feeling slightly annoyed. I didn't want an algorithm making my decisions. So I designed an experiment. For two weeks, I'd leave my phone in the kitchen while doing homework, and I'd switch it off an hour before bed. I also turned off every notification except messages from real people.

The first few days were surprisingly difficult. I kept reaching for my pocket, only to remember the phone wasn't there. I felt restless and, honestly, a bit bored. But by the end of the first week, things began to shift. My homework, which used to drag on all evening, was finished in about half the time, because I wasn't constantly interrupted. I fell asleep more easily and woke up feeling less tired. Researchers still debate exactly how screens affect sleep, but for me, the difference was obvious. And with all that extra time, I picked up my guitar again, which had been gathering dust for months.

I want to be clear: I'm not against phones. Mine helps me stay in touch with friends, find information and listen to music, and I still enjoy watching videos. The difference is that I now make conscious choices about when and how I use it. The phone no longer decides for me.

So, here's my challenge. Check your own screen time today, and ask yourself honestly whether you're happy with the answer. If not, try changing just one small habit for a week. You might be surprised by what you get back.`,
    questions: [
      { q: "How much time was Lucy spending on her phone each day?", options: ["*Almost five hours", "Two hours", "Eight hours"] },
      { q: "What disturbed Lucy most?", options: ["*She couldn't remember anything she'd watched", "The battery was always low", "Her parents were angry"] },
      { q: "What was Lucy's first reaction to the report?", options: ["*Denial", "Pride", "Laughter"] },
      { q: "Why are many apps designed to keep us scrolling?", options: ["*Their business model depends on our attention", "To help us learn", "To save battery"] },
      { q: "What is the endless feed?", options: ["*A feed with no natural stopping point", "A list of food videos", "A type of advert"] },
      { q: "Why are unpredictable rewards hard to resist?", options: ["*You never know if the next clip will be boring or hilarious", "They're very short", "They're free"] },
      { q: "What do notifications, likes and streaks play on?", options: ["*Our desire for social approval and fear of missing out", "Our love of music", "Our need for sleep"] },
      { q: "How did Lucy feel once she understood how apps work?", options: ["*Slightly annoyed", "Very guilty", "Frightened"] },
      { q: "Which notifications did Lucy keep on?", options: ["*Messages from real people", "All of them", "None"] },
      { q: "What happened to Lucy's homework?", options: ["*It was finished in about half the time", "It took longer", "She stopped doing it"] },
      { q: "What did Lucy pick up again?", options: ["*Her guitar", "Her paintbrush", "Her tennis racket"] },
      { q: "What is Lucy's challenge?", options: ["*Check your screen time and change one small habit for a week", "Delete all apps", "Give your phone away"] }
    ],
    finish: [
      "That's roughly thirty-five hours a week, | nearly as long as a full-time job.",
      "I'd unlock it to check the time and look up twenty minutes later, | having forgotten why I'd opened it.",
      "Their business model depends on our attention, because the longer we stay, | the more adverts they can show us.",
      "Once I understood this, I stopped feeling quite so guilty | and started feeling slightly annoyed.",
      "My homework, which used to drag on all evening, | was finished in about half the time, because I wasn't constantly interrupted.",
      "If not, try changing just one small habit for a week. | You might be surprised by what you get back."
    ]
  },

  /* ============================== 44  MY TOWN */
  {
    id: "my-town-a1",
    title: "My Town",
    level: "A1",
    topic: "London",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Sophie lives in Greenwich, in London.",
    text: `Hi, I'm Sophie. I live in Greenwich. It's a part of London, next to the River Thames.

Greenwich has a big, beautiful park. There are lots of trees, and there are deer, too! At the top of the hill, you can see all of London.

There's a famous old ship called the Cutty Sark. You can go on the ship and learn about its history.

There's also a market. At the weekend, I go there with my mum. We buy food, and I look at the jewellery.

I love Greenwich. It's quiet, but the centre of London is very near.`,
    questions: [
      { q: "Where does Sophie live?", options: ["In Camden", "*In Greenwich", "In Oxford"] },
      { q: "What river is Greenwich next to?", options: ["*The Thames", "The Mill", "The Severn"] },
      { q: "What animals are in the park?", options: ["Horses", "*Deer", "Lions"] },
      { q: "What can you see from the top of the hill?", options: ["*All of London", "The sea", "France"] },
      { q: "What is the Cutty Sark?", options: ["A museum", "*A famous old ship", "A park"] },
      { q: "What can you do on the ship?", options: ["Sleep", "*Learn about its history", "Eat"] },
      { q: "When does Sophie go to the market?", options: ["On Monday", "*At the weekend", "Every day"] },
      { q: "Who does she go with?", options: ["Her friends", "*Her mum", "Her brother"] },
      { q: "What does Sophie look at?", options: ["Books", "*Jewellery", "Clothes"] },
      { q: "What is Greenwich like?", options: ["Noisy", "*Quiet", "Boring"] }
    ],
    finish: [
      "It's a part of London, | next to the River Thames.",
      "There are lots of trees, and | there are deer, too!",
      "At the top of the hill, | you can see all of London.",
      "At the weekend, | I go there with my mum.",
      "It's quiet, but | the centre of London is very near."
    ]
  },

  {
    id: "my-town-a2",
    title: "My Town",
    level: "A2",
    topic: "London",
    grammar: ["Present Simple", "There is / There are", "Past Simple"],
    intro: "Sophie gives us a tour of Greenwich, the home of time.",
    text: `Hi, I'm Sophie, and I live in Greenwich, in south-east London. Lots of tourists visit Greenwich, and I can understand why.

The most famous place is the Royal Observatory, at the top of Greenwich Park. There's a line on the ground there called the Prime Meridian. It divides the world into east and west, and you can stand with one foot in each half! Greenwich Mean Time, or GMT, also comes from here.

Down by the river, there's the Cutty Sark, a fast sailing ship that carried tea from China more than a hundred years ago. Near the ship, there's a market with food from all over the world. My favourite is the Thai noodle stall.

My favourite secret is the foot tunnel. It goes under the River Thames, and you can walk to the other side in about ten minutes. It's a bit creepy, but it's fun.

The only problem? In summer, it's very crowded. But in winter, it's ours again.`,
    questions: [
      { q: "Where in London is Greenwich?", options: ["North-west", "*South-east", "In the centre"] },
      { q: "What is at the top of Greenwich Park?", options: ["*The Royal Observatory", "The Cutty Sark", "A market"] },
      { q: "What is the Prime Meridian?", options: ["A road", "*A line that divides the world into east and west", "A river"] },
      { q: "What can you do there?", options: ["*Stand with one foot in each half of the world", "Buy tea", "See the stars"] },
      { q: "What does GMT stand for?", options: ["*Greenwich Mean Time", "Great Modern Town", "Green Market Tour"] },
      { q: "What did the Cutty Sark carry?", options: ["People", "*Tea from China", "Gold"] },
      { q: "What is Sophie's favourite market stall?", options: ["Pizza", "*Thai noodles", "Cakes"] },
      { q: "Where does the foot tunnel go?", options: ["Under the park", "*Under the River Thames", "Under the market"] },
      { q: "How long does it take to walk to the other side?", options: ["One minute", "*About ten minutes", "An hour"] },
      { q: "What is the problem in summer?", options: ["It's too hot", "*It's very crowded", "The tunnel closes"] }
    ],
    finish: [
      "Lots of tourists visit Greenwich, and | I can understand why.",
      "It divides the world into east and west, and | you can stand with one foot in each half!",
      "Near the ship, there's a market | with food from all over the world.",
      "It goes under the River Thames, and | you can walk to the other side in about ten minutes.",
      "The only problem? | In summer, it's very crowded."
    ]
  },

  {
    id: "my-town-b1",
    title: "My Town",
    level: "B1",
    topic: "London",
    grammar: ["Present Simple", "Passive", "Past Simple"],
    intro: "Sophie explains why Greenwich is the place where the world's time begins.",
    text: `Hi, I'm Sophie. I live in Greenwich, a riverside area in south-east London, and I like to tell people that I live where the world's time begins. It sounds like a boast, but it's true.

At the top of Greenwich Park stands the Royal Observatory, built in the sixteen seventies to help sailors work out their position at sea. In the nineteenth century, countries agreed to use the line through the observatory, the Prime Meridian, as zero degrees longitude. Every place on Earth is measured as east or west of it, and Greenwich Mean Time became the basis for time zones. Tourists queue to take photos standing across the line.

Down the hill, by the Thames, is the Cutty Sark, one of the fastest sailing ships of the Victorian age, which carried tea from China and wool from Australia. Nearby, Greenwich Market is full of street food, art and vintage stalls.

My favourite spot, though, is a little odd. It's a pedestrian tunnel built over a hundred years ago under the Thames, so that dock workers could get to work. It's echoey and slightly spooky, but walking under a river never gets boring.

Greenwich gets packed with visitors, but early on a winter morning, with mist over the river, it's magical.`,
    questions: [
      { q: "What does Sophie like to tell people?", options: ["*She lives where the world's time begins", "She lives in the biggest park", "She lives near the Queen"] },
      { q: "When was the Royal Observatory built?", options: ["*In the sixteen seventies", "In the nineteenth century", "In the nineteen seventies"] },
      { q: "Why was it built?", options: ["*To help sailors work out their position at sea", "For tourists", "For the king"] },
      { q: "What did countries agree in the nineteenth century?", options: ["*To use the Prime Meridian as zero degrees longitude", "To build a new observatory", "To close the park"] },
      { q: "What became the basis for time zones?", options: ["*Greenwich Mean Time", "The Cutty Sark", "The Thames"] },
      { q: "What did the Cutty Sark carry?", options: ["*Tea from China and wool from Australia", "Gold and silver", "Soldiers"] },
      { q: "What is Greenwich Market full of?", options: ["*Street food, art and vintage stalls", "Fish", "Cars"] },
      { q: "Why was the pedestrian tunnel built?", options: ["*So that dock workers could get to work", "For tourists", "For trains"] },
      { q: "What is the tunnel like?", options: ["Bright and modern", "*Echoey and slightly spooky", "Very short"] },
      { q: "When is Greenwich magical, according to Sophie?", options: ["*Early on a winter morning", "On summer afternoons", "At midnight"] }
    ],
    finish: [
      "At the top of Greenwich Park stands the Royal Observatory, | built in the sixteen seventies to help sailors work out their position at sea.",
      "Every place on Earth is measured as east or west of it, and | Greenwich Mean Time became the basis for time zones.",
      "Nearby, Greenwich Market is full of | street food, art and vintage stalls.",
      "It's echoey and slightly spooky, but | walking under a river never gets boring.",
      "Greenwich gets packed with visitors, but | early on a winter morning, with mist over the river, it's magical."
    ]
  },

  {
    id: "my-town-b2",
    title: "My Town",
    level: "B2",
    topic: "London",
    grammar: ["Past Simple", "Passive", "Present Perfect", "Relative Clauses"],
    intro: "Sophie on Greenwich's history, its contrasts and what it's really like to grow up there.",
    text: `Hi, I'm Sophie, and I've lived in Greenwich, in south-east London, my whole life. When I tell people where I'm from, they usually mention one of two things: the Prime Meridian or the market. Both are fair, but there's a lot more to the place than its postcards.

Greenwich has been important for centuries. Henry the Eighth was born in a royal palace that once stood by the river here, and later the area became a centre for the navy. Its most famous building, the Royal Observatory, was founded in the sixteen seventies, at a time when sailors had no reliable way of calculating how far east or west they'd travelled. Astronomers here worked on that problem for generations. Eventually, in the eighteen eighties, an international conference chose the line running through the observatory as the Prime Meridian, the zero point for measuring longitude. That's why clocks all over the world were once set according to Greenwich Mean Time, and why visitors queue to stand with one foot in the eastern hemisphere and the other in the western.

Down by the river is the Cutty Sark, a Victorian sailing ship built for speed. It raced tea back from China and later carried wool from Australia, and it's now raised up on supports so you can walk right underneath its hull. Close by, Greenwich Market, which has been trading for well over a century, sells everything from handmade jewellery to dumplings.

But what I love most are the less obvious things. There's a foot tunnel that runs beneath the Thames, opened in nineteen oh two so that workers could reach the docks on the other side. The tiled walls echo, the lifts are ancient, and walking under thousands of tonnes of river water is slightly unnerving in the best way. Then there's the view from the top of the park. On a clear evening, you can see the skyscrapers of the City and Canary Wharf, all glass and money, from a hill where deer still graze. That contrast between old and new sums Greenwich up for me.

Growing up here isn't all picturesque, though. Rents are high, and many people I know have had to move further out. In summer, the tourist crowds can make it hard to get on a bus. But when the visitors go home and the river goes quiet, I can't imagine living anywhere else.`,
    questions: [
      { q: "What do people usually mention when Sophie says where she's from?", options: ["*The Prime Meridian or the market", "The football team", "The weather"] },
      { q: "Who was born in a royal palace in Greenwich?", options: ["Queen Victoria", "*Henry the Eighth", "Shakespeare"] },
      { q: "What problem did sailors have in the sixteen seventies?", options: ["*They couldn't calculate how far east or west they'd travelled", "They had no ships", "They couldn't swim"] },
      { q: "What did an international conference choose in the eighteen eighties?", options: ["*The line through the observatory as the Prime Meridian", "A new capital city", "The fastest ship"] },
      { q: "What was the Cutty Sark built for?", options: ["Fishing", "*Speed", "War"] },
      { q: "What can you do at the Cutty Sark today?", options: ["*Walk right underneath its hull", "Sail on it", "Sleep on it"] },
      { q: "How long has Greenwich Market been trading?", options: ["Ten years", "*Well over a century", "Since the sixteen seventies"] },
      { q: "When was the foot tunnel opened?", options: ["*In nineteen oh two", "In eighteen eighty", "In nineteen fifty"] },
      { q: "How does Sophie describe walking under the river?", options: ["Frightening", "*Slightly unnerving in the best way", "Boring"] },
      { q: "What can you see from the top of the park on a clear evening?", options: ["*The skyscrapers of the City and Canary Wharf", "The sea", "Paris"] },
      { q: "What sums Greenwich up for Sophie?", options: ["*The contrast between old and new", "The crowds", "The weather"] },
      { q: "What problem does Sophie mention about growing up there?", options: ["*High rents", "Too much rain", "No schools"] }
    ],
    finish: [
      "Both are fair, but | there's a lot more to the place than its postcards.",
      "Its most famous building, the Royal Observatory, was founded in the sixteen seventies, | at a time when sailors had no reliable way of calculating how far east or west they'd travelled.",
      "It raced tea back from China and | later carried wool from Australia",
      "The tiled walls echo, the lifts are ancient, and | walking under thousands of tonnes of river water is slightly unnerving in the best way.",
      "That contrast between old and new | sums Greenwich up for me.",
      "But when the visitors go home and the river goes quiet, | I can't imagine living anywhere else."
    ]
  },

  /* ============================== 45  ONE EXTRA HOUR */
  {
    id: "one-extra-hour-a1",
    title: "One Extra Hour",
    level: "A1",
    topic: "What would you do?",
    grammar: ["Modal Verbs", "Present Simple"],
    intro: "Sofia has three ideas for one extra hour every day.",
    text: `Hi, I'm Sofia. What can you do with one extra hour every day? I have three ideas.

Idea one: I can sleep. I am always tired in the morning. But sleeping is boring.

Idea two: I can cook. Now I only make toast and pasta. My grandma makes very good soup. She can teach me.

Idea three: I can go outside. In winter, I am at school all day. Then I do my homework. I can walk with my dog in the park.

I like idea two. Food makes people happy. One day, I want to cook dinner for my family.

What about you? What do you want to do with one extra hour?`,
    questions: [
      { q: "What is her name?", options: ["Lucy", "*Sofia", "Lily"] },
      { q: "How many ideas does she have?", options: ["Two", "*Three", "Four"] },
      { q: "When is she always tired?", options: ["*In the morning", "In the evening", "At lunchtime"] },
      { q: "What can she make now?", options: ["*Toast and pasta", "Pizza", "Soup and cake"] },
      { q: "Who makes very good soup?", options: ["Her mum", "*Her grandma", "Her dad"] },
      { q: "Where is she all day in winter?", options: ["At home", "*At school", "In the park"] },
      { q: "What does she do after school?", options: ["*Her homework", "Sport", "She cooks"] },
      { q: "Where can she walk with her dog?", options: ["*In the park", "In the city", "On the beach"] },
      { q: "Which idea does she like?", options: ["Idea one", "*Idea two", "Idea three"] },
      { q: "Who does she want to cook dinner for?", options: ["Her friends", "*Her family", "Her teacher"] }
    ],
    finish: [
      "I am always tired | in the morning.",
      "Now I only make | toast and pasta.",
      "My grandma makes | very good soup.",
      "I can walk with my dog | in the park.",
      "One day, I want to cook dinner | for my family."
    ]
  },

  {
    id: "one-extra-hour-a2",
    title: "One Extra Hour",
    level: "A2",
    topic: "What would you do?",
    grammar: ["Conditionals", "Past Simple"],
    intro: "If every day had one more hour, how would Sofia use it?",
    audio: "audio/one-extra-hour-a2.mp3",
    audioCredit: "Voice made with ElevenLabs (elevenlabs.io)",
    text: `Imagine you get one extra hour every day. What would you do with it? I'm Sofia, and I have thought about this question a lot.

My first idea was simple. I would sleep! I always feel tired in the morning, and I hate my alarm clock. But then I thought that sleeping is a bit boring.

My second idea was to learn something new. I have always wanted to cook properly, not just make toast and pasta. My grandmother makes amazing soup, and I would ask her to teach me.

My third idea was to spend more time outside. During the week, I'm at school all day, and then I do my homework. I almost never see the sun in winter! I would take my dog for a walk or ride my bike in the park.

In the end, I chose cooking. Food makes people happy, and one day I want to cook dinner for my whole family. But here is the funny thing. Maybe I don't need an extra hour. Maybe I just need to use my phone a little less!`,
    questions: [
      { q: "What is the speaker's name?", options: ["Lucy", "*Sofia", "Sarah"] },
      { q: "What was her first idea?", options: ["*To sleep", "To cook", "To go outside"] },
      { q: "Why did she change her mind about sleeping?", options: ["*She thought it was a bit boring", "Her parents said no", "She is never tired"] },
      { q: "What does she hate?", options: ["Cooking", "*Her alarm clock", "Her dog"] },
      { q: "What can she already make?", options: ["*Toast and pasta", "Soup", "Nothing at all"] },
      { q: "Who makes amazing soup?", options: ["Her mother", "*Her grandmother", "Her best friend"] },
      { q: "What does she do after school during the week?", options: ["She plays sport", "*She does her homework", "She watches TV"] },
      { q: "When does she almost never see the sun?", options: ["In summer", "*In winter", "At the weekend"] },
      { q: "What would she do outside?", options: ["Play tennis", "*Walk her dog or ride her bike", "Meet friends in town"] },
      { q: "Which idea did she choose in the end?", options: ["Sleeping", "Going outside", "*Cooking"] },
      { q: "What does she realise at the end?", options: ["*Maybe she should use her phone less", "She needs two extra hours", "Cooking is too difficult"] }
    ],
    finish: [
      "I always feel tired in the morning, | and I hate my alarm clock.",
      "I have always wanted to cook properly, | not just make toast and pasta.",
      "My grandmother makes amazing soup, | and I would ask her to teach me.",
      "I would take my dog for a walk | or ride my bike in the park.",
      "Maybe I just need | to use my phone a little less!"
    ]
  },

  {
    id: "one-extra-hour-b1",
    title: "One Extra Hour",
    level: "B1",
    topic: "What would you do?",
    grammar: ["Conditionals", "Present Perfect", "Past Simple"],
    intro: "Sofia thinks hard about how to use an extra hour, and gets a surprise.",
    text: `Imagine that every day suddenly had one extra hour. How would you spend it? I'm Sofia, and I've spent a surprising amount of time thinking about this question.

My first answer was obvious. I'd sleep! I'm exhausted every morning, and I honestly hate my alarm clock. But I soon realised that an extra hour of sleep wouldn't change my life very much.

My second idea was to learn a real skill. At the moment, I can only make toast and pasta. My grandmother cooks the most amazing vegetable soup, and I've always wanted her to teach me her secrets.

My friends had very different answers. My best friend, Klára, would practise the piano, because she has an important exam next spring. My brother would play video games, of course. And my dad said he'd simply sit in the garden with a cup of coffee and do absolutely nothing, which he says is a skill most people have forgotten.

My third idea was to spend more time outdoors. In winter, I leave home when it's dark and come back when it's dark. I'd love to take my dog for long walks or cycle through the park.

In the end, I chose cooking, because food brings people together. But here's the funny part. When I checked my phone, I realised I already have that extra hour. I just spend it scrolling!`,
    questions: [
      { q: "What question is Sofia thinking about?", options: ["*How she would spend an extra hour every day", "How to get up earlier", "How to save money"] },
      { q: "What was her first answer?", options: ["*Sleeping", "Cooking", "Going outside"] },
      { q: "Why did she change her mind about sleeping?", options: ["*It wouldn't change her life very much", "Her parents said no", "She already sleeps enough"] },
      { q: "How does she feel every morning?", options: ["Excited", "*Exhausted", "Hungry"] },
      { q: "What can she cook at the moment?", options: ["*Only toast and pasta", "Vegetable soup", "Nothing at all"] },
      { q: "What does her grandmother cook?", options: ["Pizza", "Cakes", "*Vegetable soup"] },
      { q: "What is the problem in winter?", options: ["It's too cold to cycle", "*She leaves and comes back home in the dark", "Her dog doesn't like snow"] },
      { q: "What would she like to do outdoors?", options: ["*Take her dog for long walks or cycle", "Play football", "Go skiing"] },
      { q: "What did she choose in the end?", options: ["Sleeping", "*Cooking", "Spending time outdoors"] },
      { q: "Why did she choose it?", options: ["It's easy", "*Food brings people together", "She wants to be a chef"] },
      { q: "What does she realise at the end?", options: ["*She already has an extra hour, but spends it scrolling", "She needs more sleep", "Her grandmother is too busy"] },
      { q: "What would Klára do with an extra hour?", options: ["*Practise the piano", "Play video games", "Sleep"] },
      { q: "What did Sofia's dad say he would do?", options: ["*Sit in the garden and do absolutely nothing", "Go running", "Work"] }
    ],
    finish: [
      "I'm exhausted every morning, and | I honestly hate my alarm clock.",
      "At the moment, | I can only make toast and pasta.",
      "In winter, I leave home when it's dark | and come back when it's dark.",
      "In the end, I chose cooking, | because food brings people together.",
      "When I checked my phone, | I realised I already have that extra hour."
    ]
  },

  {
    id: "one-extra-hour-b2",
    title: "One Extra Hour",
    level: "B2",
    topic: "What would you do?",
    grammar: ["Conditionals", "Present Simple", "Past Simple", "Past Perfect"],
    intro: "Sofia imagines what she'd do with an extra hour every day, and discovers something about time.",
    text: `Hi, I'm Sofia. Once a year, on the last Sunday in October, the clocks in Britain go back and we all get an extra hour. Most people simply sleep through it. But last October, lying in bed at what my body insisted was eight o'clock and my clock insisted was seven, I started wondering: what if every single day had an extra hour? What would I actually do with it? I ended up asking everyone I know, and the answers revealed a lot about them, and about me.

My first answer, I'll admit, was sleep. I'm one of those people who are exhausted every morning. My alarm goes off, I press snooze three times, and I drag myself out of bed feeling as though I've been run over. Scientists say that teenagers often need more sleep than adults, so I could probably justify it. But when I thought about it more carefully, I realised that an extra hour in bed wouldn't change my life. It would just make me slightly less grumpy at breakfast.

My second idea was to learn a genuinely useful skill. At the moment, my cooking repertoire consists of toast, pasta, and pasta with toast. My grandmother, on the other hand, makes a vegetable soup that people would cross the city for, and she's never written the recipe down. If I had an extra hour each day, I'd spend it in her kitchen, learning her secrets before they disappear.

My third idea was to spend more time outside. In winter, I leave home in the dark and come back in the dark, and some weeks I barely see daylight except through a classroom window. I'd love to take my dog for long walks or cycle along the river.

What fascinated me was how different other people's answers were. My best friend, Klára, would practise the piano for her exam. My brother, predictably, would play video games. My mum said she'd read a novel without being interrupted, which made everyone look slightly guilty. And my dad said he'd sit in the garden with a coffee and do absolutely nothing, which he insists is a forgotten art.

In the end, I chose cooking, because I love the idea that food connects people across generations. But then something rather uncomfortable happened. Out of curiosity, I checked the screen-time report on my phone. It showed that, on average, I was spending well over an hour a day scrolling through videos I couldn't even remember. In other words, I already had my extra hour. I'd just been giving it away without noticing.

So, last month, I made a deal with myself. Every time I want to open a video app, I'll ask if I'd rather spend those minutes doing something from my list. I don't always succeed. But I've learned to make Grandma's soup, and it's almost as good as hers.`,
    questions: [
      { q: "When do the clocks go back in Britain?", options: ["*On the last Sunday in October", "On the first of January", "In spring"] },
      { q: "What did Sofia start wondering?", options: ["*What she'd do if every day had an extra hour", "Why the clocks change", "How to sleep better"] },
      { q: "What does Sofia do when her alarm goes off?", options: ["*Presses snooze three times", "Gets up immediately", "Turns it off and sleeps all day"] },
      { q: "Why did Sofia decide extra sleep wasn't the best choice?", options: ["*It wouldn't change her life", "It's unhealthy", "Her parents wouldn't allow it"] },
      { q: "What does Sofia's cooking repertoire consist of?", options: ["*Toast and pasta", "Soup and cakes", "Nothing at all"] },
      { q: "Why does Sofia want to learn from her grandmother soon?", options: ["*Before the secrets disappear", "Because she's moving", "For a competition"] },
      { q: "Why does Sofia want to spend more time outside?", options: ["*In winter she barely sees daylight", "She wants to get fit", "Her dog needs training"] },
      { q: "What would Sofia's mum do with an extra hour?", options: ["*Read a novel without being interrupted", "Go shopping", "Work"] },
      { q: "What does Sofia's dad call doing absolutely nothing?", options: ["*A forgotten art", "A waste of time", "A bad habit"] },
      { q: "What did Sofia's screen-time report show?", options: ["*She spent over an hour a day scrolling", "She never used her phone", "She used it only for music"] },
      { q: "What had Sofia been doing with her extra hour?", options: ["*Giving it away without noticing", "Sleeping", "Cooking"] },
      { q: "What has Sofia learned to make?", options: ["*Grandma's soup", "Bread", "Pizza"] }
    ],
    finish: [
      "But last October, lying in bed at what my body insisted was eight o'clock | and my clock insisted was seven",
      "I'd spend it in her kitchen, | learning her secrets before they disappear.",
      "In winter, I leave home in the dark and come back in the dark, and some weeks | I barely see daylight except through a classroom window.",
      "My mum said she'd read a novel without being interrupted, | which made everyone look slightly guilty.",
      "In other words, I already had my extra hour. | I'd just been giving it away without noticing.",
      "But I've learned to make Grandma's soup, | and it's almost as good as hers."
    ]
  },

  /* ============================== 46  OUR EYES */
  {
    id: "eyes-a1",
    title: "Our Eyes",
    level: "A1",
    topic: "Health",
    grammar: ["Imperatives", "Present Simple", "Modal Verbs"],
    intro: "Zoe tells us how we see and how to look after our eyes.",
    text: `Hi, I'm Zoe. Today in science, we learned about our eyes. They're amazing!

Light goes into the eye through a small black hole. It's called the pupil. Then the light goes to the back of the eye. A nerve sends a message to the brain, and the brain makes a picture. That's how we see!

We must look after our eyes. Here are some tips. Read in good light. When you use a computer, look away from the screen sometimes. In the sun, wear sunglasses. And never look at the sun!

I wear glasses. I see the board at school much better with them.`,
    questions: [
      { q: "What did Zoe learn about in science?", options: ["*Our eyes", "Our ears", "Our hearts"] },
      { q: "How does light go into the eye?", options: ["*Through a small black hole", "Through the nose", "Through the skin"] },
      { q: "What is the small black hole called?", options: ["The lens", "*The pupil", "The nerve"] },
      { q: "Where does the light go then?", options: ["*To the back of the eye", "To the ear", "To the mouth"] },
      { q: "What sends a message to the brain?", options: ["*A nerve", "A muscle", "A bone"] },
      { q: "What does the brain make?", options: ["*A picture", "A sound", "A smell"] },
      { q: "How should you read?", options: ["In the dark", "*In good light", "Very fast"] },
      { q: "What should you do when you use a computer?", options: ["*Look away from the screen sometimes", "Sit very close", "Close your eyes"] },
      { q: "What should you wear in the sun?", options: ["A hat only", "*Sunglasses", "Gloves"] },
      { q: "What does Zoe wear?", options: ["*Glasses", "A watch", "A hat"] }
    ],
    finish: [
      "Light goes into the eye | through a small black hole.",
      "A nerve sends a message to the brain, and | the brain makes a picture.",
      "When you use a computer, | look away from the screen sometimes.",
      "In the sun, wear sunglasses. | And never look at the sun!",
      "I see the board at school | much better with them."
    ]
  },

  {
    id: "eyes-a2",
    title: "Our Eyes",
    level: "A2",
    topic: "Health",
    grammar: ["Modal Verbs", "Present Simple"],
    intro: "How the eye works, and Zoe's advice for keeping your eyes healthy.",
    text: `Hi, I'm Zoe. My grandma is an optician, so I've always been interested in eyes. Here's how they work.

Light comes into the eye through the pupil, the black circle in the middle. Behind the pupil, there's a lens. It focuses the light onto the retina, at the back of the eye. The retina changes the light into electrical signals. The optic nerve then sends these signals to the brain. Here's a strange fact: the picture on the retina is upside down! The brain turns it the right way up.

Because our eyes are so important, we should look after them. You should have an eye test every one or two years. You should always read in good light. When you use a phone or computer for a long time, you should rest your eyes. Every twenty minutes, look at something far away for twenty seconds.

You must protect your eyes, too. Wear sunglasses in bright sunlight, and wear safety glasses when you use tools. And you must never look directly at the sun.`,
    questions: [
      { q: "Why has Zoe always been interested in eyes?", options: ["*Her grandma is an optician", "She wears glasses", "She wants to be a doctor"] },
      { q: "What is the pupil?", options: ["*The black circle in the middle of the eye", "The back of the eye", "A nerve"] },
      { q: "What does the lens do?", options: ["*Focuses the light onto the retina", "Sends signals to the brain", "Protects the eye"] },
      { q: "Where is the retina?", options: ["At the front of the eye", "*At the back of the eye", "In the brain"] },
      { q: "What does the retina change light into?", options: ["*Electrical signals", "Pictures", "Colours"] },
      { q: "What sends the signals to the brain?", options: ["The lens", "*The optic nerve", "The pupil"] },
      { q: "What is strange about the picture on the retina?", options: ["It's black and white", "*It's upside down", "It's very small"] },
      { q: "How often should you have an eye test?", options: ["*Every one or two years", "Every month", "Never"] },
      { q: "What should you do every twenty minutes when you use a screen?", options: ["*Look at something far away for twenty seconds", "Close your eyes for an hour", "Stop for the day"] },
      { q: "When should you wear safety glasses?", options: ["When you read", "*When you use tools", "When you sleep"] },
      { q: "What must you never do?", options: ["Wear sunglasses", "*Look directly at the sun", "Rest your eyes"] }
    ],
    finish: [
      "Light comes into the eye through the pupil, | the black circle in the middle.",
      "The optic nerve then sends | these signals to the brain.",
      "Here's a strange fact: | the picture on the retina is upside down!",
      "When you use a phone or computer for a long time, | you should rest your eyes.",
      "Wear sunglasses in bright sunlight, and | wear safety glasses when you use tools."
    ]
  },

  {
    id: "eyes-b1",
    title: "Our Eyes",
    level: "B1",
    topic: "Health",
    grammar: ["Modal Verbs", "Present Simple", "Comparatives & Superlatives"],
    intro: "Zoe explains how vision works and why teenagers' eyes need care.",
    text: `Hi, I'm Zoe. My grandmother is an optician, and ever since I was little, she's told me fascinating facts about eyes. So here's my short guide to the organ you're using right now, unless you're listening with your eyes closed.

Vision starts with light. It enters through the cornea, the clear front layer, and passes through the pupil, which gets bigger in the dark and smaller in bright light. Behind it, the lens changes shape to focus the light onto the retina at the back of the eye. The retina contains millions of light-sensitive cells: rods, which help us see in dim light, and cones, which detect colour. These cells turn light into electrical signals that travel along the optic nerve to the brain. Interestingly, the image on the retina is upside down, and it's the brain that flips it.

Looking after your eyes is easier than you might think. You should have regular eye tests, because many problems develop slowly without any pain. Spending time outdoors is also good, as research suggests daylight may help protect children from becoming short-sighted.

Screens don't permanently damage your eyes, but they can make them tired and dry, because we blink less when we stare. My grandma recommends the twenty-twenty-twenty rule: every twenty minutes, look at something twenty feet away for twenty seconds.

And finally, protect your eyes from strong sunlight with proper sunglasses, and never look directly at the sun.`,
    questions: [
      { q: "Who is Zoe's grandmother?", options: ["A doctor", "*An optician", "A teacher"] },
      { q: "What is the cornea?", options: ["*The clear front layer of the eye", "The back of the eye", "A nerve"] },
      { q: "What does the pupil do in the dark?", options: ["*Gets bigger", "Gets smaller", "Closes"] },
      { q: "What does the lens do?", options: ["*Changes shape to focus light onto the retina", "Detects colour", "Sends signals"] },
      { q: "What do rods help us do?", options: ["*See in dim light", "See colour", "Hear"] },
      { q: "What do cones detect?", options: ["Light", "*Colour", "Movement"] },
      { q: "How do signals travel to the brain?", options: ["*Along the optic nerve", "Through the blood", "Through the pupil"] },
      { q: "What flips the upside-down image?", options: ["The lens", "*The brain", "The cornea"] },
      { q: "Why should you have regular eye tests?", options: ["*Many problems develop slowly without any pain", "They're free", "Teachers say so"] },
      { q: "What may help protect children from becoming short-sighted?", options: ["Screens", "*Daylight", "Reading"] },
      { q: "Why can screens make eyes tired and dry?", options: ["*We blink less when we stare", "They're too bright", "They're too small"] },
      { q: "What is the twenty-twenty-twenty rule?", options: ["*Every twenty minutes, look at something twenty feet away for twenty seconds", "Sleep twenty hours", "Read twenty pages"] }
    ],
    finish: [
      "It enters through the cornea, the clear front layer, and | passes through the pupil, which gets bigger in the dark and smaller in bright light.",
      "These cells turn light into electrical signals | that travel along the optic nerve to the brain.",
      "You should have regular eye tests, because | many problems develop slowly without any pain.",
      "Screens don't permanently damage your eyes, but they can make them tired and dry, | because we blink less when we stare.",
      "And finally, protect your eyes from strong sunlight with proper sunglasses, | and never look directly at the sun."
    ]
  },

  {
    id: "eyes-b2",
    title: "Our Eyes",
    level: "B2",
    topic: "Health",
    grammar: ["Modal Verbs", "Present Simple", "Present Perfect", "Relative Clauses"],
    intro: "Zoe on the science of sight, the brain's role in seeing, and how to protect your vision.",
    text: `Hi, I'm Zoe. My grandmother has been an optician for over forty years, and family dinners at her house often turn into biology lessons. Over the years, she's convinced me that the eye is one of the most extraordinary things in nature, and that most of us take it completely for granted. So let me try to change that.

Seeing begins when light reflected from an object reaches your eye. It first passes through the cornea, a transparent dome at the front that does most of the work of bending light. It then travels through the pupil, which is really just a hole in the coloured part of the eye, the iris. The iris acts like the aperture of a camera: in bright light, it narrows the pupil to protect the delicate structures inside, and in darkness, it widens it to let in as much light as possible. Behind the pupil sits the lens, which is flexible. Tiny muscles change its shape so that you can focus on something close, like this sentence, or far away, like a mountain.

The light finally lands on the retina, a thin layer at the back of the eye containing around a hundred and twenty million rod cells, which work well in dim light but can't detect colour, and several million cone cells, which give us detailed colour vision in good light. These cells convert light into electrical signals, which travel along the optic nerve to the brain. And here's the part I find most surprising. The image projected onto the retina is upside down and back to front. It's also got a hole in it, the blind spot, where the optic nerve leaves the eye and there are no light-sensitive cells. We never notice either problem, because the brain corrects the image and fills in the missing information. In a very real sense, we see with our brains as much as with our eyes.

Given how complex the system is, it's worth protecting. Opticians recommend eye tests at least every two years, and more often for children, because conditions like short-sightedness often develop gradually, without pain. In fact, short-sightedness has become much more common worldwide in recent decades. Researchers are still investigating why, but one consistent finding is that children who spend more time outdoors in daylight seem less likely to develop it.

As for screens, the good news is that there's no strong evidence they cause permanent damage. However, staring at them for long periods can cause eye strain, headaches and dryness, mainly because we blink far less when we concentrate. The twenty-twenty-twenty rule helps: every twenty minutes, look at something about twenty feet away for twenty seconds. Good lighting while reading makes a difference too.

Finally, the sun deserves respect. Ultraviolet light can damage the eyes over time, so sunglasses that block UV rays are worth wearing, not just fashionable. And you should never, ever look directly at the sun, even during an eclipse, because it can burn the retina in seconds.

So, as you listen to this, try something. Close one eye, then the other, and notice how the world shifts slightly. That's your brain, quietly doing an astonishing amount of work.`,
    questions: [
      { q: "How long has Zoe's grandmother been an optician?", options: ["Ten years", "Twenty years", "*Over forty years"] },
      { q: "What does the cornea do?", options: ["*Most of the work of bending light", "Detects colour", "Sends signals to the brain"] },
      { q: "What is the pupil really?", options: ["*A hole in the iris", "A layer of cells", "A muscle"] },
      { q: "What does the iris do in bright light?", options: ["*Narrows the pupil", "Widens the pupil", "Closes the eye"] },
      { q: "What changes the shape of the lens?", options: ["*Tiny muscles", "The brain", "Light"] },
      { q: "What can rod cells not do?", options: ["Work in dim light", "*Detect colour", "Send signals"] },
      { q: "What is the blind spot?", options: ["*A place where the optic nerve leaves the eye and there are no light-sensitive cells", "A dark area in the brain", "A disease"] },
      { q: "Why don't we notice the blind spot?", options: ["*The brain fills in the missing information", "It's very small", "We blink"] },
      { q: "Why should children have eye tests more often?", options: ["*Short-sightedness often develops gradually, without pain", "Their eyes are bigger", "It's the law"] },
      { q: "What seems to make children less likely to become short-sighted?", options: ["*Spending more time outdoors in daylight", "Reading more", "Using screens"] },
      { q: "Why do screens cause eye strain and dryness?", options: ["*We blink far less when we concentrate", "They damage the retina", "They're too loud"] },
      { q: "Why must you never look directly at the sun?", options: ["*It can burn the retina in seconds", "It's too bright to see anything", "It makes you sneeze"] }
    ],
    finish: [
      "Over the years, she's convinced me that the eye is one of the most extraordinary things in nature, | and that most of us take it completely for granted.",
      "The iris acts like the aperture of a camera: | in bright light, it narrows the pupil to protect the delicate structures inside",
      "We never notice either problem, | because the brain corrects the image and fills in the missing information.",
      "In a very real sense, | we see with our brains as much as with our eyes.",
      "However, staring at them for long periods can cause eye strain, headaches and dryness, | mainly because we blink far less when we concentrate.",
      "That's your brain, | quietly doing an astonishing amount of work."
    ]
  },

  /* ============================== 47  SIGNS IN BRITAIN */
  {
    id: "signs-a1",
    title: "Signs in Britain",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Modal Verbs", "Past Simple"],
    intro: "Lucia explains some signs she saw in Britain.",
    text: `Hi, I'm Lucia. Last summer, I visited my cousin in England. There are lots of signs there. Here are some of them.

In the London Underground, you can hear and see "Mind the gap". It means: be careful! There is a space between the train and the platform.

On a gate, I saw "Beware of the dog". There's a dog in the garden, so you shouldn't go in.

In a museum, there was a sign: "Do not touch". You mustn't touch the paintings.

In a park, I saw "No ball games". You can't play football there.

And in shops and at bus stops, people always wait in a line. In Britain, this is called a queue. Don't push in!`,
    questions: [
      { q: "Where did Lucia go last summer?", options: ["*To England", "To Scotland", "To America"] },
      { q: "Who did she visit?", options: ["Her aunt", "*Her cousin", "Her friend"] },
      { q: "Where can you hear \"Mind the gap\"?", options: ["In a museum", "*In the London Underground", "In a park"] },
      { q: "What is there between the train and the platform?", options: ["A dog", "*A space", "A sign"] },
      { q: "Where did Lucia see \"Beware of the dog\"?", options: ["*On a gate", "In a shop", "In a park"] },
      { q: "What shouldn't you do if you see this sign?", options: ["Run", "*Go in", "Shout"] },
      { q: "What mustn't you touch in a museum?", options: ["*The paintings", "The floor", "The doors"] },
      { q: "Where did Lucia see \"No ball games\"?", options: ["At school", "*In a park", "In a museum"] },
      { q: "What do people do in shops and at bus stops in Britain?", options: ["*Wait in a line", "Push", "Sit down"] },
      { q: "What is a line of people called in Britain?", options: ["A row", "*A queue", "A group"] }
    ],
    finish: [
      "It means: be careful! | There is a space between the train and the platform.",
      "There's a dog in the garden, | so you shouldn't go in.",
      "In a museum, | there was a sign: \"Do not touch\".",
      "In a park, I saw \"No ball games\". | You can't play football there.",
      "In Britain, | this is called a queue."
    ]
  },

  {
    id: "signs-a2",
    title: "Signs in Britain",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Modal Verbs", "Present Simple", "Past Simple"],
    intro: "Lucia explains information signs, warnings and commands she saw in Britain.",
    text: `Hi, I'm Lucia, and I'm from Spain. When I visited my cousin in England last summer, I took photos of all the signs I didn't understand. Here's what I learned.

Some signs give information. "Out of order" on a machine means it isn't working, so you can't use it. "For sale" outside a house means the people want to sell it.

Some signs give warnings. "Mind the gap" is famous in the London Underground. It means you must be careful, because there's a space between the train and the platform. "Not drinking water" means you can wash your hands with the water, but you shouldn't drink it.

Other signs give commands. "Private property, keep out" means the land belongs to someone, so you mustn't go there. In museums, "Do not touch" means an alarm might go off if you touch something.

But the most important sign in Britain is "Please queue here". British people always wait in line, and they get really annoyed if you push in. I learned that the hard way at a bus stop!`,
    questions: [
      { q: "Where is Lucia from?", options: ["Italy", "*Spain", "Portugal"] },
      { q: "Why did she take photos of signs?", options: ["*She didn't understand them", "She collects signs", "For school"] },
      { q: "What does \"Out of order\" mean?", options: ["*The machine isn't working", "The shop is closed", "Wait here"] },
      { q: "What does \"For sale\" outside a house mean?", options: ["*The people want to sell it", "It's a shop", "It's empty"] },
      { q: "Where is \"Mind the gap\" famous?", options: ["*In the London Underground", "In parks", "In museums"] },
      { q: "What does \"Not drinking water\" mean?", options: ["*You can wash your hands, but you shouldn't drink it", "The water is hot", "There's no water"] },
      { q: "What does \"Private property, keep out\" mean?", options: ["*The land belongs to someone, so you mustn't go there", "It's a park", "It's dangerous"] },
      { q: "What might happen if you touch something in a museum?", options: ["*An alarm might go off", "You'll get a prize", "Nothing"] },
      { q: "What is the most important sign in Britain, according to Lucia?", options: ["Mind the gap", "*Please queue here", "Keep out"] },
      { q: "How do British people feel if you push in?", options: ["Happy", "*Really annoyed", "They don't care"] },
      { q: "Where did Lucia learn this \"the hard way\"?", options: ["In a shop", "*At a bus stop", "At the airport"] }
    ],
    finish: [
      "When I visited my cousin in England last summer, | I took photos of all the signs I didn't understand.",
      "\"Out of order\" on a machine means it isn't working, | so you can't use it.",
      "It means you must be careful, | because there's a space between the train and the platform.",
      "\"Private property, keep out\" means the land belongs to someone, | so you mustn't go there.",
      "British people always wait in line, and | they get really annoyed if you push in."
    ]
  },

  {
    id: "signs-b1",
    title: "Signs in Britain",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Modal Verbs", "Passive", "Relative Clauses"],
    intro: "Lucia decodes British signs, from the Underground to the countryside.",
    text: `Hi, I'm Lucia. When I spent a month with my cousin in England, I discovered that you can learn a lot about a country from its signs. Some give information, some give warnings, and some give orders, though the British usually manage to make orders sound polite.

Take the London Underground. On many platforms, you'll hear a recorded voice say, "Mind the gap," and the words are painted along the edge, too. It's a warning that there's a space between the platform and the train, which on curved platforms can be surprisingly wide. The phrase has become so famous that it's printed on T-shirts and mugs.

Other signs are more practical. "Out of order" tells you a machine isn't working, so you shouldn't put your money in. A tap marked "Not drinking water" is fine for washing your hands, but you mustn't drink from it.

In the countryside, "Private property" means the land belongs to someone, and you're not allowed to walk there, although Britain also has thousands of public footpaths you're free to use.

But the sign that taught me the most about British culture was "Please queue here." Queuing is taken very seriously. On my first day, I accidentally walked to the front of a queue at a bus stop. Nobody said anything, but the silent disapproval was unforgettable.`,
    questions: [
      { q: "What did Lucia discover?", options: ["*You can learn a lot about a country from its signs", "Signs are boring", "British signs are rude"] },
      { q: "How do the British usually make orders sound?", options: ["Angry", "*Polite", "Funny"] },
      { q: "What will you hear on many Underground platforms?", options: ["Music", "*\"Mind the gap\"", "\"Please queue here\""] },
      { q: "When can the gap be surprisingly wide?", options: ["*On curved platforms", "At night", "In winter"] },
      { q: "Where is \"Mind the gap\" printed because it's so famous?", options: ["*On T-shirts and mugs", "On money", "On cars"] },
      { q: "What does \"Out of order\" tell you?", options: ["*A machine isn't working", "A shop is closed", "A queue"] },
      { q: "What can you do with water from a tap marked \"Not drinking water\"?", options: ["Drink it", "*Wash your hands", "Nothing"] },
      { q: "What does Britain also have in the countryside?", options: ["*Thousands of public footpaths", "No private land", "Free buses"] },
      { q: "What sign taught Lucia the most about British culture?", options: ["Mind the gap", "*Please queue here", "Private property"] },
      { q: "What did Lucia accidentally do on her first day?", options: ["*Walked to the front of a queue at a bus stop", "Missed her train", "Touched a painting"] },
      { q: "How did people react?", options: ["They shouted", "*Nobody said anything, but they silently disapproved", "They laughed"] }
    ],
    finish: [
      "Some give information, some give warnings, and some give orders, | though the British usually manage to make orders sound polite.",
      "It's a warning that there's a space between the platform and the train, | which on curved platforms can be surprisingly wide.",
      "A tap marked \"Not drinking water\" is fine for washing your hands, | but you mustn't drink from it.",
      "In the countryside, \"Private property\" means the land belongs to someone, and | you're not allowed to walk there",
      "Nobody said anything, | but the silent disapproval was unforgettable."
    ]
  },

  {
    id: "signs-b2",
    title: "Signs in Britain",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Modal Verbs", "Passive", "Relative Clauses", "Past Perfect"],
    intro: "Lucia reads British culture through its signs, rules and unwritten rules.",
    text: `Hi, I'm Lucia. Last summer, I spent a month with my cousin in a town outside London, and I set myself a small project: to photograph every sign that confused, amused or surprised me. By the end, I had over two hundred pictures, and I'd realised that signs are a surprisingly good way to understand a culture. They tell you what a society worries about, what it values, and how it likes to be spoken to.

Linguistically, signs fall into three broad categories. Some simply give information, like "Out of order" on a broken ticket machine, or the "For sale" boards that seem to appear outside every third house in Britain. Others are warnings: "Beware of the dog" on a garden gate, or "Not drinking water" above a tap, meaning it's fine for washing but you shouldn't drink from it. And finally, some are commands, such as "Keep out" or "No ball games", the latter of which is painted on the walls of so many British housing estates that it's become a kind of cultural joke.

The most famous British sign is probably one you hear rather than read. "Mind the gap" has been used on the London Underground since the late nineteen sixties, when recorded announcements were introduced to warn passengers about the space between the train and the platform, which on some curved platforms is alarmingly wide. There's even a well-known story about one station where the original recording continued to be played for years after the actor who'd voiced it had died, because his widow used to sit on the platform just to hear his voice. Whether or not every detail is accurate, it says something about how attached people become to familiar signs.

What fascinated me most was the tone. British signs often soften orders with "please" or "thank you", as in "Thank you for not smoking", which technically thanks you for something you haven't done yet. Some signs are almost apologetic: "We're sorry for any inconvenience." By contrast, in museums and galleries, the language becomes firm: "Do not touch. This object is alarmed." Occasionally, signs are unintentionally funny. My favourite was at a station: "Dogs must be carried on the escalator," which, read literally, suggests you can't use the escalator unless you've brought a dog.

But the most powerful rule in Britain isn't written on any sign at all. It's the queue. People queue at bus stops, in shops and at ticket offices with remarkable discipline, and the punishment for pushing in is rarely shouting. Instead, it's a carefully communicated silence: a few raised eyebrows, a pointed cough, perhaps a muttered "Excuse me, there's a queue." I experienced this personally on my second day, and I've never forgotten it.

So, if you're planning a trip to Britain, read the signs carefully. But pay even more attention to the rules nobody bothers to write down.`,
    questions: [
      { q: "What was Lucia's small project?", options: ["*To photograph every sign that confused, amused or surprised her", "To learn every British road sign", "To write a book"] },
      { q: "What do signs tell you about a society, according to Lucia?", options: ["*What it worries about, what it values and how it likes to be spoken to", "How rich it is", "How old it is"] },
      { q: "Which category does \"Beware of the dog\" belong to?", options: ["Information", "*Warnings", "Commands"] },
      { q: "Which sign has become a kind of cultural joke?", options: ["*\"No ball games\"", "\"Mind the gap\"", "\"Out of order\""] },
      { q: "Since when has \"Mind the gap\" been used on the London Underground?", options: ["*Since the late nineteen sixties", "Since the eighteen sixties", "Since last year"] },
      { q: "Why did the widow sit on the platform, according to the story?", options: ["*To hear her late husband's voice", "To catch a train", "To complain"] },
      { q: "How do British signs often soften orders?", options: ["*With \"please\" or \"thank you\"", "With jokes", "With pictures"] },
      { q: "What is strange about \"Thank you for not smoking\"?", options: ["*It thanks you for something you haven't done yet", "It's rude", "It's in French"] },
      { q: "What is the language like in museums and galleries?", options: ["Polite and soft", "*Firm", "Funny"] },
      { q: "Why is \"Dogs must be carried on the escalator\" funny?", options: ["*Read literally, it suggests you need a dog to use the escalator", "Dogs can't use escalators", "It's spelt wrong"] },
      { q: "What is the most powerful rule in Britain, according to Lucia?", options: ["Mind the gap", "*The queue", "No ball games"] },
      { q: "How are people usually punished for pushing in?", options: ["*With carefully communicated silence", "With shouting", "With a fine"] }
    ],
    finish: [
      "By the end, I had over two hundred pictures, and | I'd realised that signs are a surprisingly good way to understand a culture.",
      "Others are warnings: \"Beware of the dog\" on a garden gate, or \"Not drinking water\" above a tap, | meaning it's fine for washing but you shouldn't drink from it.",
      "The most famous British sign is probably | one you hear rather than read.",
      "British signs often soften orders with \"please\" or \"thank you\", as in \"Thank you for not smoking\", | which technically thanks you for something you haven't done yet.",
      "But the most powerful rule in Britain | isn't written on any sign at all.",
      "So, if you're planning a trip to Britain, read the signs carefully. | But pay even more attention to the rules nobody bothers to write down."
    ]
  },

  /* ============================== 48  STAYING SAFE ONLINE */
  {
    id: "online-safety-a1",
    title: "Staying Safe Online",
    level: "A1",
    topic: "Technology",
    grammar: ["Imperatives", "Present Simple"],
    intro: "Leo's simple rules for staying safe on the internet.",
    text: `Hi, I'm Leo. I love the internet. I play games, watch videos and chat with my friends. But the internet can be dangerous, so I follow some rules.

Rule one: don't use your real name. Use a nickname.

Rule two: never give your address, your school or your phone number to people online.

Rule three: keep your password secret. Don't tell anyone, not even your best friend!

Rule four: don't open messages or links from people you don't know.

Rule five: if something online makes you sad or scared, tell an adult. Talk to your parents or a teacher.

The internet is great, but be careful!`,
    questions: [
      { q: "What does Leo do on the internet?", options: ["*Plays games, watches videos and chats", "Only does homework", "Buys things"] },
      { q: "Why does Leo follow some rules?", options: ["*The internet can be dangerous", "His mum says so", "It's fun"] },
      { q: "What should you use instead of your real name?", options: ["Your friend's name", "*A nickname", "Nothing"] },
      { q: "What should you never give people online?", options: ["*Your address, school or phone number", "Your favourite colour", "Your opinion"] },
      { q: "Who shouldn't you tell your password to?", options: ["*Anyone, not even your best friend", "Only strangers", "Only teachers"] },
      { q: "What shouldn't you open?", options: ["*Messages or links from people you don't know", "Your homework", "Games"] },
      { q: "What should you do if something online makes you sad or scared?", options: ["Ignore it", "*Tell an adult", "Delete your account"] },
      { q: "Who can you talk to?", options: ["*Your parents or a teacher", "A stranger", "Nobody"] },
      { q: "How many rules does Leo have?", options: ["Three", "*Five", "Ten"] },
      { q: "What does Leo say at the end?", options: ["*The internet is great, but be careful!", "Never use the internet", "The internet is boring"] }
    ],
    finish: [
      "But the internet can be dangerous, | so I follow some rules.",
      "Rule one: don't use your real name. | Use a nickname.",
      "Rule three: keep your password secret. | Don't tell anyone, not even your best friend!",
      "Rule five: if something online makes you sad or scared, | tell an adult.",
      "The internet is great, | but be careful!"
    ]
  },

  {
    id: "online-safety-a2",
    title: "Staying Safe Online",
    level: "A2",
    topic: "Technology",
    grammar: ["Modal Verbs", "Imperatives"],
    intro: "Leo's advice on privacy, passwords and strange messages.",
    text: `Hi, I'm Leo. Our school had a talk about online safety last week, and I learned a lot. Here are the most important tips.

First, protect your privacy. You should use a nickname, not your full name, and set your accounts to private, so only your friends can see your posts. You should never share your address, your school or your phone number online. Be careful with photos, too. A photo of you in your school uniform can show people where you go to school.

Second, choose strong passwords. A good password should be long and should mix letters, numbers and symbols. Don't use your pet's name or your birthday, because people can guess them easily. And you shouldn't use the same password for everything.

Third, be careful with messages. If you get an email or message from someone you don't know, don't reply, and don't click on any links. They might contain a virus or try to steal your information.

Finally, remember that you can always block people, and you should tell a parent or teacher if anything worries you. That isn't telling tales. It's being smart.`,
    questions: [
      { q: "When did Leo's school have a talk about online safety?", options: ["Last month", "*Last week", "Yesterday"] },
      { q: "What should you use instead of your full name?", options: ["*A nickname", "A number", "Your friend's name"] },
      { q: "Why should you set your accounts to private?", options: ["*So only your friends can see your posts", "To get more followers", "To save money"] },
      { q: "What can a photo of you in your school uniform show people?", options: ["Your age", "*Where you go to school", "Your name"] },
      { q: "What should a good password do?", options: ["Be short and easy", "*Be long and mix letters, numbers and symbols", "Use your birthday"] },
      { q: "Why shouldn't you use your pet's name or birthday?", options: ["*People can guess them easily", "They're too short", "They're too long"] },
      { q: "What shouldn't you do with passwords?", options: ["*Use the same password for everything", "Change them", "Make them long"] },
      { q: "What should you do if you get a message from someone you don't know?", options: ["*Don't reply and don't click on links", "Reply politely", "Forward it to friends"] },
      { q: "What might links contain?", options: ["*A virus", "Free games", "Money"] },
      { q: "What can you always do?", options: ["*Block people", "Delete the internet", "Call the police"] },
      { q: "What does Leo say telling an adult is?", options: ["Telling tales", "*Being smart", "Being weak"] }
    ],
    finish: [
      "You should use a nickname, not your full name, and | set your accounts to private, so only your friends can see your posts.",
      "A photo of you in your school uniform | can show people where you go to school.",
      "Don't use your pet's name or your birthday, | because people can guess them easily.",
      "If you get an email or message from someone you don't know, | don't reply, and don't click on any links.",
      "That isn't telling tales. | It's being smart."
    ]
  },

  {
    id: "online-safety-b1",
    title: "Staying Safe Online",
    level: "B1",
    topic: "Technology",
    grammar: ["Modal Verbs", "Imperatives", "Passive"],
    intro: "Leo explains the risks online and how to protect yourself without being paranoid.",
    text: `Hi, I'm Leo. Most of my social life happens partly online, and I wouldn't want it any other way. But after a friend's account was hacked last year, I realised how little I actually knew about staying safe. So here's what I've learned.

The first thing is privacy. Everything you post can be copied, shared and saved, even if you delete it later. So think before you post. Use a nickname, keep your accounts private and check your settings regularly, because apps sometimes change them after updates. Be careful about location, too. Photos and posts can reveal where you live or go to school.

Second, passwords. My friend's account was hacked because he used the same simple password everywhere. A strong password should be long, and one easy method is to combine three random words. You should also switch on two-step verification, so a code is sent to your phone when someone logs in.

Third, watch out for scams. Messages that offer free prizes, ask you to "confirm your details" or seem urgent are often attempts to steal your information. If in doubt, don't click.

Finally, if someone online makes you uncomfortable, whether it's a stranger asking personal questions or a classmate being cruel, you don't have to deal with it alone. Block, report and tell an adult you trust.`,
    questions: [
      { q: "What happened to Leo's friend last year?", options: ["*His account was hacked", "He lost his phone", "He got a virus"] },
      { q: "What does Leo say about everything you post?", options: ["*It can be copied, shared and saved, even if you delete it", "It disappears after a day", "Nobody sees it"] },
      { q: "Why should you check your settings regularly?", options: ["*Apps sometimes change them after updates", "They get old", "Friends can change them"] },
      { q: "What can photos and posts reveal?", options: ["*Where you live or go to school", "Your password", "Your age only"] },
      { q: "Why was the friend's account hacked?", options: ["*He used the same simple password everywhere", "He clicked a link", "He told someone his password"] },
      { q: "What is one easy method for a strong password?", options: ["Use your name", "*Combine three random words", "Use numbers only"] },
      { q: "What happens with two-step verification?", options: ["*A code is sent to your phone when someone logs in", "Your password changes", "Your account closes"] },
      { q: "Which messages are often scams?", options: ["*Ones that offer free prizes or seem urgent", "Messages from family", "School emails"] },
      { q: "What should you do if in doubt?", options: ["*Don't click", "Click quickly", "Reply"] },
      { q: "What should you do if someone online makes you uncomfortable?", options: ["Deal with it alone", "*Block, report and tell an adult you trust", "Delete your account"] }
    ],
    finish: [
      "Everything you post can be copied, shared and saved, | even if you delete it later.",
      "Be careful about location, too. | Photos and posts can reveal where you live or go to school.",
      "A strong password should be long, and | one easy method is to combine three random words.",
      "Messages that offer free prizes, ask you to \"confirm your details\" or seem urgent | are often attempts to steal your information.",
      "If in doubt, | don't click."
    ]
  },

  {
    id: "online-safety-b2",
    title: "Staying Safe Online",
    level: "B2",
    topic: "Technology",
    grammar: ["Modal Verbs", "Imperatives", "Present Perfect", "Passive"],
    intro: "Leo on digital footprints, scams and looking after yourself and others online.",
    text: `Hi, I'm Leo. People my age are sometimes described as digital natives, as if growing up with smartphones automatically makes us experts. Honestly, I used to believe that myself, until last year, when a close friend's gaming account was hacked. Within an hour, someone had changed his password, spent his saved-up credit and sent strange messages to everyone on his friends list. Helping him sort it out made me realise that being comfortable online isn't the same as being safe online. So I did some research, and I'd like to share what I learned.

Let's start with your digital footprint, the trail of information you leave every time you post, comment, like or share. The key thing to understand is that the internet doesn't really forget. Even if you delete a post, someone may already have screenshotted it, and it can resurface years later, when you're applying for a university place or a job. A useful test is to ask yourself whether you'd be comfortable with a teacher, a grandparent or a future employer seeing it. If the answer's no, don't post it.

Privacy settings matter more than most people think. Set your accounts to private, review who can see your posts and contact you, and check again after app updates, which sometimes quietly reset your preferences. Be particularly careful with location. A selfie outside your house, a check-in at a sports club or even a school logo in the background can reveal far more than you intend.

Then there's security. My friend's account was compromised because he'd used the same short password on several sites. When one of those sites suffered a data breach, hackers simply tried his details everywhere else. Security experts now recommend long passwords made from three or more random words, a different password for every important account, and, crucially, two-step verification, which means that even if someone steals your password, they can't get in without a code sent to your phone.

You also need to learn to recognise manipulation. Scams increasingly look convincing. They might copy the design of a real company, pretend to be a friend in trouble, or create a sense of urgency: "Your account will be deleted in twenty-four hours!" That pressure is deliberate, because it stops you from thinking. Slow down, check the sender, and never enter your details through a link you didn't expect.

Finally, safety isn't only about protecting yourself. If you see someone being bullied or pressured, don't join in or silently scroll past. Report it, support the person privately, and tell a trusted adult if things are serious. You're never "telling tales" when someone might be getting hurt.

None of this means we should be afraid of the internet. It's where I talk to friends, learn, play and create. But like anywhere we spend a lot of time, it's worth knowing how to look after ourselves and each other.`,
    questions: [
      { q: "What are people Leo's age sometimes described as?", options: ["*Digital natives", "Digital experts", "Digital beginners"] },
      { q: "What happened within an hour of the friend's account being hacked?", options: ["*His password was changed, his credit was spent and strange messages were sent", "His phone broke", "Nothing"] },
      { q: "What did Leo realise?", options: ["*Being comfortable online isn't the same as being safe online", "Gaming is dangerous", "His friend was careless"] },
      { q: "What is a digital footprint?", options: ["*The trail of information you leave online", "A type of password", "A computer virus"] },
      { q: "Why doesn't the internet really forget?", options: ["*Someone may already have screenshotted a post", "Posts can't be deleted", "Teachers save everything"] },
      { q: "What useful test does Leo suggest?", options: ["*Would you be comfortable with a teacher, grandparent or future employer seeing it?", "Would your friends like it?", "Is it funny?"] },
      { q: "What can app updates sometimes do?", options: ["*Quietly reset your privacy preferences", "Delete your photos", "Change your password"] },
      { q: "How was the friend's account compromised?", options: ["*He'd used the same short password on several sites", "He clicked a link", "He told someone"] },
      { q: "What does two-step verification mean?", options: ["*Someone can't get in without a code sent to your phone", "You need two passwords", "You log in twice a day"] },
      { q: "Why do scams create a sense of urgency?", options: ["*It stops you from thinking", "It's polite", "It's the law"] },
      { q: "What should you do if you see someone being bullied online?", options: ["Scroll past", "Join in", "*Report it, support the person and tell a trusted adult if it's serious"] },
      { q: "What is Leo's overall message?", options: ["*Don't be afraid of the internet, but know how to look after yourself and others", "Stop using the internet", "Only adults should go online"] }
    ],
    finish: [
      "Helping him sort it out made me realise | that being comfortable online isn't the same as being safe online.",
      "Even if you delete a post, someone may already have screenshotted it, and | it can resurface years later",
      "A selfie outside your house, a check-in at a sports club or even a school logo in the background | can reveal far more than you intend.",
      "When one of those sites suffered a data breach, | hackers simply tried his details everywhere else.",
      "That pressure is deliberate, | because it stops you from thinking.",
      "You're never \"telling tales\" | when someone might be getting hurt."
    ]
  },

  /* ============================== 49  TALKING TO HISTORY */
  {
    id: "talking-to-history-a1",
    title: "Talking to History",
    level: "A1",
    topic: "Famous people",
    grammar: ["Conditionals", "Past Simple"],
    intro: "Hana would like to meet Marie Curie.",
    text: `Hi, I'm Hana. If I could talk to a famous person from history, I would talk to Marie Curie.

Marie Curie was a scientist. She was born in Poland, and she lived in France. She worked very hard, and she won two Nobel Prizes!

At that time, many people thought science was only for men. But Marie didn't stop.

I would ask her three questions. Were you scared? What was your favourite experiment? What do you think of women in science today?

I love science, and I want to be a scientist one day. Marie Curie is my hero.`,
    questions: [
      { q: "Who would Hana talk to?", options: ["*Marie Curie", "Albert Einstein", "Queen Victoria"] },
      { q: "What was Marie Curie's job?", options: ["A teacher", "*A scientist", "A doctor"] },
      { q: "Where was she born?", options: ["In France", "*In Poland", "In England"] },
      { q: "Where did she live?", options: ["In Poland", "*In France", "In America"] },
      { q: "How many Nobel Prizes did she win?", options: ["One", "*Two", "Three"] },
      { q: "What did many people think at that time?", options: ["*Science was only for men", "Science was boring", "Science was easy"] },
      { q: "Did Marie stop?", options: ["*No, she didn't", "Yes, she did", "Yes, for one year"] },
      { q: "How many questions would Hana ask?", options: ["Two", "*Three", "Five"] },
      { q: "What does Hana love?", options: ["Music", "*Science", "Sport"] },
      { q: "What does Hana want to be one day?", options: ["A teacher", "*A scientist", "A writer"] }
    ],
    finish: [
      "If I could talk to a famous person from history, | I would talk to Marie Curie.",
      "She was born in Poland, and | she lived in France.",
      "She worked very hard, and | she won two Nobel Prizes!",
      "At that time, many people thought | science was only for men.",
      "I love science, and | I want to be a scientist one day."
    ]
  },

  {
    id: "talking-to-history-a2",
    title: "Talking to History",
    level: "A2",
    topic: "Famous people",
    grammar: ["Conditionals", "Past Simple"],
    intro: "Why Hana chose Marie Curie, and what she would ask her.",
    text: `Hi, I'm Hana. If I could have a conversation with anyone from history, I would choose Marie Curie.

Marie was born in Warsaw, in Poland. Girls couldn't go to university there at that time, so she moved to Paris to study. She was very poor, and sometimes she didn't have enough money for food or heating. But she became one of the most important scientists in the world. She discovered two new elements, and she was the first woman to win a Nobel Prize.

So what would I ask her? First, I'd ask how she kept going when people said women couldn't be scientists. Second, I'd ask what it felt like to discover something nobody knew about before.

Finally, I'd tell her that her work helps doctors treat cancer today. I think she would be really proud.

I'd choose her because she shows that you shouldn't let anyone tell you what you can't do.`,
    questions: [
      { q: "Who would Hana choose?", options: ["Isaac Newton", "*Marie Curie", "Florence Nightingale"] },
      { q: "Where was Marie born?", options: ["*In Warsaw", "In Paris", "In London"] },
      { q: "Why did she move to Paris?", options: ["*Girls couldn't go to university in Poland", "She got a job there", "Her family lived there"] },
      { q: "What was her life like in Paris at first?", options: ["Easy", "*She was very poor", "She was famous"] },
      { q: "What did she sometimes not have enough money for?", options: ["*Food or heating", "Books", "Clothes"] },
      { q: "How many new elements did she discover?", options: ["One", "*Two", "Four"] },
      { q: "What was she the first woman to do?", options: ["*Win a Nobel Prize", "Go to university", "Become a doctor"] },
      { q: "What would Hana ask first?", options: ["*How she kept going when people said women couldn't be scientists", "Where she lived", "What her favourite food was"] },
      { q: "What would Hana tell her?", options: ["*Her work helps doctors treat cancer today", "She is in a film", "Her house is a museum"] },
      { q: "Why would Hana choose her?", options: ["She was rich", "*She shows you shouldn't let anyone tell you what you can't do", "She was French"] }
    ],
    finish: [
      "Girls couldn't go to university there at that time, so | she moved to Paris to study.",
      "She was very poor, and | sometimes she didn't have enough money for food or heating.",
      "She discovered two new elements, and | she was the first woman to win a Nobel Prize.",
      "Finally, I'd tell her that | her work helps doctors treat cancer today.",
      "I'd choose her because she shows that | you shouldn't let anyone tell you what you can't do."
    ]
  },

  {
    id: "talking-to-history-b1",
    title: "Talking to History",
    level: "B1",
    topic: "Famous people",
    grammar: ["Conditionals", "Past Simple"],
    intro: "Hana's questions for Marie Curie, and why the answers would matter.",
    text: `Hi, I'm Hana. If I could sit down with anyone from history, I wouldn't choose a king or an emperor. I'd choose Marie Curie, the scientist who changed our understanding of radioactivity.

Her story is remarkable. Women weren't allowed to attend university in Poland, so she studied in secret before moving to Paris, where she lived on bread and tea in a freezing attic. Despite this, she discovered two elements, polonium and radium, and became the first person ever to win Nobel Prizes in two different sciences.

If I met her, I'd have so many questions. I'd ask how she coped with the people who refused to take a woman seriously. I'd ask whether she realised how dangerous radiation was, because she often carried radioactive materials in her pockets, and it eventually damaged her health.

I'd also love to ask her about the First World War. During the war, she helped to create small mobile X-ray units, which travelled close to the battlefields so that doctors could find bullets and broken bones in injured soldiers. She even learned to drive so that she could take the equipment there herself.

Most of all, I'd want to know what kept her motivated after her husband died in an accident and she had to continue their work alone.

I think her answers would teach me more than any textbook. She proves that curiosity and determination can overcome almost anything.`,
    questions: [
      { q: "Who wouldn't Hana choose?", options: ["*A king or an emperor", "A scientist", "A writer"] },
      { q: "What did Marie Curie change our understanding of?", options: ["Electricity", "*Radioactivity", "Gravity"] },
      { q: "Why did she study in secret in Poland?", options: ["*Women weren't allowed to attend university", "She had no money", "Her parents didn't agree"] },
      { q: "How did she live in Paris?", options: ["In a big house", "*On bread and tea in a freezing attic", "With rich friends"] },
      { q: "Which elements did she discover?", options: ["Oxygen and gold", "*Polonium and radium", "Iron and silver"] },
      { q: "What was she the first person ever to do?", options: ["*Win Nobel Prizes in two different sciences", "Travel to space", "Build a computer"] },
      { q: "What would Hana ask about radiation?", options: ["*Whether she realised how dangerous it was", "How to make it", "Where to buy it"] },
      { q: "Where did Marie often carry radioactive materials?", options: ["In a box", "*In her pockets", "In her bag"] },
      { q: "What happened to her husband?", options: ["He moved away", "*He died in an accident", "He became a teacher"] },
      { q: "What does Hana say Marie Curie proves?", options: ["*Curiosity and determination can overcome almost anything", "Science is dangerous", "Paris is beautiful"] },
      { q: "What did Marie Curie help to create during the First World War?", options: ["*Mobile X-ray units", "New weapons", "A hospital in Paris"] },
      { q: "Why did she learn to drive?", options: ["*To take the equipment to the battlefields herself", "To travel to Poland", "To win a race"] }
    ],
    finish: [
      "If I could sit down with anyone from history, | I wouldn't choose a king or an emperor.",
      "Despite this, she discovered two elements, | polonium and radium",
      "If I met her, | I'd have so many questions.",
      "Most of all, I'd want to know what kept her motivated | after her husband died in an accident and she had to continue their work alone.",
      "I think her answers would teach me | more than any textbook."
    ]
  },

  {
    id: "talking-to-history-b2",
    title: "Talking to History",
    level: "B2",
    topic: "Famous people",
    grammar: ["Conditionals", "Past Simple", "Passive", "Past Perfect"],
    intro: "Hana imagines an interview with Marie Curie and explains why her story still matters.",
    text: `Hi, I'm Hana. Our history teacher recently asked us to choose one person from the past we'd most like to interview. Lots of my classmates picked emperors, explorers or musicians. I chose Marie Curie, the physicist and chemist who helped to found the science of radioactivity. The more I've read about her, the more questions I'd want to ask.

Marie was born Maria Skłodowska in Warsaw in eighteen sixty-seven, when Poland was controlled by the Russian Empire. Women weren't permitted to attend university there, so she and her sister joined a secret, illegal network of classes known as the Flying University, which moved from place to place to avoid the authorities. The sisters made a pact: Maria would work as a governess to fund her sister's medical studies in Paris, and then her sister would help her in return. Years later, Maria finally arrived at the Sorbonne. She was so poor that she lived in a tiny unheated attic, sometimes surviving on bread and tea, and once fainted from hunger in the library. Despite all this, she finished top of her class in physics.

In Paris, she met and married Pierre Curie, a fellow scientist. Together, they investigated a mysterious type of radiation, a word Marie herself helped to popularise, and in the process they discovered two new elements. She named the first one polonium, after her occupied homeland. In nineteen oh three, she shared the Nobel Prize in Physics, becoming the first woman ever to win one. Eight years later, she won a second Nobel Prize, this time in chemistry. She remains the only person to have won Nobel Prizes in two different sciences.

If I could interview her, my first question would be about her husband's death. In nineteen oh six, Pierre was killed in a street accident in Paris, leaving her with two young daughters. I'd want to know how she found the strength to continue. She took over his teaching position and became the first female professor at the Sorbonne.

I'd also ask her about the First World War, which is a part of her story many people don't know. She realised that surgeons near the front line had no way of seeing bullets or broken bones inside wounded soldiers. So she helped to develop mobile X-ray units, vans equipped with X-ray machines, which soldiers nicknamed "little Curies". She even learned to drive and to repair them, and she took her teenage daughter Irène to help.

My final question would be the hardest. Did she understand how dangerous her work was? She often carried test tubes of radioactive material in her pockets, and years of exposure eventually destroyed her health. Her notebooks are still so radioactive that they're kept in lead-lined boxes.

I think Marie Curie would tell me that curiosity is worth almost any sacrifice. I'm not sure I'd agree completely. But I'd love to hear her argue for it.`,
    questions: [
      { q: "Who did Hana choose to interview?", options: ["*Marie Curie", "An emperor", "A musician"] },
      { q: "Where was Marie Curie born?", options: ["*In Warsaw", "In Paris", "In Moscow"] },
      { q: "What was the Flying University?", options: ["*A secret network of classes that moved to avoid the authorities", "A school for pilots", "A university in Paris"] },
      { q: "What pact did Maria make with her sister?", options: ["*Maria would fund her sister's studies, then her sister would help her", "They would never marry", "They would both become doctors"] },
      { q: "What happened once in the library in Paris?", options: ["*She fainted from hunger", "She met Pierre", "She discovered radium"] },
      { q: "Why did she name an element polonium?", options: ["*After her occupied homeland", "After her daughter", "After a famous scientist"] },
      { q: "What was she the first woman ever to do?", options: ["*Win a Nobel Prize", "Go to university", "Become a doctor"] },
      { q: "What makes her unique among Nobel Prize winners?", options: ["*She won Nobel Prizes in two different sciences", "She won three prizes", "She was the youngest winner"] },
      { q: "How did Pierre die?", options: ["*In a street accident in Paris", "From radiation", "In the war"] },
      { q: "What did soldiers nickname the mobile X-ray units?", options: ["*Little Curies", "Flying hospitals", "Radium vans"] },
      { q: "Who helped her with the X-ray units?", options: ["*Her teenage daughter Irène", "Her sister", "Pierre"] },
      { q: "Where are her notebooks kept today?", options: ["*In lead-lined boxes", "In a museum window", "In her old attic"] }
    ],
    finish: [
      "Women weren't permitted to attend university there, so she and her sister joined | a secret, illegal network of classes known as the Flying University",
      "She was so poor that she lived in a tiny unheated attic, | sometimes surviving on bread and tea",
      "She remains the only person to have won | Nobel Prizes in two different sciences.",
      "She took over his teaching position and became | the first female professor at the Sorbonne.",
      "Her notebooks are still so radioactive | that they're kept in lead-lined boxes.",
      "I'm not sure I'd agree completely. | But I'd love to hear her argue for it."
    ]
  },

  /* ============================== 50  THE BEST PRESENT I EVER GAVE */
  {
    id: "present-i-gave-a1",
    title: "The Best Present I Ever Gave",
    level: "A1",
    topic: "Presents",
    grammar: ["Past Simple"],
    intro: "Jack gives his mum a very special present.",
    text: `Hi, I'm Jack. Last year, I gave my mum a great birthday present. It wasn't expensive. It was free!

My mum works very hard. She cooks, she cleans, and she works in a shop. She is always tired.

So I made ten tickets. On every ticket, I wrote one job. "I wash the dishes." "I clean the bathroom." "I make breakfast on Sunday."

I put the tickets in a box. Mum opened the box, and she read the tickets. She laughed, and then she cried! She was very happy.

She used all ten tickets. My favourite was breakfast on Sunday.`,
    questions: [
      { q: "Who did Jack give a present to?", options: ["His dad", "*His mum", "His sister"] },
      { q: "When was it?", options: ["At Christmas", "*On her birthday", "At Easter"] },
      { q: "How much was the present?", options: ["A lot of money", "*It was free", "Ten pounds"] },
      { q: "Where does his mum work?", options: ["In a school", "*In a shop", "In a hospital"] },
      { q: "How is she always?", options: ["Happy", "*Tired", "Angry"] },
      { q: "How many tickets did Jack make?", options: ["Five", "*Ten", "Twenty"] },
      { q: "What did he write on every ticket?", options: ["A poem", "*One job", "A name"] },
      { q: "Where did he put the tickets?", options: ["In a card", "*In a box", "In a bag"] },
      { q: "What did his mum do?", options: ["*She laughed, and then she cried", "She said nothing", "She was angry"] },
      { q: "Which ticket was Jack's favourite?", options: ["Washing the dishes", "*Breakfast on Sunday", "Cleaning the bathroom"] }
    ],
    finish: [
      "It wasn't expensive. | It was free!",
      "She cooks, she cleans, | and she works in a shop.",
      "On every ticket, | I wrote one job.",
      "Mum opened the box, and | she read the tickets.",
      "She laughed, and then | she cried!"
    ]
  },

  {
    id: "present-i-gave-a2",
    title: "The Best Present I Ever Gave",
    level: "A2",
    topic: "Presents",
    grammar: ["Past Simple", "Past Continuous"],
    intro: "How Jack secretly listened all year to find the perfect present.",
    text: `Hi, I'm Jack. Everyone talks about the best present they got, but I want to tell you about the best present I gave.

My dad loves music, especially old rock bands from the nineteen seventies. One evening in January, we were watching a music programme, and he said, "When I was a teenager, I had a record by this band. I lost it when we moved house. I loved that record."

He said it like it was nothing, but I wrote the name of the band and the album in the notes on my phone. During the year, he mentioned it two more times.

In the autumn, I started looking for it in second-hand shops. It took weeks, but finally I found it in a small shop in town. It cost all my pocket money for two months.

On his birthday, Dad opened the present and went completely quiet. Then he hugged me for a really long time. Now we listen to it together on Sunday afternoons.`,
    questions: [
      { q: "What kind of music does Jack's dad love?", options: ["Pop music", "*Old rock bands from the nineteen seventies", "Classical music"] },
      { q: "When did his dad talk about the record?", options: ["*One evening in January", "On his birthday", "At Christmas"] },
      { q: "What were they doing?", options: ["Eating dinner", "*Watching a music programme", "Driving"] },
      { q: "What happened to the record?", options: ["It broke", "*He lost it when they moved house", "He sold it"] },
      { q: "Where did Jack write the name of the album?", options: ["On a piece of paper", "*In the notes on his phone", "In his school book"] },
      { q: "How many more times did his dad mention it?", options: ["Once", "*Two", "Five"] },
      { q: "Where did Jack look for it?", options: ["Online", "*In second-hand shops", "At his grandparents' house"] },
      { q: "How long did it take to find it?", options: ["One day", "*Weeks", "A year"] },
      { q: "How much did it cost?", options: ["Nothing", "*All his pocket money for two months", "Ten pounds"] },
      { q: "What did his dad do first?", options: ["He laughed", "*He went completely quiet", "He cried"] },
      { q: "What do they do now on Sunday afternoons?", options: ["*Listen to the record together", "Go shopping", "Play football"] }
    ],
    finish: [
      "He said it like it was nothing, but | I wrote the name of the band and the album in the notes on my phone.",
      "During the year, | he mentioned it two more times.",
      "It took weeks, but finally | I found it in a small shop in town.",
      "On his birthday, Dad opened the present | and went completely quiet.",
      "Now we listen to it together | on Sunday afternoons."
    ]
  },

  {
    id: "present-i-gave-b1",
    title: "The Best Present I Ever Gave",
    level: "B1",
    topic: "Presents",
    grammar: ["Past Simple", "Past Continuous", "Present Perfect"],
    intro: "Jack's secret list, a lost record and a very quiet dad.",
    text: `Hi, I'm Jack. I've received plenty of great presents, but the one I'm proudest of is one I gave.

Last January, my dad and I were watching a documentary about seventies rock music when he suddenly said, "I had that album when I was fifteen. I played it so often that my parents banned it from the living room. Then it got lost when we moved." He laughed and changed the subject, but I could tell it meant something to him.

That night, I started a secret list on my phone of things my family mention wanting. My dad brought up the album twice more that year, once in the car and once while he was cooking.

In October, I started searching. The original vinyl was surprisingly hard to find, and the ones online were far too expensive. Eventually, after visiting almost every second-hand shop in our area, I found a copy in perfect condition. It cost me two months of pocket money.

When he unwrapped it on his birthday, he didn't say a word. He just stared at it and then hugged me. Later, he told me it wasn't really about the record. It was that I'd been listening.

I've kept my secret list ever since.`,
    questions: [
      { q: "What is Jack proudest of?", options: ["A present he received", "*A present he gave", "A song he wrote"] },
      { q: "What were they watching?", options: ["A football match", "*A documentary about seventies rock music", "A film"] },
      { q: "How old was his dad when he had the album?", options: ["Twelve", "*Fifteen", "Twenty"] },
      { q: "Why did his parents ban it from the living room?", options: ["It was too loud", "*He played it so often", "They didn't like rock"] },
      { q: "What did Jack start that night?", options: ["*A secret list on his phone", "A music blog", "A savings account"] },
      { q: "Where did his dad mention the album again?", options: ["At school and at work", "*In the car and while cooking", "On the phone"] },
      { q: "Why didn't Jack buy one online?", options: ["*They were far too expensive", "He didn't have a computer", "There weren't any"] },
      { q: "Where did he find it?", options: ["Online", "*In a second-hand shop", "At a market abroad"] },
      { q: "How did his dad react?", options: ["*He didn't say a word, stared at it and hugged Jack", "He cried loudly", "He said it was the wrong album"] },
      { q: "What was the present really about, according to his dad?", options: ["The music", "The money", "*That Jack had been listening"] },
      { q: "What has Jack done ever since?", options: ["*Kept his secret list", "Bought records", "Stopped giving presents"] }
    ],
    finish: [
      "He laughed and changed the subject, but | I could tell it meant something to him.",
      "The original vinyl was surprisingly hard to find, and | the ones online were far too expensive.",
      "When he unwrapped it on his birthday, | he didn't say a word.",
      "Later, he told me it wasn't really about the record. | It was that I'd been listening.",
      "I've kept my secret list | ever since."
    ]
  },

  {
    id: "present-i-gave-b2",
    title: "The Best Present I Ever Gave",
    level: "B2",
    topic: "Presents",
    grammar: ["Past Simple", "Past Perfect", "Present Perfect", "Reported Speech"],
    intro: "Jack on why the best presents come from listening, not spending.",
    text: `Hi, I'm Jack. We spend a lot of time talking about the presents we'd like to get, but I've come to believe that the presents we give say much more about us. So I want to tell you about the one I'm proudest of, and what it taught me.

It started by accident. One evening last January, my dad and I were half-watching a documentary about rock music from the nineteen seventies. When one band came on, he sat up and said, almost to himself, "I had that album when I was fifteen. I wore it out. My parents actually banned it from the living room." Then he added that it had disappeared when his family moved house, and he'd never seen it since. He laughed it off and went to make tea, but there was something in his voice that stuck with me.

That night, I opened the notes app on my phone and started what I now call my "listening list". Whenever someone in my family mentions something they miss, admire or would love to try, I write it down. Over the next few months, my dad mentioned that album twice more: once in the car when a song from it came on the radio, and once while he was cooking and humming the opening track.

By the autumn, I'd decided to find it. That turned out to be much harder than I'd imagined. Original vinyl copies were rare, and the few I found online were either damaged or ridiculously expensive. So I did it the old-fashioned way. Every Saturday for about six weeks, I visited a different second-hand record shop, sometimes taking two buses to get there. Shop owners started recognising me. Finally, in a tiny, dusty shop I'd almost walked past, I found a copy in nearly perfect condition. It cost two months of pocket money, which felt like a fortune.

On his birthday, my dad unwrapped it slowly, and then he went completely silent. For a moment, I thought I'd got it wrong. Then he pulled me into the longest hug I can remember. Later that evening, he said something I've never forgotten: "It's not the record. It's that you were listening when I didn't even know I was saying anything important."

That's the lesson I took from it. The best presents aren't necessarily expensive or impressive. They show someone that you've paid attention to who they are. Ever since, I've kept my listening list going, and honestly, it's made me a better son, brother and friend.`,
    questions: [
      { q: "What does Jack believe about presents?", options: ["The ones we get matter most", "*The ones we give say more about us", "Expensive ones are best"] },
      { q: "How were Jack and his dad watching the documentary?", options: ["Very carefully", "*Half-watching", "In the cinema"] },
      { q: "What did his dad say about the album?", options: ["*He wore it out and his parents banned it from the living room", "He never liked it", "He sold it"] },
      { q: "What happened to the album?", options: ["*It disappeared when his family moved house", "His brother broke it", "He gave it away"] },
      { q: "What does Jack write on his \"listening list\"?", options: ["His homework", "*Things his family miss, admire or would love to try", "Songs he likes"] },
      { q: "When did his dad mention the album again?", options: ["*In the car and while cooking", "At work and at school", "Never"] },
      { q: "Why didn't Jack buy a copy online?", options: ["*They were damaged or ridiculously expensive", "He didn't know how", "His parents said no"] },
      { q: "How did Jack search for the album?", options: ["*He visited a different record shop every Saturday", "He asked on social media", "He wrote to the band"] },
      { q: "How long did the search take?", options: ["Two days", "*About six weeks", "A year"] },
      { q: "Where did he finally find it?", options: ["*In a tiny, dusty shop he'd almost walked past", "In a big music store", "At a car boot sale"] },
      { q: "What did Jack think when his dad went silent?", options: ["*That he'd got it wrong", "That his dad was angry", "That his dad was tired"] },
      { q: "What lesson did Jack take from it?", options: ["*The best presents show that you've paid attention", "Presents should be expensive", "Vinyl is better than streaming"] }
    ],
    finish: [
      "Then he added that it had disappeared when his family moved house, | and he'd never seen it since.",
      "Whenever someone in my family mentions something they miss, admire or would love to try, | I write it down.",
      "That turned out to be much harder | than I'd imagined.",
      "Finally, in a tiny, dusty shop I'd almost walked past, | I found a copy in nearly perfect condition.",
      "For a moment, | I thought I'd got it wrong.",
      "They show someone | that you've paid attention to who they are."
    ]
  },

  /* ============================== 51  THE BIG APPLE */
  {
    id: "big-apple-a1",
    title: "The Big Apple",
    level: "A1",
    topic: "Culture: the USA",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Jade tells us about New York.",
    text: `Hi, I'm Jade, and I live in New York. People call it the Big Apple. It's a very big city, with more than eight million people.

New York has lots of tall buildings. They're called skyscrapers. The most famous is the Empire State Building. You can go to the top and see the whole city.

In the middle of the city, there's Central Park. It's very big. In summer, people walk, play baseball and have picnics there.

The Statue of Liberty is on an island. You take a boat to visit her.

On New Year's Eve, thousands of people go to Times Square. It's noisy and crazy, but it's fun!`,
    questions: [
      { q: "Where does Jade live?", options: ["In London", "*In New York", "In Chicago"] },
      { q: "What do people call the city?", options: ["The Big Orange", "*The Big Apple", "The Big Smoke"] },
      { q: "How many people live there?", options: ["*More than eight million", "Two million", "One hundred thousand"] },
      { q: "What are tall buildings called?", options: ["Towers", "*Skyscrapers", "Castles"] },
      { q: "What is the most famous skyscraper?", options: ["*The Empire State Building", "The Big Ben", "The Eiffel Tower"] },
      { q: "What can you see from the top?", options: ["*The whole city", "The sea only", "Nothing"] },
      { q: "What is in the middle of the city?", options: ["A river", "*Central Park", "An airport"] },
      { q: "What do people play in the park?", options: ["Football", "*Baseball", "Tennis"] },
      { q: "How do you visit the Statue of Liberty?", options: ["By car", "By train", "*By boat"] },
      { q: "Where do people go on New Year's Eve?", options: ["*Times Square", "Central Park", "The Statue of Liberty"] }
    ],
    finish: [
      "People call it the Big Apple. | It's a very big city, with more than eight million people.",
      "New York has lots of tall buildings. | They're called skyscrapers.",
      "In summer, people walk, | play baseball and have picnics there.",
      "The Statue of Liberty | is on an island.",
      "It's noisy and crazy, | but it's fun!"
    ]
  },

  {
    id: "big-apple-a2",
    title: "The Big Apple",
    level: "A2",
    topic: "Culture: the USA",
    grammar: ["Past Simple"],
    intro: "Jade tells the story of New York, from New Amsterdam to the Big Apple.",
    text: `Hi, I'm Jade, and I'm a real New Yorker. My city is famous all over the world, but not many people know its history.

Four hundred years ago, the island of Manhattan was covered in forests, and the Lenape people lived there. Then, in the sixteen twenties, people from the Netherlands arrived and built a town called New Amsterdam. A few decades later, the English took it and changed its name to New York, after the king's brother, the Duke of York.

Over the next three hundred years, millions of people came here from all over the world, from Ireland, Italy, Germany, China and many other countries. That's why you can hear so many languages here.

The Statue of Liberty was a present from France. For many immigrants who arrived by ship, she was the first thing they saw.

And why "the Big Apple"? About a hundred years ago, a sports journalist used the name for New York's horse races, because they had the biggest prizes. Soon everyone used it for the city.`,
    questions: [
      { q: "What do not many people know about New York?", options: ["*Its history", "Its name", "Its size"] },
      { q: "What was Manhattan covered in four hundred years ago?", options: ["Buildings", "*Forests", "Water"] },
      { q: "Who lived there?", options: ["*The Lenape people", "The English", "The Dutch"] },
      { q: "Where did the first Europeans come from?", options: ["England", "*The Netherlands", "France"] },
      { q: "What did they call their town?", options: ["New London", "*New Amsterdam", "New Holland"] },
      { q: "Who took the town a few decades later?", options: ["The French", "*The English", "The Spanish"] },
      { q: "Who was New York named after?", options: ["*The king's brother, the Duke of York", "A sailor", "A Dutch king"] },
      { q: "Why can you hear so many languages in New York?", options: ["*Millions of people came from all over the world", "It's near Canada", "Schools teach them"] },
      { q: "Who gave the Statue of Liberty?", options: ["England", "*France", "Spain"] },
      { q: "Who was the first thing many immigrants saw?", options: ["*The Statue of Liberty", "The Empire State Building", "Central Park"] },
      { q: "Where does the name \"the Big Apple\" come from?", options: ["*A sports journalist writing about horse races", "A famous apple farm", "A song"] }
    ],
    finish: [
      "Four hundred years ago, the island of Manhattan was covered in forests, and | the Lenape people lived there.",
      "A few decades later, the English took it and | changed its name to New York, after the king's brother, the Duke of York.",
      "That's why you can hear | so many languages here.",
      "For many immigrants who arrived by ship, | she was the first thing they saw.",
      "Soon everyone used it | for the city."
    ]
  },

  {
    id: "big-apple-b1",
    title: "The Big Apple",
    level: "B1",
    topic: "Culture: the USA",
    grammar: ["Past Simple", "Passive", "Past Perfect"],
    intro: "Jade explores New York's history and its most famous landmarks.",
    text: `Hi, I'm Jade, and I was born and raised in Brooklyn. New York appears in so many films that people feel they know it before they arrive. But its real story is more interesting than any movie.

Long before skyscrapers, Manhattan was home to the Lenape people, whose word "Mannahatta" gave the island its name. In the sixteen twenties, Dutch settlers founded New Amsterdam on its southern tip. According to a famous story, the island was bought for goods worth just a few dollars, although historians point out that the Lenape probably understood the deal very differently. In sixteen sixty-four, the English took control and renamed it after the Duke of York.

From the late nineteenth century, millions of immigrants were processed at Ellis Island, just next to the Statue of Liberty, which had been given to the United States by France. That wave of arrivals shaped the city's food, neighbourhoods and accents.

Today, the landmarks are endless. The Empire State Building, completed in nineteen thirty-one, was the world's tallest building for about forty years. Central Park, designed as a green escape from the crowded city, is larger than the country of Monaco. And every New Year's Eve, huge crowds gather in Times Square to watch a giant illuminated ball drop at midnight.

As for "the Big Apple", the nickname came from horse racing in the nineteen twenties. A big apple meant a big prize, and New York had the biggest.`,
    questions: [
      { q: "Where was Jade born and raised?", options: ["In Manhattan", "*In Brooklyn", "In Queens"] },
      { q: "Why do people feel they know New York before they arrive?", options: ["*It appears in so many films", "They read guidebooks", "They have family there"] },
      { q: "What does the name Manhattan come from?", options: ["*The Lenape word \"Mannahatta\"", "A Dutch word", "An English king"] },
      { q: "Who founded New Amsterdam?", options: ["English settlers", "*Dutch settlers", "French settlers"] },
      { q: "What do historians point out about the famous story?", options: ["*The Lenape probably understood the deal very differently", "The price was very high", "It never happened"] },
      { q: "What happened in sixteen sixty-four?", options: ["*The English took control", "The Dutch arrived", "The Statue of Liberty was built"] },
      { q: "Where were millions of immigrants processed?", options: ["*At Ellis Island", "In Times Square", "At the Empire State Building"] },
      { q: "When was the Empire State Building completed?", options: ["*In nineteen thirty-one", "In nineteen sixty-one", "In eighteen thirty-one"] },
      { q: "How long was it the world's tallest building?", options: ["Ten years", "*About forty years", "A hundred years"] },
      { q: "What is Central Park larger than?", options: ["*The country of Monaco", "London", "Manhattan"] },
      { q: "What happens in Times Square at midnight on New Year's Eve?", options: ["*A giant illuminated ball drops", "Fireworks over the river", "A parade"] },
      { q: "What did \"a big apple\" mean in horse racing?", options: ["A fast horse", "*A big prize", "A big race"] }
    ],
    finish: [
      "New York appears in so many films | that people feel they know it before they arrive.",
      "Long before skyscrapers, Manhattan was home to the Lenape people, | whose word \"Mannahatta\" gave the island its name.",
      "That wave of arrivals shaped | the city's food, neighbourhoods and accents.",
      "Central Park, designed as a green escape from the crowded city, | is larger than the country of Monaco.",
      "A big apple meant a big prize, | and New York had the biggest."
    ]
  },

  {
    id: "big-apple-b2",
    title: "The Big Apple",
    level: "B2",
    topic: "Culture: the USA",
    grammar: ["Past Simple", "Passive", "Relative Clauses", "Present Perfect"],
    intro: "Jade on New York's layered history, its landmarks and its nickname.",
    text: `Hi, I'm Jade. I've lived in New York my whole life, in a small apartment in Brooklyn with my parents, my grandmother and a cat with a very loud opinion about everything. People who visit often tell me that walking through the city feels like walking through a film set, and I understand that. But for me, New York's real fascination lies in its layers: centuries of people arriving, building and rebuilding on top of what came before.

The first layer belongs to the Lenape, the Indigenous people who lived across the region for thousands of years before Europeans arrived. The name Manhattan is usually traced to their word "Mannahatta", often translated as "island of many hills". In the early sixteen hundreds, the Dutch established a trading post on the southern tip of the island and called it New Amsterdam. You've probably heard the story that the island was bought from the Lenape for goods worth twenty-four dollars. It's a famous tale, but historians are sceptical. The figure is a much later calculation, and the Lenape probably understood the agreement as permission to share the land, not as a permanent sale. In sixteen sixty-four, English warships sailed into the harbour, the Dutch surrendered without a fight, and the colony was renamed in honour of the Duke of York, the brother of King Charles the Second.

The next great layer was built by immigrants. Between the eighteen nineties and the nineteen fifties, around twelve million people passed through the immigration station at Ellis Island, many of them fleeing poverty or persecution in Europe. As their ships entered the harbour, they were greeted by the Statue of Liberty, a gift from the people of France, dedicated in eighteen eighty-six. Its internal iron framework was designed by Gustave Eiffel, the engineer behind the Eiffel Tower. Today, it's estimated that hundreds of languages are spoken in the city, which makes it one of the most linguistically diverse places on Earth.

Then came the vertical layer. The Empire State Building, completed in nineteen thirty-one, was built in just over a year and remained the tallest building in the world for about four decades. Central Park, by contrast, was a deliberate act of preservation, designed in the eighteen fifties so that working people would have access to fresh air and open space. It's larger than the entire country of Monaco.

And the nickname? In the nineteen twenties, a sports writer covering horse racing popularised the expression "the Big Apple" to describe New York's races, which offered the richest prizes. The phrase faded, but in the nineteen seventies, the city revived it in a tourism campaign at a time when New York badly needed a better image.

So, if you visit, look up at the skyscrapers, by all means. But also remember the layers underneath your feet.`,
    questions: [
      { q: "Who does Jade live with?", options: ["Only her parents", "*Her parents, her grandmother and a cat", "Her friends"] },
      { q: "What do visitors often say walking through the city feels like?", options: ["A museum", "*A film set", "A theme park"] },
      { q: "What does Jade find most fascinating about New York?", options: ["The shops", "*Its layers of history", "The food"] },
      { q: "What is \"Mannahatta\" often translated as?", options: ["*Island of many hills", "Big apple", "New land"] },
      { q: "Why are historians sceptical about the twenty-four dollar story?", options: ["*The figure is a much later calculation, and the Lenape probably saw it differently", "It was much more money", "The Dutch never paid"] },
      { q: "What happened in sixteen sixty-four?", options: ["*The Dutch surrendered to the English without a fight", "The Lenape took the island back", "A big fire"] },
      { q: "Who was the colony renamed after?", options: ["King Charles the Second", "*The Duke of York", "Gustave Eiffel"] },
      { q: "How many people passed through Ellis Island?", options: ["Twelve thousand", "*Around twelve million", "Twelve hundred"] },
      { q: "What did Gustave Eiffel design?", options: ["The Empire State Building", "*The Statue of Liberty's internal iron framework", "Central Park"] },
      { q: "How long did it take to build the Empire State Building?", options: ["Ten years", "*Just over a year", "Three months"] },
      { q: "Why was Central Park designed?", options: ["*So that working people would have fresh air and open space", "For rich people only", "For horse racing"] },
      { q: "Why did the city revive the nickname in the nineteen seventies?", options: ["*It needed a better image for a tourism campaign", "A song made it famous", "Apple farmers asked"] }
    ],
    finish: [
      "But for me, New York's real fascination lies in its layers: | centuries of people arriving, building and rebuilding on top of what came before.",
      "It's a famous tale, | but historians are sceptical.",
      "As their ships entered the harbour, | they were greeted by the Statue of Liberty, a gift from the people of France, dedicated in eighteen eighty-six.",
      "Central Park, by contrast, was a deliberate act of preservation, | designed in the eighteen fifties so that working people would have access to fresh air and open space.",
      "The phrase faded, but in the nineteen seventies, | the city revived it in a tourism campaign at a time when New York badly needed a better image.",
      "So, if you visit, look up at the skyscrapers, by all means. | But also remember the layers underneath your feet."
    ]
  },

  /* ============================== 52  THE BUTTERFLY EFFECT */
  {
    id: "butterfly-effect-a1",
    title: "The Butterfly Effect",
    level: "A1",
    topic: "The environment",
    grammar: ["Conditionals", "Future", "Modal Verbs"],
    intro: "Noah explains how small things can make a big difference.",
    text: `Hi, I'm Noah. Have you heard of the butterfly effect? It means that a very small thing can make a big change.

Look at bees. Bees are small, but they are very important. They carry pollen from flower to flower, and then we get apples, strawberries and many other foods. If there are no bees, we won't have these foods.

But there is good news! People can help bees. If you plant flowers, bees will have food. My family has flowers in our garden, and we have a little bee house, too.

One small thing can change the world. What small thing will you do?`,
    questions: [
      { q: "What does the butterfly effect mean?", options: ["Butterflies are beautiful", "*A very small thing can make a big change", "Butterflies are dangerous"] },
      { q: "What are bees like?", options: ["Big and dangerous", "*Small, but very important", "Lazy"] },
      { q: "What do bees carry?", options: ["Water", "*Pollen", "Honey only"] },
      { q: "Which foods do we get thanks to bees?", options: ["*Apples and strawberries", "Bread and rice", "Fish and meat"] },
      { q: "What happens if there are no bees?", options: ["*We won't have these foods", "Nothing", "We'll have more food"] },
      { q: "Is there good news?", options: ["*Yes, there is", "No, there isn't", "We don't know"] },
      { q: "What can people do to help bees?", options: ["*Plant flowers", "Kill insects", "Eat more honey"] },
      { q: "What will bees have if you plant flowers?", options: ["A house", "*Food", "Water"] },
      { q: "What does Noah's family have in the garden?", options: ["*Flowers and a little bee house", "A pool", "Vegetables only"] },
      { q: "What does Noah ask at the end?", options: ["*What small thing will you do?", "Do you like bees?", "Where do bees live?"] }
    ],
    finish: [
      "It means that a very small thing | can make a big change.",
      "Bees are small, but | they are very important.",
      "If there are no bees, | we won't have these foods.",
      "If you plant flowers, | bees will have food.",
      "One small thing | can change the world."
    ]
  },

  {
    id: "butterfly-effect-a2",
    title: "The Butterfly Effect",
    level: "A2",
    topic: "The environment",
    grammar: ["Conditionals", "Present Continuous"],
    intro: "What would happen if the bees disappeared, and how people are helping.",
    text: `Hi, I'm Noah. The butterfly effect is an idea from science. It says that a tiny change in one place can cause big changes somewhere else. Nature works like that too. Everything is connected.

Let's imagine that all the bees disappeared. It sounds like a small problem, but it would be a big one. Bees and other insects carry pollen between flowers. This helps plants make fruit and seeds. Without them, we would have far fewer apples, cherries, almonds and many vegetables. Animals that eat those plants would have less food too.

The good news is that this isn't happening, and lots of people are working to protect bees. Farmers are leaving wild flowers at the edges of their fields. Cities are planting flowers on roofs and along roads. Schools are building bee hotels.

And here's the positive side of the butterfly effect: small good actions can grow into big changes too. If every family planted a few flowers, bees would have thousands of new places to feed.`,
    questions: [
      { q: "Where does the idea of the butterfly effect come from?", options: ["*Science", "A film", "A book"] },
      { q: "What does it say?", options: ["*A tiny change in one place can cause big changes somewhere else", "Butterflies change colour", "Nature never changes"] },
      { q: "What does Noah ask us to imagine?", options: ["*That all the bees disappeared", "That butterflies could talk", "That it never rained"] },
      { q: "What do bees and other insects carry between flowers?", options: ["Water", "*Pollen", "Seeds"] },
      { q: "What does this help plants do?", options: ["*Make fruit and seeds", "Grow taller", "Change colour"] },
      { q: "What would we have fewer of without bees?", options: ["*Apples, cherries and almonds", "Potatoes and rice", "Fish"] },
      { q: "Is this happening now?", options: ["Yes, it is", "*No, it isn't", "Only in some countries"] },
      { q: "What are farmers doing?", options: ["*Leaving wild flowers at the edges of their fields", "Building bee hotels", "Selling honey"] },
      { q: "Where are cities planting flowers?", options: ["*On roofs and along roads", "In schools only", "Inside buildings"] },
      { q: "What would happen if every family planted a few flowers?", options: ["*Bees would have thousands of new places to feed", "There would be too many bees", "Nothing"] }
    ],
    finish: [
      "Nature works like that too. | Everything is connected.",
      "It sounds like a small problem, | but it would be a big one.",
      "Without them, we would have far fewer apples, cherries, almonds | and many vegetables.",
      "The good news is that this isn't happening, and | lots of people are working to protect bees.",
      "If every family planted a few flowers, | bees would have thousands of new places to feed."
    ]
  },

  {
    id: "butterfly-effect-b1",
    title: "The Butterfly Effect",
    level: "B1",
    topic: "The environment",
    grammar: ["Conditionals", "Past Simple", "Present Continuous"],
    intro: "Noah looks at chain reactions in nature, and why they can work in our favour.",
    text: `Hi, I'm Noah. In the nineteen sixties, a meteorologist called Edward Lorenz noticed that tiny changes in his weather calculations led to completely different forecasts. This became known as the butterfly effect, the idea that a butterfly flapping its wings could, in theory, help set off a storm far away. The lesson is that in complex systems, small causes can have huge effects.

Nature is full of these chain reactions. Consider pollinators like bees. If they declined dramatically, many fruit and vegetable crops would produce far less, food would become more expensive, and the animals that depend on those plants would struggle too.

Or think about ice. When bright white ice melts, it exposes darker ocean or land, which absorbs more heat and causes more melting. Scientists call this a feedback loop.

That sounds alarming, but here's the part people forget: the butterfly effect works in both directions. In the nineteen eighties, countries agreed to ban the chemicals that were damaging the ozone layer. Today, the ozone layer is slowly recovering. Wildflower verges, bee-friendly gardens and cleaner energy are spreading in the same way, one small decision at a time.

If enough people make small, positive changes, those changes add up. That isn't wishful thinking. It's exactly how complex systems behave.`,
    questions: [
      { q: "Who was Edward Lorenz?", options: ["A biologist", "*A meteorologist", "A pilot"] },
      { q: "What did he notice?", options: ["*Tiny changes in his calculations led to completely different forecasts", "Butterflies cause storms", "The weather never changes"] },
      { q: "What is the lesson of the butterfly effect?", options: ["*In complex systems, small causes can have huge effects", "Butterflies are dangerous", "Weather is easy to predict"] },
      { q: "What would happen if pollinators declined dramatically?", options: ["*Crops would produce less and food would become more expensive", "Nothing", "There would be more flowers"] },
      { q: "What happens when bright white ice melts?", options: ["*Darker ocean or land absorbs more heat", "The planet gets colder", "Sea levels fall"] },
      { q: "What do scientists call this?", options: ["A butterfly loop", "*A feedback loop", "A heat wave"] },
      { q: "What does Noah say people forget?", options: ["*The butterfly effect works in both directions", "Bees are important", "Ice is white"] },
      { q: "What did countries agree to do in the nineteen eighties?", options: ["*Ban chemicals damaging the ozone layer", "Stop using cars", "Plant trees"] },
      { q: "What is happening to the ozone layer today?", options: ["It's getting worse", "*It's slowly recovering", "It has disappeared"] },
      { q: "What is spreading, one small decision at a time?", options: ["*Wildflower verges, bee-friendly gardens and cleaner energy", "Pollution", "Cities"] },
      { q: "What happens if enough people make small, positive changes?", options: ["*They add up", "Nothing changes", "Things get worse"] }
    ],
    finish: [
      "In the nineteen sixties, a meteorologist called Edward Lorenz noticed | that tiny changes in his weather calculations led to completely different forecasts.",
      "The lesson is that in complex systems, | small causes can have huge effects.",
      "When bright white ice melts, it exposes darker ocean or land, | which absorbs more heat and causes more melting.",
      "That sounds alarming, but here's the part people forget: | the butterfly effect works in both directions.",
      "If enough people make small, positive changes, | those changes add up."
    ]
  },

  {
    id: "butterfly-effect-b2",
    title: "The Butterfly Effect",
    level: "B2",
    topic: "The environment",
    grammar: ["Conditionals", "Past Simple", "Present Perfect", "Passive"],
    intro: "Noah explores \"what if\" scenarios, from vanishing bees to melting ice, and the hopeful side of chain reactions.",
    text: `Hi, I'm Noah. In the early nineteen sixties, an American meteorologist called Edward Lorenz was running a weather simulation on a computer. To save time, he restarted it using a number he had rounded slightly, from six decimal places to three. He assumed it wouldn't make much difference. Instead, the forecast developed into something completely different. Lorenz later gave a famous talk asking whether the flap of a butterfly's wings in Brazil could set off a tornado in Texas. The butterfly effect was born: the idea that in complex systems, tiny changes at the start can lead to enormous differences later on.

Our planet is one of the most complex systems there is, so it's worth asking some "what if" questions.

What if bees and other pollinators disappeared? Around three-quarters of the world's main food crops benefit, at least partly, from animal pollination. We wouldn't starve, because staples like wheat and rice are pollinated by the wind, but our diets would become far less varied. Fruit, nuts and many vegetables would become rare and expensive, and wild plants that depend on insects would decline, affecting the birds and mammals that feed on them.

What if the ice at the poles kept melting? Here, it's important to be precise. When floating sea ice melts, it doesn't raise sea levels much, just as melting ice cubes don't make a glass overflow. The real concern is ice on land, in Greenland and Antarctica, which adds water to the oceans as it melts. There's also a feedback loop: white ice reflects sunlight, but the darker water or rock beneath it absorbs heat, which causes further melting.

And what if we didn't slow down global warming at all? Most scientists agree we would see more frequent heatwaves, droughts and floods. But, and this is the crucial point, that isn't the path we're on by default. It's a choice.

Because here's what I find genuinely hopeful: the butterfly effect works in both directions. Small positive changes can also spread and multiply. When scientists discovered in the nineteen eighties that certain chemicals were destroying the ozone layer, almost every country in the world signed an agreement to phase them out. Decades later, the ozone layer is on track to recover. Solar and wind power, once considered too expensive, have become some of the cheapest sources of electricity in many countries, largely because early adopters created demand that pushed prices down.

The same logic applies to us. If one person plants wildflowers, it helps a few bees. If a whole street does it, it creates a corridor. If a town does it, it changes the landscape. We're not too small to matter. In a complex system, nobody is.`,
    questions: [
      { q: "What was Edward Lorenz doing in the early nineteen sixties?", options: ["*Running a weather simulation on a computer", "Studying butterflies", "Flying a plane"] },
      { q: "What did he do to save time?", options: ["*Restarted it using a slightly rounded number", "Turned the computer off", "Asked a colleague"] },
      { q: "What happened to the forecast?", options: ["It stayed the same", "*It developed into something completely different", "It stopped working"] },
      { q: "How many of the world's main food crops benefit from animal pollination?", options: ["A tenth", "*Around three-quarters", "All of them"] },
      { q: "Why wouldn't we starve without bees?", options: ["*Wheat and rice are pollinated by the wind", "We would eat honey", "Farmers would pollinate everything"] },
      { q: "What would happen to our diets?", options: ["*They would become far less varied", "Nothing", "They would become healthier"] },
      { q: "What happens when floating sea ice melts?", options: ["*It doesn't raise sea levels much", "Sea levels rise a lot", "The sea gets colder"] },
      { q: "Which ice is the real concern?", options: ["*Ice on land, in Greenland and Antarctica", "Sea ice", "Ice in glasses"] },
      { q: "What do most scientists agree would happen if we didn't slow down global warming?", options: ["*More frequent heatwaves, droughts and floods", "Nothing", "Colder winters"] },
      { q: "What happened after scientists discovered chemicals were destroying the ozone layer?", options: ["*Almost every country agreed to phase them out", "Nobody did anything", "The chemicals became cheaper"] },
      { q: "Why have solar and wind power become cheaper?", options: ["*Early adopters created demand that pushed prices down", "The sun got stronger", "Governments made them free"] },
      { q: "What is Noah's final message?", options: ["*Nobody is too small to matter in a complex system", "Only governments can help", "It's too late"] }
    ],
    finish: [
      "He assumed it wouldn't make much difference. | Instead, the forecast developed into something completely different.",
      "We wouldn't starve, | because staples like wheat and rice are pollinated by the wind",
      "When floating sea ice melts, it doesn't raise sea levels much, | just as melting ice cubes don't make a glass overflow.",
      "But, and this is the crucial point, | that isn't the path we're on by default.",
      "Because here's what I find genuinely hopeful: | the butterfly effect works in both directions.",
      "We're not too small to matter. | In a complex system, nobody is."
    ]
  },

  /* ============================== 53  THE GROUP CHAT */
  {
    id: "group-chat-a1",
    title: "The Group Chat",
    level: "A1",
    topic: "Friends and online life",
    grammar: ["Past Simple"],
    intro: "Something bad happens in Adam's class chat. What does he do?",
    text: `Hello, I'm Adam. My class has a group chat. We write about homework, and we send funny pictures. It's usually fun.

One day, a boy put a photo of Ben in the chat. Ben is in my class. It was a bad photo. People laughed at it. Ben was very sad.

I didn't laugh. But I didn't help Ben. I felt bad.

In the evening, I sent Ben a message. Are you okay? I asked. Yes, thank you, he wrote. Then I wrote in the group chat. Please stop! And they stopped.

Now I have a rule. Be kind online. Write only nice things.`,
    questions: [
      { q: "What is the boy's name?", options: ["*Adam", "Ben", "Tom"] },
      { q: "What does Adam's class have?", options: ["*A group chat", "A football team", "A band"] },
      { q: "What do they send in the chat?", options: ["*Funny pictures", "Songs", "Letters"] },
      { q: "Who is Ben?", options: ["Adam's brother", "*A boy in Adam's class", "Adam's teacher"] },
      { q: "What was in the chat one day?", options: ["*A bad photo of Ben", "A video of a dog", "The homework"] },
      { q: "How was Ben?", options: ["Happy", "*Very sad", "Angry"] },
      { q: "How did Adam feel?", options: ["*Bad", "Happy", "Tired"] },
      { q: "When did Adam send Ben a message?", options: ["*In the evening", "In the morning", "At school"] },
      { q: "What did Adam write in the group chat?", options: ["*Please stop!", "Ha ha!", "Good night!"] },
      { q: "What is Adam's rule?", options: ["*Be kind online", "Don't use a phone", "Don't send pictures"] }
    ],
    finish: [
      "We write about homework, and | we send funny pictures.",
      "Ben is | in my class.",
      "I didn't laugh. But | I didn't help Ben.",
      "Then I wrote | in the group chat.",
      "Now I have a rule. Be kind | online."
    ]
  },

  {
    id: "group-chat-a2",
    title: "The Group Chat",
    level: "A2",
    topic: "Friends and online life",
    grammar: ["Past Simple"],
    intro: "People laugh at a photo in the class chat. Adam decides to act.",
    text: `My name is Adam. In my class, we have a group chat, and almost everyone is in it. We use it for homework and funny pictures. Usually it's great, but sometimes it's a problem.

A few weeks ago, someone put a photo of a boy called Ben in the chat. It wasn't a nice photo, and people started to laugh at it. Ben didn't write anything. The next day at school, he looked very sad.

I didn't laugh, but I didn't say anything either. Later, I felt bad.

That evening, I sent Ben a private message. I asked him if he was okay. He said thank you. Then I wrote in the group chat and asked everyone to stop. Some people agreed, and the jokes stopped.

Now, before I send a message, I ask myself a question. Would I say this to the person's face?`,
    questions: [
      { q: "What is the speaker's name?", options: ["*Adam", "Ben", "Tom"] },
      { q: "Who is in the group chat?", options: ["*Almost everyone in his class", "Only his family", "Only three friends"] },
      { q: "What do they use the chat for?", options: ["*Homework and funny pictures", "Games", "Music"] },
      { q: "What did someone put in the chat?", options: ["A video", "*A photo of Ben", "A song"] },
      { q: "What did people do?", options: ["*They laughed at it", "They deleted it", "They told a teacher"] },
      { q: "How did Ben look the next day?", options: ["Happy", "Angry", "*Very sad"] },
      { q: "What did Adam do at first?", options: ["He laughed", "*He didn't say anything", "He left the chat"] },
      { q: "What did Adam do that evening?", options: ["He called Ben", "*He sent Ben a private message", "He went to Ben's house"] },
      { q: "What happened after Adam wrote in the group chat?", options: ["*The jokes stopped", "Ben left the chat", "More people laughed"] },
      { q: "What question does Adam ask himself now?", options: ["Is it funny?", "*Would I say this to the person's face?", "Is it true?"] }
    ],
    finish: [
      "We use it for | homework and funny pictures.",
      "It wasn't a nice photo, and | people started to laugh at it.",
      "I didn't laugh, but | I didn't say anything either.",
      "That evening, I sent Ben | a private message.",
      "Some people agreed, and | the jokes stopped."
    ]
  },

  {
    id: "group-chat-b1",
    title: "The Group Chat",
    level: "B1",
    topic: "Friends and online life",
    grammar: ["Past Simple", "Present Simple"],
    intro: "Adam has to decide what to do when a class group chat turns unkind.",
    audio: "audio/group-chat-b1.mp3",
    audioCredit: "Voice made with ElevenLabs (elevenlabs.io)",
    text: `My name is Adam, and I want to talk about group chats. In my class, we have a group chat with almost everyone in it. It's great for sharing homework and funny memes. But sometimes it becomes a real problem.

A few weeks ago, someone posted a photo of a classmate called Ben. It wasn't a nice photo, and people started making jokes about it. Ben didn't write anything, but the next day at school he looked really upset.

I didn't post any jokes, but I didn't say anything either. Later, I felt bad about that. Staying quiet isn't the same as being kind.

So that evening, I sent Ben a private message. I told him the jokes weren't funny and asked if he was okay. He replied straight away and thanked me. Then I asked everyone in the group chat to stop. A few people agreed with me, and the jokes stopped.

Now I have a simple rule. Before I send a message, I ask myself one question. Would I say this to the person's face? If the answer is no, I don't send it.`,
    questions: [
      { q: "What is the speaker's name?", options: ["*Adam", "Ben", "Daniel"] },
      { q: "Who is in the group chat?", options: ["*Almost everyone in his class", "Only his best friends", "His family"] },
      { q: "What is the chat usually good for?", options: ["*Sharing homework and funny memes", "Planning parties", "Talking to teachers"] },
      { q: "What did someone post?", options: ["A funny video", "*A photo of Ben", "The answers to a test"] },
      { q: "What did people do after that?", options: ["*They made jokes about it", "They deleted the chat", "They told a teacher"] },
      { q: "How did Ben look the next day?", options: ["Angry", "*Really upset", "Happy"] },
      { q: "What did Adam do at first?", options: ["He posted a joke", "*He didn't say anything", "He left the chat"] },
      { q: "How did Adam feel later?", options: ["*Bad", "Proud", "Bored"] },
      { q: "What did Adam do that evening?", options: ["He called Ben", "*He sent Ben a private message", "He visited Ben's house"] },
      { q: "What happened after Adam wrote in the group chat?", options: ["*The jokes stopped", "More people made jokes", "Ben left the chat"] },
      { q: "What does Adam ask himself before he sends a message?", options: ["Is this funny?", "Will people like this?", "*Would I say this to the person's face?"] }
    ],
    finish: [
      "It's great for sharing | homework and funny memes.",
      "Ben didn't write anything, but the next day at school | he looked really upset.",
      "Staying quiet isn't the same | as being kind.",
      "He replied straight away | and thanked me.",
      "If the answer is no, | I don't send it."
    ]
  },

  {
    id: "group-chat-b2",
    title: "The Group Chat",
    level: "B2",
    topic: "Friends and online life",
    grammar: ["Past Simple", "Past Perfect", "Present Perfect", "Comparatives & Superlatives"],
    intro: "Adam explains why staying silent online isn't neutral, and what bystanders can do.",
    text: `My name is Adam, and I'd like to talk about something that happens in almost every class chat at some point: the moment when a joke stops being funny. Our class has a group chat with nearly thirty people in it. Most of the time, it's genuinely useful. We share homework deadlines, complain about tests and send each other ridiculous memes. But a few months ago, I saw how quickly it could turn into something cruel, and I learned something uncomfortable about myself.

It started late one evening, when someone posted an unflattering photo of a classmate called Ben, taken without his knowledge while he was eating lunch. Within minutes, there were dozens of replies: laughing faces, nicknames, edited versions of the picture. Each new message seemed to encourage the next. Ben, who was in the group too, didn't write a word. The next morning, he arrived at school with his hood up and barely spoke all day.

I hadn't posted a single joke. For a while, I told myself that this made me innocent. But I'd seen every message, and I'd said nothing. The truth is, I'd been afraid that if I spoke up, the jokes would turn on me.

Later, I discovered that what I'd experienced has a name. Psychologists call it the bystander effect. The more people who witness something wrong, the less likely each individual is to intervene, because everyone assumes someone else will act, or worries about standing out. In a group chat with thirty members, that effect can be powerful. Everyone is watching, and nobody is doing anything.

What makes online cruelty particularly harmful is that it doesn't stop at the school gate. A photo can be saved, forwarded and shared with people outside the group, and it can follow someone home, into their bedroom, late at night. There's also a strange distance online. When you can't see someone's face, it's easier to forget that there's a real person reading your words.

That evening, I finally did something. First, I sent Ben a private message, telling him the jokes weren't funny and asking whether he was all right. He replied almost immediately, which made me realise how much he'd needed someone to say it. Then I wrote in the group chat, asking everyone to stop and pointing out that Ben could read every message. My hands were actually shaking. To my surprise, two other people immediately agreed, and the conversation died away. Later, a few classmates admitted they'd felt uncomfortable too but hadn't wanted to be the first to say so.

Since then, I've learned that there are several ways to help, depending on how confident you feel. You can support the person privately, refuse to share or react to hurtful content, take screenshots as evidence, and report serious cases to a trusted adult or to the platform itself.

I've also adopted a personal rule. Before I post anything about someone, I ask myself: would I say this to their face? If the answer is no, I delete it.`,
    questions: [
      { q: "How many people are in Adam's class group chat?", options: ["*Nearly thirty", "About ten", "Over a hundred"] },
      { q: "What is the group chat usually used for?", options: ["*Sharing deadlines, complaining about tests and sending memes", "Organising parties", "Talking to teachers"] },
      { q: "What did someone post late one evening?", options: ["*An unflattering photo of Ben taken without his knowledge", "A video of a teacher", "A test answer"] },
      { q: "How did Ben arrive at school the next morning?", options: ["*With his hood up, barely speaking", "Laughing", "Angry and shouting"] },
      { q: "Why had Adam stayed silent?", options: ["*He was afraid the jokes would turn on him", "He didn't see the messages", "He thought it was funny"] },
      { q: "What is the bystander effect?", options: ["*The more people who witness something, the less likely each is to intervene", "People always help each other", "Only adults can help"] },
      { q: "Why is online cruelty particularly harmful?", options: ["*It can follow someone home, late at night", "It's always anonymous", "It's illegal"] },
      { q: "What is easier to forget online?", options: ["*That a real person is reading your words", "Your password", "The rules of the chat"] },
      { q: "What did Adam do first?", options: ["*Sent Ben a private message", "Told a teacher", "Left the group"] },
      { q: "How did Adam feel when he wrote in the group chat?", options: ["*His hands were shaking", "Completely calm", "Angry"] },
      { q: "What did some classmates admit later?", options: ["*They'd felt uncomfortable too but hadn't wanted to be first", "They'd started the jokes", "They hadn't seen anything"] },
      { q: "What is Adam's personal rule?", options: ["*Would I say this to their face? If not, delete it", "Never use group chats", "Always report everything"] }
    ],
    finish: [
      "Our class has a group chat | with nearly thirty people in it.",
      "Ben, who was in the group too, | didn't write a word.",
      "For a while, I told myself | that this made me innocent.",
      "Everyone is watching, | and nobody is doing anything.",
      "He replied almost immediately, | which made me realise how much he'd needed someone to say it.",
      "Before I post anything about someone, I ask myself: | would I say this to their face?"
    ]
  },

  /* ============================== 54  THE HUMAN STORY */
  {
    id: "human-story-a1",
    title: "The Human Story",
    level: "A1",
    topic: "History",
    grammar: ["Past Simple"],
    intro: "Arlo tells the story of the first people.",
    text: `Hi, I'm Arlo, and I love history. Today I want to tell you about the first people.

The first modern humans lived in Africa. They lived there for a very long time. Then, about sixty thousand years ago, some people walked out of Africa.

Some went to Asia, and later some went to Europe. At that time, it was very cold. It was the Ice Age. People hunted big animals, like mammoths.

Some people went to Australia in boats. Later, other people walked from Asia to America. There was land between them because the sea was lower.

So all people come from Africa. We're one big family!`,
    questions: [
      { q: "What does Arlo love?", options: ["Science", "*History", "Sport"] },
      { q: "Where did the first modern humans live?", options: ["In Europe", "*In Africa", "In Asia"] },
      { q: "When did some people walk out of Africa?", options: ["Six thousand years ago", "*About sixty thousand years ago", "Six hundred years ago"] },
      { q: "Where did some people go first?", options: ["*To Asia", "To America", "To Australia"] },
      { q: "What was the weather like in Europe at that time?", options: ["Hot", "*Very cold", "Rainy"] },
      { q: "What was that time called?", options: ["The Stone Age", "*The Ice Age", "The Bronze Age"] },
      { q: "What big animals did people hunt?", options: ["Dinosaurs", "*Mammoths", "Lions"] },
      { q: "How did people go to Australia?", options: ["*In boats", "On foot", "On horses"] },
      { q: "Why could people walk from Asia to America?", options: ["*There was land between them because the sea was lower", "There was a bridge", "The sea was frozen"] },
      { q: "What does Arlo say at the end?", options: ["*We're one big family", "History is boring", "Africa is big"] }
    ],
    finish: [
      "Then, about sixty thousand years ago, | some people walked out of Africa.",
      "At that time, it was very cold. | It was the Ice Age.",
      "People hunted big animals, | like mammoths.",
      "There was land between them | because the sea was lower.",
      "So all people come from Africa. | We're one big family!"
    ]
  },

  {
    id: "human-story-a2",
    title: "The Human Story",
    level: "A2",
    topic: "History",
    grammar: ["Past Simple", "Comparatives & Superlatives"],
    intro: "How early humans travelled from Africa to almost every continent.",
    text: `Hi, I'm Arlo. Have you ever wondered how people got to every part of the world? It's one of the most amazing stories in history.

Our species, Homo sapiens, first appeared in Africa a very long time ago, at least two hundred thousand years ago. For a long time, everyone lived there. Then, roughly sixty or seventy thousand years ago, small groups started to move out of Africa into Asia.

From Asia, some people travelled south-east and reached Australia. To get there, they had to cross the sea, so they probably used simple boats or rafts. Others went north-west into Europe. It was the Ice Age, and Europe was much colder than today. But there were lots of animals to hunt, like mammoths and woolly rhinos.

Humans weren't alone in Europe. Neanderthals already lived there. They were strong and clever, but they disappeared about forty thousand years ago.

Later, people walked from Siberia to Alaska across land that is now under the sea. Then they moved south through the whole of America.

By the end of the Ice Age, humans lived on every continent except Antarctica.`,
    questions: [
      { q: "What is the name of our species?", options: ["Neanderthal", "*Homo sapiens", "Mammoth"] },
      { q: "When did our species first appear?", options: ["*At least two hundred thousand years ago", "Ten thousand years ago", "Two million years ago"] },
      { q: "Where did small groups move to first?", options: ["Europe", "*Asia", "America"] },
      { q: "How did people probably get to Australia?", options: ["On foot", "*In simple boats or rafts", "Across ice"] },
      { q: "Where did others go?", options: ["*North-west into Europe", "South to Antarctica", "East to America"] },
      { q: "What was Europe like then?", options: ["Warmer than today", "*Much colder than today", "The same"] },
      { q: "Which animals did people hunt?", options: ["*Mammoths and woolly rhinos", "Lions and tigers", "Horses only"] },
      { q: "Who already lived in Europe?", options: ["*Neanderthals", "Mammoths only", "Nobody"] },
      { q: "When did the Neanderthals disappear?", options: ["*About forty thousand years ago", "Ten years ago", "A million years ago"] },
      { q: "Where did people walk from to reach Alaska?", options: ["Canada", "*Siberia", "Japan"] },
      { q: "Where did humans not live by the end of the Ice Age?", options: ["Australia", "*Antarctica", "America"] }
    ],
    finish: [
      "For a long time, | everyone lived there.",
      "To get there, they had to cross the sea, | so they probably used simple boats or rafts.",
      "It was the Ice Age, and | Europe was much colder than today.",
      "They were strong and clever, but | they disappeared about forty thousand years ago.",
      "By the end of the Ice Age, | humans lived on every continent except Antarctica."
    ]
  },

  {
    id: "human-story-b1",
    title: "The Human Story",
    level: "B1",
    topic: "History",
    grammar: ["Past Simple", "Past Perfect", "Present Simple"],
    intro: "Arlo traces the great migration of early humans and what scientists have learned recently.",
    text: `Hi, I'm Arlo. Every person alive today shares the same ancient ancestors, and their story is one of the greatest journeys ever made.

Our species, Homo sapiens, evolved in Africa. Fossils found in Morocco suggest we existed around three hundred thousand years ago, which is much earlier than scientists used to think. For most of that time, humans stayed in Africa. Then, roughly sixty to seventy thousand years ago, small groups began moving into Asia.

From there, they spread in several directions. Some reached Australia, which required crossing open sea, so they must have built boats, an impressive achievement. Others moved into Europe, which was then in the grip of the Ice Age. They survived by hunting animals such as mammoths and reindeer, and they created the famous cave paintings we can still see today.

They weren't the first humans in Europe. Neanderthals had lived there for a very long time. They disappeared around forty thousand years ago, but recent genetic research shows that the two groups sometimes had children together. In fact, most people with European or Asian ancestry carry a small amount of Neanderthal DNA.

During the Ice Age, sea levels were lower, and a land bridge connected Siberia and Alaska. People crossed it and gradually spread all the way to the tip of South America.

It's a reminder that, despite our differences, we're all part of one human family.`,
    questions: [
      { q: "What does every person alive today share?", options: ["*The same ancient ancestors", "The same language", "The same country"] },
      { q: "Where have fossils been found that suggest humans existed around three hundred thousand years ago?", options: ["In Kenya", "*In Morocco", "In Egypt"] },
      { q: "What does this suggest?", options: ["*We existed much earlier than scientists used to think", "We came from Europe", "We are very young"] },
      { q: "When did small groups begin moving into Asia?", options: ["*Roughly sixty to seventy thousand years ago", "Ten thousand years ago", "A million years ago"] },
      { q: "Why must people who reached Australia have built boats?", options: ["*They had to cross open sea", "They liked fishing", "There were rivers"] },
      { q: "What did people in Ice Age Europe hunt?", options: ["*Mammoths and reindeer", "Lions", "Fish only"] },
      { q: "What did they create that we can still see today?", options: ["Houses", "*Cave paintings", "Roads"] },
      { q: "When did the Neanderthals disappear?", options: ["*Around forty thousand years ago", "Four thousand years ago", "Four hundred years ago"] },
      { q: "What does recent genetic research show?", options: ["*The two groups sometimes had children together", "They never met", "Neanderthals came from America"] },
      { q: "What do most people with European or Asian ancestry carry?", options: ["*A small amount of Neanderthal DNA", "No Neanderthal DNA", "Only Neanderthal DNA"] },
      { q: "What connected Siberia and Alaska during the Ice Age?", options: ["A bridge", "*A land bridge", "A tunnel"] },
      { q: "What is the story a reminder of, according to Arlo?", options: ["*We're all part of one human family", "History is long", "Travel is dangerous"] }
    ],
    finish: [
      "Every person alive today shares the same ancient ancestors, and | their story is one of the greatest journeys ever made.",
      "Fossils found in Morocco suggest we existed around three hundred thousand years ago, | which is much earlier than scientists used to think.",
      "They survived by hunting animals such as mammoths and reindeer, and | they created the famous cave paintings we can still see today.",
      "In fact, most people with European or Asian ancestry | carry a small amount of Neanderthal DNA.",
      "During the Ice Age, sea levels were lower, and | a land bridge connected Siberia and Alaska."
    ]
  },

  {
    id: "human-story-b2",
    title: "The Human Story",
    level: "B2",
    topic: "History",
    grammar: ["Past Simple", "Passive", "Present Perfect", "Past Perfect"],
    intro: "Arlo explores how early humans spread across the planet and how new evidence keeps rewriting the story.",
    text: `Hi, I'm Arlo. If you could trace your family tree back far enough, past your great-grandparents, past the Romans and the first farmers, you'd eventually arrive in Africa. Every person alive today descends from people who lived there. How they spread to almost every corner of the planet, using nothing but their feet, simple boats and remarkable ingenuity, is a story that's still being written, because new discoveries keep changing it.

When my parents were at school, they were taught that modern humans appeared around a hundred and fifty thousand years ago. Since then, fossils discovered in Morocco have been dated to roughly three hundred thousand years ago, pushing our origins much further back. It's also become clear that our species didn't emerge in one single spot, but developed across different parts of Africa.

For most of our history, humans remained on that continent. Then, somewhere between seventy and fifty thousand years ago, groups began moving out in significant numbers, probably following the coast and the animals they hunted. Some may have left earlier, but these were the waves that eventually populated the world.

What amazes me most is how quickly they spread. People had reached Australia by at least fifty thousand years ago, and possibly earlier. Even with sea levels much lower during the Ice Age, that journey still required crossing stretches of open water, which means these early travellers must have built seaworthy boats and had the courage to head towards a horizon they couldn't see beyond.

In Europe, which was much colder than it is now, newcomers encountered another kind of human: the Neanderthals. For a long time, Neanderthals were portrayed as primitive brutes, but we now know they made tools, controlled fire, buried their dead and possibly created art. They disappeared around forty thousand years ago, but not without a trace. Genetic studies have shown that modern humans and Neanderthals had children together, and most people of European or Asian descent carry a small percentage of Neanderthal DNA. In a sense, they never completely vanished.

The Americas were the last major region to be reached. During the Ice Age, so much water was locked up in ice that a wide land bridge connected Siberia and Alaska. People crossed it at least fifteen thousand years ago, and footprints found in New Mexico suggest some may have arrived even earlier. Within a few thousand years, they had spread all the way to the southern tip of South America.

When the ice melted, sea levels rose, the land bridges disappeared, and populations on different continents developed separately for thousands of years. But the story underneath is the same for all of us. Seen from far enough back, every border on today's maps is very, very recent.`,
    questions: [
      { q: "Where would you eventually arrive if you traced your family tree back far enough?", options: ["Europe", "*Africa", "Asia"] },
      { q: "Why is the human story \"still being written\"?", options: ["*New discoveries keep changing it", "Nobody is interested", "It's too long"] },
      { q: "When were Arlo's parents taught that modern humans appeared?", options: ["*Around a hundred and fifty thousand years ago", "Three hundred thousand years ago", "Ten thousand years ago"] },
      { q: "What has it become clear about how our species emerged?", options: ["*It developed across different parts of Africa", "It appeared in one single spot", "It came from Europe"] },
      { q: "How did groups probably move out of Africa?", options: ["*Following the coast and the animals they hunted", "By ship", "On horses"] },
      { q: "By when had people reached Australia?", options: ["*At least fifty thousand years ago", "Ten thousand years ago", "Five hundred years ago"] },
      { q: "What does the journey to Australia show about early travellers?", options: ["*They built seaworthy boats and were courageous", "They could swim very far", "They walked on ice"] },
      { q: "How were Neanderthals portrayed for a long time?", options: ["*As primitive brutes", "As artists", "As giants"] },
      { q: "What do we now know Neanderthals did?", options: ["*Made tools, controlled fire and buried their dead", "Built cities", "Wrote books"] },
      { q: "Why does Arlo say Neanderthals \"never completely vanished\"?", options: ["*Many people carry a small percentage of their DNA", "Some still live in Europe", "There are Neanderthal museums"] },
      { q: "What do footprints found in New Mexico suggest?", options: ["*Some people may have arrived in the Americas even earlier", "Neanderthals lived there", "Mammoths lived there"] },
      { q: "What point does Arlo make at the end?", options: ["*Every border on today's maps is very recent", "Africa is the best continent", "The Ice Age will return"] }
    ],
    finish: [
      "How they spread to almost every corner of the planet, using nothing but their feet, simple boats and remarkable ingenuity, | is a story that's still being written, because new discoveries keep changing it.",
      "It's also become clear that our species didn't emerge in one single spot, | but developed across different parts of Africa.",
      "For a long time, Neanderthals were portrayed as primitive brutes, but | we now know they made tools, controlled fire, buried their dead and possibly created art.",
      "In a sense, | they never completely vanished.",
      "People crossed it at least fifteen thousand years ago, and | footprints found in New Mexico suggest some may have arrived even earlier.",
      "Seen from far enough back, | every border on today's maps is very, very recent."
    ]
  },

  /* ============================== 55  THE PLAGUE */
  {
    id: "plague-a1",
    title: "The Plague",
    level: "A1",
    topic: "History",
    grammar: ["Past Simple"],
    intro: "Ollie tells us about a terrible disease long ago.",
    text: `Hi, I'm Ollie. In history, we learned about the plague. It was a terrible disease.

About seven hundred years ago, the plague came to Europe on ships. People called it the Black Death. Millions of people died.

Rats lived on the ships. Small insects called fleas lived on the rats. The fleas carried the disease. But people didn't know that. They thought bad smells made them ill.

Towns were very dirty then. There was rubbish in the streets and rats everywhere.

Today, doctors have medicine for the plague. I'm very happy I live now, not then!`,
    questions: [
      { q: "What did Ollie learn about in history?", options: ["*The plague", "The Romans", "The Vikings"] },
      { q: "When did the plague come to Europe?", options: ["Seventy years ago", "*About seven hundred years ago", "Seven thousand years ago"] },
      { q: "How did it come to Europe?", options: ["*On ships", "On horses", "On planes"] },
      { q: "What did people call it?", options: ["*The Black Death", "The Red Death", "The Big Illness"] },
      { q: "What lived on the rats?", options: ["Mice", "*Fleas", "Birds"] },
      { q: "What carried the disease?", options: ["*Fleas", "Cats", "Water"] },
      { q: "What did people think made them ill?", options: ["*Bad smells", "Food", "Cold weather"] },
      { q: "What were towns like then?", options: ["Clean", "*Very dirty", "Empty"] },
      { q: "What was in the streets?", options: ["Flowers", "*Rubbish", "Cars"] },
      { q: "What do doctors have today?", options: ["*Medicine for the plague", "Nothing", "Rats"] }
    ],
    finish: [
      "In history, we learned about the plague. | It was a terrible disease.",
      "About seven hundred years ago, | the plague came to Europe on ships.",
      "Small insects called fleas | lived on the rats.",
      "They thought | bad smells made them ill.",
      "Today, doctors have | medicine for the plague."
    ]
  },

  {
    id: "plague-a2",
    title: "The Plague",
    level: "A2",
    topic: "History",
    grammar: ["Past Simple", "Passive"],
    intro: "Ollie tells the story of the Black Death and the Great Plague of London.",
    text: `Hi, I'm Ollie. This term in history, we studied the plague, and it was one of the scariest things I've ever learned about.

In thirteen forty-seven, ships from the east arrived in Italy. On board were rats, and on the rats were fleas carrying a deadly disease. In just a few years, the plague spread across Europe. People called it the Black Death. It killed between a third and a half of all the people in Europe.

Nobody understood what caused it. Many people believed it came from bad air, so they carried flowers and herbs to cover the smell. Some even killed cats and dogs, which made things worse, because there were more rats.

The plague came back many times. In sixteen sixty-five, the Great Plague of London killed about a hundred thousand people. If someone was ill, the whole family had to stay at home, and a red cross was painted on the door.

The next year, the Great Fire of London destroyed much of the old city. Today, the plague is rare, and doctors can cure it with antibiotics.`,
    questions: [
      { q: "When did ships from the east arrive in Italy?", options: ["*In thirteen forty-seven", "In sixteen sixty-five", "In fourteen ninety-two"] },
      { q: "What was on board the ships?", options: ["Gold", "*Rats with fleas", "Soldiers"] },
      { q: "What did people call the plague?", options: ["*The Black Death", "The Great Fire", "The Red Cross"] },
      { q: "How many people in Europe did it kill?", options: ["One in ten", "*Between a third and a half", "Almost nobody"] },
      { q: "What did many people believe caused it?", options: ["*Bad air", "Bad food", "Cold weather"] },
      { q: "What did people carry to cover the smell?", options: ["*Flowers and herbs", "Bread", "Candles"] },
      { q: "Why did killing cats and dogs make things worse?", options: ["*There were more rats", "People were sad", "The animals were ill"] },
      { q: "When was the Great Plague of London?", options: ["*In sixteen sixty-five", "In thirteen forty-seven", "In sixteen sixty-six"] },
      { q: "How many people did it kill?", options: ["About a thousand", "*About a hundred thousand", "About a million"] },
      { q: "What was painted on the door?", options: ["*A red cross", "A black circle", "A star"] },
      { q: "What happened the next year?", options: ["*The Great Fire of London", "Another plague", "A big flood"] },
      { q: "How can doctors cure the plague today?", options: ["They can't", "*With antibiotics", "With flowers"] }
    ],
    finish: [
      "In just a few years, | the plague spread across Europe.",
      "Many people believed it came from bad air, | so they carried flowers and herbs to cover the smell.",
      "Some even killed cats and dogs, which made things worse, | because there were more rats.",
      "If someone was ill, the whole family had to stay at home, and | a red cross was painted on the door.",
      "Today, the plague is rare, and | doctors can cure it with antibiotics."
    ]
  },

  {
    id: "plague-b1",
    title: "The Plague",
    level: "B1",
    topic: "History",
    grammar: ["Past Simple", "Passive", "Past Perfect"],
    intro: "Ollie on the Black Death, the Great Plague and a village that sacrificed itself.",
    text: `Hi, I'm Ollie. We often think of pandemics as a modern problem, but history shows that diseases have shaped the world for centuries. The most devastating example in European history is the plague.

In thirteen forty-seven, trading ships from the Black Sea arrived in Sicily. They carried rats, and those rats carried fleas infected with plague bacteria. Within four years, the disease had spread across the continent. Known as the Black Death, it killed somewhere between a third and a half of Europe's population.

Medieval people had no idea that germs existed. Many believed the disease was caused by poisonous air, so they carried bunches of herbs to protect themselves. Others saw it as a punishment from God.

One lasting idea did come from this period: quarantine. Some Italian ports made ships wait offshore for forty days before anyone could land, and the word comes from the Italian for "forty days".

The plague returned again and again. In sixteen sixty-five, the Great Plague of London killed around a quarter of the city's population. Infected houses were locked, and a red cross was painted on the door. In the village of Eyam, in Derbyshire, villagers bravely chose to isolate themselves to stop the disease spreading. Many of them died, but neighbouring villages were saved.

Today, thanks to antibiotics, the plague can be treated, but its lessons about isolation and public health still matter.`,
    questions: [
      { q: "What do we often think about pandemics?", options: ["*That they're a modern problem", "That they're not dangerous", "That they only happen in Asia"] },
      { q: "Where did trading ships arrive in thirteen forty-seven?", options: ["In London", "*In Sicily", "In France"] },
      { q: "What carried the plague bacteria?", options: ["*Fleas on rats", "Birds", "Water"] },
      { q: "How long did it take to spread across the continent?", options: ["One year", "*Four years", "Forty years"] },
      { q: "How many people in Europe did the Black Death kill?", options: ["*Between a third and a half", "One in a hundred", "Almost everyone"] },
      { q: "What did many medieval people believe caused the disease?", options: ["Germs", "*Poisonous air", "Bad water"] },
      { q: "What else did some people see it as?", options: ["A test", "*A punishment from God", "Bad luck"] },
      { q: "What does the word \"quarantine\" come from?", options: ["*The Italian for \"forty days\"", "A French town", "A doctor's name"] },
      { q: "What fraction of London's population did the Great Plague kill?", options: ["Half", "*Around a quarter", "A tenth"] },
      { q: "What was painted on the door of infected houses?", options: ["A black cross", "*A red cross", "A star"] },
      { q: "What did the villagers of Eyam do?", options: ["Ran away", "*Isolated themselves to stop the disease spreading", "Burned their village"] },
      { q: "What happened as a result?", options: ["*Neighbouring villages were saved", "Everyone died", "The plague spread further"] }
    ],
    finish: [
      "We often think of pandemics as a modern problem, but | history shows that diseases have shaped the world for centuries.",
      "Within four years, | the disease had spread across the continent.",
      "Some Italian ports made ships wait offshore for forty days | before anyone could land",
      "Infected houses were locked, and | a red cross was painted on the door.",
      "Many of them died, | but neighbouring villages were saved."
    ]
  },

  {
    id: "plague-b2",
    title: "The Plague",
    level: "B2",
    topic: "History",
    grammar: ["Past Simple", "Passive", "Present Perfect", "Relative Clauses"],
    intro: "Ollie examines how the plague spread, how people responded, and what we've learned since.",
    text: `Hi, I'm Ollie. A few years ago, the word "pandemic" suddenly became part of everyday life. That made me curious about how people coped with deadly diseases in the past, and it led me to the most catastrophic pandemic in European history: the plague.

The plague is caused by a bacterium that circulates naturally among wild rodents. It's usually transmitted to humans by fleas, which bite infected animals and then bite people. In its most common form, bubonic plague, victims developed painful swellings called buboes, along with fever and exhaustion, and many died within a few days.

In the autumn of thirteen forty-seven, merchant ships arriving in Sicily from ports on the Black Sea brought the disease into Europe. It spread with terrifying speed along trade routes, carried by rats on ships and carts, and possibly also by fleas and lice moving directly between people. By thirteen fifty-one, the Black Death had swept from the Mediterranean to Scandinavia, killing somewhere between a third and a half of Europe's population. Entire villages were abandoned. One consequence historians often mention is that, with far fewer workers, surviving peasants were able to demand higher wages, which helped weaken the old feudal system.

People at the time had no concept of germs. Doctors widely believed that disease spread through "miasma", or poisonous air, so people burned herbs and carried flowers to purify what they breathed. Later, in the seventeenth century, some plague doctors wore the now famous beaked masks, stuffed with sweet-smelling substances for the same reason. Others interpreted the plague as divine punishment. Tragically, in some places, minorities, particularly Jewish communities, were falsely blamed and violently attacked.

Yet this period also produced one of the most important ideas in public health. Some Mediterranean ports began forcing arriving ships to wait offshore before anyone was allowed to land. The waiting period eventually became forty days, "quaranta giorni" in Italian, which gave us the word "quarantine".

Plague returned to Europe repeatedly for centuries. The Great Plague of London in sixteen sixty-five killed around a hundred thousand people, roughly a quarter of the city. Infected households were shut in for weeks, with a red cross and the words "Lord have mercy upon us" painted on the door. In the Derbyshire village of Eyam, where the disease arrived in a bundle of cloth from London, the villagers, encouraged by their rector, chose to cut themselves off from the outside world. Around two hundred and sixty villagers are thought to have died, but the surrounding area was protected.

It's often said that the Great Fire of London in sixteen sixty-six wiped out the plague, but most historians now doubt this. The fire mainly destroyed the City itself, while the plague had been worst in the poorer areas outside it.

Today, plague still exists in a few parts of the world, but it can be cured with antibiotics if it's treated early. Looking back, I find it both shocking and oddly hopeful. People didn't understand what was killing them, yet some of their responses, isolation, quarantine and courage, are still the ones we rely on.`,
    questions: [
      { q: "What made Ollie curious about past diseases?", options: ["*The word \"pandemic\" becoming part of everyday life", "A film", "A trip to London"] },
      { q: "How is the plague usually transmitted to humans?", options: ["Through water", "*By fleas", "Through the air only"] },
      { q: "What are buboes?", options: ["*Painful swellings", "A kind of flea", "A medicine"] },
      { q: "When did the disease arrive in Sicily?", options: ["*In the autumn of thirteen forty-seven", "In sixteen sixty-five", "In thirteen fifty-one"] },
      { q: "How did the disease spread so quickly?", options: ["*Along trade routes, by rats on ships and carts", "Through the water supply", "By birds"] },
      { q: "What happened to surviving peasants?", options: ["*They were able to demand higher wages", "They became kings", "They all moved to cities"] },
      { q: "What was \"miasma\"?", options: ["*Poisonous air", "A type of medicine", "A plague doctor"] },
      { q: "Why did some plague doctors wear beaked masks?", options: ["*They were stuffed with sweet-smelling substances against bad air", "To scare people", "For a festival"] },
      { q: "Who were falsely blamed in some places?", options: ["*Minorities, particularly Jewish communities", "Doctors", "Sailors"] },
      { q: "Where does the word \"quarantine\" come from?", options: ["*The Italian for forty days", "A French doctor", "A Latin word for ships"] },
      { q: "How did the plague reach Eyam?", options: ["*In a bundle of cloth from London", "On a ship", "With soldiers"] },
      { q: "What do most historians now think about the Great Fire?", options: ["*It probably didn't wipe out the plague", "It ended the plague", "It started the plague"] }
    ],
    finish: [
      "It's usually transmitted to humans by fleas, | which bite infected animals and then bite people.",
      "It spread with terrifying speed along trade routes, | carried by rats on ships and carts",
      "One consequence historians often mention is that, with far fewer workers, | surviving peasants were able to demand higher wages",
      "Some Mediterranean ports began forcing arriving ships | to wait offshore before anyone was allowed to land.",
      "Around two hundred and sixty villagers are thought to have died, | but the surrounding area was protected.",
      "People didn't understand what was killing them, yet some of their responses, | isolation, quarantine and courage, are still the ones we rely on."
    ]
  },

  /* ============================== 56  THE SCHOOL OF MY DREAMS */
  {
    id: "dream-school-a1",
    title: "The School of My Dreams",
    level: "A1",
    topic: "School",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Leo describes his perfect school.",
    text: `Hi, I'm Leo. Here is the school of my dreams.

My dream school starts at ten o'clock, not eight. Students sleep more, and they are happy.

There is a big garden with trees and animals. We have lessons outside when it's sunny.

The classrooms have big windows and soft chairs. There are no tests! Teachers are kind and funny.

There is a swimming pool and a music room. Lunch is free, and there is pizza every Friday.

School finishes at two o'clock. Then we play football or go home. I love my dream school!`,
    questions: [
      { q: "When does Leo's dream school start?", options: ["At eight o'clock", "*At ten o'clock", "At nine o'clock"] },
      { q: "Why are students happy?", options: ["*They sleep more", "They have no homework", "They have long holidays"] },
      { q: "What is in the big garden?", options: ["*Trees and animals", "Cars", "A shop"] },
      { q: "When do they have lessons outside?", options: ["When it rains", "*When it's sunny", "Every day"] },
      { q: "What do the classrooms have?", options: ["*Big windows and soft chairs", "Small windows", "No chairs"] },
      { q: "Are there tests?", options: ["Yes, every week", "*No, there aren't", "Only on Mondays"] },
      { q: "What are the teachers like?", options: ["Strict", "*Kind and funny", "Quiet"] },
      { q: "What is free?", options: ["The bus", "*Lunch", "Books"] },
      { q: "When is there pizza?", options: ["Every Monday", "*Every Friday", "Every day"] },
      { q: "When does school finish?", options: ["At one o'clock", "*At two o'clock", "At four o'clock"] }
    ],
    finish: [
      "My dream school starts at ten o'clock, | not eight.",
      "There is a big garden | with trees and animals.",
      "The classrooms have big windows | and soft chairs.",
      "Lunch is free, and | there is pizza every Friday.",
      "Then we play football | or go home."
    ]
  },

  {
    id: "dream-school-a2",
    title: "The School of My Dreams",
    level: "A2",
    topic: "School",
    grammar: ["Conditionals"],
    intro: "What Leo would change if he could design a school.",
    text: `Hi, I'm Leo. If I could design my own school, it would be very different from mine.

First, school would start at ten. Teenagers need more sleep, and I think we would learn better if we weren't so tired.

The building would have lots of light and plants, and there would be a garden where we could have lessons outside. There would also be quiet rooms for students who want to read or relax.

I'd change the lessons too. We would still learn maths and English, but we would also learn useful things, like cooking, first aid and how to manage money. There wouldn't be so many tests. Instead, we would do projects in groups.

Students would choose some of their subjects, and we would help to make the school rules.

Of course, my dream school would still have homework. But not too much! I think everyone would want to go to a school like that.`,
    questions: [
      { q: "When would Leo's school start?", options: ["At eight", "At nine", "*At ten"] },
      { q: "Why does Leo want school to start later?", options: ["*Teenagers need more sleep", "Teachers are tired", "Buses are late"] },
      { q: "What would the building have?", options: ["*Lots of light and plants", "No windows", "A cinema"] },
      { q: "Where could students have lessons outside?", options: ["*In a garden", "On the roof", "In the car park"] },
      { q: "What would the quiet rooms be for?", options: ["*Reading or relaxing", "Sleeping", "Tests"] },
      { q: "Which useful things would students learn?", options: ["*Cooking, first aid and how to manage money", "Driving", "Computer games"] },
      { q: "What would students do instead of so many tests?", options: ["Nothing", "*Projects in groups", "More homework"] },
      { q: "What would students choose?", options: ["Their teachers", "*Some of their subjects", "Their classmates"] },
      { q: "What would students help to make?", options: ["Lunch", "*The school rules", "The timetable"] },
      { q: "Would there be homework?", options: ["No, never", "*Yes, but not too much", "Yes, lots"] }
    ],
    finish: [
      "If I could design my own school, | it would be very different from mine.",
      "Teenagers need more sleep, and | I think we would learn better if we weren't so tired.",
      "There would also be quiet rooms | for students who want to read or relax.",
      "There wouldn't be so many tests. | Instead, we would do projects in groups.",
      "Of course, my dream school would still have homework. | But not too much!"
    ]
  },

  {
    id: "dream-school-b1",
    title: "The School of My Dreams",
    level: "B1",
    topic: "School",
    grammar: ["Conditionals"],
    intro: "Leo's ideas for a school that prepares students for real life.",
    text: `Hi, I'm Leo. People often ask what we would change about school, and usually the answer is "no homework". But if I had the chance to design a school from scratch, I'd think a bit more seriously about it.

To begin with, I'd start the day later. Research suggests that teenagers' body clocks are different from adults', so if lessons began at ten, students would probably concentrate much better.

Secondly, I'd change what we learn. Of course, maths and languages matter, but I'd add practical subjects that nobody teaches us, like cooking, first aid, managing money and dealing with stress. If we learned those things, we'd be far better prepared for adult life.

I'd also reduce the number of tests. Instead, students would work on long projects in teams, which is much closer to how people work in real jobs.

The building would be different too. There would be quiet rooms for reading, a garden where students could grow vegetables, and classrooms with comfortable chairs instead of hard plastic ones. And at lunchtime, students would help to cook healthy meals, which would also be good practice for our cooking lessons.

Finally, students would have a voice. We'd choose some of our subjects and help to decide the school rules, because people respect rules more when they've helped to create them.

Would my school be perfect? Probably not. But I think students would actually look forward to Monday mornings.`,
    questions: [
      { q: "What do people usually say they would change about school?", options: ["*No homework", "Longer holidays", "Better food"] },
      { q: "What would Leo do if he designed a school from scratch?", options: ["*Think more seriously about it", "Copy his old school", "Ask his parents"] },
      { q: "Why would he start the day later?", options: ["*Teenagers' body clocks are different from adults'", "Teachers want to sleep", "Buses are slow"] },
      { q: "What would happen if lessons began at ten?", options: ["*Students would concentrate much better", "Students would be bored", "Nothing would change"] },
      { q: "Which practical subjects would Leo add?", options: ["*Cooking, first aid, managing money and dealing with stress", "Football and swimming", "Art and music"] },
      { q: "Why would those subjects help?", options: ["*Students would be better prepared for adult life", "Tests would be easier", "Teachers would be happier"] },
      { q: "What would students do instead of so many tests?", options: ["*Long projects in teams", "More homework", "Nothing"] },
      { q: "Why are team projects a good idea, according to Leo?", options: ["They're easy", "*They're closer to how people work in real jobs", "They're short"] },
      { q: "Why do people respect rules more, according to Leo?", options: ["They're simple", "*They've helped to create them", "They're written down"] },
      { q: "What does Leo think students would do?", options: ["*Look forward to Monday mornings", "Leave school early", "Never do homework"] },
      { q: "What would students grow in the school garden?", options: ["*Vegetables", "Flowers", "Trees"] },
      { q: "What would students help to do at lunchtime?", options: ["*Cook healthy meals", "Clean the classrooms", "Teach younger students"] }
    ],
    finish: [
      "People often ask what we would change about school, and | usually the answer is \"no homework\".",
      "To begin with, | I'd start the day later.",
      "If we learned those things, | we'd be far better prepared for adult life.",
      "Instead, students would work on long projects in teams, | which is much closer to how people work in real jobs.",
      "Would my school be perfect? Probably not. But | I think students would actually look forward to Monday mornings."
    ]
  },

  {
    id: "dream-school-b2",
    title: "The School of My Dreams",
    level: "B2",
    topic: "School",
    grammar: ["Conditionals", "Modal Verbs", "Present Perfect", "Passive"],
    intro: "Leo sets out a detailed, slightly serious plan for redesigning school from scratch.",
    text: `Hi, I'm Leo. If you ask teenagers what they'd change about school, the most common answer is predictable: "No homework!" I understand the appeal. But when our teacher asked us to write a proposal for the ideal school, I decided to take the challenge seriously. If I really had the power to design a school from scratch, what would I change, and could I justify it?

My first change would be the timetable. In my school, registration is at eight o'clock, which means I'm often getting up before seven. In my dream school, lessons wouldn't start until around ten. This isn't just laziness on my part. Sleep researchers have found that during adolescence, the body clock tends to shift later, so many teenagers naturally feel sleepy later at night and struggle to wake early. Some schools that have experimented with later start times have reported better attendance and alertness, although the results vary. If students weren't exhausted during the first lesson, they'd probably learn far more.

Secondly, I'd rethink the curriculum. Maths, science and languages obviously matter, and I wouldn't remove them. But I'd add subjects that prepare us for life, which, strangely, nobody teaches us. I'm thinking of cooking, first aid, managing money, understanding contracts and coping with stress. It seems bizarre that I can solve equations but have no idea how a bank account works. If we were taught these skills, we'd be far better prepared for adulthood.

Thirdly, I'd reduce the number of tests. At the moment, it sometimes feels as if we learn things just to forget them the day after the exam. Instead, students would spend part of each term on long, collaborative projects. For instance, a class might design a small business, make a documentary or investigate a local environmental problem. That's much closer to how people work in the real world, where you rarely sit alone in silence answering questions without help.

The building itself would also be different. Most classrooms I've been in look exactly the same: rows of hard plastic chairs, a whiteboard and not much else. In my school, there would be quiet spaces for reading, a garden where students could grow vegetables, and flexible rooms with furniture that could be moved for group work. At lunchtime, students would take turns helping in the kitchen, which would link neatly to the cooking lessons.

Finally, and perhaps most importantly, students would have a real voice. We'd be able to choose some of our subjects, and a student council would help to decide school rules. I'm convinced that people respect rules more when they've been involved in making them.

Would my school be perfect? Definitely not. It would be more expensive, and some teachers would probably hate my timetable. But I suspect students would complain much less on Sunday evenings, and that would be a start.`,
    questions: [
      { q: "What is the most common answer when teenagers are asked what they'd change?", options: ["*No homework", "Longer holidays", "Better food"] },
      { q: "Why did Leo write a proposal?", options: ["*His teacher asked the class to", "He wants to be a head teacher", "For a competition"] },
      { q: "When would lessons start in Leo's dream school?", options: ["Eight o'clock", "*Around ten", "At noon"] },
      { q: "What happens to the body clock during adolescence?", options: ["*It tends to shift later", "It stops working", "It shifts earlier"] },
      { q: "What have some schools with later start times reported?", options: ["*Better attendance and alertness", "Worse grades", "Nothing at all"] },
      { q: "Which subject would Leo NOT remove?", options: ["*Maths", "Cooking", "First aid"] },
      { q: "What does Leo find bizarre?", options: ["*He can solve equations but doesn't know how a bank account works", "He has too much homework", "Science is too easy"] },
      { q: "Why would Leo reduce tests?", options: ["*We learn things just to forget them after the exam", "Tests are too easy", "Teachers don't like them"] },
      { q: "Which project example does Leo give?", options: ["*Designing a small business", "Writing a novel", "Building a car"] },
      { q: "What would there be in the school garden?", options: ["*Vegetables grown by students", "Animals", "A swimming pool"] },
      { q: "What would a student council do?", options: ["*Help to decide school rules", "Choose the teachers", "Organise parties"] },
      { q: "What does Leo admit about his school?", options: ["*It would be more expensive", "It would be perfect", "It would be cheaper"] }
    ],
    finish: [
      "If I really had the power to design a school from scratch, | what would I change, and could I justify it?",
      "If students weren't exhausted during the first lesson, | they'd probably learn far more.",
      "It seems bizarre that I can solve equations | but have no idea how a bank account works.",
      "That's much closer to how people work in the real world, where you rarely sit alone in silence | answering questions without help.",
      "I'm convinced that people respect rules more | when they've been involved in making them.",
      "But I suspect students would complain much less on Sunday evenings, | and that would be a start."
    ]
  },

  /* ============================== 57  THE SOLAR SYSTEM */
  {
    id: "solar-system-a1",
    title: "The Solar System",
    level: "A1",
    topic: "Science",
    grammar: ["Present Simple", "Comparatives & Superlatives", "There is / There are"],
    intro: "Mia takes us on a quick trip around the planets.",
    text: `Hi, I'm Mia. I love space! Let's go on a trip around our solar system.

In the middle, there's the Sun. It's a star, and it's very, very hot. Eight planets go around the Sun.

Mercury is the smallest planet, and it's the nearest to the Sun. Venus is the hottest planet. Then there's our planet, Earth. It's the only planet with water and life.

Mars is red and cold. Jupiter is the biggest planet. It has a big red spot. It's a storm! Saturn has beautiful rings.

Uranus and Neptune are very far away and very cold. Space is amazing!`,
    questions: [
      { q: "What does Mia love?", options: ["Animals", "*Space", "Music"] },
      { q: "What is in the middle of the solar system?", options: ["Earth", "*The Sun", "Jupiter"] },
      { q: "What is the Sun?", options: ["A planet", "*A star", "A moon"] },
      { q: "How many planets go around the Sun?", options: ["Seven", "*Eight", "Nine"] },
      { q: "Which is the smallest planet?", options: ["Mars", "*Mercury", "Venus"] },
      { q: "Which is the hottest planet?", options: ["Mercury", "*Venus", "Mars"] },
      { q: "Which planet has water and life?", options: ["Mars", "*Earth", "Saturn"] },
      { q: "What colour is Mars?", options: ["Blue", "*Red", "Green"] },
      { q: "What is Jupiter's big red spot?", options: ["A mountain", "*A storm", "A lake"] },
      { q: "Which planet has beautiful rings?", options: ["Jupiter", "*Saturn", "Neptune"] }
    ],
    finish: [
      "It's a star, and | it's very, very hot.",
      "Mercury is the smallest planet, and | it's the nearest to the Sun.",
      "It's the only planet | with water and life.",
      "Jupiter is the biggest planet. | It has a big red spot.",
      "Uranus and Neptune are very far away | and very cold."
    ]
  },

  {
    id: "solar-system-a2",
    title: "The Solar System",
    level: "A2",
    topic: "Science",
    grammar: ["Comparatives & Superlatives", "Present Simple"],
    intro: "Mia compares the planets, from tiny Mercury to giant Jupiter.",
    text: `Hi, I'm Mia. Our solar system is our neighbourhood in space, and every planet in it is different.

At the centre is the Sun. It's a star, and it's so big that more than a million Earths could fit inside it! The Earth is about a hundred and fifty million kilometres away from it.

There are eight planets. There used to be nine, but in two thousand and six, scientists decided that Pluto was too small to be a real planet. Now they call it a dwarf planet.

Mercury is the closest planet to the Sun and the smallest. You might think it's the hottest, but it isn't. Venus is hotter, because its thick clouds trap the heat. Mars is smaller and much colder than Earth. It's called the Red Planet because its rocks contain iron, which turns red like rust.

The four outer planets are much bigger. They're giants made mainly of gas and ice. Jupiter is the largest of all, and Saturn has the most beautiful rings. Neptune is the furthest from the Sun. One year there lasts about a hundred and sixty-five Earth years!`,
    questions: [
      { q: "What does Mia call our solar system?", options: ["Our home", "*Our neighbourhood in space", "Our planet"] },
      { q: "How many Earths could fit inside the Sun?", options: ["A hundred", "*More than a million", "Ten"] },
      { q: "How far is the Earth from the Sun?", options: ["*About a hundred and fifty million kilometres", "About a million kilometres", "About a thousand kilometres"] },
      { q: "Why is Pluto not a real planet now?", options: ["*Scientists decided it was too small", "It disappeared", "It's too far away"] },
      { q: "What do scientists call Pluto now?", options: ["*A dwarf planet", "A star", "A moon"] },
      { q: "Why is Venus hotter than Mercury?", options: ["It's closer to the Sun", "*Its thick clouds trap the heat", "It's bigger"] },
      { q: "What is Mars like compared to Earth?", options: ["*Smaller and much colder", "Bigger and hotter", "The same"] },
      { q: "Why is Mars red?", options: ["*Its rocks contain iron, which turns red like rust", "It's very hot", "It has red plants"] },
      { q: "What are the four outer planets made of?", options: ["Rock", "*Mainly gas and ice", "Water"] },
      { q: "Which planet has the most beautiful rings?", options: ["Jupiter", "*Saturn", "Uranus"] },
      { q: "How long is one year on Neptune?", options: ["One Earth year", "*About a hundred and sixty-five Earth years", "Ten Earth years"] }
    ],
    finish: [
      "At the centre is the Sun. | It's a star, and it's so big that more than a million Earths could fit inside it!",
      "There used to be nine, but in two thousand and six, | scientists decided that Pluto was too small to be a real planet.",
      "You might think it's the hottest, | but it isn't.",
      "Mars is smaller | and much colder than Earth.",
      "They're giants | made mainly of gas and ice."
    ]
  },

  {
    id: "solar-system-b1",
    title: "The Solar System",
    level: "B1",
    topic: "Science",
    grammar: ["Comparatives & Superlatives", "Present Simple", "Past Simple"],
    intro: "Mia explains how the planets differ and why only one of them has life.",
    text: `Hi, I'm Mia. Our solar system formed about four and a half billion years ago from a huge, spinning cloud of gas and dust. Most of the material became the Sun, and the rest formed the planets, moons and countless smaller objects.

The Sun is a fairly ordinary star, one of billions in our galaxy, the Milky Way. But to us, it's enormous: its diameter is about a hundred and nine times bigger than Earth's.

The four planets nearest to the Sun are small and rocky. Mercury is the smallest and closest, yet Venus is the hottest, at around four hundred and sixty degrees Celsius, because its thick atmosphere traps heat. Earth is in what scientists call the "Goldilocks zone": not too hot and not too cold, so liquid water can exist. Mars is colder and drier, but scientists believe rivers once flowed there, which is why rovers are searching for signs of ancient life.

Beyond Mars lie the giants. Jupiter is so big that all the other planets could fit inside it, and its Great Red Spot is a storm wider than Earth that has raged for well over a century. Saturn, with its spectacular rings, has no solid surface, so a spacecraft could never land on it. Uranus and Neptune are icy and remote.

The more I learn, the more I realise how lucky we are to live on the one planet that's just right.`,
    questions: [
      { q: "How did the solar system form?", options: ["*From a huge, spinning cloud of gas and dust", "From an exploding planet", "From the Moon"] },
      { q: "How old is the solar system?", options: ["*About four and a half billion years", "About four million years", "About forty thousand years"] },
      { q: "How does Mia describe the Sun?", options: ["*A fairly ordinary star", "The biggest star in the galaxy", "A planet"] },
      { q: "How much bigger is the Sun's diameter than Earth's?", options: ["Ten times", "*About a hundred and nine times", "A million times"] },
      { q: "How hot is Venus?", options: ["*Around four hundred and sixty degrees Celsius", "Around forty degrees", "Around a thousand degrees"] },
      { q: "What does the \"Goldilocks zone\" mean?", options: ["*Not too hot and not too cold, so liquid water can exist", "A very hot area", "A place with gold"] },
      { q: "Why are rovers searching for signs of ancient life on Mars?", options: ["*Scientists believe rivers once flowed there", "They found aliens", "It has trees"] },
      { q: "How big is Jupiter?", options: ["*All the other planets could fit inside it", "It's the same size as Earth", "It's smaller than Mars"] },
      { q: "What is the Great Red Spot?", options: ["A volcano", "*A storm wider than Earth", "A crater"] },
      { q: "Why could a spacecraft never land on Saturn?", options: ["It's too far", "*It has no solid surface", "Its rings are dangerous"] },
      { q: "What are Uranus and Neptune like?", options: ["*Icy and remote", "Hot and close", "Small and rocky"] }
    ],
    finish: [
      "Most of the material became the Sun, and | the rest formed the planets, moons and countless smaller objects.",
      "The four planets nearest to the Sun | are small and rocky.",
      "Earth is in what scientists call the \"Goldilocks zone\": | not too hot and not too cold, so liquid water can exist.",
      "Jupiter is so big that | all the other planets could fit inside it",
      "Saturn, with its spectacular rings, has no solid surface, | so a spacecraft could never land on it."
    ]
  },

  {
    id: "solar-system-b2",
    title: "The Solar System",
    level: "B2",
    topic: "Science",
    grammar: ["Past Simple", "Passive", "Comparatives & Superlatives", "Present Perfect"],
    intro: "Mia explores the planets, the dwarf planets and the search for life beyond Earth.",
    text: `Hi, I'm Mia, and I've been obsessed with space since I got a telescope for my tenth birthday. My first proper sighting was Saturn's rings, a tiny, tilted oval in the eyepiece, and I remember being amazed that something so far away could look so clear. Since then, I've learned a lot more, and I'd like to take you on a quick tour of our cosmic neighbourhood.

Everything began about four and a half billion years ago, when a vast cloud of gas and dust collapsed under its own gravity. Most of the material was pulled into the centre, where pressure and temperature became so extreme that nuclear fusion began. The Sun was born. The leftover material formed a spinning disc, and within it, particles gradually stuck together to form the planets.

That process explains why the solar system has two very different kinds of planet. Close to the young Sun, it was too hot for ice to survive, so only rock and metal could gather, forming the four small, rocky inner planets: Mercury, Venus, Earth and Mars. Further out, beyond what scientists call the frost line, ice was plentiful, allowing much larger planets to grow and pull in huge amounts of gas. That's how the giants, Jupiter, Saturn, Uranus and Neptune, came to exist.

Each planet has its own character. Mercury, the smallest, is scorching by day and freezing at night, because it has almost no atmosphere to hold the heat. Venus, although further from the Sun, is even hotter, at over four hundred and fifty degrees, because its dense carbon dioxide atmosphere creates a runaway greenhouse effect, a warning, perhaps, of what too much carbon dioxide can do. Mars is a cold desert, but its dried-up riverbeds suggest that liquid water once flowed there, which is why several rovers have been sent to search for signs of ancient microbial life. Jupiter is more massive than all the other planets combined, and the Great Red Spot, a storm larger than Earth, has been observed for well over a century. Saturn's rings, I learned, are made mostly of chunks of ice, some as small as grains of sand, others as large as houses.

You may remember that Pluto was officially reclassified as a dwarf planet in two thousand and six. That decision upset many people, but it was made because astronomers had begun discovering several similar icy bodies in the same distant region, and they needed a clearer definition of what counts as a planet.

Perhaps the most exciting question now is whether life exists elsewhere in the solar system. Some of the best candidates aren't planets at all, but moons. Jupiter's moon Europa and Saturn's moon Enceladus are both thought to hide oceans of liquid water beneath their icy crusts. Missions are being planned and launched to investigate.

Whatever we find, studying other worlds always brings me back to the same conclusion: Earth is extraordinarily rare, and it's worth looking after.`,
    questions: [
      { q: "What was Mia's first proper sighting through her telescope?", options: ["The Moon", "*Saturn's rings", "Mars"] },
      { q: "What happened when the cloud of gas and dust collapsed?", options: ["*Nuclear fusion began at the centre and the Sun was born", "The planets exploded", "A black hole formed"] },
      { q: "Why are the four inner planets small and rocky?", options: ["*It was too hot for ice to survive close to the young Sun", "They are older", "They were hit by comets"] },
      { q: "What allowed much larger planets to grow beyond the frost line?", options: ["*Plentiful ice", "More sunlight", "Less gravity"] },
      { q: "Why is Mercury scorching by day and freezing at night?", options: ["It spins fast", "*It has almost no atmosphere to hold the heat", "It's very small"] },
      { q: "Why is Venus even hotter than Mercury?", options: ["It's closer to the Sun", "*Its dense carbon dioxide atmosphere creates a runaway greenhouse effect", "It has volcanoes"] },
      { q: "What might Venus be a warning of?", options: ["*What too much carbon dioxide can do", "Meteor strikes", "Solar storms"] },
      { q: "What do Mars's dried-up riverbeds suggest?", options: ["*Liquid water once flowed there", "It rains there now", "People lived there"] },
      { q: "What is Jupiter more massive than?", options: ["*All the other planets combined", "The Sun", "Earth only"] },
      { q: "What are Saturn's rings made of?", options: ["Gas", "*Mostly chunks of ice", "Rock and metal"] },
      { q: "Why was Pluto reclassified?", options: ["*Astronomers needed a clearer definition after discovering similar icy bodies", "It got smaller", "It moved away"] },
      { q: "Where might life exist in the solar system, according to Mia?", options: ["*On moons like Europa and Enceladus", "On Venus", "On the Sun"] }
    ],
    finish: [
      "Everything began about four and a half billion years ago, | when a vast cloud of gas and dust collapsed under its own gravity.",
      "Close to the young Sun, it was too hot for ice to survive, | so only rock and metal could gather",
      "Mercury, the smallest, is scorching by day and freezing at night, | because it has almost no atmosphere to hold the heat.",
      "Saturn's rings, I learned, are made mostly of chunks of ice, | some as small as grains of sand, others as large as houses.",
      "Jupiter's moon Europa and Saturn's moon Enceladus are both thought to hide oceans of liquid water | beneath their icy crusts.",
      "Earth is extraordinarily rare, | and it's worth looking after."
    ]
  },

  /* ============================== 58  THE UNITED KINGDOM */
  {
    id: "united-kingdom-a1",
    title: "The United Kingdom",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "There is / There are"],
    intro: "Callum explains the four countries of the UK.",
    text: `Hi, I'm Callum, and I'm from Scotland. Many people say "England" when they mean the UK. But England is only one part of it!

The United Kingdom has four countries: England, Scotland, Wales and Northern Ireland. Each country has a capital city. The capital of England is London. It's also the capital of the whole UK. The capital of Scotland is Edinburgh, the capital of Wales is Cardiff, and the capital of Northern Ireland is Belfast.

In Wales, many people speak Welsh. Road signs are in Welsh and English.

The flag of the UK is called the Union Jack. It's red, white and blue. I love my country, but please don't call me English!`,
    questions: [
      { q: "Where is Callum from?", options: ["England", "*Scotland", "Wales"] },
      { q: "What do many people say when they mean the UK?", options: ["*England", "Britain", "Europe"] },
      { q: "How many countries are there in the UK?", options: ["Two", "Three", "*Four"] },
      { q: "What is the capital of the whole UK?", options: ["Edinburgh", "*London", "Cardiff"] },
      { q: "What is the capital of Scotland?", options: ["Glasgow", "*Edinburgh", "Belfast"] },
      { q: "What is the capital of Wales?", options: ["*Cardiff", "Belfast", "Swansea"] },
      { q: "What is the capital of Northern Ireland?", options: ["Dublin", "*Belfast", "Cardiff"] },
      { q: "What language do many people speak in Wales?", options: ["Irish", "*Welsh", "Scottish"] },
      { q: "What is the UK flag called?", options: ["*The Union Jack", "The Stars and Stripes", "The Red Dragon"] },
      { q: "What does Callum ask people not to do?", options: ["*Call him English", "Visit Scotland", "Speak Welsh"] }
    ],
    finish: [
      "Many people say \"England\" when they mean the UK. | But England is only one part of it!",
      "The capital of England is London. | It's also the capital of the whole UK.",
      "In Wales, | many people speak Welsh.",
      "Road signs are | in Welsh and English.",
      "I love my country, but | please don't call me English!"
    ]
  },

  {
    id: "united-kingdom-a2",
    title: "The United Kingdom",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Past Simple", "Present Simple", "Passive"],
    intro: "Callum explains Britain's many names and how the UK was formed.",
    text: `Hi, I'm Callum from Edinburgh. Britain, Great Britain, the United Kingdom, the UK... Why does my country have so many names? Let me explain.

Great Britain is the name of the biggest island. It includes England, Scotland and Wales. The United Kingdom is Great Britain plus Northern Ireland. Its full name is the United Kingdom of Great Britain and Northern Ireland. That's a long name, so most people just say "the UK".

For hundreds of years, England and Scotland were separate countries, and they often fought. Then, in sixteen oh three, the English queen, Elizabeth the First, died without children. Her cousin, King James of Scotland, became King of England too. About a hundred years later, the two countries officially joined.

Wales became part of England much earlier, in the thirteenth century. But Welsh is still spoken there today, and children learn it at school.

The story of Ireland is more complicated. In the nineteen twenties, the south became an independent country, now the Republic of Ireland. The north stayed in the UK. So please don't call everyone in the UK "English"!`,
    questions: [
      { q: "Where is Callum from?", options: ["Glasgow", "*Edinburgh", "London"] },
      { q: "What is Great Britain?", options: ["*The name of the biggest island", "A city", "The full name of the UK"] },
      { q: "Which countries does Great Britain include?", options: ["*England, Scotland and Wales", "England and Ireland", "Only England"] },
      { q: "What is the United Kingdom?", options: ["*Great Britain plus Northern Ireland", "Only England", "England and Wales"] },
      { q: "What did England and Scotland often do in the past?", options: ["*Fight", "Trade", "Travel together"] },
      { q: "What happened in sixteen oh three?", options: ["*Elizabeth the First died without children", "Scotland became independent", "Wales joined England"] },
      { q: "Who became King of England too?", options: ["*King James of Scotland", "King Edward", "King Henry"] },
      { q: "When did the two countries officially join?", options: ["Immediately", "*About a hundred years later", "In the nineteen twenties"] },
      { q: "When did Wales become part of England?", options: ["*In the thirteenth century", "In sixteen oh three", "In the nineteen twenties"] },
      { q: "What happened in the nineteen twenties?", options: ["*The south of Ireland became independent", "Wales became independent", "Scotland joined England"] }
    ],
    finish: [
      "Great Britain is the name of the biggest island. | It includes England, Scotland and Wales.",
      "That's a long name, | so most people just say \"the UK\".",
      "For hundreds of years, England and Scotland were separate countries, and | they often fought.",
      "But Welsh is still spoken there today, and | children learn it at school.",
      "The story of Ireland | is more complicated."
    ]
  },

  {
    id: "united-kingdom-b1",
    title: "The United Kingdom",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Past Simple", "Passive", "Comparatives & Superlatives"],
    intro: "Callum explains how four nations ended up in one country, and what makes each one different.",
    text: `Hi, I'm Callum, and I'm Scottish. Nothing annoys people from Scotland, Wales or Northern Ireland more than being called English, so let me explain why.

The United Kingdom is made up of four nations. Great Britain is the island containing England, Scotland and Wales, and the official name of the whole country is the United Kingdom of Great Britain and Northern Ireland.

These nations came together gradually, and not always peacefully. Wales was conquered by the English king Edward the First in the thirteenth century. Scotland remained independent for much longer. In sixteen oh three, Queen Elizabeth the First of England died childless, and her cousin, King James of Scotland, inherited her throne. Over a century later, in seventeen oh seven, the two parliaments were joined to create Great Britain. Ireland was added in eighteen oh one, but most of it became independent in the nineteen twenties, leaving only Northern Ireland in the UK.

The four nations still have distinct identities. Scotland has its own legal and education systems, and Scottish banks even print their own banknotes. In Wales, road signs are bilingual, and the Welsh language is taught in schools.

Even the flag tells the story. The Union Jack combines the crosses of the patron saints of England, Scotland and Ireland. Wales, with its red dragon, isn't represented at all, which the Welsh sometimes point out.`,
    questions: [
      { q: "What annoys people from Scotland, Wales or Northern Ireland most?", options: ["*Being called English", "Rain", "Tourists"] },
      { q: "How many nations make up the UK?", options: ["Three", "*Four", "Five"] },
      { q: "Which island contains England, Scotland and Wales?", options: ["Ireland", "*Great Britain", "The Isle of Man"] },
      { q: "Who conquered Wales?", options: ["*Edward the First", "Elizabeth the First", "James of Scotland"] },
      { q: "What happened in sixteen oh three?", options: ["*Elizabeth the First died and James of Scotland inherited her throne", "Scotland was conquered", "Ireland joined the UK"] },
      { q: "What happened in seventeen oh seven?", options: ["*The two parliaments were joined to create Great Britain", "Wales was conquered", "Ireland became independent"] },
      { q: "When was Ireland added?", options: ["*In eighteen oh one", "In seventeen oh seven", "In the nineteen twenties"] },
      { q: "What does Scotland have of its own?", options: ["*Legal and education systems", "A different currency", "Its own army"] },
      { q: "What do Scottish banks do?", options: ["*Print their own banknotes", "Use euros", "Close on Fridays"] },
      { q: "What are road signs like in Wales?", options: ["Only in Welsh", "*Bilingual", "Only in English"] },
      { q: "Which crosses does the Union Jack combine?", options: ["*Those of the patron saints of England, Scotland and Ireland", "Those of all four nations", "Only England's"] },
      { q: "Which nation isn't represented on the flag?", options: ["Scotland", "*Wales", "Northern Ireland"] }
    ],
    finish: [
      "Nothing annoys people from Scotland, Wales or Northern Ireland more than being called English, | so let me explain why.",
      "These nations came together gradually, | and not always peacefully.",
      "Ireland was added in eighteen oh one, but | most of it became independent in the nineteen twenties, leaving only Northern Ireland in the UK.",
      "Scotland has its own legal and education systems, and | Scottish banks even print their own banknotes.",
      "Wales, with its red dragon, isn't represented at all, | which the Welsh sometimes point out."
    ]
  },

  {
    id: "united-kingdom-b2",
    title: "The United Kingdom",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Past Simple", "Passive", "Present Perfect", "Relative Clauses"],
    intro: "Callum unpicks the names, history and identities of the four nations of the UK.",
    text: `Hi, I'm Callum, and I live in Edinburgh. Every summer, when tourists flood into the city for the festival, I hear at least one person say how much they love visiting England. They mean it kindly, but it makes Scottish people wince. So I'd like to untangle the confusing set of names and identities that make up my country.

Geographically, Great Britain is the largest island in the British Isles, containing England, Scotland and Wales. Politically, the state is the United Kingdom of Great Britain and Northern Ireland, usually shortened to the UK. "Britain" is used loosely for either. England is the largest nation by far, with most of the population, which partly explains why people outside the UK so often use its name for the whole country.

The UK wasn't designed; it was assembled over centuries, often through conflict. Wales was conquered by Edward the First of England in the late thirteenth century, and ever since, the heir to the English, and later British, throne has traditionally been given the title Prince of Wales. Scotland's path was different. After centuries of war with England, the two countries came to share a monarch in sixteen oh three, when Elizabeth the First died without children and her cousin, James the Sixth of Scotland, also became James the First of England. However, they remained separate states with separate parliaments until the Acts of Union in seventeen oh seven created the Kingdom of Great Britain. Ireland was incorporated in eighteen oh one, but after a long struggle for independence, most of the island left in the nineteen twenties, eventually becoming the Republic of Ireland, while six northern counties remained in the UK.

This history explains why the four nations still feel so distinct. Since the late nineteen nineties, Scotland, Wales and Northern Ireland have had their own parliaments or assemblies, which make decisions on areas like health and education. Scotland has always kept its own legal system, and its banks still issue their own banknotes, which, to the frustration of Scottish travellers, some shops in England are reluctant to accept. In Wales, a long campaign revived the Welsh language, which is now compulsory in schools and appears on every road sign alongside English.

The flag reflects this history too. The Union Jack layers the red cross of Saint George for England, the white diagonal cross of Saint Andrew for Scotland and the red diagonal cross of Saint Patrick for Ireland. Wales, having been joined to England before the flag was created, isn't represented at all, despite having one of the most striking national flags in the world.

Identity in the UK is complicated, and people can feel British, Scottish, Welsh, English or Northern Irish, or several of these at once. So if you're ever unsure, here's my advice: ask people where they're from, and let them tell you.`,
    questions: [
      { q: "What do tourists in Edinburgh sometimes say?", options: ["*How much they love visiting England", "That Scotland is too cold", "That they love the UK"] },
      { q: "What is Great Britain, geographically?", options: ["*The largest island in the British Isles", "The whole UK", "England and Ireland"] },
      { q: "Why do people outside the UK often say \"England\" for the whole country?", options: ["*England is the largest nation, with most of the population", "It's the official name", "The Queen lived there"] },
      { q: "What does Callum say about how the UK was created?", options: ["*It was assembled over centuries, often through conflict", "It was designed in one day", "It was a peaceful agreement"] },
      { q: "What title is traditionally given to the heir to the throne?", options: ["Duke of York", "*Prince of Wales", "King of Scotland"] },
      { q: "What happened in sixteen oh three?", options: ["*England and Scotland came to share a monarch", "Scotland was conquered", "The Acts of Union were signed"] },
      { q: "What did the Acts of Union in seventeen oh seven create?", options: ["*The Kingdom of Great Britain", "The Republic of Ireland", "The Welsh Assembly"] },
      { q: "Since when have Scotland, Wales and Northern Ireland had their own parliaments or assemblies?", options: ["*The late nineteen nineties", "Seventeen oh seven", "The nineteen twenties"] },
      { q: "What frustrates Scottish travellers in some English shops?", options: ["*Shops are reluctant to accept Scottish banknotes", "Prices are higher", "People don't understand them"] },
      { q: "What happened to the Welsh language?", options: ["It disappeared", "*A long campaign revived it", "It's only spoken by old people"] },
      { q: "Why isn't Wales represented on the Union Jack?", options: ["*It was joined to England before the flag was created", "It didn't want to be", "Its flag is too complicated"] },
      { q: "What is Callum's advice?", options: ["*Ask people where they're from, and let them tell you", "Always say British", "Never talk about it"] }
    ],
    finish: [
      "They mean it kindly, | but it makes Scottish people wince.",
      "England is the largest nation by far, with most of the population, | which partly explains why people outside the UK so often use its name for the whole country.",
      "The UK wasn't designed; | it was assembled over centuries, often through conflict.",
      "In Wales, a long campaign revived the Welsh language, | which is now compulsory in schools and appears on every road sign alongside English.",
      "Wales, having been joined to England before the flag was created, isn't represented at all, | despite having one of the most striking national flags in the world.",
      "So if you're ever unsure, here's my advice: | ask people where they're from, and let them tell you."
    ]
  },

  /* ============================== 59  THE USA */
  {
    id: "the-usa-a1",
    title: "The USA",
    level: "A1",
    topic: "Geography",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Jake tells us some facts about his country.",
    text: `Hi, I'm Jake, and I'm from Chicago, in the USA. Here are some facts about my country.

The USA is very big. There are fifty states. The biggest state is Alaska, and the smallest state is Rhode Island.

The capital city is Washington DC. The President lives there, in the White House.

The biggest city is New York. Los Angeles is second, and my city, Chicago, is third.

Our flag is called the Stars and Stripes. It has fifty white stars and thirteen red and white stripes.

People from all over the world live in the USA. I love my country!`,
    questions: [
      { q: "Where is Jake from?", options: ["New York", "*Chicago", "Los Angeles"] },
      { q: "How many states are there?", options: ["Thirteen", "*Fifty", "Fifteen"] },
      { q: "What is the biggest state?", options: ["Texas", "*Alaska", "California"] },
      { q: "What is the smallest state?", options: ["*Rhode Island", "Delaware", "Florida"] },
      { q: "What is the capital city?", options: ["New York", "*Washington DC", "Chicago"] },
      { q: "Where does the President live?", options: ["*In the White House", "In New York", "In Alaska"] },
      { q: "What is the biggest city?", options: ["Chicago", "*New York", "Los Angeles"] },
      { q: "Which city is third?", options: ["Los Angeles", "*Chicago", "Washington DC"] },
      { q: "What is the flag called?", options: ["*The Stars and Stripes", "The Union Jack", "The Red and White"] },
      { q: "How many stripes are on the flag?", options: ["Fifty", "*Thirteen", "Seven"] }
    ],
    finish: [
      "The USA is very big. | There are fifty states.",
      "The biggest state is Alaska, and | the smallest state is Rhode Island.",
      "The President lives there, | in the White House.",
      "Los Angeles is second, and | my city, Chicago, is third.",
      "People from all over the world | live in the USA."
    ]
  },

  {
    id: "the-usa-a2",
    title: "The USA",
    level: "A2",
    topic: "Geography",
    grammar: ["Present Simple", "Comparatives & Superlatives"],
    intro: "Jake explains the states, the flag and the time zones.",
    text: `Hi, I'm Jake from Chicago. People in Europe often ask me about the USA, so here's a quick guide.

First of all, it's huge. Only Russia and Canada are clearly bigger, and it's bigger than the whole of Europe. It's so wide that it has several time zones. When I'm eating lunch in Chicago, my cousins in Hawaii are still having breakfast.

The country is divided into fifty states. Each state has its own laws and its own capital city. Some states, like Texas and Alaska, are bigger than many European countries, while Rhode Island is tiny.

The capital of the whole country is Washington DC, where the President lives in the White House. Our flag, the Stars and Stripes, has a star for every state and thirteen stripes for the first thirteen states. They became independent from Britain in seventeen seventy-six.

The USA is also a country of immigrants. People came here from Europe, Africa, Asia and Latin America, and you can see that in our food, music and languages.`,
    questions: [
      { q: "Which countries are clearly bigger than the USA?", options: ["China and India", "*Russia and Canada", "Brazil and Australia"] },
      { q: "What does the USA have because it is so wide?", options: ["*Several time zones", "Two capitals", "Many flags"] },
      { q: "What are Jake's cousins in Hawaii doing when he eats lunch?", options: ["Having dinner", "*Having breakfast", "Sleeping"] },
      { q: "What does each state have?", options: ["*Its own laws and its own capital city", "Its own flag only", "Its own president"] },
      { q: "Which states are bigger than many European countries?", options: ["*Texas and Alaska", "Rhode Island and Delaware", "Florida and Hawaii"] },
      { q: "What is the capital of the whole country?", options: ["New York", "*Washington DC", "Chicago"] },
      { q: "What is there on the flag for every state?", options: ["A stripe", "*A star", "A circle"] },
      { q: "What are the thirteen stripes for?", options: ["*The first thirteen states", "Thirteen presidents", "Thirteen cities"] },
      { q: "When did the first states become independent from Britain?", options: ["*In seventeen seventy-six", "In eighteen seventy-six", "In nineteen seventy-six"] },
      { q: "Where can you see the influence of immigrants?", options: ["*In the food, music and languages", "Only in New York", "In the weather"] }
    ],
    finish: [
      "It's so wide that | it has several time zones.",
      "Each state has its own laws | and its own capital city.",
      "Some states, like Texas and Alaska, are bigger than many European countries, | while Rhode Island is tiny.",
      "They became independent | from Britain in seventeen seventy-six.",
      "The USA is also | a country of immigrants."
    ]
  },

  {
    id: "the-usa-b1",
    title: "The USA",
    level: "B1",
    topic: "Geography",
    grammar: ["Present Simple", "Comparatives & Superlatives", "Relative Clauses"],
    intro: "Jake on the size, history and diversity of the United States.",
    text: `Hi, I'm Jake, and I live in Chicago, the third largest city in the United States after New York and Los Angeles. When people outside the USA think of my country, they usually imagine Hollywood or skyscrapers, but there's a lot more to it.

The first thing that surprises visitors is the size. The USA is larger than the whole of Europe, and it stretches across several time zones, so when it's midday in New York, it's early morning in Hawaii. It also has the third longest river system in the world, the Mississippi and Missouri.

Politically, the country is made up of fifty states. Each one has its own government and laws, which is why rules about things like driving age can be different depending on where you live. The federal capital, Washington DC, isn't actually part of any state.

The landscape is just as varied. There are deserts in Arizona, tropical beaches in Florida, glaciers in Alaska and the enormous Grand Canyon, which was carved by a river over millions of years. The USA also created the world's first national park, Yellowstone.

The flag tells part of the story. Its thirteen stripes stand for the original colonies that declared independence from Britain in seventeen seventy-six, and its fifty stars represent today's states.

But for me, the most interesting thing is the people. Almost everyone's family came from somewhere else, and that mix is what makes the country so varied.`,
    questions: [
      { q: "What is Chicago?", options: ["The capital", "*The third largest city", "The smallest city"] },
      { q: "What do people outside the USA usually imagine?", options: ["Farms and forests", "*Hollywood or skyscrapers", "Mountains and lakes"] },
      { q: "What surprises visitors first?", options: ["The food", "*The size", "The weather"] },
      { q: "What time is it in Hawaii when it's midday in New York?", options: ["Midnight", "*Early morning", "Evening"] },
      { q: "Which river system is mentioned?", options: ["*The Mississippi and Missouri", "The Colorado", "The Hudson"] },
      { q: "What does each state have?", options: ["*Its own government and laws", "Its own army", "Its own money"] },
      { q: "Why can rules about the driving age be different?", options: ["*Each state has its own laws", "The President changes them", "Cars are different"] },
      { q: "What is special about Washington DC?", options: ["It's the biggest city", "*It isn't part of any state", "It's in Canada"] },
      { q: "What do the thirteen stripes stand for?", options: ["*The original colonies", "Thirteen presidents", "Thirteen wars"] },
      { q: "What does Jake find most interesting?", options: ["The cities", "*The people", "The rivers"] },
      { q: "What was the world's first national park?", options: ["*Yellowstone", "The Grand Canyon", "Central Park"] },
      { q: "What carved the Grand Canyon?", options: ["*A river, over millions of years", "An earthquake", "Ice"] }
    ],
    finish: [
      "When people outside the USA think of my country, | they usually imagine Hollywood or skyscrapers",
      "The USA is larger than the whole of Europe, and | it stretches across several time zones",
      "Each one has its own government and laws, | which is why rules about things like driving age can be different depending on where you live.",
      "The federal capital, Washington DC, | isn't actually part of any state.",
      "Almost everyone's family came from somewhere else, and | that mix is what makes the country so varied."
    ]
  },

  {
    id: "the-usa-b2",
    title: "The USA",
    level: "B2",
    topic: "Geography",
    grammar: ["Present Simple", "Passive", "Comparatives & Superlatives", "Relative Clauses"],
    intro: "Jake from Chicago gives a tour of the size, system and diversity of the United States.",
    text: `Hi, I'm Jake, and I live in Chicago, Illinois, on the shore of Lake Michigan. When people from abroad picture the United States, they often imagine a handful of images: Hollywood, yellow taxis in New York, cowboys and enormous burgers. All of those exist, of course. But I've found that most visitors are surprised by how much more complex and varied the country is.

Let's start with the sheer scale. The USA is one of the largest countries in the world by area, and it's home to around three hundred and forty million people, making it the third most populous country on Earth. It's so wide that the mainland alone spans four time zones. If you include Alaska and Hawaii, there are even more. When it's lunchtime in New York, people in Hawaii are only just getting up. Driving from coast to coast, from New York to Los Angeles, takes the best part of a week if you stop to sleep.

The landscape is equally diverse. There are tropical beaches in Florida, scorching deserts in Arizona and Nevada, glaciers in Alaska and vast flat prairies in the middle of the country, once grazed by huge herds of bison. In the west, the Grand Canyon, carved by the Colorado River over millions of years, is so deep that it has several climate zones. The USA also established the world's first national park, Yellowstone, in eighteen seventy-two.

Politically, the country is a federal republic of fifty states. That means power is shared between the national government in Washington DC and the individual state governments. Each state has its own laws, police and courts, which is why the rules on things like the minimum driving age can vary depending on where you live. Washington DC itself doesn't belong to any state; it's a special federal district created to be the capital. At the national level, power is divided between three branches: Congress makes the laws, the President leads the government, and the Supreme Court decides whether laws respect the Constitution. This system of checks and balances was designed to prevent any one person from becoming too powerful.

As for my own city, Chicago has a fascinating history. In eighteen seventy-one, a huge fire destroyed much of the city. But the rebuilding that followed made Chicago a laboratory for new architecture, and it's often credited with being the birthplace of the modern skyscraper. Today, the skyline is spectacular, and every year on Saint Patrick's Day, the river running through the city centre is dyed bright green.

Finally, the thing I find most remarkable is the people. Apart from Native Americans, almost everyone's ancestors arrived from somewhere else, whether by choice or, tragically, by force, as in the case of enslaved Africans. My own family is a mix of Polish, Mexican and Irish roots. That diversity has created tensions, but it has also produced much of America's music, food and culture.`,
    questions: [
      { q: "Where does Jake live?", options: ["*Chicago, on the shore of Lake Michigan", "New York", "Los Angeles"] },
      { q: "What do foreign visitors often discover?", options: ["*The country is more complex and varied than they imagined", "It's very small", "Everyone is a cowboy"] },
      { q: "How many people live in the USA?", options: ["*Around three hundred and forty million", "About fifty million", "Over a billion"] },
      { q: "How many time zones does the mainland span?", options: ["Two", "*Four", "Ten"] },
      { q: "How long does it take to drive from coast to coast if you stop to sleep?", options: ["A day", "*The best part of a week", "A month"] },
      { q: "What once grazed on the prairies?", options: ["*Huge herds of bison", "Elephants", "Kangaroos"] },
      { q: "What carved the Grand Canyon?", options: ["*The Colorado River", "An earthquake", "The Mississippi"] },
      { q: "What does \"federal republic\" mean here?", options: ["*Power is shared between the national and state governments", "The President has all the power", "There are no states"] },
      { q: "What does Congress do?", options: ["*Makes the laws", "Leads the government", "Decides court cases"] },
      { q: "Why was the system of checks and balances designed?", options: ["*To prevent any one person from becoming too powerful", "To make laws faster", "To save money"] },
      { q: "What happened in Chicago in eighteen seventy-one?", options: ["*A huge fire destroyed much of the city", "The first skyscraper fell", "The river froze"] },
      { q: "What happens on Saint Patrick's Day in Chicago?", options: ["*The river is dyed green", "There's a big fire", "Everyone wears red"] }
    ],
    finish: [
      "It's so wide that the mainland alone | spans four time zones.",
      "In the west, the Grand Canyon, carved by the Colorado River over millions of years, | is so deep that it has several climate zones.",
      "Washington DC itself doesn't belong to any state; | it's a special federal district created to be the capital.",
      "This system of checks and balances was designed | to prevent any one person from becoming too powerful.",
      "But the rebuilding that followed made Chicago a laboratory for new architecture, | and it's often credited with being the birthplace of the modern skyscraper.",
      "That diversity has created tensions, | but it has also produced much of America's music, food and culture."
    ]
  },

  /* ============================== 60  THINGS THAT MAKE ME MAD */
  {
    id: "make-me-mad-a1",
    title: "Things That Make Me Mad",
    level: "A1",
    topic: "Feelings",
    grammar: ["Present Simple", "Relative Clauses"],
    intro: "Zara tells us four things she hates.",
    text: `Hi, I'm Zara. I'm usually happy, but some things make me really mad.

Number one: people who are late. My friend Kate is always late. I wait and wait at the bus stop. It's so boring!

Number two: people who don't give money back. Last month, I gave my friend five pounds for lunch. He didn't give it back.

Number three: people who are rude for no reason. A man in a shop shouted at me, but I didn't do anything wrong!

Number four: people who talk behind your back. If you have a problem with me, please tell me.

What makes you mad?`,
    questions: [
      { q: "How is Zara usually?", options: ["Angry", "*Happy", "Tired"] },
      { q: "Who is always late?", options: ["*Her friend Kate", "Her brother", "Her teacher"] },
      { q: "Where does Zara wait?", options: ["At school", "*At the bus stop", "At the cinema"] },
      { q: "How does she feel when she waits?", options: ["*Bored", "Happy", "Scared"] },
      { q: "How much money did she give her friend?", options: ["Two pounds", "*Five pounds", "Ten pounds"] },
      { q: "What was the money for?", options: ["A ticket", "*Lunch", "A book"] },
      { q: "Did he give it back?", options: ["Yes, he did", "*No, he didn't", "Yes, the next day"] },
      { q: "Where did a man shout at her?", options: ["On the bus", "*In a shop", "At school"] },
      { q: "Did Zara do anything wrong?", options: ["Yes, she did", "*No, she didn't", "We don't know"] },
      { q: "What does Zara want people with a problem to do?", options: ["*Tell her", "Write a message", "Talk to her mum"] }
    ],
    finish: [
      "I'm usually happy, but | some things make me really mad.",
      "My friend Kate is always late. | I wait and wait at the bus stop.",
      "Last month, I gave my friend five pounds for lunch. | He didn't give it back.",
      "A man in a shop shouted at me, but | I didn't do anything wrong!",
      "If you have a problem with me, | please tell me."
    ]
  },

  {
    id: "make-me-mad-a2",
    title: "Things That Make Me Mad",
    level: "A2",
    topic: "Feelings",
    grammar: ["Present Simple", "Relative Clauses"],
    intro: "Zara's top five annoying habits, from lateness to liars.",
    text: `Hi, I'm Zara. I'm a pretty calm person, but there are a few things that really make me mad. Here's my top five.

First, people who are always late. My friend Kate is never on time. Last Saturday, I waited forty minutes for her outside the shopping centre, and she didn't even say sorry.

Second, people who borrow money and forget to return it. I lent a classmate some money for a sandwich weeks ago. Every time I mention it, he says, "Tomorrow!" But tomorrow never comes.

Third, people who are rude for no reason. If you're having a bad day, that's OK, but don't shout at the person who's serving you.

Fourth, liars. I'd prefer to hear a difficult truth than a nice lie.

And finally, people who talk behind your back. One girl in my class is friendly to everyone's face, but then she says horrible things when they aren't there.

I try not to get angry. I just tell people calmly how I feel. It usually works.`,
    questions: [
      { q: "What kind of person is Zara?", options: ["*A pretty calm person", "A very angry person", "A shy person"] },
      { q: "How long did Zara wait for Kate?", options: ["Ten minutes", "*Forty minutes", "Two hours"] },
      { q: "Where did she wait?", options: ["*Outside the shopping centre", "At the station", "At school"] },
      { q: "What did Kate not do?", options: ["Call her", "*Say sorry", "Pay for lunch"] },
      { q: "What does the classmate always say?", options: ["Sorry!", "*Tomorrow!", "I forgot!"] },
      { q: "When is rudeness OK, according to Zara?", options: ["When you're tired", "*Never, even on a bad day", "When people are slow"] },
      { q: "Who shouldn't you shout at?", options: ["Your friends", "*The person who's serving you", "Your teacher"] },
      { q: "What would Zara prefer to hear?", options: ["A nice lie", "*A difficult truth", "Nothing"] },
      { q: "What does one girl in her class do?", options: ["*She says horrible things when people aren't there", "She is always late", "She borrows money"] },
      { q: "What does Zara do when she's angry?", options: ["She shouts", "*She tells people calmly how she feels", "She cries"] }
    ],
    finish: [
      "Last Saturday, I waited forty minutes for her outside the shopping centre, and | she didn't even say sorry.",
      "Every time I mention it, | he says, \"Tomorrow!\"",
      "If you're having a bad day, that's OK, but | don't shout at the person who's serving you.",
      "I'd prefer to hear a difficult truth | than a nice lie.",
      "I try not to get angry. | I just tell people calmly how I feel."
    ]
  },

  {
    id: "make-me-mad-b1",
    title: "Things That Make Me Mad",
    level: "B1",
    topic: "Feelings",
    grammar: ["Present Simple", "Relative Clauses", "Present Perfect"],
    intro: "Zara on the habits she can't stand and how she deals with them.",
    text: `Hi, I'm Zara. Most people would describe me as easy-going, but there are a few things that drive me absolutely crazy. Here's my list.

Lateness comes first. My friend Kate is never on time, and she always has an excuse: the bus, her mum, her phone. Last weekend, I waited forty-five minutes for her in the rain. Being late now and then is normal, but doing it all the time tells people you don't value their time.

Next, people who borrow money and conveniently forget about it. It's never a lot, just a few pounds here and there, but it adds up, and asking for it back always makes me feel awkward, as if I'm the one doing something wrong.

Then there are people who are rude for no reason, especially to waiters or shop assistants who can't answer back. I think you can tell a lot about someone by how they treat people who can't do anything for them.

Finally, liars and people who gossip behind your back. These two often go together, and they destroy trust faster than anything.

So what do I do about it? I've learned that staying silent just makes me resent people. Now I try to say calmly and directly what bothers me. It isn't easy, but it's usually better than exploding later.`,
    questions: [
      { q: "How would most people describe Zara?", options: ["Shy", "*Easy-going", "Angry"] },
      { q: "What does Kate always have?", options: ["Money", "*An excuse", "A new phone"] },
      { q: "How long did Zara wait for Kate last weekend?", options: ["Fifteen minutes", "*Forty-five minutes", "An hour"] },
      { q: "What does being late all the time tell people?", options: ["You're busy", "*You don't value their time", "You're tired"] },
      { q: "How much money do people usually borrow from Zara?", options: ["*A few pounds", "A lot of money", "Nothing"] },
      { q: "How does asking for money back make her feel?", options: ["*Awkward", "Happy", "Proud"] },
      { q: "Who are people often rude to?", options: ["Their friends", "*Waiters or shop assistants", "Teachers"] },
      { q: "How can you tell a lot about someone?", options: ["By their clothes", "*By how they treat people who can't do anything for them", "By their phone"] },
      { q: "What do liars and gossips destroy?", options: ["Friendships at school", "*Trust", "Money"] },
      { q: "What happens when Zara stays silent?", options: ["*She resents people", "She forgets", "She feels better"] },
      { q: "What does she try to do now?", options: ["*Say calmly and directly what bothers her", "Ignore people", "Shout at them"] }
    ],
    finish: [
      "Most people would describe me as easy-going, but | there are a few things that drive me absolutely crazy.",
      "Being late now and then is normal, but | doing it all the time tells people you don't value their time.",
      "I think you can tell a lot about someone | by how they treat people who can't do anything for them.",
      "These two often go together, and | they destroy trust faster than anything.",
      "It isn't easy, but | it's usually better than exploding later."
    ]
  },

  {
    id: "make-me-mad-b2",
    title: "Things That Make Me Mad",
    level: "B2",
    topic: "Feelings",
    grammar: ["Present Simple", "Relative Clauses", "Present Perfect", "Past Perfect"],
    intro: "Zara analyses the habits that annoy teenagers most and what's really behind her anger.",
    text: `Hi, I'm Zara. I'm generally a patient person. I don't mind slow internet, I can cope with Monday mornings, and I'll happily queue for ages if I have to. But there are a handful of behaviours that push all my buttons, and recently I've been thinking about why they bother me so much.

Let's start with chronic lateness. I'm not talking about the occasional delay. I mean the friend who is late every single time, always with a new excuse. Mine is called Kate, and I love her, but last month I stood outside the station for nearly an hour, watching my phone battery die. What annoys me isn't the waiting itself. It's the message it sends: that her time is more valuable than mine.

The second is people who borrow money and then seem to develop memory loss. It's rarely a large amount, a couple of pounds for a snack, a share of a pizza, but it adds up. And the worst part is that I end up feeling embarrassed for asking, as though I'm being petty, when really they're the ones who've broken an agreement.

Third, unnecessary rudeness. Everyone has bad days, but some people take their mood out on whoever happens to be in front of them, usually someone in a weaker position, like a waiter or a new student. My grandma always says you can judge someone's character by how they treat people who can do nothing for them, and I think she's absolutely right.

Finally, there's the combination I find hardest to forgive: lying and gossiping. I once discovered that someone I'd considered a close friend had been sharing things I'd told her in confidence. She'd been perfectly sweet to my face the whole time. That experience taught me how fragile trust is, and how long it takes to rebuild.

When I look at my list, I notice something. Almost everything on it comes down to respect. Each of these habits, in its own way, tells another person that they don't really matter.

As for dealing with it, I've learned the hard way that bottling things up doesn't work. For a long time, I'd say nothing and then explode over something tiny. Now I try to deal with problems early, calmly and in private, using "I" sentences, like "I feel ignored when I'm left waiting." It doesn't always work, but people respond far better to honesty than to anger.`,
    questions: [
      { q: "What can Zara cope with?", options: ["*Slow internet and Monday mornings", "Lateness", "Rude people"] },
      { q: "What does she mean by chronic lateness?", options: ["Being late once", "*Being late every single time with a new excuse", "Being late for school"] },
      { q: "What happened to Zara's phone while she waited?", options: ["It rang", "*The battery died", "She lost it"] },
      { q: "What annoys Zara most about lateness?", options: ["The waiting itself", "*The message that her friend's time is more valuable", "The weather"] },
      { q: "How much money do people usually borrow?", options: ["*Rarely a large amount", "Hundreds of pounds", "Nothing"] },
      { q: "How does Zara end up feeling when she asks for her money back?", options: ["*Embarrassed, as though she's being petty", "Proud", "Angry"] },
      { q: "Who do rude people often take their mood out on?", options: ["Their parents", "*Someone in a weaker position", "Their best friends"] },
      { q: "What does Zara's grandma say?", options: ["*You can judge someone by how they treat people who can do nothing for them", "Always forgive people", "Never lend money"] },
      { q: "What did Zara discover about a close friend?", options: ["*She had been sharing things Zara had told her in confidence", "She had been lying about her age", "She had moved away"] },
      { q: "What does almost everything on Zara's list come down to?", options: ["Money", "*Respect", "Time"] },
      { q: "What used to happen when Zara bottled things up?", options: ["*She exploded over something tiny", "She felt calm", "She forgot about it"] },
      { q: "What kind of sentences does she use now?", options: ["Angry sentences", "*\"I\" sentences", "Short sentences"] }
    ],
    finish: [
      "I'm not talking about the occasional delay. | I mean the friend who is late every single time, always with a new excuse.",
      "What annoys me isn't the waiting itself. | It's the message it sends: that her time is more valuable than mine.",
      "Everyone has bad days, but | some people take their mood out on whoever happens to be in front of them",
      "That experience taught me how fragile trust is, | and how long it takes to rebuild.",
      "Almost everything on it | comes down to respect.",
      "It doesn't always work, but | people respond far better to honesty than to anger."
    ]
  },

  /* ============================== 61  TIME ZONES */
  {
    id: "time-zones-a1",
    title: "Time Zones",
    level: "A1",
    topic: "Geography",
    grammar: ["Present Simple"],
    intro: "Why is it night in Australia when it's day in London?",
    text: `Hi, I'm Ruby, and I live in London. My aunt lives in Sydney, in Australia. When I call her after school, it's late at night there!

Why? The Earth turns around once every day. When one side of the Earth is in the sun, it's day there. The other side is dark, so it's night.

That's why the world has different time zones. When it's eight o'clock in the morning in London, it's seven o'clock in the evening in Sydney.

Some countries are very big, so they have lots of time zones. Russia has eleven!

So, before you call your friends in other countries, check the time!`,
    questions: [
      { q: "Where does Ruby live?", options: ["In Sydney", "*In London", "In Moscow"] },
      { q: "Where does her aunt live?", options: ["In Russia", "*In Sydney", "In America"] },
      { q: "When does Ruby call her aunt?", options: ["In the morning", "*After school", "At night"] },
      { q: "What time is it in Sydney then?", options: ["Lunchtime", "*Late at night", "Early morning"] },
      { q: "How often does the Earth turn around?", options: ["Every week", "*Once every day", "Every hour"] },
      { q: "What happens on the side in the sun?", options: ["*It's day", "It's night", "It's cold"] },
      { q: "What happens on the other side?", options: ["*It's night", "It's day", "It's raining"] },
      { q: "When it's eight in the morning in London, what time is it in Sydney?", options: ["Eight in the evening", "*Seven in the evening", "Midnight"] },
      { q: "How many time zones does Russia have?", options: ["Three", "Nine", "*Eleven"] },
      { q: "What should you do before you call friends in other countries?", options: ["*Check the time", "Check the weather", "Send a message"] }
    ],
    finish: [
      "When I call her after school, | it's late at night there!",
      "When one side of the Earth is in the sun, | it's day there.",
      "That's why the world | has different time zones.",
      "Some countries are very big, | so they have lots of time zones.",
      "So, before you call your friends in other countries, | check the time!"
    ]
  },

  {
    id: "time-zones-a2",
    title: "Time Zones",
    level: "A2",
    topic: "Geography",
    grammar: ["Past Simple", "Present Simple"],
    intro: "How trains changed the way the world tells the time.",
    text: `Hi, I'm Ruby. Have you ever wondered why the time is different around the world? It's because the Earth turns. It takes twenty-four hours to turn around once, so the sun rises at different times in different places.

Two hundred years ago, every town had its own time. People looked at the sun, and when it was highest in the sky, it was twelve o'clock. So clocks in Bristol, in the west of England, were about ten minutes behind clocks in London. Nobody cared, because people travelled slowly.

Then the railways arrived. Trains were fast, and timetables were very confusing if every town had a different time. So British railways started using London time everywhere.

Later, in eighteen eighty-four, countries agreed to divide the world into time zones. The zones start at Greenwich, in London. When you travel east, the clocks go forward. When you travel west, they go back.

On the other side of the world, in the Pacific Ocean, there's the International Date Line. If you cross it, you don't just change the hour. You change the day!`,
    questions: [
      { q: "How long does it take the Earth to turn around once?", options: ["Twelve hours", "*Twenty-four hours", "A week"] },
      { q: "What did every town have two hundred years ago?", options: ["A train station", "*Its own time", "A big clock"] },
      { q: "When was it twelve o'clock?", options: ["*When the sun was highest in the sky", "When the church bells rang", "At lunchtime"] },
      { q: "How far behind London were clocks in Bristol?", options: ["One hour", "*About ten minutes", "Thirty seconds"] },
      { q: "Why didn't anybody care?", options: ["*People travelled slowly", "Clocks were expensive", "Nobody had a clock"] },
      { q: "What changed everything?", options: ["Cars", "*The railways", "Planes"] },
      { q: "What did British railways start doing?", options: ["*Using London time everywhere", "Stopping at night", "Running every hour"] },
      { q: "When did countries agree to divide the world into time zones?", options: ["*In eighteen eighty-four", "In nineteen eighty-four", "In seventeen eighty-four"] },
      { q: "Where do the zones start?", options: ["*At Greenwich, in London", "In Paris", "In New York"] },
      { q: "What happens to clocks when you travel east?", options: ["*They go forward", "They go back", "Nothing"] },
      { q: "What happens when you cross the International Date Line?", options: ["You change the hour only", "*You change the day", "Nothing"] }
    ],
    finish: [
      "It takes twenty-four hours to turn around once, | so the sun rises at different times in different places.",
      "People looked at the sun, and | when it was highest in the sky, it was twelve o'clock.",
      "Trains were fast, and | timetables were very confusing if every town had a different time.",
      "When you travel east, the clocks go forward. | When you travel west, they go back.",
      "If you cross it, you don't just change the hour. | You change the day!"
    ]
  },

  {
    id: "time-zones-b1",
    title: "Time Zones",
    level: "B1",
    topic: "Geography",
    grammar: ["Past Simple", "Passive", "Present Simple"],
    intro: "Ruby explains how time zones work, with some surprising exceptions.",
    text: `Hi, I'm Ruby. My aunt lives in Sydney, and arranging a video call with her is like solving a maths puzzle. That got me interested in how time zones actually work.

The basic idea is simple. The Earth rotates once every twenty-four hours, turning through fifteen degrees of longitude each hour. So, in theory, the world can be divided into twenty-four zones, each one hour apart.

For most of history, people didn't need this. Towns simply set their clocks by the sun, so noon in Bristol was about ten minutes later than noon in London. It was the railways that made this impossible. You can't run a reliable timetable when every station has a different time. British railways adopted London time in the eighteen forties, and in eighteen eighty-four, an international conference chose the line through Greenwich as the Prime Meridian, the starting point for the world's time zones.

In practice, though, borders and politics make the map messy. Russia stretches across eleven time zones, while China, which is almost as wide as the USA, uses just one. India is five and a half hours ahead of Greenwich, and Nepal is five hours and forty-five minutes ahead.

The strangest story is Samoa's. In two thousand and eleven, it moved to the other side of the International Date Line to match its trading partners, Australia and New Zealand. As a result, the thirtieth of December simply never happened there that year.`,
    questions: [
      { q: "What is arranging a video call with Ruby's aunt like?", options: ["Easy", "*Like solving a maths puzzle", "Expensive"] },
      { q: "How many degrees of longitude does the Earth turn through each hour?", options: ["Ten", "*Fifteen", "Twenty-four"] },
      { q: "How did towns set their clocks for most of history?", options: ["*By the sun", "By radio", "By train timetables"] },
      { q: "Why couldn't railways work with local times?", options: ["*You can't run a reliable timetable when every station has a different time", "Trains were too slow", "Clocks were broken"] },
      { q: "When did British railways adopt London time?", options: ["*In the eighteen forties", "In eighteen eighty-four", "In the nineteen forties"] },
      { q: "What did the international conference in eighteen eighty-four choose?", options: ["*The line through Greenwich as the Prime Meridian", "London as the capital of the world", "Twelve time zones"] },
      { q: "What makes the time zone map messy?", options: ["*Borders and politics", "Mountains", "The weather"] },
      { q: "How many time zones does China use?", options: ["Five", "Three", "*One"] },
      { q: "How far ahead of Greenwich is India?", options: ["Five hours", "*Five and a half hours", "Six hours"] },
      { q: "What did Samoa do in two thousand and eleven?", options: ["*It moved to the other side of the International Date Line", "It created a new time zone", "It stopped using clocks"] },
      { q: "Why did it do this?", options: ["*To match its trading partners, Australia and New Zealand", "To have more holidays", "Because of the weather"] },
      { q: "What happened to the thirtieth of December there that year?", options: ["It was a holiday", "*It never happened", "It happened twice"] }
    ],
    finish: [
      "The Earth rotates once every twenty-four hours, | turning through fifteen degrees of longitude each hour.",
      "It was the railways | that made this impossible.",
      "In practice, though, | borders and politics make the map messy.",
      "Russia stretches across eleven time zones, while China, which is almost as wide as the USA, | uses just one.",
      "As a result, the thirtieth of December | simply never happened there that year."
    ]
  },

  {
    id: "time-zones-b2",
    title: "Time Zones",
    level: "B2",
    topic: "Geography",
    grammar: ["Past Simple", "Passive", "Past Perfect", "Relative Clauses"],
    intro: "Ruby explores the history and strange politics of the world's clocks.",
    text: `Hi, I'm Ruby. My aunt emigrated to Sydney a few years ago, and ever since, our family video calls have required careful planning. When I'm finishing breakfast in London on a winter morning, she's already sitting down to dinner the following evening. Working out the difference made me curious, and it turns out the story of time zones is far stranger than I expected.

The science is straightforward. The Earth rotates once every twenty-four hours, so the sun appears to cross the sky from east to west, passing over each line of longitude at a different moment. Since there are three hundred and sixty degrees of longitude, the planet turns through fifteen degrees every hour. Divide the globe into twenty-four slices, and you have the basic framework of time zones.

But for most of human history, nobody needed this. Every town kept its own local time, usually based on when the sun reached its highest point. Bristol, for example, ran about ten minutes behind London, and nobody minded, because travelling between them took the best part of a day. The problem was created by the railways. Once trains could cover the same distance in a few hours, the patchwork of local times made timetables chaotic and even dangerous, since two trains on the same line might be running to different clocks. So, in the eighteen forties, British railway companies began adopting a single standard time, based on the observatory at Greenwich. Many towns resisted at first, and some public clocks were given two minute hands, one showing local time and one showing railway time.

The idea went global in eighteen eighty-four, when delegates from around two dozen countries met in Washington and agreed to use the meridian through Greenwich as the starting point for longitude and, eventually, for the world's time zones. France, which had been promoting Paris as the reference point, was not amused and continued to use its own meridian for decades.

In reality, time zones follow politics as much as geography. Russia currently spans eleven zones. China, despite being almost as wide as the continental United States, has officially used a single time zone since nineteen forty-nine, so in the far west of the country, the sun can rise as late as ten in the morning. Some countries have chosen half-hour or even quarter-hour differences: India is five and a half hours ahead of Greenwich, and Nepal is five hours and forty-five minutes ahead.

The most dramatic decision was made by Samoa, in the Pacific. For over a century, it had sat just east of the International Date Line, which put it almost a full day behind Australia and New Zealand, its main trading partners. In two thousand and eleven, the government decided to switch sides. The country went to bed on Thursday the twenty-ninth of December and woke up on Saturday the thirty-first. An entire day simply disappeared.

So the next time you check the time, remember that what you're reading isn't just a measurement. It's the result of centuries of science, engineering and negotiation.`,
    questions: [
      { q: "What is it like for Ruby's aunt when Ruby is finishing breakfast on a winter morning?", options: ["*She's sitting down to dinner the following evening", "She's having lunch", "She's asleep"] },
      { q: "How many degrees does the planet turn through every hour?", options: ["Ten", "*Fifteen", "Thirty"] },
      { q: "How was local time usually decided?", options: ["*When the sun reached its highest point", "By the king", "By church bells"] },
      { q: "Why did nobody mind that Bristol was behind London?", options: ["*Travelling between them took the best part of a day", "There were no clocks", "Nobody lived there"] },
      { q: "Why were local times dangerous for railways?", options: ["*Two trains on the same line might be running to different clocks", "Trains were too fast", "Stations were closed"] },
      { q: "What were some public clocks given?", options: ["*Two minute hands", "No hands", "Bells"] },
      { q: "Where did delegates meet in eighteen eighty-four?", options: ["In London", "*In Washington", "In Paris"] },
      { q: "How did France react?", options: ["*It continued to use its own meridian for decades", "It agreed immediately", "It left the conference"] },
      { q: "How many time zones has China officially used since nineteen forty-nine?", options: ["Five", "*One", "Eleven"] },
      { q: "What can happen in the far west of China?", options: ["*The sun can rise as late as ten in the morning", "It's always dark", "It's always noon"] },
      { q: "Why did Samoa decide to switch sides of the International Date Line?", options: ["*To be closer in time to its main trading partners", "To have an extra holiday", "Because of a storm"] },
      { q: "Which day disappeared in Samoa?", options: ["*Friday the thirtieth of December", "Christmas Day", "New Year's Day"] }
    ],
    finish: [
      "When I'm finishing breakfast in London on a winter morning, | she's already sitting down to dinner the following evening.",
      "Since there are three hundred and sixty degrees of longitude, | the planet turns through fifteen degrees every hour.",
      "Bristol, for example, ran about ten minutes behind London, and nobody minded, | because travelling between them took the best part of a day.",
      "Many towns resisted at first, and | some public clocks were given two minute hands",
      "In reality, time zones follow politics | as much as geography.",
      "The country went to bed on Thursday the twenty-ninth of December and | woke up on Saturday the thirty-first."
    ]
  },

  /* ============================== 62  TRANSPORT IN BRITAIN */
  {
    id: "transport-britain-a1",
    title: "Transport in Britain",
    level: "A1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Imperatives"],
    intro: "Rosa tells us how people travel in Britain.",
    text: `Hi, I'm Rosa. I'm from Spain, and now I live in London. Transport in Britain is a bit different!

In Britain, cars drive on the left. When you cross the road, look right first. This is very important!

In London, I go to school on the Tube. That's the underground train. It's very fast, but it's crowded in the morning.

At the weekend, I sometimes take a red double-decker bus. I sit upstairs at the front. You can see the city from there.

On the roads, distances are in miles, not kilometres. And there are black taxis, too. They're nice, but they're expensive!`,
    questions: [
      { q: "Where is Rosa from?", options: ["Italy", "*Spain", "France"] },
      { q: "Where does she live now?", options: ["Manchester", "*London", "Paris"] },
      { q: "Which side do cars drive on in Britain?", options: ["The right", "*The left", "The middle"] },
      { q: "Which way should you look first when you cross the road?", options: ["Left", "*Right", "Up"] },
      { q: "How does Rosa go to school?", options: ["By bus", "*On the Tube", "By bike"] },
      { q: "What is the Tube?", options: ["*An underground train", "A bus", "A boat"] },
      { q: "What is it like in the morning?", options: ["Empty", "*Crowded", "Slow"] },
      { q: "What colour are the double-decker buses?", options: ["Blue", "*Red", "Yellow"] },
      { q: "Where does Rosa sit on the bus?", options: ["*Upstairs at the front", "Downstairs", "At the back"] },
      { q: "What are distances on the roads in?", options: ["Kilometres", "*Miles", "Metres"] }
    ],
    finish: [
      "In Britain, cars | drive on the left.",
      "When you cross the road, | look right first.",
      "It's very fast, but | it's crowded in the morning.",
      "I sit upstairs at the front. | You can see the city from there.",
      "They're nice, but | they're expensive!"
    ]
  },

  {
    id: "transport-britain-a2",
    title: "Transport in Britain",
    level: "A2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Imperatives", "Comparatives & Superlatives"],
    intro: "Rosa's guide to roads, trains and buses for visitors to Britain.",
    text: `Hi, I'm Rosa. I moved from Madrid to London two years ago, and at first, British transport confused me. Here's what I wish someone had told me.

First, people drive on the left. Look right before you cross the road! Distances and speed limits are in miles, not kilometres. A mile is about one and a half kilometres. Most motorways are free, so you don't pay to use them.

Second, London doesn't have one main train station. It has several big ones, and each one has trains to a different part of the country. For example, trains to the west leave from Paddington. If you want to go to Paris, take the Eurostar from St Pancras. It goes under the sea through the Channel Tunnel.

The fastest way to get around London is the Underground, or the Tube. It's the oldest underground railway in the world. But you can't see anything down there, so for sightseeing, take a red double-decker bus and sit upstairs.

London's black taxis are famous, but they're expensive. Honestly, my favourite way to see London is on foot. It's free, and you discover things you'd never see from a bus.`,
    questions: [
      { q: "Where did Rosa move from?", options: ["Barcelona", "*Madrid", "Seville"] },
      { q: "How long ago did she move to London?", options: ["One year", "*Two years", "Five years"] },
      { q: "How long is a mile?", options: ["One kilometre", "*About one and a half kilometres", "Two kilometres"] },
      { q: "Do you pay to use most motorways?", options: ["Yes, always", "*No, most are free", "Only at night"] },
      { q: "How many main train stations does London have?", options: ["One", "*Several big ones", "Two"] },
      { q: "Where do trains to the west leave from?", options: ["St Pancras", "*Paddington", "Victoria"] },
      { q: "How can you go to Paris?", options: ["*By Eurostar from St Pancras", "From Paddington", "By bus"] },
      { q: "Where does the Eurostar go?", options: ["Over a bridge", "*Under the sea through the Channel Tunnel", "By ferry"] },
      { q: "What is special about the London Underground?", options: ["It's free", "*It's the oldest underground railway in the world", "It's the newest"] },
      { q: "What should you do for sightseeing?", options: ["*Take a double-decker bus and sit upstairs", "Take the Tube", "Take a train"] },
      { q: "What is Rosa's favourite way to see London?", options: ["By taxi", "By bus", "*On foot"] }
    ],
    finish: [
      "I moved from Madrid to London two years ago, and | at first, British transport confused me.",
      "Distances and speed limits are in miles, | not kilometres.",
      "It has several big ones, and | each one has trains to a different part of the country.",
      "But you can't see anything down there, so | for sightseeing, take a red double-decker bus and sit upstairs.",
      "It's free, and | you discover things you'd never see from a bus."
    ]
  },

  {
    id: "transport-britain-b1",
    title: "Transport in Britain",
    level: "B1",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Passive", "Comparatives & Superlatives"],
    intro: "Rosa compares ways of getting around Britain and London.",
    text: `Hi, I'm Rosa. When I moved to London from Madrid two years ago, I thought getting around would be easy. Then I nearly got hit by a bus on my first day, because I looked the wrong way. So here's my survival guide.

On the roads, Britain drives on the left, which also means the steering wheel is on the right. Distances are measured in miles and speeds in miles per hour, even though everything else, like petrol, is sold in litres. The busiest motorway is the M25, a huge ring road around London that's famous for traffic jams. Unlike in many countries, most British motorways are free.

For longer journeys, trains are usually fastest, but they can be expensive unless you book early. Coaches are much cheaper but slower. One thing that surprised me is that London has no single central station. Historically, different railway companies built their own, so the station you need depends on where you're going.

Within London, the Underground is the quickest option. It opened in the eighteen sixties, making it the oldest underground railway in the world. Buses are slower because of traffic, but the view from the top deck is unbeatable. Black taxis are reliable but pricey; their drivers have to memorise thousands of streets to get their licence.

My advice? Get a travel card, avoid rush hour and, above all, look right.`,
    questions: [
      { q: "What happened to Rosa on her first day?", options: ["She got lost", "*She nearly got hit by a bus", "She missed her train"] },
      { q: "Which side is the steering wheel on in British cars?", options: ["The left", "*The right", "In the middle"] },
      { q: "What is sold in litres in Britain?", options: ["Milk only", "*Petrol", "Nothing"] },
      { q: "What is the M25?", options: ["A train", "*A huge ring road around London", "A bus route"] },
      { q: "What is the M25 famous for?", options: ["*Traffic jams", "Being free", "Being new"] },
      { q: "When are trains not expensive?", options: ["*When you book early", "At the weekend", "In summer"] },
      { q: "What are coaches like compared to trains?", options: ["*Cheaper but slower", "More expensive and faster", "The same"] },
      { q: "Why does London have no single central station?", options: ["*Different railway companies built their own", "It's too big", "People don't like trains"] },
      { q: "When did the Underground open?", options: ["*In the eighteen sixties", "In the nineteen sixties", "In the seventeen sixties"] },
      { q: "Why are buses slower?", options: ["*Because of traffic", "They're old", "They stop everywhere"] },
      { q: "What must black taxi drivers do to get their licence?", options: ["*Memorise thousands of streets", "Drive for ten years", "Speak three languages"] },
      { q: "What is Rosa's most important advice?", options: ["Take a taxi", "*Look right", "Walk everywhere"] }
    ],
    finish: [
      "Then I nearly got hit by a bus on my first day, | because I looked the wrong way.",
      "Distances are measured in miles and speeds in miles per hour, | even though everything else, like petrol, is sold in litres.",
      "For longer journeys, trains are usually fastest, but | they can be expensive unless you book early.",
      "Historically, different railway companies built their own, so | the station you need depends on where you're going.",
      "Buses are slower because of traffic, but | the view from the top deck is unbeatable."
    ]
  },

  {
    id: "transport-britain-b2",
    title: "Transport in Britain",
    level: "B2",
    topic: "Culture: Britain",
    grammar: ["Present Simple", "Passive", "Comparatives & Superlatives", "Relative Clauses"],
    intro: "Rosa takes a critical look at how Britain moves, from motorways to the Tube.",
    text: `Hi, I'm Rosa. I moved to London from Madrid two years ago, and I'd like to share what I've learned about getting around Britain, partly because it's useful, and partly because some of it still baffles me.

Let's begin with the roads. Britain is one of a minority of countries that drive on the left. Supposedly, this tradition goes back to the days when riders kept to the left so that their right hand, usually their sword hand, was free to face oncoming strangers. Whatever the reason, it means visitors from mainland Europe need to retrain their instincts, especially when crossing the road. Painted reminders saying "look right" appear at many London crossings, and I'm not ashamed to admit I still check them. The other oddity is that, although Britain officially uses the metric system for most things, road signs still show distances in miles and speed limits in miles per hour. On the plus side, the vast majority of motorways don't charge tolls, unlike in France or Italy. The downside is congestion: the M25, the orbital motorway that circles London, is notorious for traffic jams.

Rail is a more complicated story. Britain built the world's first public railways in the nineteenth century, and the legacy is visible in London, which has no single central station. Instead, each of the competing Victorian railway companies built its own terminus, so trains to Scotland leave from King's Cross or Euston, trains to the West Country from Paddington, and so on. From St Pancras, you can take the Eurostar under the Channel to Paris or Brussels in a couple of hours, which feels like magic. Train travel can be fast and comfortable, but fares are notoriously confusing, and a ticket bought on the day can cost several times more than one booked weeks in advance. Coaches are a cheaper but slower alternative.

London itself has an extraordinary network. The Underground, which opened in eighteen sixty-three, was the first of its kind anywhere, and it remains the fastest way across the city, though in summer, some older lines become unbearably hot. Buses are slower, because they're stuck in the same traffic as everyone else, but the top deck of a double-decker is the cheapest sightseeing tour you'll ever take. And then there are the black cabs. To get a licence, drivers must pass a test known as "the Knowledge", which involves memorising tens of thousands of streets and landmarks, a process that usually takes years.

Increasingly, though, Londoners are choosing to cycle or simply walk, helped by new cycle lanes and a charge for driving into the most polluted areas. So my verdict? British transport can be expensive and occasionally chaotic, but it's also full of history. Just remember to look right.`,
    questions: [
      { q: "Why does Rosa share what she's learned?", options: ["*It's useful, and some of it still baffles her", "She works for a transport company", "Her teacher asked her"] },
      { q: "Where does the tradition of driving on the left supposedly come from?", options: ["*Riders keeping their sword hand free to face strangers", "A king's law", "French influence"] },
      { q: "What appears at many London crossings?", options: ["*Painted reminders saying \"look right\"", "Traffic police", "Bridges"] },
      { q: "What is still shown in miles?", options: ["Weights", "*Distances on road signs", "Temperatures"] },
      { q: "How are British motorways different from those in France or Italy?", options: ["*Most don't charge tolls", "They're wider", "They're newer"] },
      { q: "Why does London have no single central station?", options: ["*Competing Victorian railway companies each built their own", "It was bombed", "The city is too big"] },
      { q: "Where do trains to the West Country leave from?", options: ["King's Cross", "*Paddington", "Euston"] },
      { q: "What is notoriously confusing about British trains?", options: ["The timetables", "*The fares", "The stations"] },
      { q: "When did the London Underground open?", options: ["*In eighteen sixty-three", "In nineteen sixty-three", "In eighteen hundred"] },
      { q: "What is the problem with some older Tube lines in summer?", options: ["They close", "*They become unbearably hot", "They're crowded with tourists"] },
      { q: "What is \"the Knowledge\"?", options: ["A guidebook", "*A test for black cab drivers", "A Tube map"] },
      { q: "Why are more Londoners cycling or walking?", options: ["*New cycle lanes and a charge for driving into polluted areas", "Buses are too expensive", "The Tube is closed"] }
    ],
    finish: [
      "Whatever the reason, it means visitors from mainland Europe need to retrain their instincts, | especially when crossing the road.",
      "On the plus side, the vast majority of motorways don't charge tolls, | unlike in France or Italy.",
      "Train travel can be fast and comfortable, but | fares are notoriously confusing",
      "Buses are slower, because they're stuck in the same traffic as everyone else, but | the top deck of a double-decker is the cheapest sightseeing tour you'll ever take.",
      "To get a licence, drivers must pass a test known as \"the Knowledge\", | which involves memorising tens of thousands of streets and landmarks",
      "British transport can be expensive and occasionally chaotic, | but it's also full of history."
    ]
  },

  /* ============================== 63  TRAVELLING THROUGH TIME */
  {
    id: "transport-a1",
    title: "Travelling Through Time",
    level: "A1",
    topic: "History",
    grammar: ["Past Simple", "There is / There are"],
    intro: "Leo visits a train museum with his grandad.",
    text: `Hi, I'm Leo. Last weekend, I went to a train museum with my grandad. It was great!

A long time ago, there were no cars and no trains. People walked, or they rode horses. Travelling was slow.

Then people made steam trains. They were big and noisy, and they were very fast. People could go to the sea for a day!

Later, there were cars and buses. My grandad's first car was small and red.

Today we have planes, too. We can fly to another country in two hours.

My grandad likes old trains. I like planes. What do you like?`,
    questions: [
      { q: "Where did Leo go last weekend?", options: ["*To a train museum", "To the sea", "To the airport"] },
      { q: "Who did he go with?", options: ["His dad", "*His grandad", "His friend"] },
      { q: "How did people travel a long time ago?", options: ["*They walked or rode horses", "By car", "By plane"] },
      { q: "How was travelling then?", options: ["Fast", "*Slow", "Cheap"] },
      { q: "What were steam trains like?", options: ["Small and quiet", "*Big and noisy", "Old and slow"] },
      { q: "Where could people go for a day?", options: ["*To the sea", "To another country", "To the mountains"] },
      { q: "What colour was grandad's first car?", options: ["Blue", "*Red", "Black"] },
      { q: "How long does it take to fly to another country?", options: ["*Two hours", "Ten hours", "Two days"] },
      { q: "What does grandad like?", options: ["Planes", "*Old trains", "Cars"] },
      { q: "What does Leo like?", options: ["Trains", "Buses", "*Planes"] }
    ],
    finish: [
      "Last weekend, I went to a train museum | with my grandad.",
      "People walked, | or they rode horses.",
      "They were big and noisy, and | they were very fast.",
      "My grandad's first car | was small and red.",
      "Today we have | planes, too."
    ]
  },

  {
    id: "transport-a2",
    title: "Travelling Through Time",
    level: "A2",
    topic: "History",
    grammar: ["Past Simple"],
    intro: "At a railway museum, Leo learns how travel changed.",
    text: `Hi, I'm Leo. Last weekend, my grandad took me to the railway museum in York. I didn't expect to enjoy it, but it was amazing.

Before trains, most people never travelled far from home. They walked, or, if they had money, they rode horses or travelled in coaches. A journey from London to Scotland could take several days!

Then the steam train arrived. The first public steam railway opened in the north of England about two hundred years ago. Suddenly, journeys that took days only took hours.

Cars came later, but at first only rich people had them. When my grandad was a child, most families still didn't have a car.

The first plane flew a little more than a hundred years ago. Now millions of people fly every day.

I asked my grandad which invention was the most important. He said the train. I think it's the bicycle!`,
    questions: [
      { q: "Where did Leo go with his grandad?", options: ["*To the railway museum in York", "To London", "To Scotland"] },
      { q: "Did Leo expect to enjoy it?", options: ["Yes, he did", "*No, he didn't", "He doesn't say"] },
      { q: "How did people with money travel before trains?", options: ["*They rode horses or travelled in coaches", "They took the bus", "They flew"] },
      { q: "How long could a journey from London to Scotland take?", options: ["A few hours", "One day", "*Several days"] },
      { q: "Where did the first public steam railway open?", options: ["In Scotland", "*In the north of England", "In London"] },
      { q: "What changed with the train?", options: ["*Journeys that took days only took hours", "Travel became more expensive", "People stopped walking"] },
      { q: "Who had cars at first?", options: ["Everyone", "*Only rich people", "Only farmers"] },
      { q: "When did the first plane fly?", options: ["*A little more than a hundred years ago", "Two hundred years ago", "Fifty years ago"] },
      { q: "Which invention does grandad think is the most important?", options: ["The plane", "*The train", "The car"] },
      { q: "Which invention does Leo think is the most important?", options: ["*The bicycle", "The train", "The plane"] }
    ],
    finish: [
      "I didn't expect to enjoy it, | but it was amazing.",
      "Suddenly, journeys that took days | only took hours.",
      "Cars came later, but at first | only rich people had them.",
      "Now millions of people | fly every day.",
      "He said the train. | I think it's the bicycle!"
    ]
  },

  {
    id: "transport-b1",
    title: "Travelling Through Time",
    level: "B1",
    topic: "History",
    grammar: ["Past Simple", "Passive"],
    intro: "A visit to a railway museum changes how Leo thinks about travel.",
    text: `Hi, I'm Leo. My grandad is obsessed with trains, so last weekend he took me to the railway museum in York. I expected to be bored, but it completely changed how I think about travel.

Before the railways, most people spent their whole lives close to where they were born. Travelling by horse or coach was slow, uncomfortable and expensive, and a trip from London to Scotland could take several days.

About two hundred years ago, the first public steam railway opened in the north of England. Within a few decades, railway lines covered the country. People could visit the seaside for the day, and fresh food could reach cities quickly.

My favourite engine at the museum was a beautiful blue locomotive called Mallard. In the nineteen thirties, it reached a speed of more than two hundred kilometres an hour, and it's still the fastest steam engine in the world. Grandad told me he saw it running when he was a little boy.

London even built the world's first underground railway. Then came cars, and a little more than a hundred years ago, the first powered plane flew for just a few seconds.

Today we take fast travel for granted. But standing next to those huge old engines, I realised that every journey I make depends on people who tried something nobody had done before.`,
    questions: [
      { q: "Why did Leo's grandad take him to the museum?", options: ["*He is obsessed with trains", "It was Leo's birthday", "It was a school trip"] },
      { q: "What did Leo expect?", options: ["*To be bored", "To see planes", "To meet friends"] },
      { q: "Where did most people spend their lives before the railways?", options: ["*Close to where they were born", "In big cities", "By the sea"] },
      { q: "What was travelling by horse or coach like?", options: ["*Slow, uncomfortable and expensive", "Fast but dangerous", "Cheap and comfortable"] },
      { q: "Where did the first public steam railway open?", options: ["In London", "*In the north of England", "In Scotland"] },
      { q: "What could people do thanks to the railways?", options: ["*Visit the seaside for the day", "Fly abroad", "Travel to America"] },
      { q: "What else could reach cities quickly?", options: ["*Fresh food", "Horses", "Coal from abroad"] },
      { q: "What did London build first in the world?", options: ["The first airport", "*The first underground railway", "The first motorway"] },
      { q: "How long did the first powered plane fly?", options: ["A few hours", "*Just a few seconds", "A whole day"] },
      { q: "What do we do today, according to Leo?", options: ["*We take fast travel for granted", "We travel less than before", "We prefer horses"] },
      { q: "What did Leo realise?", options: ["*Every journey depends on people who tried something new", "Old trains were better", "Planes are dangerous"] },
      { q: "What is special about the Mallard?", options: ["*It's still the fastest steam engine in the world", "It's the oldest train", "It was the first underground train"] },
      { q: "What colour is the Mallard?", options: ["Red", "*Blue", "Green"] }
    ],
    finish: [
      "Before the railways, most people spent their whole lives | close to where they were born.",
      "Within a few decades, | railway lines covered the country.",
      "People could visit the seaside for the day, and | fresh food could reach cities quickly.",
      "London even built | the world's first underground railway.",
      "Today we take | fast travel for granted."
    ]
  },

  {
    id: "transport-b2",
    title: "Travelling Through Time",
    level: "B2",
    topic: "History",
    grammar: ["Past Simple", "Passive", "Past Perfect", "Comparatives & Superlatives"],
    intro: "Leo visits a railway museum and traces how transport transformed British life.",
    text: `Hi, I'm Leo. My grandad has been obsessed with trains for as long as anyone can remember. He has shelves of railway books and a model railway that takes up most of the garage. So when he suggested a trip to the National Railway Museum in York, I agreed mainly to make him happy. I was expecting a long, dull afternoon. Instead, I came away with a completely new understanding of how transport shaped the modern world.

It's hard to imagine now, but before the nineteenth century, most people in Britain lived their entire lives within a few miles of the village where they were born. Travel was slow, uncomfortable and expensive. Roads were often little more than muddy tracks, and the fastest way to cross the country was by horse-drawn stagecoach. A journey from London to Edinburgh could take well over a week in the seventeen hundreds, and travellers faced the risk of accidents, terrible weather and even highwaymen.

Everything began to change in the early eighteen hundreds. In eighteen twenty-five, the Stockton and Darlington Railway opened in the north-east of England, becoming the first public railway to use steam locomotives. A few years later, the Liverpool and Manchester line opened, connecting two major cities with regular passenger services. At first, many people were frightened. Some people even claimed that travelling at the dizzying speed of fifty kilometres an hour might be harmful to the human body.

Their fears didn't stop progress. Within a few decades, a network of railway lines covered much of the country, and the effects were enormous. Fresh milk, fish and vegetables could reach city markets within hours. Factory workers could take day trips to the seaside, which led to the growth of resort towns. Even time itself changed. Before the railways, each town set its clocks by the local position of the sun, so noon in Bristol was several minutes later than in London. To make timetables work, railway companies adopted a single standard time based on London.

London also opened the world's first underground railway in eighteen sixty-three. The early trains were pulled by steam engines, so the tunnels were filled with smoke, but passengers used it in huge numbers anyway.

In the twentieth century, cars and planes transformed travel again. The first powered flight, by the Wright brothers in America in nineteen oh three, lasted just twelve seconds. Within a lifetime, ordinary people were flying across oceans for their holidays.

My favourite exhibit was Mallard, a streamlined blue locomotive that set a world speed record for steam engines in nineteen thirty-eight, reaching just over two hundred kilometres an hour. Grandad told me he'd seen it running as a little boy, and his eyes lit up as he spoke.

Standing beside those enormous machines, I realised that every journey I make depends on people who were brave enough to try something nobody had attempted before.`,
    questions: [
      { q: "Why did Leo agree to visit the museum?", options: ["*Mainly to make his grandad happy", "He loves trains", "For a school project"] },
      { q: "Where did most people in Britain live before the nineteenth century?", options: ["*Within a few miles of where they were born", "In big cities", "Abroad"] },
      { q: "What was the fastest way to cross the country then?", options: ["*By horse-drawn stagecoach", "By boat", "On foot"] },
      { q: "What risks did travellers face?", options: ["*Accidents, terrible weather and highwaymen", "Wild animals", "Floods only"] },
      { q: "What was special about the Stockton and Darlington Railway?", options: ["*It was the first public railway to use steam locomotives", "It was underground", "It was electric"] },
      { q: "What did some people claim?", options: ["*That high speed might harm the human body", "That trains were too slow", "That trains were too expensive"] },
      { q: "What could factory workers do thanks to the railways?", options: ["*Take day trips to the seaside", "Work from home", "Travel abroad"] },
      { q: "How did towns set their clocks before the railways?", options: ["*By the local position of the sun", "By London time", "They didn't have clocks"] },
      { q: "Why did railway companies adopt a single standard time?", options: ["*To make timetables work", "To save money", "Because the king ordered it"] },
      { q: "What filled the early underground tunnels?", options: ["*Smoke", "Water", "Light"] },
      { q: "How long did the first powered flight last?", options: ["*Twelve seconds", "Twelve minutes", "An hour"] },
      { q: "What record did Mallard set?", options: ["*A world speed record for steam engines", "The longest journey", "The heaviest train"] }
    ],
    finish: [
      "I was expecting a long, dull afternoon. | Instead, I came away with a completely new understanding of how transport shaped the modern world.",
      "A journey from London to Edinburgh could take well over a week in the seventeen hundreds, | and travellers faced the risk of accidents, terrible weather and even highwaymen.",
      "Some people even claimed that travelling at the dizzying speed of fifty kilometres an hour | might be harmful to the human body.",
      "Before the railways, each town set its clocks by the local position of the sun, | so noon in Bristol was several minutes later than in London.",
      "The first powered flight, by the Wright brothers in America in nineteen oh three, | lasted just twelve seconds.",
      "Standing beside those enormous machines, I realised that every journey I make depends on people | who were brave enough to try something nobody had attempted before."
    ]
  },

  /* ============================== 64  UPCYCLING */
  {
    id: "upcycling-a1",
    title: "Upcycling",
    level: "A1",
    topic: "The environment",
    grammar: ["Present Simple"],
    intro: "Sofia makes new things from old things.",
    text: `Hi, I'm Sofia. My hobby is upcycling. I make new things from old things.

I have an old pair of jeans. They are too small for me. So I make a bag from them! It's blue, and it's very nice.

I have empty glass jars in the kitchen. I paint them, and I put flowers or pens in them.

My brother has an old T-shirt. I cut it, and I make a toy for our dog. He loves it!

Upcycling is fun, and it's cheap. And we don't throw things away. Try it!`,
    questions: [
      { q: "What is Sofia's hobby?", options: ["Cooking", "*Upcycling", "Dancing"] },
      { q: "What does she make?", options: ["*New things from old things", "Cakes", "Clothes from new material"] },
      { q: "What is wrong with her old jeans?", options: ["They're dirty", "*They're too small", "They're red"] },
      { q: "What does she make from the jeans?", options: ["A hat", "*A bag", "A skirt"] },
      { q: "What colour is the bag?", options: ["Black", "*Blue", "Green"] },
      { q: "What does she do with the glass jars?", options: ["*She paints them", "She breaks them", "She sells them"] },
      { q: "What does she put in the jars?", options: ["Sweets", "*Flowers or pens", "Money"] },
      { q: "Whose T-shirt does she use?", options: ["Her mum's", "*Her brother's", "Her friend's"] },
      { q: "What does she make from the T-shirt?", options: ["A bag", "*A toy for the dog", "A pillow"] },
      { q: "What does Sofia say about upcycling?", options: ["*It's fun and cheap", "It's difficult", "It's expensive"] }
    ],
    finish: [
      "My hobby is upcycling. | I make new things from old things.",
      "I have an old pair of jeans. | They are too small for me.",
      "I paint them, and | I put flowers or pens in them.",
      "I cut it, and | I make a toy for our dog.",
      "Upcycling is fun, and | it's cheap."
    ]
  },

  {
    id: "upcycling-a2",
    title: "Upcycling",
    level: "A2",
    topic: "The environment",
    grammar: ["Present Simple", "Past Simple"],
    intro: "How Sofia turned her grandma's old chair into something special.",
    text: `Hi, I'm Sofia. Have you heard of upcycling? It means taking something old that you don't need and turning it into something better.

It's different from recycling. When you recycle a bottle, a factory melts it down. When you upcycle it, you change it yourself and use it again, for example as a lamp or a bird feeder.

My biggest project was my grandma's old wooden chair. It was dirty, and the paint was coming off. My grandma wanted to throw it away, but I asked if I could have it. First, I cleaned it and sanded it. Then I painted it bright yellow and covered the seat with fabric from an old dress. Now it's in my bedroom, and everyone asks where I bought it.

I've also made bags from jeans and plant pots from tins.

Upcycling saves money and keeps things out of the bin. And you get something nobody else has.`,
    questions: [
      { q: "What does upcycling mean?", options: ["*Turning something old into something better", "Buying new things", "Throwing things away"] },
      { q: "What happens when you recycle a bottle?", options: ["*A factory melts it down", "You paint it", "You give it to a friend"] },
      { q: "What example of upcycling a bottle does Sofia give?", options: ["A cup", "*A lamp or a bird feeder", "A toy car"] },
      { q: "What was Sofia's biggest project?", options: ["A table", "*Her grandma's old chair", "A bike"] },
      { q: "What was the chair like at first?", options: ["*Dirty, and the paint was coming off", "New and clean", "Broken into pieces"] },
      { q: "What did her grandma want to do?", options: ["Sell it", "*Throw it away", "Keep it"] },
      { q: "What colour did Sofia paint it?", options: ["Blue", "*Bright yellow", "White"] },
      { q: "What did she cover the seat with?", options: ["*Fabric from an old dress", "Paper", "Plastic"] },
      { q: "What do people ask about the chair?", options: ["*Where she bought it", "How old it is", "Why it's yellow"] },
      { q: "What has she made from tins?", options: ["Bags", "*Plant pots", "Lamps"] }
    ],
    finish: [
      "It means taking something old that you don't need and | turning it into something better.",
      "When you recycle a bottle, | a factory melts it down.",
      "My grandma wanted to throw it away, but | I asked if I could have it.",
      "Then I painted it bright yellow and | covered the seat with fabric from an old dress.",
      "Upcycling saves money and | keeps things out of the bin."
    ]
  },

  {
    id: "upcycling-b1",
    title: "Upcycling",
    level: "B1",
    topic: "The environment",
    grammar: ["Present Simple", "Present Perfect", "Passive"],
    intro: "Sofia explains why upcycling beats recycling and fast fashion.",
    text: `Hi, I'm Sofia. A couple of years ago, I discovered upcycling, and it's completely changed how I look at the things I own.

Upcycling means giving an unwanted object a new purpose, often making it more valuable than it was before. It isn't the same as recycling. Recycling breaks materials down in a factory, which uses energy and often produces something of lower quality. Upcycling keeps the object as it is and simply transforms it.

Clothes are a good example. The fashion industry produces enormous amounts of waste, because cheap clothes are designed to be worn a few times and then thrown away. So instead of buying new, I alter what I already have. I've turned old jeans into shorts and a bag, and I've added patches and embroidery to plain jackets.

I run a small upcycling club with two friends. Once a month, people bring things that are broken or boring, and we try to give them a new life together. Last time, someone turned an old suitcase into a bed for their cat, and someone else made lamps from glass bottles.

My proudest project was my grandma's old chair, which she was about to throw out. After sanding, painting and reupholstering it, it looks like something from a design shop.

The best part is that upcycling is creative. You don't need expensive tools, just some patience and imagination. And every time you upcycle something, that's one less thing in a landfill.`,
    questions: [
      { q: "What has upcycling changed for Sofia?", options: ["*How she looks at the things she owns", "Her school marks", "Her favourite colour"] },
      { q: "What does upcycling often do to an object?", options: ["*Makes it more valuable", "Makes it smaller", "Breaks it down"] },
      { q: "What does recycling do?", options: ["*Breaks materials down in a factory", "Keeps the object as it is", "Makes it more valuable"] },
      { q: "What does recycling often produce?", options: ["*Something of lower quality", "Something new and better", "Nothing"] },
      { q: "Why does the fashion industry produce so much waste?", options: ["*Cheap clothes are worn a few times and thrown away", "Clothes are too expensive", "People don't buy clothes"] },
      { q: "What does Sofia do instead of buying new clothes?", options: ["*She alters what she already has", "She borrows clothes", "She buys second-hand only"] },
      { q: "What has she turned old jeans into?", options: ["*Shorts and a bag", "A hat", "A jacket"] },
      { q: "What was her proudest project?", options: ["A dress", "*Her grandma's old chair", "A lamp"] },
      { q: "What do you need for upcycling?", options: ["Expensive tools", "*Patience and imagination", "A big workshop"] },
      { q: "What happens every time you upcycle something?", options: ["*There's one less thing in a landfill", "You spend more money", "You need a new tool"] },
      { q: "What did someone turn an old suitcase into?", options: ["*A bed for their cat", "A table", "A bag"] },
      { q: "What did someone make from glass bottles?", options: ["*Lamps", "Vases", "Windows"] }
    ],
    finish: [
      "Upcycling means giving an unwanted object a new purpose, | often making it more valuable than it was before.",
      "Upcycling keeps the object as it is | and simply transforms it.",
      "So instead of buying new, | I alter what I already have.",
      "You don't need expensive tools, | just some patience and imagination.",
      "And every time you upcycle something, | that's one less thing in a landfill."
    ]
  },

  {
    id: "upcycling-b2",
    title: "Upcycling",
    level: "B2",
    topic: "The environment",
    grammar: ["Present Simple", "Passive", "Present Perfect", "Comparatives & Superlatives"],
    intro: "Sofia explains the difference between recycling and upcycling, and the problem with fast fashion.",
    text: `Hi, I'm Sofia. A couple of years ago, I watched a short documentary about what happens to clothes after we throw them away, and I couldn't sleep that night. The next morning, I decided to change the way I treated the things I own. That's how I discovered upcycling, which has since become my favourite hobby and, in a small way, a kind of protest.

First, let me explain what upcycling actually is, because people often confuse it with recycling. When something is recycled, it's collected, taken to a facility and broken down into raw materials, such as plastic pellets or paper pulp, which are then used to make new products. That process is useful, but it consumes energy, and the quality of the material often declines each time. Upcycling, by contrast, keeps an object largely intact and gives it a new purpose or a new look, ideally making it more valuable or more beautiful than before. An old ladder becomes a bookshelf. A chipped teacup becomes a plant pot. A worn-out shirt becomes a tote bag.

The documentary I watched focused on fashion, and the statistics shocked me. The fashion industry is responsible for a significant share of global greenhouse gas emissions and uses huge amounts of water. Producing a single pair of jeans, from growing the cotton to dyeing the fabric, can require thousands of litres. Meanwhile, the rise of so-called fast fashion means clothes are cheaper than ever and are designed to be fashionable for a few weeks rather than years. One frequently quoted estimate suggests that the equivalent of a rubbish truck full of textiles is buried or burned somewhere in the world every second. Some second-hand clothes donated in wealthy countries end up being shipped abroad, where markets are overwhelmed and much of it is eventually dumped.

So I started with my own wardrobe. Rather than buying new clothes, I began altering the ones I had. I've turned jeans that no longer fitted into shorts and a shoulder bag, and I've added embroidery and patches to plain jackets. At first, the results were, let's say, interesting. One early attempt at dyeing a T-shirt turned my hands blue for three days. But I've got much better with practice, and people now ask where I bought things.

My proudest project, however, wasn't clothing. My grandma was about to throw out an old wooden armchair with a broken leg and a stained cushion. I rescued it, repaired the leg, sanded it down, painted it a deep green and reupholstered it with fabric from an old curtain. It took about a month of weekends, but it now looks like something from a design shop, and Grandma has asked for it back.

Upcycling has taught me patience, practical skills and a different way of seeing. I've also started an upcycling club with two friends. Every time you rescue something, it's one fewer thing in landfill, and one more thing with a story.`,
    questions: [
      { q: "What made Sofia unable to sleep?", options: ["*A documentary about what happens to thrown-away clothes", "A horror film", "A loud neighbour"] },
      { q: "How does Sofia describe upcycling, in a small way?", options: ["*As a kind of protest", "As a job", "As a waste of time"] },
      { q: "What happens when something is recycled?", options: ["*It's broken down into raw materials", "It's repaired", "It's sold again as it is"] },
      { q: "What happens to material quality in recycling?", options: ["*It often declines each time", "It improves", "It stays the same"] },
      { q: "What does upcycling do?", options: ["*Keeps an object intact and gives it a new purpose", "Breaks objects down", "Burns old materials"] },
      { q: "What does an old ladder become, in Sofia's example?", options: ["*A bookshelf", "A table", "A bed"] },
      { q: "How much water can a single pair of jeans require?", options: ["*Thousands of litres", "A few litres", "None"] },
      { q: "What is fast fashion designed for?", options: ["*Being fashionable for a few weeks", "Lasting for years", "Special occasions"] },
      { q: "What happens to some second-hand clothes from wealthy countries?", options: ["*They're shipped abroad and eventually dumped", "They're all resold", "They're burned at home"] },
      { q: "What happened during Sofia's early attempt at dyeing?", options: ["*Her hands turned blue for three days", "The T-shirt caught fire", "It worked perfectly"] },
      { q: "What did Sofia use to reupholster the armchair?", options: ["*Fabric from an old curtain", "New leather", "An old T-shirt"] },
      { q: "What has Grandma asked for?", options: ["*The armchair back", "A new dress", "Help in the garden"] }
    ],
    finish: [
      "The next morning, I decided to change | the way I treated the things I own.",
      "That process is useful, but it consumes energy, | and the quality of the material often declines each time.",
      "Meanwhile, the rise of so-called fast fashion means clothes are cheaper than ever | and are designed to be fashionable for a few weeks rather than years.",
      "One early attempt at dyeing a T-shirt | turned my hands blue for three days.",
      "It took about a month of weekends, but it now looks like something from a design shop, | and Grandma has asked for it back.",
      "Every time you rescue something, it's one fewer thing in landfill, | and one more thing with a story."
    ]
  }

  /* ← To add a lesson, put a comma after the } above and paste a new block here. */
];
