# Offline Learning Platform

A learning site about blockchain, written for people in Northern Nigeria who may have a weak or missing connection. You can save a course, go offline, read the lessons, take the quiz and find your progress still there later. The site calls itself BlockLearn.

It began in 2025 as a hackathon project called EduChain.

![The home page](docs/home.png)

## What works

- **8 courses, 32 lessons, 40 quiz questions.** Each course has its own text and quiz. No account is needed.
- **Offline reading.** "Save offline" stores the whole course page in the browser. It opens with no network, and also when the network takes more than four seconds.
- **Progress.** Lessons read and quiz scores are kept in the browser and survive a reload.
- **Completion record.** Read every lesson, score 70% or more, and print a record. It is a personal note, not a school certificate.
- **AI help, optional.** With a Gemini key on the server, learners can ask for a simpler explanation, practice questions, an idea for an industry or a machine translation into Hausa. Without a key, these buttons are hidden and everything else works.
- **A certificate contract** in Solidity, with tests, in [`contracts/`](contracts/README.md).

| A lesson, opened with the server switched off |
|---|
| ![A lesson page while offline](docs/offline-lesson.png) |

## Run it

You need Node.js 22.18 or later.

```bash
git clone https://github.com/Ndifreke000/offline-learning-platform.git
cd offline-learning-platform
npx pnpm@9 install
npx pnpm@9 build
npx pnpm@9 start
```

Open http://localhost:3000.

For development, use `npx pnpm@9 dev`. Saving for offline use is switched off there, because the files change with every edit.

To switch on the AI help, copy `.env.example` to `.env.local` and add your key. The key is read only on the server. The browser sends course and lesson numbers, never free text.

## Check it

```bash
npx pnpm@9 test          # course data, progress, AI input rules
npx pnpm@9 typecheck
npx pnpm@9 build
npx pnpm@9 test:offline  # needs Google Chrome
```

The last one opens every page in Chrome, saves a course, stops the web server, finishes the course offline, and looks for the progress after reloading.

## Where things are

| Path | Contents |
|---|---|
| `lib/courses.ts` | Course text and quiz questions |
| `lib/progress.ts` | Rules for progress and completion |
| `lib/offline.ts`, `public/sw.js` | Saving pages, and opening them without a network |
| `app/api/ai/route.ts`, `lib/ai.ts` | The AI route and its input rules |
| `contracts/` | The certificate contract |
| `docs/history/` | Old pages that described a plan, not the code |

## Limits

- There is no server for user data. Progress stays in one browser, and clearing the browser data removes it.
- A browser may delete saved pages when the device is short of space.
- The lessons were written for this project and have not been reviewed by an outside teacher. They are not financial, medical or legal advice.
- Lessons are in English. The wallet guide has a Hausa version from the first release. There is no record that a Hausa speaker checked it. AI translations are not checked either.
- The wallet is a demonstration. The site does not connect to a real wallet, a blockchain or the certificate contract.
- The community, jobs and scholarships pages are design samples, and say so.
- There are no tools for administrators or instructors.
- The limit on AI requests is counted in memory by each server process, so it is only a light protection.

A copy of the site is at [v0-edu-chain-admin.vercel.app](https://v0-edu-chain-admin.vercel.app/). It may be older than this code.

## License

[MIT](LICENSE)
