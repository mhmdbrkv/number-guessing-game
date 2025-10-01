# 🎮 Number Guessing Game (Node.js CLI)

A fun and interactive **command-line number guessing game** built with **Node.js**.
The game challenges you to guess a number between **1 and 100** with limited chances based on the selected difficulty level.
It also tracks your **best scores** and provides **hints** and **timer** along the way!

This project is inspired by the [Number Guessing Game on roadmap.sh](https://roadmap.sh/projects/number-guessing-game).

---

## 🚀 Features

- Three difficulty levels:

  - **Easy** → 10 chances
  - **Medium** → 5 chances
  - **Hard** → 3 chances

- Random number generation between 1 and 100
- Smart hints to guide your guesses
- Tracks high scores (fewest attempts)
- Displays total time taken
- Option to **play again** without restarting the script
- Simple CLI experience with clean screen handling

---

## 📦 Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/your-username/number-guessing-game.git
   ```

2. Navigate to the project folder:

   ```bash
   cd number-guessing-game
   ```

3. Install dependencies (if any):

   ```bash
   npm install
   ```

4. Make the script executable (optional for Linux/macOS):

   ```bash
   chmod +x index.js
   ```

---

## ▶️ Usage

Run the game in your terminal:

```bash
node index.js
```

If you added the shebang (`#!/usr/bin/env node`) and set permissions, you can also run:

```bash
./index.js
```

---

## 🕹️ How to Play

1. Choose a difficulty level:

   - `1` → Easy (10 chances)
   - `2` → Medium (5 chances)
   - `3` → Hard (3 chances)

2. Guess a number between **1 and 100**.
3. The game will tell you whether the number is **greater** or **less** than your guess.
4. Continue until you guess correctly or run out of chances.
5. After the game ends:

   - See your **score and time taken**.
   - Compare with the **high score** for the selected difficulty.
   - Choose to **play again** or **exit**.

---

## 📂 Project Structure

```
number-guessing-game/
│── index.js       # Main game logic
│── score.js       # Score saving & retrieving
│── hint.js        # Hint system based on level & chances
│── README.md      # Documentation
```

---

## 📝 Example Gameplay

```
Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.
You have a limited number of chances to guess the correct number.

Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)
Enter your choice: 2

Great! You have selected the Medium difficulty level.
Let's start the game!

Enter your guess: 50
Incorrect! The number is less than 50.
~ Hint: The number is between 30 and 40.

Enter your guess: 42
Congratulations! You guessed the correct number: [42] in 2 attempts.

~ Total time taken: 12 seconds
```

---

## ⚡ Additional Modules

### `score.js`

Handles saving and retrieving high scores for each difficulty level.

- **`saveScore(level, attempts)`** → Saves a new score if it’s better than the previous high score.
- **`getScore(level)`** → Returns the best (lowest) number of attempts for the given level.

Example usage:

```js
const { saveScore, getScore } = require("./score");

await saveScore("Easy", 4);
console.log(await getScore("Easy")); // e.g. 4
```

### `hint.js`

Provides hints to guide the player based on the difficulty level and remaining chances.

- **`hint(randomNumber, level, chances)`** → Outputs a contextual hint (e.g., odd/even, divisible by a number, range narrowing).

Example usage:

```js
const { hint } = require("./hint");

hint(42, "Medium", 3); // Might say: "Hint: The number is between 40 and 50."
```

---

## 🛠️ Technologies

- [Node.js](https://nodejs.org/) (Readline API)
- JavaScript ES6+

---

## 📜 License

This project is licensed under the MIT License – feel free to use, modify, and share!

---
