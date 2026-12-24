# Arabic-Trainer

Third app of the family of `ammarbadr1/deutsch-trainer`. This repository holds the Arabic language pack; the engine lives there.

## Rules

- **Never copy engine files here.** A bug or feature in a screen (`js/`, `css/`, `index.html`, `sw.js`) is changed in
  deutsch-trainer and reaches all apps. Only Arabic content and settings are changed here. Read `docs/engine.md` there.
- `pack/lang.js`: settings, syllabus, topics, sounds. `pack/prompts.js`: texts for Gemini. `course-<level>.js`: lessons.
  `bank-<level>.js`: practice texts. `placement-bank.js`, `pron-bank.js`: level test, pronunciation sentences.
- `grammar-map.js`, `grammar-kit.js`, `grammar-<level>.js`: lessons of the Grammar Learning Engine (`docs/grammar-engine.md` there).
  Units without one keep their old grammar cards. So far only A1 unit 2 has one. Texts there: `'English|German'`.
- **Field names are misleading here**: «de» (`title_de`, `q_de`) means «the language taught» and holds Arabic; «ar»
  (`title_ar`, `q_ar`) means «the learner's language» and holds `'English‖Deutsch'`.
- **Two languages for the learner**: every such string has both halves, split by `‖`. Wrap the data in `T(...)`
  (`LANG.two`), which keeps the half that fits the interface language. The checker reports a missing half.
- **Content**: Modern Standard Arabic, written for Arabic and never translated from another course. Follow
  `docs/course-guide.md` in deutsch-trainer. Comprehension questions in Arabic, explanations in English and German.
- **Vowel signs**: A1 and A2 fully vocalized (pausal form at the end of a sentence), B1 only where it helps, from B2 only
  where a word would be ambiguous.
- **Gap answers** are compared without vowel signs and without the seat of the hamza (`LANG.norm`). A difference that is only
  in the vowels (أَنْتَ / أَنْتِ, case endings, أَنَّ / إِنَّ) must therefore be a choice exercise, never a gap.
- `LANG.app.store` (`ar`) and `LANG.app.col` (`ar_`) must never change: users' saved data and shared lessons depend on them.
- **Release**: raise `LANG.app.version` on every change to the pack.

## Check, build, try

With deutsch-trainer cloned next to this folder:

    node ../deutsch-trainer/tools/check-engine.mjs .
    node ../deutsch-trainer/tools/check-course.mjs .
    node ../deutsch-trainer/tools/check-grammar.mjs .
    node ../deutsch-trainer/tools/build-app.mjs . /tmp/site     # the folder must be empty
    (cd /tmp/site && python3 -m http.server)
