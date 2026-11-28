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

var LESSONS = [

  /* ------------------------------------------------ MY BEST FRIEND */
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

  /* ------------------------------------------------ MY PHONE AND ME */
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

  /* ------------------------------------------------ THE GROUP CHAT */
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

  /* ------------------------------------------------ ONE EXTRA HOUR */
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

  /* ------------------------------------------------ JUST BE YOURSELF? */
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

  /* ------------------------------------------------ MY DREAM JOB */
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
  }

  /* ← To add a lesson, put a comma after the } above and paste a new block here. */
];
