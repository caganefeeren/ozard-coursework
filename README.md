# ozard-course

Prototype of **Ozard Sınav**: university exam packs for Ozard (Koç, Boğaziçi, İTÜ), with Brilliant-style step-by-step practice lessons built on past exam questions, streaks, XP and credits.

Built with React + TypeScript + Vite. One codebase for the website and for iOS/Android apps (via Capacitor).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build
```

## Pages

| Route | Page |
|---|---|
| `#/` | Home (ozard.ai look: sky hero, mascot, feature cards, course notebooks) |
| `#/dersler` | Course catalogue per university, as notebook covers |
| `#/ders/koc-math106` | Course page: exam tabs, topics, past exams. Other courses show an honest "being prepared" page |
| `#/yol/koc-math106` | Learning path (Brilliant-style map of lessons) |
| `#/pratik/kismi-integrasyon` | Practice lesson: 6 steps, instant feedback, exam mode at the end |
| `#/kredi` | Credits wallet: earn by uploading exams/syllabi, inviting friends, streaks; spend on courses |
| `#/fiyatlar` | Pricing: per term / monthly, plan picker, comparison |
| `#/kayit` | Setup: school, courses, final date, daily time; saved on the device |
| `#/tekrar` | Review: every step you missed in a lesson comes back as a flashcard |
| `#/katki` | Suggest a course, send past exams, campus ambassadors (opens an email to help@ozard.ai) |

## What is real in this version

- Only **Koç MATH 106 → Kısmi integrasyon** is a playable lesson. Other path nodes and courses are marked *yakında* / *Ocak’ta hazır*.
- XP, streak, credits, missed-step flashcards and the setup (school, courses, final date) are real but **stored on this device** (`localStorage`). New users start at zero.
- There is **no backend or payment yet**. Forms open a pre-filled email to help@ozard.ai; plan buttons lead to the free setup. Invite links are not tracked yet, so invite credits are not granted automatically.

## Where things live

```
src/
  data/courses.ts    universities, courses, MATH 106 exam packs, learning path
  data/lessons.ts    lessons as plain data (steps, options, feedback, hints)
  data/pricing.ts    tiers, credit rules, XP rules (all numbers are proposals)
  state/progress.tsx XP, streak, credits, unlocked courses (stored on device for now)
  components/        site nav/footer, app shell with bottom tab bar on phones
  pages/             one file per route
  styles.css         design tokens and components
```

Lessons are data, so new ones can be generated from past exams and reviewed by student checkers without touching the UI. Add an entry to `src/data/lessons.ts` and link it from a path node with `lessonId`.

`state/progress.tsx` keeps progress in `localStorage`. To connect a backend, replace its `load`/`save` and the actions (`addXp`, `finishLesson`, `unlockCourse`, `resolveCard`, `saveSetup`) with API calls; pages don't need to change.

## Mobile apps

The app is mobile-first: safe-area insets, a bottom tab bar under 720px, `100dvh` layouts, a web manifest and icons. It uses `HashRouter` and relative asset paths (`base: './'`), so the same `dist/` works on any static host and inside a native webview.

To wrap it with [Capacitor](https://capacitorjs.com):

```bash
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npm run build
npx cap add ios        # needs Xcode (macOS)
npx cap add android    # needs Android Studio
npx cap sync
npx cap open ios       # or: npx cap open android
```

`capacitor.config.json` is already set up (`appId: ai.ozard.course`, `webDir: dist`). Change the app ID before publishing.

## Placeholders still to fill

Text in `[BRACKETS]` is a placeholder: exam dates and days left, refund terms, public-university discount rate, the student checker's name and grade, question/lesson counts, ambassador terms, the per-term credit cap. Prices, XP and credit amounts are proposals.

## Notes

- Fonts: Fraunces and Inter from Google Fonts. The real Ozard wordmark uses a licensed font; the logo here is set in Fraunces as a stand-in.
- The mascot SVG is rebuilt from the Ozard app.
- Sample questions are written as "final-style" questions, not copies of specific Koç exams.
