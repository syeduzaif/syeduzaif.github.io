import { siteConfig } from "@/data/siteConfig";

/**
 * Privacy policy for the Voice Notes Android app (a personal project, see
 * github.com/syeduzaif/voice-notes-local). Source of truth for the wording is
 * `docs/privacy-policy.md` in that repo; keep the two in step. Google Play
 * needs this on a public URL: /voice-notes/privacy/.
 *
 * `effective` is the date this version went live. Update it when the page is
 * published on a different day, and whenever the policy changes.
 */
export interface PolicySection {
  id: string;
  heading: string;
  /** Plain paragraphs, in order. */
  paragraphs?: string[];
  /** A bulleted list, shown after the paragraphs. */
  bullets?: string[];
  /** Paragraphs shown after the bullets. */
  after?: string[];
}

export interface StoredItem {
  data: string;
  why: string;
  where: string;
}

export const voiceNotesPrivacy = {
  path: "/voice-notes/privacy/",
  title: "Voice Notes: Privacy Policy",
  description:
    "What the Voice Notes Android app stores on your phone, the one thing it downloads, and what you control. Everything runs on the device.",
  eyebrow: "Voice Notes · Privacy policy",
  heading: "Your notes stay on your phone.",
  lead: "Voice Notes records your voice, turns it into text, and writes a short summary and task list. All of that happens on your phone. This page explains what the app stores, what it sends over the internet (very little), and what you control.",
  effective: "7 December 2026",
  developer: "AL Saddat",
  contact: siteConfig.email,
  effectiveLabel: "Effective date",
  developerLabel: "Developer",
  contactLabel: "Contact",
  back: "Back to home",

  summary: {
    id: "short-version",
    heading: "The short version",
    bullets: [
      "Your recordings, transcripts, summaries and tasks stay on your phone.",
      "The app has no account, no ads, no analytics and no crash reporting.",
      "The only internet use is a one-time download of speech and language models. No note content is sent in those requests.",
      "I do not receive, see or store any of your data.",
    ],
  } satisfies PolicySection,

  stored: {
    id: "stored",
    heading: "What the app stores on your phone",
    columns: { data: "Data", why: "Why", where: "Where" },
    items: [
      {
        data: "Voice recordings",
        why: "So you can play a note back, and so a note can be transcribed after it is recorded",
        where: "The app's private storage",
      },
      {
        data: "Transcripts (including your corrections), summaries, tasks and titles",
        why: "The notes themselves, and search",
        where: "A database in the app's private storage",
      },
      {
        data: "Speech and language model files",
        why: "To transcribe and summarize on the device",
        where: "The app's private storage",
      },
      {
        data: "Timing records (how long a transcription or summary took)",
        why: "Shown on the Benchmarks screen so you can see how fast your phone is",
        where: "The same database",
      },
    ] satisfies StoredItem[],
    after: [
      "Other apps cannot read this storage. Uninstalling the app, or clearing its storage in Android settings, deletes all of it.",
      "The app does not take part in Android's automatic cloud backup or device-to-device transfer, so your notes are not copied to your Google account behind your back.",
    ],
  },

  sections: [
    {
      id: "microphone",
      heading: "Microphone",
      paragraphs: [
        "The app asks for microphone permission so it can record. It records only while you have pressed Record, and it stops when you press Stop. Recordings are saved only on your phone.",
      ],
    },
    {
      id: "internet",
      heading: "What goes over the internet",
      paragraphs: [
        "The first time you open the app, it explains the two models it needs: a speech model (Whisper) and a language model (Qwen) for summaries. Nothing downloads until you tap Download. If you skip that step, the speech model (about 74 MB) is fetched automatically the first time a note is transcribed, and the language model is fetched the first time you ask for a summary. The app asks you before it downloads the language model. These files come from huggingface.co.",
      ],
      bullets: [
        "The requests contain no recordings, transcripts, notes or personal details.",
        "Like any website, Hugging Face can see the IP address that makes the request. Their handling of that is described in the Hugging Face privacy policy.",
        "After the models are on your phone, transcribing and summarizing work with no internet connection.",
      ],
      after: ["The app makes no other network requests."],
    },
    {
      id: "backups",
      heading: "Backups you choose to make",
      paragraphs: [
        "Export creates a file that holds your notes, encrypted with a passphrase that you choose (AES-256-GCM, with the key derived from your passphrase using Argon2id). The passphrase is never stored or sent anywhere.",
      ],
      bullets: [
        "Without the passphrase, the file cannot be opened by you, by me, or by anyone else. If you forget it, it cannot be recovered.",
        "Recordings (audio) are not included in backups, only text.",
        "You decide where the file goes (Files, Drive, another phone). Once you share it, the place you choose handles the file under its own terms.",
      ],
      after: [
        "Import reads a backup file you pick and merges it into your notes.",
      ],
    },
    {
      id: "sharing",
      heading: "Sharing",
      paragraphs: [
        "I do not sell, rent or share your data. I do not have it.",
        "The app has Copy and Share buttons on a note. They are your actions: you choose which parts of the note to include (summary, tasks, transcript), and the text goes to the clipboard or to the app you pick in Android's share menu. The app itself sends nothing over the internet when you do this. Once you hand text to another app, that app's own terms apply. Anything you copy stays on the clipboard until something replaces it, and other apps may be able to read it.",
      ],
    },
    {
      id: "deleting",
      heading: "Deleting your data",
      paragraphs: [
        "To delete one note, open it and tap the trash icon, or long-press it in the list. The text and the recording are erased from your phone. To delete everything, uninstall the app, or open Android Settings, then Apps, then Voice Notes, then Storage, and choose Clear storage. This deletes recordings, notes, models and settings from the phone. Backup files you exported are separate files and stay where you saved them until you delete them.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      paragraphs: [
        "The app is not directed to children under 13 and does not knowingly collect anything from anyone.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      paragraphs: [
        "If the app changes in a way that affects your privacy, I will update this page and the effective date before that version is released.",
      ],
    },
  ] satisfies PolicySection[],

  contactSection: {
    id: "contact",
    heading: "Contact",
    lead: "Questions about this policy:",
  },
} as const;
