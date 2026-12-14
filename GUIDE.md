# Listen · Read · Write: how to put it online and add lessons

Your website is two files and two folders:

- **index.html** is the website itself. You never need to change it.
- **lessons.js** holds all your lessons. This is the only file you edit.
- **audio** holds the recordings (British in `audio/uk`, American in `audio/us`).
- **images** holds the town map for Getting Around Town.

You need no software, no coding and no money. You do need a free GitHub account, ideally one that belongs to the school (see Part 1), so the website stays online even if you leave.

---

## Part 1. Create a school-owned GitHub account (once, about 10 minutes)

The website belongs to whichever GitHub account holds it. To make it the school's, not yours:

1. Ask your school (head teacher or IT person) for a shared school email address, for example `english@yourschool.cz`. Use that, not your personal email.
2. Go to **github.com** and click **Sign up**. Use the school email.
3. Choose a username. It will appear in the web address, so pick something like `yourschool-english`.
   Your address will be: `https://yourschool-english.github.io/`
4. Write the username and password down and give a copy to the school office or IT person. Whoever has this login can edit the website, so later you can hand it over to a colleague.

*Optional, even better:* inside GitHub you can create a free **Organization** (click your picture → **Your organizations** → **New organization** → Free). An organization can have several teachers as members, and nobody's personal account owns it.

## Part 2. Put the website online (once, about 10 minutes)

1. Sign in to GitHub. Click the **+** in the top-right corner → **New repository**.
2. In **Repository name**, type exactly: `yourschool-english.github.io` (your username followed by `.github.io`).
   This special name makes the website appear at that address.
3. Choose **Public**. Click **Create repository**.
4. On the next page, click the link **uploading an existing file**.
5. The website comes as **16 upload packs** (`upload-01` to `upload-16`), because GitHub's website only accepts small uploads (about 20 MB at a time works). Download **upload-packs.zip**, right-click it and choose **Extract All**. Open the folder **upload-01** first. Then drag everything inside it (**index.html**, **lessons.js**, **GUIDE.md** and the **audio** and **images** folders) into the box. Dragging the folders keeps the recordings inside `audio/uk` and `audio/us`, which the website needs.
6. Scroll down and click the green **Commit changes** button. ("Commit" just means "save".)
   Then do the same with **upload-02** to **upload-16**: on your repository's main page, click **Add file → Upload files**, drag in the **audio** folder from inside the pack (the folder itself, not the files in it), and commit. Each pack only adds recordings, so the order doesn't matter after pack 1. Upload all 16 packs before you share the link, because a lesson can't play its recording until its pack is uploaded.
7. Wait 1 to 2 minutes, then open `https://yourschool-english.github.io/` in your browser. Your website is live.

If the page doesn't appear: open the repository, click **Settings** → **Pages** (left menu). Under **Branch**, choose **main** and **/(root)**, click **Save**, and wait two minutes.

**Share it:** post that address in Google Classroom. It never changes, even when you add lessons.

## Part 3. Add or change a lesson (every time, about 5 minutes)

1. Sign in to GitHub and open your repository.
2. Click **lessons.js**, then click the **pencil icon** (✏️ "Edit this file") at the top right of the file.
3. Find a lesson block. Each one starts with `{` and `id:` and ends with `}`.
4. To add a lesson:
   - Select a whole lesson block, from its `{` down to its `},` and copy it.
   - Paste it just before the line that says `/* ← To add a lesson...`.
   - Make sure there is a comma `,` after the `}` of the lesson **before** it.
   - Change the words inside the quotes.
5. Click the green **Commit changes...** button, then **Commit changes** again.
6. Wait about a minute, then reload your website.

### What each part of a lesson means

Every lesson has these steps for students: **Listen**, **Quiz**, **Finish the sentence** and **Full dictation**. At the end there is a **transcript**, hidden until students open it to check their work. You only write the parts below. The full dictation and the transcript are made from your text automatically.

**One talk at several levels:** give each version exactly the same `title` and a different `level` (A1, A2, B1 or B2). The website shows them on one card with level buttons, always in that order.

```js
{
  id: "my-holiday-a1",            // short name, no spaces, different for every lesson
  title: "My Summer Holiday",     // same title for the A1, A2 and B1 versions
  level: "A1",
  topic: "Travel",
  grammar: ["Past Simple", "Comparatives & Superlatives"],   // the grammar tags shown on the card and used by the Grammar filter
  intro: "Eva tells us about her best holiday.",   // one line on the lesson card
  text: `First paragraph here.

Second paragraph here.`,          // the talk. Empty line = new paragraph. See the lengths below.
  questions: [
    { q: "Where did she go?", options: ["*To Spain", "To Italy", "To France"] }
  ],                              // the quiz: put * in front of the correct answer
  finish: [
    "Every morning we swam | in the warm sea."
  ]                               // a sentence from the talk. Students see the part before |
                                  // and type the rest.
},
```

### Lengths that work well

| Level | Words in the talk | Listening time | Quiz questions | Finish-the-sentence items |
|---|---|---|---|---|
| A1 | 90 to 140 | under 1 minute | 10 | 5 |
| A2 | 140 to 190 | about 1 minute | 10 to 12 | 5 |
| B1 | about 300 to 340 | about 2 minutes | 10 to 13 | 5 |
| B2 | 400 to 500 | about 2.5 to 3 minutes | 12 | 6 |

### Grammar tags

Use these names exactly, so the Grammar filter groups lessons correctly: Present Simple, There is / There are, Present Continuous, Past Simple, Past Continuous, Present Perfect, Past Perfect, Used to, Future, Conditionals, Modal Verbs, Imperatives, Prepositions, Countability, Comparatives & Superlatives, Passive, Relative Clauses, Reported Speech. A new name also works; it simply appears at the end of the filter list. Leave out the `grammar` line and the lesson has no tags.

