# 🏴‍☠️ WANTED: BHAVESH SWARNKAR — The Digital Birthday Book

> *"No matter how much we fight... you're still stuck with us."*  
> **A One Piece-inspired interactive digital character databook, scrapbook, and tribute for the most dramatic brother on the Grand Line.**

---

## 🎂 The Lore (About The Project)

Every pirate captain deserves a bounty, but only the greatest brother gets an entire interactive character log disguised as a One Piece wanted-poster book.

This repository contains a **one-page, frontend-only, zero-dependency interactive birthday book** engineered specifically for **Bhavesh Swarnkar**'s birthday (August 28). Built with realistic 3D page-turn physics, manga panel layouts, RPG-style status screens, and an emotional progression that moves from playful roast to heartfelt sibling gratitude.

---

## 📖 The 6-Page Story Arc

The experience is structured with an intentional emotional trajectory:

```
[PAGE 1: THE HERO]  ➔  [PAGE 2: STATUS DATA]  ➔  [PAGE 3: CAPTAIN'S LOG]
(The Wanted Poster)     (Science Proves Chaos)   (The Sibling Roasts)
         │
         ▼
[PAGE 4: THE CREW]  ➔  [PAGE 5: WORDS OF WISDOM]  ➔  [PAGE 6: FINAL TRIBUTE]
(All Siblings Unit)     (Grandparents' Blessings)    ("Love you, idiot. ❤️")
```

### ⚓ Page 1 — Hero / Character Profile
- **Visual**: Custom anime-style wanted poster portrait of Bhavesh on the deck of the Straw Hat ship.
- **HUD Badges**: `STATUS: LEGENDARY BROTHER`, `THREAT LVL: EXTREME`, `BOUNTY: ฿ ∞`.
- **Atmosphere**: Setting sail on the Grand Line with authentic parchment textures and nautical seals.

### 📊 Page 2 — Status Report (RPG Databook Screen)
- **Brother Level**: `MAX`
- **Chaos**: `87` (and climbing daily)
- **Kindness**: `94`
- **Loyalty**: `∞` (non-negotiable)
- **Anime Power**: `???` (classified by Marine HQ)
- **Brother XP**: `9,999+`
- **Threat Level**: `EXTREME`
- *Dynamic CSS-driven fill animations triggered seamlessly on page entry.*

### 💬 Page 3 — Captain's Log (Manga Panel Messages)
- Real sibling quotes and banter framed into manga speech panels with Japanese sound-effect typography (`ドン!`, `バカ`, `笑`):
  - *"Remember when you cooked and ate non-veg? The kitchen and Dadi still haven't recovered. And after all that… you STILL haven't completed your protein intake! 😂"*
  - *"Officially, one of the most dramatic people in the family. No objections accepted."*
  - *"Tell all the girls to watch out… you're out here collecting hearts like bounties."*
  - *"Be more cheerful, stay joyful, and don't let the little things upset your mind."*
  - *"No matter how far apart we are, you're always home."*

### 🚢 Page 4 — The Crew (Siblings Wanted Poster)
- A single high-value memory photograph featuring all the siblings united in full Straw Hat anime art style.
- Bounty: **PRICELESS**.

### 🕊️ Page 5 — Words of Wisdom (Grandparents)
- The emotional center of gravity: A beautiful wanted-poster tribute to Dada ji & Dadi ji.
- **Dada ji's Blessing**: *"Always be Kind, Patient and Calm."*
- **Dadi ji's Blessing**: *"Be cheerful, and Joyful."*
- **Family Note**: *"We are always proud of you. Remember that."*

### ❤️ Page 6 — Mission Complete (Final Birthday Message)
- Pulsing animated heart, bold Pirate typography, and the ultimate sibling sign-off:
  > *"You're not just a brother. You're the kind of person who makes every room brighter just by walking in. Here's to another year of chaos, laughter, and everything in between."*  
  > **Love you, idiot. ❤️**  
  > `MISSION COMPLETE ✓`

---

## 🛠️ Tech Stack & Philosophy

