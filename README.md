# 🎮 Number Guessing Game

A sleek, gamified number guessing game that challenges your intuition! The game generates a secret randomized number between 1 and 100, gives you dynamic "Too High" or "Too Low" hints, and tracks your total attempts. 

This project showcases a journey of evolutionary development—starting as a lightweight **Python Command Line Interface (CLI)** script and expanding into a modern, interactive **Web Frontend** application.

---

## 🚀 Features

### Phase 1: Python CLI Engine (Current)
* **Randomized Engine:** Uses Python's `random` module to pick a secure integer between 1 and 100.
* **Smart Game Loop:** Infinite execution loop (`while True`) that actively handles game states until victory.
* **Performance Tracker:** Dynamically tallies and displays the total number of tries upon a successful guess.

### Phase 2: Web Frontend UI (Coming Soon! 🛠️)
* **Modern Dark Theme:** Sleek, responsive slate/charcoal dashboard design.
* **Micro-interactions:** Smooth animations for directional feedback (Up/Down hints).
* **Persistent High Scores:** Utilizes browser `LocalStorage` to save your personal best score across sessions.
* **Zero Friction UX:** Automated input-field focus and clear-on-submit mechanics.

---

## 📂 Project Structure

```text
number-guessing-game/
│
├── core/
│   └── guessing_game.py   # The core Python CLI logic 🐍
│
├── frontend/              # (In Development 🎨)
│   ├── index.html         # Game layout structure
│   ├── style.css          # Modern dark-mode UI styling
│   └── app.js             # Interactive frontend game loop
│
└── README.md              # Project documentation