### Shorter dictation for long talks (optional)

Long B2 talks have about 30 sentences, which is too many to write. So each B2 lesson has a `dictation` line that picks about 20 sentences, chosen so that they still read as one short, logical text:

```js
  dictation: "1-3, 5-8, 11, 14-20, 23-25",
```

Number the sentences of the whole talk from 1 (open the transcript and count). `5-8` means sentences 5, 6, 7 and 8. The quiz, listening and transcript still use the whole talk, and the transcript underlines the dictated sentences. Delete the line to dictate the whole talk.

### Adding a picture (optional)

Put the picture in the `images` folder (in GitHub: open the folder, then **Add file → Upload files**). Then add two lines to the lesson, under `intro`:

```js
  image: "images/town-map.svg",
  imageAlt: "A map of Millbrook with streets and buildings",   // describes the picture for screen readers
```

The picture appears in the Listen and Quiz steps, and students can tap it to open it full size. Getting Around Town uses this for its map.

### Small rules that prevent problems

- Keep the quote marks `"` around each piece of text. If your text contains a `"` itself, use `'` instead, or write `\"`.
- The **text** uses backticks `` ` `` (top-left key on most keyboards) instead of quotes, so you can write several paragraphs.
- Every item in a list is followed by a comma, except the last one is allowed to have one or not.
- If you leave `questions` or `finish` empty, like `finish: []`, that step simply doesn't show.
- Write numbers as words ("fourteen", not "14"), so the dictation is fair.

### If the website goes blank after an edit

That almost always means a missing comma or quote. In the repository, click **lessons.js** → **History** (clock icon) to see your previous versions. Compare the last change, fix the missing comma or quote, and commit again. Nothing is ever lost: GitHub keeps every older version.

## Good to know

- **The recordings.** Every talk has two recordings, **British** and **American**. Students choose under the player, and the website remembers their choice. They are in `audio/uk` and `audio/us`, one MP3 per lesson, named after the lesson's `id`. They were made with Kokoro, a free, open-source computer voice that runs offline (British: Isabella and Fable; American: Heart and Puck), so there is nothing to pay and no account. A1 is recorded more slowly. In `lessons.js`, each lesson has these lines:
  ```js
  audio: "audio/uk/my-holiday-a1.mp3",      // British (the default)
  audioUS: "audio/us/my-holiday-a1.mp3",    // American
  audioCredit: "Computer voice made with Kokoro (open source)",
  audioCuts: "3.81 9.26 ...",               // where each sentence ends (seconds), for the British file
  audioCutsUS: "3.75 9.02 ...",             // the same for the American file
  ```
  `audioCuts` let the dictation and "finish the sentence" replay exactly one sentence. **If you change a lesson's text, delete its `audioCuts` and `audioCutsUS` lines** (and ideally its recordings), because they no longer match. Without them, the website finds the pauses by itself.
- **Your four ElevenLabs recordings** (My Best Friend A1, One Extra Hour A2, My Phone and Me B1, The Group Chat B1) are still in `audio/` directly, but they are not used at the moment: the characters were renamed in December 2026 so that no names match the textbooks, and the old recordings still say the old names. All four lessons now use Kokoro for both accents. To switch one back, change its `audioUS` line to `audio/<id>.mp3` (only after re-recording it with the new names).
- **If there is no recording,** or it can't play, the website reads the text with the student's own device voice (phone, tablet or computer). Voices sound different on different devices.
- **Adding your own recording (for example from ElevenLabs):** in GitHub, open the `audio` folder, click **Add file → Upload files**, and drag the MP3 in. Then set that lesson's `audio` line (or `audioUS` for an American voice) to the file, for example `audio: "audio/my-best-friend-a2.mp3",`, and delete the matching `audioCuts` line. Change `audioCredit` to say who made the voice.
  The recording must read **exactly** the lesson text, with a short pause after each sentence (ElevenLabs does this naturally). The website finds the pauses by itself, so the dictation replays single sentences from your recording. A1 recordings without `audioSpeed` play a little slower automatically. If the recording doesn't match the text, the website uses the device voice for the dictation instead.
- **Quiz answers** can be written with the `*` on any option. The website mixes the order of the options itself, the same way every time, so the right answer is evenly spread over A, B and C.
- **Space:** the recordings take about 280 MB. GitHub Pages allows 1 GB, so there's plenty of room for more.
- **ElevenLabs free plan:** the free plan asks you to credit ElevenLabs, so keep the `audioCredit` line. Check ElevenLabs' current terms for school use.
- **Students don't need accounts.** Their scores are remembered only on their own device. You don't see their results. (If you want results later, the simplest add-on is a Google Form link per lesson.)

## Picture tasks (A1)

The **Picture tasks** page (`tasks.html`, the second button next to **Talks**) has short A1 listening tasks with pictures: *Who's who in the park?* (draw lines from names to people), *The new student* (fill in a card), *Reggie's week* (match pictures to days) and *Listen and Choose 1* (tap the right picture).

- All texts, questions and answers are in `tasks.js`. You can change a title, the instruction (`task`) or an answer there.
- If you change what someone says (`lines`), the recording no longer matches. It has to be recorded again (ask Claude).
- Recordings: `audio/uk/<id>.mp3` (British) and `audio/us/<id>.mp3` (American). Each one starts with an announcer who reads the title and the instruction. A short chime separates the example from the task and each talk in *Listen and Choose*.
- Pictures: the park is our own drawing (inside `tasks.js`). The small pictures in `tasks/img` are Twemoji (free to use with credit, CC BY 4.0). The credit is at the bottom of the page.
- Scores are saved only on the student's device, the same as for the talks.
