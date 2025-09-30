#!/usr/bin/env node
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let level = "";
let chances = 0;
let userChoice = 0;
let userGuess = 0;

const difficultyLevel = new Map([
  [1, ["Easy", 10]],
  [2, ["Medium", 5]],
  [3, ["Hard", 3]],
]);
// Generate a random number between 1 and 100
const randomNumber = Math.floor(Math.random() * 100) + 1;

// Function to check if the guess is correct
const checkGuess = (guess, number) => +guess === +number;

console.log(
  `\nWelcome to the Number Guessing Game!\nI'm thinking of a number between 1 and 100.\nYou have a limited number of chances to guess the correct number.\n`
);
console.log(
  `Please select the difficulty level:\n1. Easy (10 chances)\n2. Medium (5 chances)\n3. Hard (3 chances)\n`
);

// Function to ask the user a question
function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

userChoice = await askQuestion("Enter your choice: ");
userChoice = +userChoice;

if (userChoice < 1 || userChoice > 3) {
  console.log("Invalid choice. Please select a valid option.");
  rl.close();
} else {
  level = difficultyLevel.get(userChoice)[0];
  chances = difficultyLevel.get(userChoice)[1];
  console.log(
    `Great! You have selected the ${level} difficulty level.\nLet's start the game!\n`
  );

  // to keep track of the total number of attempts
  let totalChances = chances;

  while (chances) {
    userGuess = await askQuestion("Enter your guess: ");
    let result = checkGuess(+userGuess, randomNumber);

    if (userGuess < 1 || userGuess > 100) {
      console.log("Invalid guess. Please enter a number between 1 and 100.");
      continue;
    }

    if (result) {
      console.log(
        `Congratulations! You guessed the correct number in ${
          totalChances - chances + 1
        } attempts.`
      );
      break;
    } else {
      let compareStatus = +userGuess > +randomNumber ? "less" : "greater";
      console.log(
        `\nIncorrect! The number is ${compareStatus} than ${userGuess}.\n`
      );
      chances--;
    }
  }

  if (chances === 0) {
    console.log(`Game over. The correct number was ${randomNumber}.`);
  }
}

rl.close();
