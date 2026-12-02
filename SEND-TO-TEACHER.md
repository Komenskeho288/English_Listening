# "Send to my teacher" on the listening site

The last step of every talk, **Send to my teacher**, has two buttons:

- **Send my results**: the quiz, finish-the-sentence and dictation scores, with every first answer (mistakes in red with the right answer).
- **Send my dictation and results**: the same, plus the full dictation as the student first checked it. Wrong or extra words are red and crossed out, and missing words are red in [brackets].

Each piece of work arrives by email as a **PDF** and a **Word** file with space for your comment. For the teacher who owns the script (VAN), it is also saved in a Drive folder, **English Listening – student work (VAN)**, with one subfolder per class, and in the Sheet: tabs **Listening scores**, **Listening summary** and one **Listening 8.A**-style tab per class for the dictations.

The email subject looks like `[English Listening 8] Name, 8.A, Topic A2 (results)`. It comes from "English Listening – Name", and Reply goes to the student's school account.

## One script for both websites

The listening site uses **the same Google Apps Script and the same web app address** as the English Reading site. Work from the reading site still arrives exactly as before, marked "English Reading"; work from this site is marked "English Listening". There is only ever **one** active deployment.

To switch the script to the combined version (once):

1. Open the Google Sheet that holds the script → **Extensions** → **Apps Script**.
2. Select everything in the editor (Ctrl+A), delete it, and paste the new script (the teacher's personal copy with the colleagues' emails is kept in the project files, not here; the copy in `send-to-teacher/Code.gs` has an empty colleagues list). Click 💾.
3. **Deploy** → **Manage deployments** → ✏️ (pencil) → **Version: New version** → **Deploy**. The address stays the same, so nothing on either website needs changing.
4. Optional test: choose **testListening** at the top of the editor and click **Run**. A sample email arrives.

## Teachers and codes

`teachers.js` lists the teacher codes, names and the web app address, the same as on the reading site. Colleagues' email addresses are only inside the script, never on GitHub. A link like `https://komenskeho288.github.io/English_Listening/?teacher=VAN` fills in the code and locks it on that device.

## Shared school devices

- The student's name is never remembered. The class and teacher code are.
- Scores for sending and the dictation draft are kept only in the open browser tab: a reload keeps them, and the next student who opens the site in a new tab starts fresh.
- Only the first try counts: the first answer to each quiz question, the first check of each sentence and the first check of the dictation.
- The transcript opens only after the student has checked their dictation once.
- Typing boxes have spellcheck, autocorrect and Grammarly switched off, and pasting or dropping text in is blocked.
