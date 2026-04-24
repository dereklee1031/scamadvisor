# Scam IQ Test 2.0

A narrative-driven scam awareness game that teaches through experience, not lectures.

---

## What This Is

A browser-based interactive MVP built for ScamAdviser's B2C growth program. Players choose an occupation at onboarding (Student, Professional, Retiree), then work through 6 branching scenarios drawn from that identity — with real offers mixed in to prevent players from learning to reject everything. Every decision shifts a running balance. At the end, players receive a personalized result card they can share to social, with copy that routes back to ScamAdviser.

The core belief behind the design: traditional fraud awareness content tells you what to watch out for. This game puts you inside the moment of the decision — the $6.50 toll text that's too small to bother questioning, the Hinge match who's been building trust for three weeks before mentioning crypto, the LinkedIn recruiter whose account was created three weeks ago. The learning happens when you get it wrong, not when you're told.

---

## Core Hypotheses

**H1 — Completion Rate**
Branching narrative with real financial stakes will outperform traditional quiz formats (industry benchmark: 40–50%). Players who lose $341 in Round 1 don't quit — they want to earn it back.

**H2 — Organic Sharing**
A personalized result card combining a financial outcome (+$245 / -$567) with a behavioral label ("The Overconfident One") triggers two distinct sharing motivations simultaneously: competition (did I do better than my friends?) and identity (this label is accurate). Both motivations produce shares without any external incentive.

---

## Validation Design

Assumed baseline: 1,000 users reach the game landing page.

**KPI — Business goal**

| Metric | Definition | Target |
|--------|------------|--------|
| ScamAdviser CTR | % who click the ScamAdviser link after completing | >15% |

**North Star metrics — Validate core hypotheses**

| Metric | Definition | Target | Hypothesis |
|--------|------------|--------|------------|
| Completion rate | % who finish all 6 rounds | >55% | H1: narrative-driven format outperforms passive quizzes |
| Share rate | % who click share after completing | >20% | H2: personalized result cards trigger organic sharing |

---

## Feature Overview

**Occupation-based scenario tracks**
Players choose Student, Professional, or Retiree at onboarding. Each track has 6 scenarios tailored to that identity. Students face a fake scholarship email and a textbook buyer scam. Professionals face a LinkedIn recruiter with a three-week-old account and a fake Microsoft IT alert. Retirees face a grandparent scam and a fake Fidelity investment call. Every scenario maps to the player's real-life context rather than a generic situation. All three tracks are completely distinct — the game has genuine replay value built in.

**Real offers mixed in**
Every track includes 2 legitimate offers — Amazon Student Prime, the Chase Sapphire signup bonus, a Costco membership discount. Players can't score well by rejecting everything. The game rewards accurate judgment, not overcaution, which also adds depth to the behavioral labels on the result page.

**Narrative wrapper**
Each round opens with a two-line scene-setting sentence that drops the player into a specific moment — "Tuesday, 8:47 AM. Three minutes to your next meeting. A text comes in." Each outcome is followed by a one-line consequence that moves the story forward — "The job never existed. $3,200 to fix what took 10 minutes to break." Six rounds, one continuous story — without rebuilding the game engine.

**Personalized result card**
The result page shows final net balance, a behavioral type label, an insight score out of 6, and a weakness analysis personalized to the specific scenarios the player got wrong. A Canvas API-generated card (960×540px) can be downloaded or shared. Share copy adapts to the result — players in the red see "see how bad it can get"; players in the green see "come beat my score."

Four type labels, assigned by whichever mistake category dominated the player's run:

| Type | Trigger condition |
|------|------------------|
| **The Untouchable** | Zero scam losses, balance ≥ $0. The rarest outcome. |
| **The Too-Nice One** | Trust/relationship scams dominate (Hinge, grandparent scam, LinkedIn) — you believed the connection. |
| **The FOMO Victim** | Financial pressure scams dominate (toll texts, fake grants, IRS calls) — fear of missing out on money or avoiding a penalty. |
| **The Chaos Agent** | Tech-scam dominant (fake IT alerts, remote access), mixed pattern, or no scam losses but real offers ignored. |

Labels use dominant-category logic: whichever mistake category appears most often wins. Financial and trust tie goes to financial (FOMO). Missing all real offers with zero scam losses also resolves to Chaos.

**Curiosity-driven debrief**
Players who fell for one or more scams see a "See how they did it" section on the result page — one card per scenario they got wrong, each with a one or two-sentence explanation of the specific mechanism that made it work. The framing is deliberately curiosity-driven, not educational: *"The $200 came from a stolen card and was always going to be reversed. The apology, the $50 offer — all of it was scripted to make the $150 feel like your decision."* Each card links to Scam University for the full breakdown. Players who got everything right don't see this section. The debrief serves both retention (players stay on the page longer) and upsell (warm handoff to ScamAdviser content with established context).

