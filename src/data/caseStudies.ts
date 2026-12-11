import type {
  ContentGap,
  Decision,
  FlowStep,
  Media,
  MediaTone,
  Metric,
  Platform,
  ProjectOption,
  Responsibility,
} from "@/lib/types";

/**
 * Full case-study model. Card/preview fields drive the homepage FeaturedWork
 * section and the /work index; the long-form body fields drive /work/[slug].
 *
 * Every long-form field is optional and the case-study page renders only what
 * exists — with one exception: `gaps` renders as visible, labelled
 * "content needed" markers so a missing section is never hidden silently.
 *
 * Factual guardrails encoded here (do not loosen without evidence):
 * - "10,000+ cumulative downloads" is a TEAM/product outcome, never phrased as
 *   growth the author personally caused.
 * - Performance numbers (3.2s → 1.76s, ~28% bundle) appear only on SimpliEd,
 *   where they are supported.
 */
export interface CaseStudy {
  slug: "simplied" | "budget-buddy" | "voice-notes";

  // ---- card / preview ----
  category: string;
  title: string;
  summary: string;
  cover: Media;
  /**
   * Optional three-app poster (Student / Teacher / attendance). When present it
   * replaces the single cover in the case-study header and homepage visual.
   */
  posterApps?: { src: string; alt: string; label: string }[];
  /** Heading and disclosure under the poster. Falls back to the shared copy in workCopy. */
  posterCopy?: { label: string; note: string };
  keyMetric: Metric;
  /** Visual identity — per-project accent colour (see lib/accents.ts). */
  accent: MediaTone;
  /** Editorial index tag, e.g. "01" + "Production system". */
  experiment: { n: string; kind: string };
  /**
   * The project told as a three-beat inquiry: what was observed, the product
   * question it raised, and the response. Drives the card reveal interaction.
   */
  inquiry: { observation: string; question: string; response: string };

  // ---- meta ----
  links?: {
    github?: string;
    playStore?: string;
    appStore?: string;
    youtube?: string;
    /** A published first-party write-up (e.g. architecture article). */
    article?: { url: string; label: string };
  };
  confidential?: boolean;
  /** Short lifecycle label — e.g. "Production" / "In active development" / "Concept". */
  status?: string;
  role?: string;
  timeframe?: string;
  stack?: string[];
  platforms?: Platform[];

  // ---- full body (rendered in this order) ----
  overview?: string; // 1. Product overview
  problem?: string; // 2. User or business problem
  context?: string; // 3. Context
  responsibility?: Responsibility; // 4-6. What I owned / contributed to / team outcome
  team?: string; // 5. Team context (prose alongside the matrix)
  constraints?: string[]; // 6. Constraints
  questions?: string[]; // 7. Important product questions
  options?: ProjectOption[]; // 8. Options / approaches considered (with verdicts)
  decisions?: Decision[]; // 9. Decisions & trade-offs
  technical?: string[]; // 10. Technical approach
  architecture?: { title?: string; steps: FlowStep[]; note?: string }; // 11. Visual walkthrough
  metrics?: Metric[]; // results, as scannable metrics
  results?: string[]; // 12. Results
  learnings?: string[]; // 13. What I learned
  improvements?: string[]; // 14. What I would improve
  nextSteps?: string[]; // 15. Next steps
  accessibility?: string[]; // extra: accessibility considerations (Stupid Alarm)
  gallery?: Media[]; // reserved for sanitised screenshots
  /** Visible, labelled "content needed" markers for sections still missing evidence. */
  gaps?: ContentGap[];
}