- **Zero Framework Bloat**: Pure, vanilla **HTML5**, modern **CSS3 (Custom Properties, 3D Transforms, Flexbox/Grid)**, and lightweight **ES6 JavaScript**.
- **No Dependencies**: No npm packages required at runtime, no tracking scripts, no cookies, no databases.
- **Physical 3D Page-Turn Engine**: Custom CSS `perspective: 1800px` with `transform: rotateY(-180deg)` and `backface-visibility: hidden` simulating the tactile sensation of turning parchment pages.
- **Accessibility & Motion First**: Full `prefers-reduced-motion` compliance, keyboard navigation, and zero layout shift.
- **100% Responsive**: Tailored viewports from ultra-small mobile displays (320px) up to ultra-wide 4K desktop screens.

---

## 🎮 Navigation & Controls

| Platform / Input | Gesture / Key | Action |
| :--- | :--- | :--- |
| **Desktop / Laptop** | Click `❮` or `❯` Buttons | Flip Previous / Next Page |
| **Keyboard** | `ArrowRight`, `ArrowDown`, `Space`, `PageDown` | Advance Page |
| **Keyboard** | `ArrowLeft`, `ArrowUp`, `PageUp` | Turn Back |
| **Touch / Mobile** | **Swipe Left** (`👈`) | Flip Next Page |
| **Touch / Mobile** | **Swipe Right** (`👉`) | Flip Previous Page |
| **Mouse Wheel / Trackpad** | Scroll Down / Up | Flip Page (with scroll lock check) |

---

## 📂 Project Structure

```text
B-Day_Board/
│
├── index.html                    # Complete 6-page semantic document
├── styles.css                    # One Piece design system, textures, animations
├── script.js                     # 3D Page-turn engine, gestures, audio hooks
│
├── Bhavesh - Solo Photo.jpeg     # Hero poster asset (Page 1)
├── Siblings - Group Photo.jpeg   # The Crew group poster (Page 4)
├── GrandParents.jpeg             # Grandparents tribute poster (Page 5)
│
├── README.md                     # You are here 🏴‍☠️
└── Digital_Birthday_Book_Specification_Final.md # Master blueprint
```

---

## 🚀 Running Locally

### Option 1: Direct File Open
Simply double click [`index.html`](index.html) in your file explorer. It works seamlessly straight out of the box.

### Option 2: Local Static Server (Recommended)
If you have Node.js installed:
```bash
# Using npx serve
npx -y serve . -l 3000

# Or with Python 3
python -m http.server 3000
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Instant Static Deployment

Because this project is 100% static frontend code, you can deploy it in less than 30 seconds:

1. **Netlify Drop (Easiest)**:
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the `B-Day_Board` folder directly into your browser window.
   - Done! You get a live HTTPS URL to send to your brother.

2. **Vercel**:
   ```bash
   npx vercel
   ```

3. **GitHub Pages**:
   - Push this directory to a GitHub repository.
   - Go to **Settings** ➔ **Pages** ➔ Set Branch to `main` and Folder to `/root`.

---

## 🎙️ Optional Audio Narration Setup

The codebase includes an integrated audio hooks architecture in [`script.js`](script.js).

To activate voice narration or background storyteller audio:
1. Create an `audio/` directory in the root folder.
2. Add audio files named `page1.mp3`, `page2.mp3`, `page3.mp3`, `page4.mp3`, `page5.mp3`, `page6.mp3`.
3. Open [`script.js`](script.js) and uncomment the `AUDIO_MAP` and `playNarration()` block.

---

## 📜 Legal & Sibling Terms of Service

1. **Section 1.1 (Non-Veg Cooking Clause)**: The recipient (Bhavesh) acknowledges that Dadi's kitchen rules supersede Grand Line pirate codes.
2. **Section 1.2 (Protein Intake)**: Sibling reserves the right to ask *"Bro, did you hit your protein goals today?"* at least once a week.
3. **Section 1.3 (Nakama Clause)**: No refunds, no trade-ins, no exchanges. We are siblings forever.

---

<p align="center">
  <strong>Made with ❤️, infinite sibling banter, and Straw Hat pirate spirit for Bhavesh Swarnkar.</strong><br>
  <em>Happy Birthday, Captain! ☠️</em>
</p>
