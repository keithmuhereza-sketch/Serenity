<div align="center">

<img src="icon.svg" alt="Serenity logo" width="110" />

# 🌸 Serenity — Your Safe Space

**A calming, private, offline-first mental wellness PWA.**
*An empathetic AI companion named Sage, soothing world music, gentle plans — all on your device, always.*

[![Platform](https://img.shields.io/badge/platform-any%20browser-7C3AED?style=for-the-badge)](#-run-it-locally)
[![No backend](https://img.shields.io/badge/backend-none%20—%20100%25%20on--device-8B5CF6?style=for-the-badge)](#-privacy-by-design)
[![Stack](https://img.shields.io/badge/built%20with-vanilla%20HTML%20·%20CSS%20·%20JS-A78BFA?style=for-the-badge)](#-tech-stack)
[![Offline](https://img.shields.io/badge/works%20offline-yes%20📶-C4B5FD?style=for-the-badge)](#-run-it-locally)
[![License](https://img.shields.io/badge/license-MIT-E9D5FF?style=for-the-badge)](#-license)

</div>

---

## ✨ What is Serenity?

Serenity is a safe space for people facing depression and everyday heavy moments — designed as a
mobile-first app in soft purple and white. Everything runs **entirely on your device**: no accounts,
no servers, no tracking. Your journal is encrypted, your chats never leave your phone, and Sage
never sleeps.

```
 ┌──────────────────────────────┐        ┌──────────────────────────────┐
 │  💬 Talk — Sage, your koala  │        │  🌍 Music — soothing world   │
 │  understands what you type,  │        │  afro pop · drill · reggae · │
 │  remembers the conversation  │        │  r&b · classical · more      │
 ├──────────────────────────────┤        ├──────────────────────────────┤
 │  🧘 Wellness — breathing,    │        │  📖 Journal — free           │
 │  exercise plans, walking     │        │  expression, PIN-encrypted   │
 ├──────────────────────────────┤        ├──────────────────────────────┤
 │  ⏰ Reminders — sleep, meals,│        │  🧩 Widgets — moods, water,  │
 │  stretches — real push notifs│        │  streaks on your home        │
 ├──────────────────────────────┤        ├──────────────────────────────┤
 │  🔐 Security — app PIN +     │        │  🌐 Multi-language reviews,  │
 │  encrypted private notes     │        │  onboarding & review centre  │
 └──────────────────────────────┘        └──────────────────────────────┘
```

## 🐨 Sage — the companion

Sage is a wise, lifelike koala (fully animated SVG — blinking, breathing, gaze-tracking, ear
twitches, squash-and-stretch jumps) who pops in while you chat. Sage **doesn't recite canned
replies** — an on-device language engine:

- 🧠 **Parses what you actually wrote** — emotion + intensity + negation
  (*"I'm not sad, just exhausted"* → responds to the tiredness, not the word "sad")
- 💬 **Answers real questions** — math, time/date, *"what is anxiety?"*, identity, capabilities
- 🪞 **Mirrors your own words back** and helps you untangle dilemmas
  (*"should I text him back?"* → works your actual question, never decides for you)
- 🧵 **Remembers the thread** — notices mood lifts, spots when you're circling the same pain,
  never repeats a question
- 🤝 **Follows through** — offer a breathing exercise / journal / reminder; say *"yes"* and it happens
- 🚨 **Safety first** — crisis phrases instantly route to real international helplines
- 🎙️ **Voice mode** — talk instead of type; Sage listens and speaks back

## 🎵 The Music Stage

Pick a favourite artist from a global, multi-genre library (Afro pop, UK drill, reggae, soul,
classical, ambient, afrobeats, jazz, and beyond) and they take the spotlight on a little animated
stage — plus a **generated serene theme** composed live with the Web Audio API.

## 🏗️ Tech Stack

| Layer | Choice |
|---|---|
| Structure | Hand-built `index.html` (mobile app shell) |
| Style | Pure CSS — purple/white design system, gradients, keyframes |
| Logic | Vanilla JavaScript (~2.2k lines) — no frameworks, no build step |
| AI | On-device NLU engine (lexicon + negation analysis + memory + compositional reply builder) |
| Animation | rAF life-engine driving a 40-part SVG koala rig |
| Audio | Web Audio API — procedural soothing theme + genre player |
| Offline | Service Worker + Web App Manifest → installable PWA |
| Privacy | localStorage, PIN gate, XOR-encrypted journal entries |

## 📂 Project Layout

```
serenity/
├── index.html            # App shell, splash, all screens + koala SVG rig
├── css/styles.css        # Purple/white design system & animations
├── js/app.js             # Engine: state, Sage NLU, music, journal, widgets…
├── sw.js                 # Service worker (offline cache)
├── manifest.webmanifest  # PWA install metadata
└── icon.svg              # The Serenity mark
```

## 🔒 Privacy by Design

- **Zero network calls** for user data — everything lives in `localStorage` on the device.
- **PIN lock** on app open; **journal entries are encrypted at rest**.
- No accounts, no analytics, no ads. The crisis pathway is deliberately regex-hard:
  it can never be "talked around".

## 🚀 Run It Locally

No npm, no build — just open it:

```bash
# option A: open the file directly
open serenity/index.html          # macOS
start serenity\index.html         # Windows

# option B: serve it (needed for service worker / push notifications)
npx serve serenity                # or: python -m http.server -d serenity 8080
```

Then use the browser menu → *Install app* to run Serenity as a standalone PWA.

## 🗺️ Roadmap

- [ ] Expansion packs for the Sage lexicon (more emotions, more languages)
- [ ] Streak-aware daily plans that adapt to logged mood data
- [ ] Soundscapes mixer (rain + baobab night + humming)
- [ ] Community-reviewed translations for the multi-language layer

## 🙏 A Note

Serenity is a comfort tool, not a medical device. It will always tell you when something needs a
human professional — and it means it.

## 📄 License

Released under the **MIT License** — do with it kindly, as it was made for you.

<div align="center">

*Made with patience, purple, and one very good koala.* 🐨💜

</div>
