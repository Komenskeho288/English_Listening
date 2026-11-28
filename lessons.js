/* =====================================================================
   ✏️  TEACHER: EDIT YOUR LESSONS IN THIS FILE (lessons.js)
   ---------------------------------------------------------------------
   Each lesson is one block between { and }, separated by commas.
   To add a lesson: copy a whole block, paste it below the last one,
   and change the words. Keep the quotes and commas.

   id         a short name with no spaces, e.g. "my-holiday"
   title      the lesson name students see
   level      e.g. "A2", "B1"
   topic      a few words, e.g. "Technology"
   intro      one sentence shown on the lesson card
   text       the talk students LISTEN to (about 180-200 words is
              1.5 minutes). Leave an empty line between paragraphs.
              Use the ` backtick marks around it.
              Tip: write numbers as words (fourteen, not 14).
   questions  the quiz. Put a * in front of the correct option.
   finish     "Finish the sentence": copy a sentence from the talk
              and put a | where the student should start typing.
              Students see the part before | and type the rest.
   excerpts   "Short dictation": copy short parts of the talk.
              Students hear each part and type it.

   The full dictation and the transcript are made from "text"
   automatically. You don't need to add anything for them.
   ===================================================================== */

var SITE = {
  name: "Listen · Read · Spell",
  tagline: "Listen to a short talk, answer the quiz, then write what you hear."
};

var LESSONS = [
  {
    id: "my-phone-and-me",
    title: "My Phone and Me",
    level: "B1",
    topic: "Technology",
    intro: "Lucy finds out how much time she really spends on her phone.",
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
    ],
    excerpts: [
      "Most of that time was on short videos.",
      "Suddenly it's eleven o'clock at night.",
      "The first few days were really hard.",
      "I even picked up my guitar again.",
      "You might be surprised too."
    ]
  },

  {
    id: "group-chat",
    title: "The Group Chat",
    level: "B1",
    topic: "Friends and online life",
    intro: "Adam has to decide what to do when a class group chat turns unkind.",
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
    ],
    excerpts: [
      "Sometimes it becomes a real problem.",
      "People started making jokes about it.",
      "Later, I felt bad about that.",
      "I sent Ben a private message.",
      "Now I have a simple rule."
    ]
  },

  {
    id: "one-extra-hour",
    title: "One Extra Hour",
    level: "A2",
    topic: "What would you do?",
    intro: "If every day had one more hour, how would Sofia use it?",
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
    ],
    excerpts: [
      "What would you do with it?",
      "My first idea was simple.",
      "I almost never see the sun in winter!",
      "In the end, I chose cooking.",
      "Food makes people happy."
    ]
  },

  {
    id: "just-be-yourself",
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
    ],
    excerpts: [
      "It sounds easy, but I don't think it is.",
      "The truth is, I'm much more interested in drawing.",
      "My sketchbook fell on the floor.",
      "I wanted to disappear.",
      "Now we even have a small comic club after school."
    ]
  },

  {
    id: "my-best-friend",
    title: "My Best Friend",
    level: "A1",
    topic: "Friends",
    intro: "Tereza tells us about her best friend, Lily.",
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
    ],
    excerpts: [
      "My best friend is called Lily.",
      "She is in my class at school.",
      "We sit on a bench.",
      "Lily has a cat called Pepper.",
      "He sleeps all day."
    ]
  }

  /* ← To add a lesson, put a comma after the } above and paste a new block here. */
];
