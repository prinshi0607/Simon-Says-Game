# Simon Says Game

A modern, responsive **Simon Says** memory game built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — my first B.Tech web development project.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

## Live Demo

> Once deployed on **Vercel** (or **GitHub Pages**), add your live link here:  
> `https://YOUR_PROJECT_NAME.vercel.app`

## Features

- **Classic Memory Gameplay:** Watch the growing sequence of colors and repeat it in the exact order.
- **Responsive Design:** Works smoothly on desktop, tablet, and mobile screens.
- **Keyboard & Touch Friendly:** Start with any key or tap the **Start Game** button.
- **High Score Tracking:** Automatically saves your best score locally using `localStorage`.
- **Synthesized Sound Effects:** Built-in Web Audio API tones for each pad with an easy **Sound On/Off** toggle (zero external audio files needed).
- **Accessible UI:** Semantic HTML, keyboard focus indicators, and live status announcements.

## How to Play

1. Press any key on your keyboard or click **Start Game**.
2. Watch the color pads light up and listen to the sequence.
3. Click or tap the pads in the exact same order.
4. Each completed round advances you to the next level with one new step added to the sequence.
5. One wrong press ends the round — try to beat your **Best** score!

## Tech Stack

- **HTML5** — Semantic structure and accessible controls
- **CSS3** — CSS Grid, custom properties, glassmorphic cards, and responsive layout
- **JavaScript (ES6+)** — Game state management, sequence playback, `localStorage`, and Web Audio API

## Project Structure

```text
simon-says-game/
├── index.html      # Main page markup
├── style.css       # Styling, animations, and responsive layout
├── app.js          # Game logic, high score persistence, and audio synthesis
├── LICENSE         # MIT License
├── .gitignore      # Ignored system/editor files
└── README.md       # Project documentation
```

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/simon-says-game.git
   ```
2. Open the project folder:
   ```bash
   cd simon-says-game
   ```
3. Open `index.html` directly in your browser (or use the **Live Server** extension in VS Code).

## License

This project is open source and available under the [MIT License](LICENSE).