export const caseStudies: Record<CaseStudy["slug"], CaseStudy> = {
  simplied: {
    slug: "simplied",
    category: "Production education platform",
    title:
      "Building and improving a learning platform with 10,000+ cumulative downloads",
    summary:
      "Owning mobile features and releases across a production education platform — two live Student and Parent apps and an offline-first Teacher app with an encrypted local database and durable sync. Production work under confidentiality.",
    cover: {
      kind: "image",
      src: "/images/projects/simplied/student-home.jpg",
      alt: "SimpliEd Student app home screen",
    },
    posterApps: [
      {
        src: "/images/projects/simplied/student-home.jpg",
        alt: "SimpliEd Student app home with modules for circulars, news, events, attendance, timetable and gradebook",
        label: "Student app",
      },
      {
        src: "/images/projects/simplied/teacher-dashboard.jpg",
        alt: "SimpliEd Teacher app dashboard showing today's classes, quick actions, pending grading and the day's schedule",
        label: "Teacher app",
      },
      {
        src: "/images/projects/simplied/attendance-scan.png",
        alt: "SimpliEd attendance flow scanning a student QR code and marking the student present",
        label: "Attendance / QR",
      },
    ],
    keyMetric: { value: "~45% faster", label: "Initial load: 3.2s → 1.76s" },
    accent: "blue",
    experiment: { n: "01", kind: "Production system" },
    inquiry: {
      observation: "Teachers lose work when classroom connectivity fails.",
      question:
        "Can the app stay reliable without depending on a live API at all times?",
      response:
        "An encrypted local database as the source of truth, with durable queued synchronisation.",
    },
    confidential: true,
    links: {
      article: {
        url: "https://www.linkedin.com/pulse/how-i-structured-offline-first-flutter-application-syed-uzaif-ojbff/",
        label: "How I Structured an Offline-First Flutter Application",
      },
    },
    status: "Production · live on Android & iOS",
    role:
      "Software Engineer since Oct 2026 (Flutter Developer before; promoted from intern within 3 months)",
    timeframe: "Sep 2024 — Present",
    platforms: ["Android", "iOS"],
    stack: [
      "Flutter",
      "Dart",
      "Riverpod 3.x",
      "Drift (SQLite)",
      "Firebase",
      "REST",
    ],

    overview:
      "SimpliEd is a production education platform (LMS) used by students, parents, and schools. It spans two live consumer apps (Student and Parent) and a newer offline-first Teacher app. I joined as an intern and grew into a full-time Flutter Developer, working inside an existing product and team rather than on a greenfield build.",

    problem:
      "Schools depend on the platform during the working day, often on patchy classroom or commute connectivity. Teachers can't lose attendance or grades because a signal dropped, and every change to the consumer apps ships to real users — so the work is as much about not breaking a live system as it is about adding to it.",

    context:
      "The consumer apps were already in the stores with a real user base when I joined. The Teacher app was the newer surface, where offline reliability mattered most. My work happened continuously against production: incremental features, performance and stability fixes, and coordinated store releases — never a rewrite.",

    responsibility: {
      owned: [
        "Flutter feature implementation across Student, Parent, and Teacher apps",
        "Offline-first mobile architecture on the Teacher app",
        "Encrypted local database as the single source of truth (Drift + sqlite3mc)",
        "Durable outbox / retry system for writes made offline",
        "Startup-performance investigation and the initial-load restructure",
        "App bundle-size reduction",
        "Store-release execution (TestFlight, Play Internal Testing)",
      ],
      contributed: [
        "Requirement clarification on incomplete tickets",
        "REST API coordination with the backend team",
        "QA coordination and internal testing rounds",
        "User-flow improvements for the consumer apps",
        "Investigating and reproducing production issues",
      ],
      teamOutcome: [
        "10,000+ cumulative downloads across the Play Store and App Store (whole platform, whole team)",
        "A sustained 99%+ crash-free session rate",
        "Ongoing Android and iOS release cadence",
      ],
    },
    team:
      "I work within a product team alongside backend engineers, QA, and design. Downloads and overall usage are platform-level outcomes the whole team contributes to — my direct ownership is the mobile layer: features, offline behaviour, performance, and release execution.",

    constraints: [
      "Every change ships into a live app with real users — regressions are expensive.",
      "Classroom and commute connectivity is unreliable, so the Teacher app must work fully offline.",
      "It's production education software: student data, internal URLs, and private metrics are confidential and sanitised before anything is shown publicly.",
      "Schema had to evolve on-device without data loss as features grew.",
    ],

    questions: [
      "What must keep working when the network doesn't — and what can wait for reconnect?",
      "Where should the source of truth live so a dropped connection never loses a teacher's work?",
      "Which part of a slow cold start is actually worth optimising first?",
      "How do we evolve the on-device schema repeatedly without risking existing data?",
    ],

    options: [
      {
        approach: "API-only, online-required",
        verdict: "rejected",
        note: "Simplest to build, but unusable when connectivity drops mid-class.",
      },
      {
        approach: "Cache-on-read only",
        verdict: "rejected",
        note: "Helps reads, but writes made offline are still lost — unacceptable for attendance and grading.",
      },
      {
        approach: "Local database as source of truth + durable outbox",
        verdict: "chosen",
        note: "More upfront work, but reliable under weak connectivity.",
      },
    ],

    decisions: [
      {
        decision:
          "Make the encrypted local database the single source of truth on the Teacher app, not a cache in front of the API.",
        why: "Teachers cannot depend on constant connectivity during the working day.",
        rejected: "API-only persistence.",
        tradeoff:
          "More upfront architecture and sync logic, in exchange for the UI staying fully usable offline.",
        outcome:
          "Work stays available and queued during weak connectivity — a dropped connection delays sync, it doesn't lose data.",
      },
      {
        decision:
          "Queue offline writes in a durable outbox and replay them in order on reconnect, with retry and reconciliation.",
        why: "A write made offline has to survive app restarts and land exactly once.",
        rejected: "Fire-and-forget network writes.",
        tradeoff:
          "Extra complexity handling ordering, conflicts, and idempotency.",
        outcome: "No silent data loss across 28+ schema migrations.",
      },
      {
        decision:
          "Profile the real cold start with DevTools before optimising, rather than guessing.",
        why: "Startup cost is rarely where you assume it is.",
        rejected: "Speculative micro-optimisation.",
        tradeoff:
          "A slower start to the fix, but changes targeted the actual bottleneck.",
        outcome: "Initial load cut ~45% — 3.2s → 1.76s.",
      },
    ],

    technical: [
      "Offline-first data layer: an encrypted SQLite database (Drift + sqlite3mc) as the single source of truth for the Teacher app.",
      "Durable outbox that queues writes made offline and replays them in order on reconnect, with retry and reconciliation against the REST API.",
      "Reactive UI with Riverpod 3.x reading from the local database, so screens update the moment local state changes — online or off.",
      "Platform layer behind clean service abstractions: FCM push with deep-link routing, secure auth with encrypted token storage, and Crashlytics / Analytics / Remote Config.",
      "28+ on-device schema migrations shipped with zero data-loss incidents by treating the local database as authoritative.",
      "Startup restructure informed by Flutter DevTools profiling; separate work reduced the app bundle size.",
    ],

    architecture: {
      title: "Offline-first write path (Teacher app)",
      steps: [
        { label: "User action", detail: "e.g. marks attendance, enters a grade" },
        {
          label: "Encrypted local DB",
          detail: "Drift + sqlite3mc — the source of truth; UI updates instantly",
        },
        { label: "Outbox queue", detail: "durable, ordered record of pending writes" },
        {
          label: "Background sync",
          detail: "replays the queue when connectivity returns",
        },
        { label: "REST API", detail: "server accepts the reconciled writes" },
        {
          label: "Retry & reconcile",
          detail: "failed writes retry; server state merges back down",
        },
      ],
      note: "Because the local database is authoritative, the screen never blocks on the network — a dropped connection delays sync, it doesn't lose work.",
    },

    metrics: [
      { value: "3.2s → 1.76s", label: "Initial load (~45% faster)" },
      { value: "~28%", label: "App bundle-size reduction" },
      { value: "99%+", label: "Crash-free session rate" },
      { value: "28+", label: "Schema migrations, zero data loss" },
    ],
    results: [
      "Cut initial load time ~45% (3.2s → 1.76s) and reduced app bundle size ~28%.",
      "Sustained a 99%+ crash-free session rate on the surfaces I work on.",
      "Shipped 28+ on-device schema migrations with zero data-loss incidents.",
      "Team/product outcome: the platform has 10,000+ cumulative downloads across the Play Store and App Store.",
    ],

    learnings: [
      "On a live app, migrations and releases are the risky part — treating the local database as the source of truth is what made 28+ migrations safe.",
      "Profiling before optimising matters: the real startup cost wasn't where I'd have guessed.",
      "Clean service abstractions kept the platform layer testable and swappable as requirements changed.",
    ],

    improvements: [
      "Deeper automated test coverage around the sync/outbox edge cases.",
      "More explicit conflict-resolution UX for the rare case where server and device disagree.",
    ],

    nextSteps: [
      "Extend the offline-first patterns to more modules.",
      "Strengthen automated release checks so the store cadence stays safe as the team grows.",
    ],

  },

  "budget-buddy": {
    slug: "budget-buddy",
    category: "Independent product",
    title: "Designing an easier way to understand and maintain everyday spending",
    summary:
      "An independent budgeting product designed to reduce the friction of recording expenses, understanding spending patterns, and maintaining financial habits — with an AI advisor as a supporting feature, not the point.",
    // TODO(asset): replace with a real, sanitised app screenshot at
    // public/images/projects/budget-buddy-cover.png → { kind:"image", src, alt }.
    cover: {
      kind: "placeholder",
      label: "Budget Buddy",
      tone: "green",
      feature: "Expense entry · category budgets · monthly view",
    },
    keyMetric: { value: "Offline-first", label: "Local capture, syncs when online" },
    accent: "green",
    experiment: { n: "02", kind: "Habit design" },
    inquiry: {
      observation:
        "Recording an expense is easy. Keeping at it is the part everyone quits.",
      question:
        "How small can a single entry get before the habit stops feeling like admin?",
      response:
        "Local-first capture with category and monthly totals that update instantly — sync can wait.",
    },
    links: { github: "https://github.com/syeduzaif/Budget-buddy" },
    status: "In active development · not yet published",
    role: "Independent — product, design & engineering",
    platforms: ["Android"],
    stack: ["Flutter", "Firebase", "Gemini AI", "Clean Architecture", "GitHub Actions"],

    overview:
      "Budget Buddy is an independent budgeting product I'm designing and building end to end. The intended user is an ordinary person who wants to keep a handle on everyday spending without turning it into a chore — not an accountant, and not someone who enjoys spreadsheets.",

    problem:
      "Budgeting apps rarely fail at recording an expense — they fail at getting people to keep doing it. Manual entry is tedious, categories feel like admin, and the numbers rarely turn into anything a person actually acts on. The friction, not the feature list, is the real problem.",

    context:
      "This is a solo product built to practise product thinking end to end: deciding what the app is for, designing the flows, building it, and running a real delivery pipeline — not just writing screens.",

    responsibility: {
      owned: [
        "Product direction and scope",
        "Interaction and visual design",
        "Full Flutter implementation on Clean Architecture (repository pattern + DI)",
        "Authentication and data layer",
        "The AI advisor integration, kept behind a service abstraction",
        "The CI/CD pipeline and versioned APK distribution",
      ],
      contributed: [],
      teamOutcome: [],
    },
    team:
      "Built solo, so there's no team outcome to separate out — everything here is individual work. That's stated plainly rather than dressed up as more.",

    constraints: [
      "Solo project built around other commitments, so scope has to stay honest.",
      "No real users yet — every claim about behaviour is a hypothesis, not a result.",
      "The AI advisor must stay a supporting feature; it can't become a dependency the core budgeting relies on.",
    ],

    questions: [
      "What's the smallest amount of effort a person can spend to record an expense and still get value back?",
      "Do categories and monthly budgets reduce friction, or quietly add admin?",
      "What can an AI advisor say that's genuinely useful — versus restating numbers the user can already see?",
      "Where should data live so capture is instant but nothing is lost?",
    ],

    options: [
      {
        approach: "Cloud-only capture",
        verdict: "rejected",
        note: "Entry stalls whenever the network does — the wrong default for a habit product.",
      },
      {
        approach: "Local-first capture that syncs when online",
        verdict: "chosen",
        note: "Instant entry, resilient to bad connectivity.",
      },
      {
        approach: "AI as the headline feature",
        verdict: "rejected",
        note: "Kept as a supporting advisor instead — the product still works if the AI is removed.",
      },
    ],

    decisions: [
      {
        decision: "Lead with reducing entry friction, not with the AI advisor.",
        why: "The product's value can't hinge on a model call.",
        rejected: "AI-first positioning.",
        tradeoff: "Less flashy, but the core budgeting stands on its own.",
        outcome: "Budgeting works fully with the advisor switched off.",
      },
      {
        decision: "Keep the AI advisor behind a clean service abstraction.",
        why: "The advisor should evolve — or be swapped out — without touching core logic.",
        rejected: "Calling the model directly from feature code.",
        tradeoff: "A little extra indirection.",
        outcome: "The AI stays a feature, not the foundation.",
      },
      {
        decision: "Structure the app on Clean Architecture from the start.",
        why: "Features should stay isolated and testable as the app grows.",
        rejected: "Shortcut architecture for a solo app.",
        tradeoff: "More upfront ceremony.",
        outcome: "Repository pattern + DI keep modules independent.",
      },
    ],

    technical: [
      "Clean Architecture: repository pattern + dependency injection so features stay isolated and testable.",
      "Authentication and cloud data via Firebase (Auth + Firestore) for cross-device continuity.",
      "Offline-first capture: expenses save locally first and synchronise when a connection is available.",
      "Category and monthly-budget model that updates totals as transactions land.",
      "AI advisor integrated behind a service abstraction, so the AI layer can change without touching budgeting logic.",
      "GitHub Actions CI/CD that builds a versioned APK for distribution on each release.",
    ],

    architecture: {
      title: "Two flows: expense capture and delivery pipeline",
      steps: [
        { label: "User records expense", detail: "amount, note, category" },
        { label: "Saved locally", detail: "instant — no network required" },
        { label: "Totals update", detail: "category + monthly budget recalculated" },
        { label: "Sync when online", detail: "Firestore reconciles the data" },
        {
          label: "Summaries / insights",
          detail: "advisor turns numbers into plain-language guidance",
        },
      ],
      note: "Delivery pipeline: Flutter repo → GitHub Actions build → versioned APK → release metadata update → website repo update → Vercel deployment.",
    },

    results: [
      "A working, full-stack app with offline-first capture, an AI advisor, and an automated build/distribution pipeline.",
      "Not yet published — this is active development, so there are no adoption or behaviour results to report.",
    ],

    learnings: [
      "Keeping the AI behind an abstraction stopped it leaking into core logic — the advisor is a feature, not the foundation.",
      "For a habit product, the hard design work is friction, not features.",
    ],

    improvements: [
      "Faster expense capture (fewer taps, smart defaults) before adding more analysis.",
      "Validate the core hypothesis with real users before building richer insights.",
    ],

    nextSteps: [
      "Ship a first public release.",
      "Then test whether lower-friction entry actually improves consistency — the current hypothesis is that it will, but it needs user testing.",
    ],

    gaps: [
      {
        section: "Options considered",
        note: "Confirm the actual data stack. Portfolio + résumé describe Firebase/Firestore + Gemini + CI/CD; the public repo README currently describes GetX + Hive (local-only). Align the copy to whichever is current.",
      },
      {
        section: "Visual walkthrough",
        note: "Real screenshots of expense entry, category budgets, and the monthly view → public/images/projects/budget-buddy/ then set `cover` and `gallery` to real images.",
      },
    ],
  },

  "voice-notes": {
    slug: "voice-notes",
    category: "Independent product · privacy-first mobile",
    title: "A voice-notes app that never sends a recording anywhere",
    summary:
      "Record a thought and get the text, a short summary and a task list, all made on the phone. No account, no server, no analytics. Built and tested solo in Flutter, with every speed and size figure measured on one phone.",
    cover: {
      kind: "image",
      src: "/images/projects/voice-notes/note-detail.png",
      alt: "Voice Notes Local note screen with a summary, tick-off tasks and the recording",
    },
    posterApps: [
      {
        src: "/images/projects/voice-notes/notes-list.png",
        alt: "Notes list with search, a transcribing note and a failed one",
        label: "Notes",
      },
      {
        src: "/images/projects/voice-notes/note-detail.png",
        alt: "A note with its summary, tick-off tasks and recording",
        label: "A note",
      },
      {
        src: "/images/projects/voice-notes/model-choice.png",
        alt: "First run: choose the summary model and see its download size",
        label: "Model choice",
      },
    ],
    posterCopy: {
      label: "One app · three screens",
      note: "Screens are rendered by the app's own tests with sample data. They are not photos of a phone.",
    },
    keyMetric: { value: "186 → 65 MB", label: "Release APK, same features" },
    accent: "orange",
    experiment: { n: "03", kind: "Privacy-first product" },
    inquiry: {
      observation:
        "People record notes about money, health and work, and most apps upload the audio to transcribe it.",
      question: "Can a phone alone record, transcribe and summarise well enough?",
      response:
        "Whisper and a small Qwen model run on the device. The only network call is a one-time model download that the user starts.",
    },
    links: { github: "https://github.com/syeduzaif/voice-notes" },
    status: "Closed testing on Google Play · not public yet",
    role: "Independent — product, design & engineering",
    platforms: ["Android"],
    stack: ["Flutter", "Riverpod", "Drift (SQLite)", "whisper.cpp", "llama.cpp"],

    overview:
      "Voice Notes Local turns a recording into a transcript, a short summary and a task list without leaving the phone. There is no account, no ads, no analytics and no crash reporting. It is Android first and English only, because that is what my measurements support.",

    problem:
      "People record voice notes about things they would not type into a cloud form: appointments, money, health, work. The common apps send the audio to a server. I wanted to find out whether a phone could do the whole job on its own: record, transcribe, summarise, pull out tasks, search and back up.",

    context:
      "A solo project on one test phone (motorola edge 2024, Android 14). Every speed number here is one run on that phone, mostly on a debug build, so read them as indications and not benchmarks.",

    responsibility: {
      owned: [
        "Product scope, the privacy rules and the decision log",
        "Flutter app, database design and migrations",
        "On-device speech and summary pipeline, model downloads",
        "Encrypted backup, test suite and CI",
        "Design system, screens and accessibility pass",
      ],
      contributed: [],
      teamOutcome: [],
    },
    team: "Solo work. I used AI assistants for parts of the build and checked their output against tests and the phone.",

    constraints: [
      "Privacy is a hard line: no account, no analytics, no cloud backup.",
      "The only allowed network call is the model download, and the user starts it.",
      "One developer and one test phone, so claims are limited to what that phone shows.",
      "A store build of a sensible size, and models the user can choose between.",
    ],

    questions: [
      "How small a model still gives faithful summaries and usable tasks?",
      "What does the user pay on first run, and do they see it before paying?",
      "Does a delete really delete, including after a backup restore?",
      "Is the privacy promise still true at the operating-system level?",
    ],

    options: [
      {
        approach: "Cloud transcription and summary",
        verdict: "rejected",
        note: "Faster and more accurate, but it breaks the one rule the app exists for.",
      },
      {
        approach: "Small 0.5B summary model only",
        verdict: "rejected",
        note: "Took 3.2–4.7 s but ignored the output format and produced junk tasks.",
      },
      {
        approach: "Two summary models: 1.5B default, 0.5B as 'Quick'",
        verdict: "chosen",
        note: "The 1.5B took about 9 s and was far more faithful. The user sees both download sizes first.",
      },
      {
        approach: "A 'compact' CPU runtime profile",
        verdict: "rejected",
        note: "Saved about 10 MB more but doubled generation time.",
      },
    ],

    decisions: [
      {
        decision: "Run speech and summaries on the device.",
        why: "Audio and text never leave the phone, and the app works offline once the models are there.",
        rejected: "A cloud API.",
        tradeoff:
          "A first-run download of about 78 MB for speech and 469 MB or 1.04 GB for summaries, and results below a large cloud model.",
        outcome:
          "The download is optional to start and shows its size. Battery use is not measured yet.",
      },
      {
        decision:
          "Ship only the CPU runtime and arm64 libraries, and show the size before downloading.",
        why: "The summary library bundled runtimes the app never uses, and 32-bit copies of ffmpeg.",
        rejected: "Keeping the default bundle.",
        tradeoff: "Old 32-bit phones are not supported.",
        outcome: "Release APK went from 186 MB to 65 MB.",
      },
      {
        decision:
          "Delete for real, and leave an empty tombstone row instead of removing the note.",
        why: "Without a tombstone, restoring a backup from another phone would bring a deleted note back.",
        rejected: "Removing the row.",
        tradeoff: "A hidden row stays in the database, with no content in it.",
        outcome:
          "The delete travels across backups, and a transcription that finishes late cannot bring the text back.",
      },
      {
        decision:
          "Encrypt backups with a passphrase (AES-256-GCM, key from Argon2id) and no cloud copy.",
        why: "A backup file should be as private as the notes.",
        rejected: "A cloud backup.",
        tradeoff:
          "A forgotten passphrase cannot be recovered, and key derivation in pure Dart is slower than native.",
        outcome:
          "Export took 814 ms on the phone, and importing the same file twice changes nothing.",
      },
      {
        decision: "Remove Urdu from the language list.",
        why: "The speech model I could run returned mostly English for Urdu.",
        rejected: "Advertising Urdu as supported, then as experimental.",
        tradeoff: "Fewer promises, and a feature some users wanted.",
        outcome: "The app claims only what the measurements support.",
      },
    ],

    technical: [
      "Riverpod providers per feature, with the data rules in the repository and not in screens.",
      "Drift over SQLite, schema v4, with a full-text search index kept in step by triggers.",
      "Each migration has a test that opens an old-version database full of notes and checks nothing was lost.",
      "My own model downloader: stream to a .part file, check the exact size, then rename, so a half-downloaded file can never be loaded.",
      "Guards live in the SQL write: no empty transcript, a 50,000-character limit, and a late result never overwrites an edit.",
    ],

    architecture: {
      title: "From a recording to a note, all on the device",
      steps: [
        { label: "Record", detail: "16 kHz mono WAV" },
        { label: "Transcribe", detail: "Whisper, on the device" },
        { label: "Summarise", detail: "Qwen2.5 through llama.cpp" },
        { label: "Store", detail: "SQLite with full-text search" },
        { label: "Back up", detail: "Encrypted file, user-saved" },
      ],
      note: "The only network call is the one-time model download, started by the user.",
    },

    metrics: [
      { value: "65 MB", label: "Release APK, down from 186 MB" },
      { value: "0.25–0.37", label: "Real-time factor, Whisper tiny (one phone)" },
      { value: "534", label: "Automated tests, all passing" },
    ],

    results: [
      "A working app in closed testing on Google Play, with no data leaving the phone by design.",
      "A release APK of 65 MB, down from 186 MB, after removing unused runtimes and 32-bit libraries.",
      "A decision log, a test plan and QA notes that record why each choice was made.",
      "No claim about wide use: it is not public yet and has no real-world users to learn from.",
    ],

    learnings: [
      "Reading the app against its own privacy promise found a real gap: Android would have backed the notes up to the user's Google account. I turned that backup off and updated the policy.",
      "The same review found that notes could be created but never deleted. I found it by checking the promise, not from a user report.",
      "A prompt example leaked its content into real summaries until I replaced it with an unrelated one and a 'use only what was said' rule.",
      "When the simulator would not link, rendering real screens from widget tests found six defects I would have missed.",
    ],

    improvements: [
      "Measure battery use, which I have not done.",
      "Run speed tests on a release build and on a second phone.",
      "Merge notes per field, so two edits on two phones are not reduced to the newer one.",
    ],

    nextSteps: [
      "Finish the closed test with at least 12 testers for 14 days, then apply for public release.",
      "Check the iPhone build on a real device. It has not been verified.",
    ],
  },
};

/** Display order for featured work on the homepage. */
export const featuredSlugs = [
  "simplied",
  "budget-buddy",
  "voice-notes",
] as const;

export const featuredCaseStudies: CaseStudy[] = featuredSlugs.map(
  (slug) => caseStudies[slug],
);

// Compile-time guard: if a new case-study slug is added to the union/record but
// not to featuredSlugs, this fails to typecheck — otherwise the new route would
// silently 404 (dynamicParams=false) and be missing from /work.
type _FeaturedComplete = [
  Exclude<CaseStudy["slug"], (typeof featuredSlugs)[number]>,
] extends [never]
  ? true
  : false;
const _assertFeaturedComplete: _FeaturedComplete = true;
void _assertFeaturedComplete;
