#!/usr/bin/env node
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let level = "",
  chances = 0,
  userChoice = 0,
  userGuess = 0;

const difficultyLevel = new Map([
  [1, ["Easy", 10]],
  [2, ["Medium", 5]],
  [3, ["Hard", 3]],
]);

// Generate a random number between 1 and 100
const generateRandomNumber = () => Math.floor(Math.random() * 100) + 1;

// Function to check if the guess is correct
const checkGuess = (guess, number) => +guess === +number;

// Function to get user input from the command line
function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

// Welcome message and instructions
console.log(
  `\nWelcome to the Number Guessing Game!\nI'm thinking of a number between 1 and 100.\nYou have a limited number of chances to guess the correct number.`
);

async function main() {
  console.log(
    `\nPlease select the difficulty level:\n1. Easy (10 chances)\n2. Medium (5 chances)\n3. Hard (3 chances)`
  );

  userChoice = await askQuestion("Enter your choice: ");

  if (+userChoice < 1 || +userChoice > 3) {
    console.log("\nInvalid choice. Please select a valid option.");
    return main();
  }

  level = difficultyLevel.get(+userChoice)[0];
  chances = difficultyLevel.get(+userChoice)[1];

  console.log(
    `\nGreat! You have selected the ${level} difficulty level.\nLet's start the game!`
  );

  // to keep track of the total number of attempts
  let totalChances = chances;

  // Generate a random number
  let randomNumber = generateRandomNumber();

  while (chances) {
    userGuess = await askQuestion("Enter your guess: ");

    if (userGuess < 1 || userGuess > 100) {
      console.log(`\nInvalid guess. Please enter a number between 1 and 100.`);
      continue;
    }

    let result = checkGuess(+userGuess, randomNumber);

    if (result) {
      console.log(
        `\nCongratulations! You guessed the correct number: [${randomNumber}] in ${
          totalChances - chances + 1
        } attempts.`
      );
      break;
    } else {
      if (chances > 1) {
        let compareStatus = +userGuess > +randomNumber ? "less" : "greater";
        console.log(
          `\nIncorrect! The number is ${compareStatus} than ${userGuess}.`
        );
      } else {
        console.log(`\nGame over. The correct number was ${randomNumber}.`);
      }
    }

    chances--;
  }

  const playAgain = await askQuestion(
    "\nDo you want to play again? If yes, type 'yes'/'y'. Otherwise type anything to exit: "
  );

  if (["yes", "y"].includes(playAgain.toLowerCase())) {
    return main();
  } else {
    console.log("\nThanks for playing!");
  }

  rl.close();
}

main();