**Bilingual support**
Full English and Traditional Chinese support across all scenario copy, narrative text, result labels, weakness analysis, and UI strings. Language can be switched at any point on the start screen.

---

## Design Decisions

**Why start at $0 instead of $1,000**
Starting from zero makes each decision's financial impact more direct. Losing $567 hits differently than watching $1,000 drop to $433. The result page is also cleaner — a single number with a sign tells the whole story.

**Why mix in real offers**
If every scenario is a scam, players learn to say no — but that's not the goal. ScamAdviser's value proposition is accurate judgment, not paranoia. The mixed format forces players to actually think rather than building a reflex of rejection.

**Why occupation-based tracks instead of randomized scenarios**
Generic scam scenarios feel distant. A retiree receiving a LinkedIn recruiter message has far less emotional resonance than receiving a call in a voice that sounds like their grandson. Personalization increases emotional investment, which makes the educational content more memorable. Three fully distinct tracks also give the game real replay value.

**Why Canvas-generated cards instead of text sharing**
Plain text shares have almost no reach on social media. A visual card with a number, a label, and a one-line assessment gets scanned and reacted to in two seconds — either "I did better than you" or "this is accurate." The card generates in the browser with no backend.

**Why type labels use dominant-category scoring**
An earlier version used exclusive filtering, making Chaos Agent the default for any mixed mistake pattern. The current version counts mistakes per category and awards the label to whichever appeared most. "The Too-Nice One" now triggers on trust/relationship scams — you were too nice to the Hinge match, too loving to question your "grandson." "The FOMO Victim" triggers on financial pressure scams — the fear of missing out on a grant or avoiding a fine is the attack surface. Chaos absorbs everything else: tech scams, genuinely mixed patterns, and players who were so cautious they missed all the real offers too.

**Why the debrief uses curiosity framing instead of educational copy**
After falling for a scam, players don't want to be lectured — they want to understand the specific mechanics of what just happened to them. "See how they did it" outperforms "learn about this scam type" because it satisfies a different motivation: post-loss curiosity rather than self-improvement intent. The hook (*"The $200 was always going to be reversed. Here's why the setup worked."*) gets clicks that a learning CTA wouldn't. Once on ScamAdviser or Scam University, conversion to deeper content is the platform's job — the game's job is to create the right emotional state to receive it.

**Why the investment scenario is capped at $5,000**
Real-world investment fraud losses can reach six figures, but an uncapped delta in a game context creates two problems: it dominates the final score so completely that the other five rounds feel irrelevant, and a $10,000 loss on a result card reads as fictional rather than cautionary. $5,000 is still the largest single loss in the game and still crosses the threshold of "this number is real and it hurts," while keeping the result card in a range that feels plausible and comparative.

---

## Technical Architecture

```
src/
├── components/
│   ├── StartScreen.jsx      # Onboarding: name input + occupation picker
│   ├── GameScreen.jsx       # Scenario card + choices + confirm button
│   ├── OutcomeScreen.jsx    # Outcome reveal + consequence line
│   ├── ResultScreen.jsx     # Final result page + share functionality
│   ├── ResultCard.jsx       # Exportable result card component
│   ├── ProgressBar.jsx      # Running balance + round progress
│   ├── LanguageToggle.jsx   # EN / Traditional Chinese toggle
│   └── Icon.jsx             # Lucide icon map
├── data/
│   └── content.js           # All scenarios, type labels, weakness analysis, bilingual strings
├── hooks/
│   └── useGame.js           # Game state machine (start → play → outcome → result)
└── utils/
    ├── generateCard.js      # Canvas API card generator (960×540px)
    └── sound.js             # Web Audio API sound effects + haptic feedback
```

**Stack**
- React 19 + Vite — component architecture and fast builds
- Lucide React — lightweight tree-shakeable SVG icons
- Canvas API — client-side result card generation, no backend required
- Web Share API — native sharing with clipboard fallback
- Web Audio API — interaction sound feedback
- No external CSS framework, no backend, no database

---

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

Open `http://localhost:5173` (dev) or `http://localhost:4173` (preview).

**Deployment:** Run `npm run build`, then drag the `dist/` folder into Vercel or Netlify. No backend configuration required.

---

## If This Were a Real Product

If H1 and H2 validate, the next iteration adds a backend to store anonymous result data — which scenarios cause the most drop-off, which occupation track has the lowest insight scores, which type label gets shared the most. That data directly informs the priority order of ScamAdviser's content roadmap. A leaderboard mechanic and weekly new scenario releases could extend a one-time experience into a returning product.

The Scam University routing infrastructure is already in place. The current debrief section links to ScamAdviser as a placeholder; swapping in specific lesson URLs per scenario requires no code changes — only updating the `url` field in `REVIVE_HOOKS` inside `content.js`. The curiosity-framed copy per scenario is already written for all 15 scam scenarios across three tracks in both languages.
