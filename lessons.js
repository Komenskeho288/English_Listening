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
  },

  /* ================================================================
     TOPICS FROM THE TEXTBOOK (Culture and Across the Curriculum).
     The texts are new and written for this site.
     ================================================================ */

  /* ------------------------------------------------ A YEAR OF FESTIVALS */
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

  /* ------------------------------------------------ ANIMAL GROUPS */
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

  /* ------------------------------------------------ TRAVELLING THROUGH TIME */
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

  /* ------------------------------------------------ MEALTIMES IN BRITAIN */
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

  /* ------------------------------------------------ BRITISH WEATHER */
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

  /* ------------------------------------------------ MAKING A FILM */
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
  }

  /* ← To add a lesson, put a comma after the } above and paste a new block here. */
];
