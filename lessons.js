/* =====================================================================
   ✏️  TEACHER: EDIT YOUR LESSONS IN THIS FILE (lessons.js)
   ---------------------------------------------------------------------
   Each lesson is one block between { and }, separated by commas.
   To add a lesson: copy a whole block, paste it below the last one,
   and change the words. Keep the quotes and commas.

   SAME TALK, DIFFERENT LEVELS: give the versions exactly the same
   title. The website puts them together on one card (A1, A2, B1).

   id         a short name with no spaces, different for every lesson,
              e.g. "my-holiday-a1"
   title      the lesson name students see
   level      e.g. "A1", "A2", "B1"
   topic      a few words, e.g. "Technology"
   intro      one sentence shown on the lesson card
   audio      optional: a recording of the talk, e.g. "audio/my-holiday-a1.mp3"
              (upload the MP3 into a folder called audio). Leave it out
              to use the computer voice. The recording must read exactly
              the text below, with a short pause after each sentence.
              A1 recordings play a little slower automatically.
   audioCredit optional: a line shown under the recording, e.g. who
              recorded it, or "Voice made with ElevenLabs (elevenlabs.io)".
   text       the talk students LISTEN to. About 180-200 words is
              1.5 minutes. Leave an empty line between paragraphs.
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
  /* ============================== 1  A HOLIDAY FROM HELL */
  {
    id: "holiday-from-hell-a1",
    title: "A Holiday from Hell",
    level: "A1",
    topic: "Holidays (Past Simple)",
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
    topic: "Holidays (Past Simple)",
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
    topic: "Holidays (Past Simple, Past Continuous, Past Perfect)",
    intro: "Emily tells the story of the worst, and funniest, holiday of her life.",
    text: `Hi, I'm Emily. My parents had promised us a relaxing week by the sea. What we got was the holiday from hell, and I've never laughed so much in my life.

It started badly. We had only been on the motorway for an hour when the car broke down. By the time a mechanic arrived, we had eaten every snack in the car.

When we finally reached the campsite, it was pouring with rain. Dad insisted he didn't need the instructions to put up the tent. At about two in the morning, while we were all fast asleep, the whole thing collapsed on top of us.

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
      { q: "How does Emily remember the holiday?", options: ["As the most boring holiday", "*As the holiday they talk about most", "As a holiday she wants to forget"] }
    ],
    finish: [
      "We had only been on the motorway for an hour | when the car broke down.",
      "By the time a mechanic arrived, | we had eaten every snack in the car.",
      "When we finally reached the campsite, | it was pouring with rain.",
      "At about two in the morning, while we were all fast asleep, | the whole thing collapsed on top of us.",
      "Nothing went to plan, but | it's the holiday we talk about most."
    ]
  },

  /* ============================== 2  A YEAR OF FESTIVALS */
  {
    id: "festivals-a1",
    title: "A Year of Festivals",
    level: "A1",
    topic: "Culture: Britain",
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
    intro: "Ella explains the stories behind Pancake Day, Bonfire Night and Boxing Day.",
    text: `Hi, I'm Ella. I live in England, and I think the British calendar is a lot more exciting than people expect.

The first big event of the year for me is Pancake Day. It happens on a Tuesday in February or March, just before a period called Lent. Traditionally, people used up their eggs and milk before Lent, which is why we make pancakes. Some towns even hold pancake races, where runners have to flip a pancake in a frying pan as they run.

My favourite, though, is Bonfire Night on the fifth of November. More than four hundred years ago, a group of men, including Guy Fawkes, planned to blow up the Houses of Parliament. The plot failed, and British people have celebrated with bonfires and fireworks ever since.

Christmas is the biggest celebration of all. Families pull crackers, wear silly paper hats and eat far too much. The next day, Boxing Day, is a holiday too, and lots of people go for long walks to recover.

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
      { q: "What does Ella say festivals tell you about?", options: ["The weather", "*A country's history", "Food"] }
    ],
    finish: [
      "It happens on a Tuesday in February or March, | just before a period called Lent.",
      "Some towns even hold pancake races, where runners have to flip a pancake | in a frying pan as they run.",
      "The plot failed, and British people have celebrated | with bonfires and fireworks ever since.",
      "Christmas is | the biggest celebration of all.",
      "Festivals tell you a lot | about a country's history."
    ]
  },

  /* ============================== 3  ANIMAL GROUPS */
  {
    id: "animal-groups-a1",
    title: "Animal Groups",
    level: "A1",
    topic: "Biology",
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
    intro: "Why isn't a whale a fish? Tom explains animal classification.",
    text: `Hi, I'm Tom. If you've ever wondered why a whale isn't a fish, the answer is classification. It's how scientists sort living things into groups, and we've just studied it in biology.

The first big question is whether an animal has a backbone. Animals with one are vertebrates, and they're divided into five groups. Mammals are warm-blooded, have hair or fur, and feed their babies milk. Birds are warm-blooded too, but they have feathers and lay eggs with hard shells. Fish live in water, breathe through gills and are usually covered in scales. Reptiles, such as snakes and tortoises, have dry, scaly skin. Amphibians, such as frogs and newts, usually begin life in water and later move onto land.

Animals without a backbone are invertebrates, and they make up about ninety-five percent of all animal species. Think of insects, spiders, jellyfish and snails.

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
      { q: "Why is a whale a mammal?", options: ["*It breathes air, it's warm-blooded and it feeds its young on milk", "It is very big", "It lives in the sea"] }
    ],
    finish: [
      "Animals with one are vertebrates, and | they're divided into five groups.",
      "Birds are warm-blooded too, but | they have feathers and lay eggs with hard shells.",
      "Amphibians, such as frogs and newts, usually begin life in water | and later move onto land.",
      "Think of insects, | spiders, jellyfish and snails.",
      "In other words, it's a mammal | that just happens to live in the sea."
    ]
  },

  /* ============================== 4  BRITISH WEATHER */
  {
    id: "weather-a1",
    title: "British Weather",
    level: "A1",
    topic: "Culture: Britain",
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
    intro: "Hannah explains what the ocean has to do with British weather.",
    text: `Hi, I'm Hannah. I live on the coast in Wales, and like most British people, I spend a ridiculous amount of time talking about the weather.

There's a good reason for it, though. Britain is an island, and the weather is shaped by the Atlantic Ocean. Warm, wet air blows in from the west, which is why places like Wales and western Scotland get far more rain than the east of England. It also means the weather can change several times in a single day, so forecasts are never quite certain.

The ocean has another effect. A warm current keeps our winters milder than in many places this far north. Snow does fall, especially in the hills, but in lots of towns a heavy snowfall is rare enough to close schools.

Summers are usually mild rather than hot, although heatwaves have become more common in recent years.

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
      { q: "Why do British people say \"lovely day, isn't it?\"", options: ["*To start a friendly conversation", "To give a weather forecast", "To complain"] }
    ],
    finish: [
      "Britain is an island, and the weather | is shaped by the Atlantic Ocean.",
      "It also means the weather can change several times in a single day, | so forecasts are never quite certain.",
      "Snow does fall, | especially in the hills",
      "Summers are usually mild rather than hot, | although heatwaves have become more common in recent years.",
      "It's simply the easiest way | to start a friendly conversation."
    ]
  },

  /* ============================== 5  CLIMATE CHANGE */
  {
    id: "climate-change-a1",
    title: "Climate Change",
    level: "A1",
    topic: "The environment",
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
    intro: "Isla explains the greenhouse effect and what teenagers can do.",
    text: `Hi, I'm Isla. When people hear the words climate change, they often imagine something far away, like a melting glacier or a hungry polar bear. But it affects all of us, and understanding it is the first step towards doing something about it.

Our planet is surrounded by gases that trap some of the sun's heat. This natural greenhouse effect keeps Earth warm enough for life. The problem is that, for around two hundred years, humans have been burning huge amounts of coal, oil and gas. This releases extra carbon dioxide, which traps more heat and slowly raises the global temperature.

Even a small rise has big effects. Ice is melting faster, so sea levels are rising and threatening coastal cities. Extreme weather, such as heatwaves, floods and wildfires, is becoming more frequent. Many plants and animals can't adapt quickly enough.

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
      { q: "Why is talking about it so important?", options: ["*Governments and companies listen when enough people speak up", "It's fun", "Teachers want it"] }
    ],
    finish: [
      "Our planet is surrounded by gases | that trap some of the sun's heat.",
      "This natural greenhouse effect keeps Earth | warm enough for life.",
      "Ice is melting faster, so | sea levels are rising and threatening coastal cities.",
      "Many plants and animals | can't adapt quickly enough.",
      "Most importantly, we can talk about it, because | governments and companies listen when enough people speak up."
    ]
  },

  /* ============================== 6  EASTER TRADITIONS */
  {
    id: "easter-a1",
    title: "Easter Traditions",
    level: "A1",
    topic: "Holidays (Present Simple)",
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
    topic: "Holidays (Present Simple)",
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
    topic: "Holidays (Present Simple)",
    intro: "Olivia looks at where Easter traditions come from.",
    text: `Hi, I'm Olivia. Most people know Easter as a holiday full of chocolate, but when I started looking into it, I discovered it's much older and more interesting than I'd expected.

For Christians, it's the most important festival of the year. The week before Easter is a serious time, as people remember the death of Jesus on Good Friday. Then the mood changes completely on Easter Sunday, which celebrates his resurrection with church services, singing and a big family meal. Traditionally, many people also gave up certain foods, like eggs and meat, for forty days beforehand, so the Easter feast was a real celebration.

Easter is also known as a moveable feast, because its date depends on the moon. It falls on the first Sunday after the first full moon of spring.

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
      { q: "Where might the word Easter come from?", options: ["*The name of an ancient spring goddess", "A type of egg", "A city"] }
    ],
    finish: [
      "The week before Easter is a serious time, | as people remember the death of Jesus on Good Friday.",
      "Easter is also known as a moveable feast, because | its date depends on the moon.",
      "It falls on the first Sunday | after the first full moon of spring.",
      "What surprised me is that some symbols | are probably older than Christianity.",
      "So when you're eating your chocolate egg, | remember you're part of a very old tradition."
    ]
  },

  /* ============================== 7  FANTASTIC BEASTS */
  {
    id: "fantastic-beasts-a1",
    title: "Fantastic Beasts",
    level: "A1",
    topic: "Amazing animals (Present Simple)",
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
    topic: "Amazing animals (Present Simple)",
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
    topic: "Amazing animals (Present Simple)",
    intro: "Finn on the axolotl, the aye-aye and the anglerfish: creepy or misunderstood?",
    text: `Hi, I'm Finn. I spend far too much time reading about animals, and the ones that fascinate me most are the creatures most people find creepy.

Take the axolotl. This Mexican salamander keeps its feathery gills for its whole life, so it looks permanently young. Even more incredibly, it can regrow lost legs, parts of its spine and even parts of its heart, which is why scientists study it so closely. Sadly, in the wild it survives only in a few canals near Mexico City, and it's critically endangered.

Then there's the aye-aye, a lemur from Madagascar. It hunts at night by tapping on branches with a long, bony middle finger and listening for insect larvae inside. Some local people traditionally believed it brought bad luck, which has made life even harder for it.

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
      { q: "What does Finn think \"creepy\" usually means?", options: ["Dangerous", "*Misunderstood", "Ugly"] }
    ],
    finish: [
      "This Mexican salamander keeps its feathery gills for its whole life, | so it looks permanently young.",
      "Sadly, in the wild it survives only in a few canals near Mexico City, and | it's critically endangered.",
      "It hunts at night by tapping on branches with a long, bony middle finger | and listening for insect larvae inside.",
      "It lives in the deep sea, | where there's almost no light.",
      "The more I learn, the more I realise | that creepy usually just means misunderstood."
    ]
  },

  /* ============================== 8  HEROES OF BRITISH FILM */
  {
    id: "british-film-a1",
    title: "Heroes of British Film",
    level: "A1",
    topic: "Films (Present Simple)",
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
    topic: "Films (Past Simple)",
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
    topic: "Films (Present Perfect)",
    intro: "Ben asks why British characters have conquered cinema.",
    text: `Hi, I'm Ben. Hollywood might make the most films, but if you look at the most famous characters in cinema, a surprising number of them are British.

Take James Bond. Ian Fleming created the stylish secret agent in a novel in the early nineteen fifties, and the film series has now been running for more than sixty years. Each new actor has given Bond a slightly different personality, which is probably why he's never gone out of fashion.

Sherlock Holmes is older still. Arthur Conan Doyle introduced the detective in the eighteen eighties, and Holmes has since appeared in more films than almost any other fictional character. He's been reinvented again and again, including as a modern detective with a smartphone.

Then there's Harry Potter, who went from a children's book to a global film franchise in just a few years.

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
      { q: "What do these heroes have in common, according to Ben?", options: ["*Cleverness and very British humour", "Fast cars", "Magic"] }
    ],
    finish: [
      "Hollywood might make the most films, but | if you look at the most famous characters in cinema, a surprising number of them are British.",
      "Each new actor has given Bond a slightly different personality, which | is probably why he's never gone out of fashion.",
      "He's been reinvented again and again, | including as a modern detective with a smartphone.",
      "Nick Park and his team animate the plasticine models frame by frame, so | a single minute of film can take weeks to make.",
      "What these heroes have in common, I think, | is a mix of cleverness and very British humour."
    ]
  },

  /* ============================== 9  JUST BE YOURSELF? */
  {
    id: "just-be-yourself-a1",
    title: "Just Be Yourself?",
    level: "A1",
    topic: "Growing up",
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
    intro: "Marek pretends to love football at his new school. Then his secret falls on the floor.",
    text: `People often tell teenagers to just be themselves. It sounds easy, but I don't think it is. My name is Marek, and here is my story.

When I started at a new school last year, I really wanted to fit in. Most of the boys in my class loved football, so I pretended to love it too. I watched matches I didn't care about.

The truth is, I'm much more interested in drawing. I draw comics about strange animals with superpowers. But I kept my sketchbook in my bag because I was worried people would laugh.

Then one day, during a boring lesson, my sketchbook fell on the floor. A girl from my class picked it up and started looking through it. I wanted to disappear. But instead of laughing, she said my comics were brilliant. She asked me to draw one for her little brother.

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
      { q: "What does Marek think about being yourself?", options: ["*It's scary at first, but less tiring than pretending", "It's easy for everyone", "It's only important at a new school"] }
    ],
    finish: [
      "When I started at a new school last year, | I really wanted to fit in.",
      "Most of the boys in my class loved football, | so I pretended to love it too.",
      "I draw comics about | strange animals with superpowers.",
      "But instead of laughing, | she said my comics were brilliant.",
      "Being yourself is scary at first. But it's much less tiring | than pretending."
    ]
  },

  /* ============================== 10  LESS WASTE */
  {
    id: "less-waste-a1",
    title: "Less Waste",
    level: "A1",
    topic: "The environment",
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
    intro: "Amir argues that buying less matters more than recycling.",
    text: `Hi, I'm Amir. Most of us think we're doing our part for the environment because we put our bottles in the recycling bin. I used to think so too, until I learned how little plastic actually gets recycled. A lot of it ends up in landfill, or is shipped abroad, or finds its way into the ocean.

That's why people talk about the three Rs: reduce, reuse, recycle. The order matters. Recycling is the last option, not the first. The most effective thing is to reduce what we buy in the first place.

So last year, I tried an experiment. Before buying anything that wasn't food, I waited thirty days. Surprisingly, I forgot about most of the things I'd wanted. I saved money, and my room is less cluttered.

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
      { q: "What question should we ask ourselves?", options: ["Is it cheap?", "*Do I really need it?", "Is it new?"] }
    ],
    finish: [
      "I used to think so too, until | I learned how little plastic actually gets recycled.",
      "Recycling is the last option, | not the first.",
      "Surprisingly, I forgot about | most of the things I'd wanted.",
      "None of this is about being perfect. | It's about questioning our habits.",
      "Next time you want something new, | ask yourself one simple question: do I really need it?"
    ]
  },

  /* ============================== 11  MAKING A FILM */
  {
    id: "making-a-film-a1",
    title: "Making a Film",
    level: "A1",
    topic: "Media studies",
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
    intro: "Sam explains how his group made a short film, step by step.",
    text: `Hi, I'm Sam. In media studies this term, we had to make a short film in groups, and I learned that making films is a lot harder than watching them.

Every film starts with an idea, and ours was a comedy about a dog who secretly steals people's sandwiches in the park. Once we had the idea, we wrote a short script and made a storyboard, which is a series of simple drawings showing what each shot will look like. It sounds like extra work, but it saved us hours later.

We filmed on a phone. The trick is to keep it steady and to film each scene from a few different angles. My dog, Max, was the star, and he refused to follow the script, so we had to be patient.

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
      { q: "What made the hard work worth it?", options: ["*Hearing people laugh at the right moments", "Getting a good mark", "Winning a prize"] }
    ],
    finish: [
      "Every film starts with an idea, and ours was a comedy | about a dog who secretly steals people's sandwiches in the park.",
      "It sounds like extra work, but | it saved us hours later.",
      "The trick is to keep it steady and | to film each scene from a few different angles.",
      "We cut out the boring parts, | added music and sound effects",
      "Hearing people laugh at the right moments | made all the hard work worth it."
    ]
  },

  /* ============================== 12  MEALTIMES IN BRITAIN */
  {
    id: "mealtimes-a1",
    title: "Mealtimes in Britain",
    level: "A1",
    topic: "Culture: Britain",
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
    intro: "Amira explains how British people really eat, from breakfast to Sunday lunch.",
    text: `Hi, I'm Amira. I live in London, and I'm a bit tired of hearing that British food is boring. Let me explain how we really eat.

Breakfast on a school day is quick, usually cereal or toast, eaten standing up in the kitchen. The famous full English breakfast, with eggs, bacon, sausages, beans, mushrooms and fried bread, is something most families save for the weekend.

Lunch tends to be light. A sandwich, some crisps and a piece of fruit is a typical packed lunch, although many schools serve hot meals too.

The main meal is in the evening, and even its name depends on where you live. In the south, it's usually dinner, but in the north many people call it tea, which can be confusing if you're expecting a cup of tea!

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
      { q: "Which food does Amira NOT mention in her street?", options: ["Indian", "Polish", "*Mexican"] }
    ],
    finish: [
      "Breakfast on a school day is quick, | usually cereal or toast, eaten standing up in the kitchen.",
      "Lunch | tends to be light.",
      "The main meal is in the evening, and even its name | depends on where you live.",
      "Sunday lunch is still | a tradition in lots of homes",
      "In my street alone, you can find | Indian, Turkish, Chinese and Polish food."
    ]
  },

  /* ============================== 13  MY BEST FRIEND */
  {
    id: "my-best-friend-a1",
    title: "My Best Friend",
    level: "A1",
    topic: "Friends",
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
    intro: "Tereza explains what makes Lily such a good friend.",
    text: `Hi, I'm Tereza. I'm twelve, and I want to tell you about my best friend, Lily.

We met in a slightly embarrassing way. On our first day at secondary school, we both got lost and ended up in the teachers' kitchen. A teacher found us eating biscuits there! We laughed so much that we've been friends ever since.

Lily is the kind of person who makes everyone feel comfortable. She's incredibly patient, especially with me and maths. Whenever I'm stuck on a problem, she explains it again without making me feel stupid.

After school, we usually head to the park and sit on our favourite bench. We can talk for hours about anything, from music to our weird dreams.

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
      { q: "What is a good friend, according to Tereza?", options: ["*Someone who makes ordinary days feel special", "Someone who is perfect", "Someone who always agrees with you"] }
    ],
    finish: [
      "On our first day at secondary school, | we both got lost and ended up in the teachers' kitchen.",
      "She's incredibly patient, | especially with me and maths.",
      "We can talk for hours about anything, | from music to our weird dreams.",
      "Of course, | we don't agree on everything.",
      "A good friend isn't | someone who's perfect."
    ]
  },

  /* ============================== 14  MY COMFORT FOOD */
  {
    id: "comfort-food-a1",
    title: "My Comfort Food",
    level: "A1",
    topic: "Food (some/any, Present and Past Simple)",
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
    topic: "Food (some/any, Present and Past Simple)",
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
    topic: "Food (some/any, Present and Past Simple)",
    intro: "For Grace, comfort food is about memories, not taste.",
    text: `Hi, I'm Grace. Comfort food isn't really about taste. It's about memories, and mine is my grandma's chicken soup.

Grandma has never owned a cookbook. She simply throws some chicken, a handful of carrots, some celery and a few potatoes into an enormous pot and lets it simmer all afternoon. She refuses to add any spices, because, in her opinion, a good soup shouldn't need any help. And if anyone dares to serve it without some fresh bread, she's genuinely offended.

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
      { q: "What does Grace think helped her recover?", options: ["The vegetables", "The medicine", "*The company"] }
    ],
    finish: [
      "Comfort food isn't really about taste. | It's about memories",
      "She refuses to add any spices, because, in her opinion, | a good soup shouldn't need any help.",
      "I was stuck in bed for over a week, | bored and feeling sorry for myself.",
      "While I ate, she told me stories | I'd never heard about her own childhood.",
      "I think it was | the company."
    ]
  },

  /* ============================== 15  MY DREAM JOB */
  {
    id: "my-dream-job-a1",
    title: "My Dream Job",
    level: "A1",
    topic: "The future",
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
    intro: "Nina has always wanted to be a vet. Will computers do that job one day?",
    text: `Every time an adult asks me what I want to be, I give the same answer. I want to be a vet. My name is Nina, I'm thirteen, and I've loved animals for as long as I can remember.

Last summer, I volunteered at an animal shelter near my home. I thought I'd spend all day playing with puppies. In fact, I mostly cleaned cages, washed bowls and carried heavy bags of food. It was hard work, and some days it was really sad.

But one moment changed everything. A tiny cat arrived with an injured leg, and I helped the vet hold her while he checked it. A few weeks later, she was running around again. I'll never forget that feeling.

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
      { q: "What does Nina think a computer can't do?", options: ["Study for years", "*Calm down a frightened dog", "Clean cages"] }
    ],
    finish: [
      "I've loved animals | for as long as I can remember.",
      "In fact, I mostly cleaned cages, washed bowls | and carried heavy bags of food.",
      "It was hard work, and | some days it was really sad.",
      "Vets have to study for years, and | I need to get much better at chemistry.",
      "I don't think a computer can | calm down a frightened dog."
    ]
  },

  /* ============================== 16  MY FAVOURITE BOOK */
  {
    id: "favourite-book-a1",
    title: "My Favourite Book",
    level: "A1",
    topic: "Books (Present Simple)",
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
    topic: "Books (Present Simple)",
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
    topic: "Books (Present Simple)",
    intro: "Chloe explains why Wonder is the book she recommends to everyone.",
    text: `Hi, I'm Chloe. I've read a lot of books, but the one I recommend to everyone is Wonder.

It tells the story of Auggie Pullman, a ten-year-old boy from New York who was born with a rare condition that affects the way his face looks. After years of surgery and home-schooling, he starts fifth grade at a real school, where everyone notices him for the wrong reasons.

What makes the book special is the way it's written. It doesn't stay inside Auggie's head the whole time. Instead, some chapters are told by his sister, his classmates and even his sister's boyfriend. Seeing the same events from different points of view made me realise that everyone is fighting some kind of battle, even people who seem fine.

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
      { q: "What does Chloe do now when she sees someone sitting alone?", options: ["*She goes and talks to them", "She tells a teacher", "She ignores them"] }
    ],
    finish: [
      "I've read a lot of books, but | the one I recommend to everyone is Wonder.",
      "It doesn't stay inside Auggie's head | the whole time.",
      "The book could easily have been depressing, but | it's actually full of humour.",
      "Auggie is clever and sarcastic, and | some scenes made me laugh out loud.",
      "I finished it in one weekend, and | it changed the way I behave at school."
    ]
  },

  /* ============================== 17  MY FAVOURITE FILM */
  {
    id: "favourite-film-a1",
    title: "My Favourite Film",
    level: "A1",
    topic: "Films (Present Simple)",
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
    topic: "Films (Present Simple)",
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
    topic: "Films (Present Simple)",
    intro: "Daniel explains why one animated film changed his mind about cartoons.",
    text: `Hi, I'm Daniel. People are often surprised when I say that my favourite film is an animated one, but Spider-Man: Into the Spider-Verse isn't a typical cartoon. It even won an Oscar for the best animated film.

The story follows Miles Morales, a teenager from Brooklyn who is bitten by a radioactive spider. Just as he starts to understand his new powers, he discovers that Spider-People from several other universes have been pulled into his world. Each one looks completely different, and each one has a different style of animation.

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
      { q: "What does Daniel say to people who think animated films are only for kids?", options: ["*This one will change your mind", "They are right", "Watch it with a child"] }
    ],
    finish: [
      "It even won an Oscar | for the best animated film.",
      "Each one looks completely different, and | each one has a different style of animation.",
      "Miles keeps doubting himself, because | he thinks a real hero should be perfect.",
      "The soundtrack | is brilliant too",
      "If you think animated films are only for kids, | this one will change your mind."
    ]
  },

  /* ============================== 18  MY FAVOURITE GAME */
  {
    id: "favourite-game-a1",
    title: "My Favourite Game",
    level: "A1",
    topic: "Games (Present Simple)",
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
    topic: "Games (Present Simple)",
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
    topic: "Games (Present Simple)",
    intro: "Lukas argues that Minecraft is one of the most impressive games ever made.",
    text: `Hi, I'm Lukas. My favourite game is Minecraft, and before you say it's for little kids, let me explain why I think it's one of the most impressive games ever made.

On the surface, it's simple. The world is made of blocks, and you can dig, collect and build with them. But that simplicity is exactly what makes it so creative. Players have built entire cities, working computers and huge copies of real places, block by block. I spent three weekends recreating my school, and I'm still proud of it.

Survival mode adds a different challenge. You start with nothing and have to find food, gather materials and build a shelter before night falls, when creepers and zombies come out. It teaches you to plan ahead and to manage resources, even if you don't notice you're learning.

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
      { q: "How does Lukas think the game has changed him?", options: ["*It's made him more creative", "It's made him lazy", "It hasn't changed him"] }
    ],
    finish: [
      "On the surface, | it's simple.",
      "But that simplicity is | exactly what makes it so creative.",
      "I spent three weekends recreating my school, and | I'm still proud of it.",
      "It teaches you to plan ahead and to manage resources, | even if you don't notice you're learning.",
      "Honestly, though, I think | it's made me more creative, not less."
    ]
  },

  /* ============================== 19  MY FAVOURITE HOLIDAY */
  {
    id: "favourite-holiday-a1",
    title: "My Favourite Holiday",
    level: "A1",
    topic: "Culture: the USA",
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
    intro: "Ethan explains what Thanksgiving means to his family, and its history.",
    text: `Hi, I'm Ethan, and I live in Ohio. If you ask Americans about their favourite holiday, a lot of them will say Thanksgiving, and I'm one of them.

The holiday is celebrated on the fourth Thursday in November. Its story usually begins more than four hundred years ago, when English settlers and Native Americans shared a harvest meal. Today, historians point out that the real history is more complicated and painful, especially for Native American communities, and we talked about that a lot in class this year.

For my family, though, the day is about being together. Relatives drive for hours to reach us, and by lunchtime the house is full of noise. In the morning, we watch the parade from New York, with its giant balloons floating between skyscrapers. Then the cooking begins, with turkey, stuffing, sweet potatoes, cranberry sauce and at least three kinds of pie.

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
      { q: "What does Ethan love about Thanksgiving?", options: ["*It isn't about presents", "It's a long holiday", "There's lots of shopping"] }
    ],
    finish: [
      "The holiday is celebrated | on the fourth Thursday in November.",
      "For my family, though, | the day is about being together.",
      "Relatives drive for hours to reach us, and | by lunchtime the house is full of noise.",
      "It sounds simple, but | it's the moment I look forward to most.",
      "What I love about Thanksgiving is | that it isn't about presents."
    ]
  },

  /* ============================== 20  MY FAVOURITE THING */
  {
    id: "favourite-thing-a1",
    title: "My Favourite Thing",
    level: "A1",
    topic: "Things I love (Present Simple)",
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
    topic: "Things I love (Present Simple)",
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
    topic: "Things I love (Present Simple)",
    intro: "Mia's grandad's camera taught her how to look.",
    text: `Hi, I'm Mia. If you asked my classmates about their favourite possession, most of them would hold up their phones. Mine is a heavy, slightly scratched film camera that belonged to my grandad.

He bought it about fifty years ago and used it to photograph everything from family holidays to my mum's first steps. When he gave it to me last year, he told me that a camera doesn't just record what you see. It teaches you how to look.

At first, I found it frustrating. There's no screen, each film has only thirty-six shots, and developing the photos costs money. But those limits are exactly what I've come to love. I wait for the light to be right, I think about what's in the frame, and then I take one picture instead of twenty.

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
      { q: "What does Mia say about the camera's photos?", options: ["They're better than phone photos", "*She'll keep them forever", "She'll put them online"] }
    ],
    finish: [
      "Mine is a heavy, slightly scratched film camera | that belonged to my grandad.",
      "At first, | I found it frustrating.",
      "But those limits are | exactly what I've come to love.",
      "The best moment is | collecting the prints.",
      "My phone holds thousands of photos | I never look at."
    ]
  },

  /* ============================== 21  MY FUTURE SCHOOL */
  {
    id: "future-school-a1",
    title: "My Future School",
    level: "A1",
    topic: "School (going to and will)",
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
    topic: "School (going to and will)",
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
    topic: "School (going to and will)",
    intro: "Plans, predictions, decisions and resolutions: Zoe gets ready for a new school.",
    text: `Hi, I'm Zoe. I'm fourteen, and in September I'm going to move to a new school. It's a big school on the other side of town, and I'm feeling both excited and nervous.

I've thought carefully about my plans. I'm going to cycle there every day, partly to keep fit and partly because the bus is always late. I'm also going to audition for the school play, because acting is the thing I enjoy most.

Nobody knows exactly what the year will bring. I imagine the lessons will be more demanding, and I probably won't recognise a single face on the first morning. My older cousin says it'll feel strange for about two weeks and then completely normal.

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
      { q: "When will she plan her week?", options: ["*Every Sunday", "Every Friday", "Every evening"] }
    ],
    finish: [
      "It's a big school on the other side of town, and | I'm feeling both excited and nervous.",
      "I'm also going to audition for the school play, | because acting is the thing I enjoy most.",
      "Nobody knows exactly | what the year will bring.",
      "I'll keep my phone downstairs after nine o'clock, | so I actually get some sleep.",
      "I'll plan my week every Sunday, and | I won't leave essays until the night before."
    ]
  },

  /* ============================== 22  MY IDEAL JOB */
  {
    id: "ideal-job-a1",
    title: "My Ideal Job",
    level: "A1",
    topic: "Work (for and against)",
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
    topic: "Work (for and against)",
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
    topic: "Work (for and against)",
    intro: "Introduction, arguments for and against, conclusion: should Jonas become a pilot?",
    text: `Hi, I'm Jonas. Ever since my first flight, I've wanted to be a pilot. But before I decide anything, I think it's worth looking honestly at the arguments for and against.

Let's start with the advantages. Pilots get to see the world, often with time to explore a new city between flights. The job is challenging and responsible, so it's never routine, and experienced airline pilots are usually well paid. On top of that, very few people can say their office has a view above the clouds.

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
      { q: "What would Jonas rather choose?", options: ["*A difficult job he loves", "An easy job that pays well", "A job near home"] }
    ],
    finish: [
      "Pilots get to see the world, | often with time to explore a new city between flights.",
      "On the other hand, | the path to the cockpit is long.",
      "Training can take several years and is extremely expensive, and | there's no guarantee of a job at the end.",
      "In conclusion, | it's clearly not an easy career.",
      "Still, I'd rather choose a difficult job I love | than an easy one that bores me."
    ]
  },

  /* ============================== 23  MY PART-TIME JOB */
  {
    id: "part-time-job-a1",
    title: "My Part-time Job",
    level: "A1",
    topic: "Work (Present Simple)",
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
    topic: "Work (Present Simple)",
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
    topic: "Work (Present Simple)",
    intro: "What Ollie has learned from six months of Saturday work.",
    text: `Hi, I'm Ollie. I'm fifteen, and for the past six months I've worked every Saturday in a small café on our high street. In Britain, teenagers my age can do light work for a few hours, as long as it doesn't affect school.

My shift starts at nine. I set up the tables, take orders and serve customers. I'm not allowed to use the coffee machine on my own yet, but the owner is teaching me how it works.

What surprised me most is how much I enjoy the customers. Some of them come in at exactly the same time every week and order exactly the same thing. One elderly man insists on telling me a terrible joke every Saturday, and I've started looking forward to it.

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
      { q: "What has Ollie learned?", options: ["To make cakes", "*To stay calm when everything happens at once", "To speak French"] }
    ],
    finish: [
      "I set up the tables, | take orders and serve customers.",
      "I'm not allowed to use the coffee machine on my own yet, but | the owner is teaching me how it works.",
      "What surprised me most is | how much I enjoy the customers.",
      "Washing up after the lunch rush is exhausting, and | I sometimes wish I could sleep in like my friends.",
      "But earning my own money | feels great."
    ]
  },

  /* ============================== 24  MY PHONE AND ME */
  {
    id: "my-phone-and-me-a1",
    title: "My Phone and Me",
    level: "A1",
    topic: "Technology",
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

  /* ============================== 25  ONE EXTRA HOUR */
  {
    id: "one-extra-hour-a1",
    title: "One Extra Hour",
    level: "A1",
    topic: "What would you do?",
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
    intro: "Sofia thinks hard about how to use an extra hour, and gets a surprise.",
    text: `Imagine that every day suddenly had one extra hour. How would you spend it? I'm Sofia, and I've spent a surprising amount of time thinking about this question.

My first answer was obvious. I'd sleep! I'm exhausted every morning, and I honestly hate my alarm clock. But I soon realised that an extra hour of sleep wouldn't change my life very much.

My second idea was to learn a real skill. At the moment, I can only make toast and pasta. My grandmother cooks the most amazing vegetable soup, and I've always wanted her to teach me her secrets.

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
      { q: "What does she realise at the end?", options: ["*She already has an extra hour, but spends it scrolling", "She needs more sleep", "Her grandmother is too busy"] }
    ],
    finish: [
      "I'm exhausted every morning, and | I honestly hate my alarm clock.",
      "At the moment, | I can only make toast and pasta.",
      "In winter, I leave home when it's dark | and come back when it's dark.",
      "In the end, I chose cooking, | because food brings people together.",
      "When I checked my phone, | I realised I already have that extra hour."
    ]
  },

  /* ============================== 26  TALKING TO HISTORY */
  {
    id: "talking-to-history-a1",
    title: "Talking to History",
    level: "A1",
    topic: "Famous people (would)",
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
    topic: "Famous people (would)",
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
    topic: "Famous people (second conditional)",
    intro: "Hana's questions for Marie Curie, and why the answers would matter.",
    text: `Hi, I'm Hana. If I could sit down with anyone from history, I wouldn't choose a king or an emperor. I'd choose Marie Curie, the scientist who changed our understanding of radioactivity.

Her story is remarkable. Women weren't allowed to attend university in Poland, so she studied in secret before moving to Paris, where she lived on bread and tea in a freezing attic. Despite this, she discovered two elements, polonium and radium, and became the first person ever to win Nobel Prizes in two different sciences.

If I met her, I'd have so many questions. I'd ask how she coped with the people who refused to take a woman seriously. I'd ask whether she realised how dangerous radiation was, because she often carried radioactive materials in her pockets, and it eventually damaged her health.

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
      { q: "What does Hana say Marie Curie proves?", options: ["*Curiosity and determination can overcome almost anything", "Science is dangerous", "Paris is beautiful"] }
    ],
    finish: [
      "If I could sit down with anyone from history, | I wouldn't choose a king or an emperor.",
      "Despite this, she discovered two elements, | polonium and radium",
      "If I met her, | I'd have so many questions.",
      "Most of all, I'd want to know what kept her motivated | after her husband died in an accident and she had to continue their work alone.",
      "I think her answers would teach me | more than any textbook."
    ]
  },

  /* ============================== 27  THE GROUP CHAT */
  {
    id: "group-chat-a1",
    title: "The Group Chat",
    level: "A1",
    topic: "Friends and online life",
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

  /* ============================== 28  THE SCHOOL OF MY DREAMS */
  {
    id: "dream-school-a1",
    title: "The School of My Dreams",
    level: "A1",
    topic: "School (Present Simple)",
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
    topic: "School (would)",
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
    topic: "School (second conditional)",
    intro: "Leo's ideas for a school that prepares students for real life.",
    text: `Hi, I'm Leo. People often ask what we would change about school, and usually the answer is "no homework". But if I had the chance to design a school from scratch, I'd think a bit more seriously about it.

To begin with, I'd start the day later. Research suggests that teenagers' body clocks are different from adults', so if lessons began at ten, students would probably concentrate much better.

Secondly, I'd change what we learn. Of course, maths and languages matter, but I'd add practical subjects that nobody teaches us, like cooking, first aid, managing money and dealing with stress. If we learned those things, we'd be far better prepared for adult life.

I'd also reduce the number of tests. Instead, students would work on long projects in teams, which is much closer to how people work in real jobs.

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
      { q: "What does Leo think students would do?", options: ["*Look forward to Monday mornings", "Leave school early", "Never do homework"] }
    ],
    finish: [
      "People often ask what we would change about school, and | usually the answer is \"no homework\".",
      "To begin with, | I'd start the day later.",
      "If we learned those things, | we'd be far better prepared for adult life.",
      "Instead, students would work on long projects in teams, | which is much closer to how people work in real jobs.",
      "Would my school be perfect? Probably not. But | I think students would actually look forward to Monday mornings."
    ]
  },

  /* ============================== 29  THE USA */
  {
    id: "the-usa-a1",
    title: "The USA",
    level: "A1",
    topic: "Geography",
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
    intro: "Jake on the size, history and diversity of the United States.",
    text: `Hi, I'm Jake, and I live in Chicago, the third largest city in the United States after New York and Los Angeles. When people outside the USA think of my country, they usually imagine Hollywood or skyscrapers, but there's a lot more to it.

The first thing that surprises visitors is the size. The USA is larger than the whole of Europe, and it stretches across several time zones, so when it's midday in New York, it's early morning in Hawaii. It also has the third longest river system in the world, the Mississippi and Missouri.

Politically, the country is made up of fifty states. Each one has its own government and laws, which is why rules about things like driving age can be different depending on where you live. The federal capital, Washington DC, isn't actually part of any state.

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
      { q: "What does Jake find most interesting?", options: ["The cities", "*The people", "The rivers"] }
    ],
    finish: [
      "When people outside the USA think of my country, | they usually imagine Hollywood or skyscrapers",
      "The USA is larger than the whole of Europe, and | it stretches across several time zones",
      "Each one has its own government and laws, | which is why rules about things like driving age can be different depending on where you live.",
      "The federal capital, Washington DC, | isn't actually part of any state.",
      "Almost everyone's family came from somewhere else, and | that mix is what makes the country so varied."
    ]
  },

  /* ============================== 30  TRAVELLING THROUGH TIME */
  {
    id: "transport-a1",
    title: "Travelling Through Time",
    level: "A1",
    topic: "History",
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
    intro: "A visit to a railway museum changes how Leo thinks about travel.",
    text: `Hi, I'm Leo. My grandad is obsessed with trains, so last weekend he took me to the railway museum in York. I expected to be bored, but it completely changed how I think about travel.

Before the railways, most people spent their whole lives close to where they were born. Travelling by horse or coach was slow, uncomfortable and expensive, and a trip from London to Scotland could take several days.

About two hundred years ago, the first public steam railway opened in the north of England. Within a few decades, railway lines covered the country. People could visit the seaside for the day, and fresh food could reach cities quickly.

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
      { q: "What did Leo realise?", options: ["*Every journey depends on people who tried something new", "Old trains were better", "Planes are dangerous"] }
    ],
    finish: [
      "Before the railways, most people spent their whole lives | close to where they were born.",
      "Within a few decades, | railway lines covered the country.",
      "People could visit the seaside for the day, and | fresh food could reach cities quickly.",
      "London even built | the world's first underground railway.",
      "Today we take | fast travel for granted."
    ]
  },

  /* ============================== 31  UPCYCLING */
  {
    id: "upcycling-a1",
    title: "Upcycling",
    level: "A1",
    topic: "The environment",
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
    intro: "Sofia explains why upcycling beats recycling and fast fashion.",
    text: `Hi, I'm Sofia. A couple of years ago, I discovered upcycling, and it's completely changed how I look at the things I own.

Upcycling means giving an unwanted object a new purpose, often making it more valuable than it was before. It isn't the same as recycling. Recycling breaks materials down in a factory, which uses energy and often produces something of lower quality. Upcycling keeps the object as it is and simply transforms it.

Clothes are a good example. The fashion industry produces enormous amounts of waste, because cheap clothes are designed to be worn a few times and then thrown away. So instead of buying new, I alter what I already have. I've turned old jeans into shorts and a bag, and I've added patches and embroidery to plain jackets.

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
      { q: "What happens every time you upcycle something?", options: ["*There's one less thing in a landfill", "You spend more money", "You need a new tool"] }
    ],
    finish: [
      "Upcycling means giving an unwanted object a new purpose, | often making it more valuable than it was before.",
      "Upcycling keeps the object as it is | and simply transforms it.",
      "So instead of buying new, | I alter what I already have.",
      "You don't need expensive tools, | just some patience and imagination.",
      "And every time you upcycle something, | that's one less thing in a landfill."
    ]
  }

  /* ← To add a lesson, put a comma after the } above and paste a new block here. */
];
