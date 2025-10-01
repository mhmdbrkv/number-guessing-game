// function saveScore(difficultyLevel, score) {
//   let scoresMap = JSON.parse(localStorage.getItem("score")) || new Map();
//   let oldScore = scoresMap.get(difficultyLevel);

//   if (oldScore && score < oldScore) {
//     scoresMap.set(difficultyLevel, score);
//     localStorage.setItem("score", JSON.stringify(scoresMap));
//     return;
//   }
// }

// function getScore(difficultyLevel) {
//   let scoresMap = JSON.parse(localStorage.getItem("score")) || new Map();
//   return scoresMap.get(difficultyLevel);
// }

// function clearScore() {
//   localStorage.removeItem("score");
// }

// export { saveScore, getScore, clearScore };

const fs = require("node:fs/promises");
const path = require("node:path");

const filePath = path.join(__dirname, "scores.json");

// check if file exists
const checkFileExists = async (path) => {
  try {
    await fs.access(path);
    return true;
  } catch (error) {
    return false;
  }
};

const saveScore = async (difficultyLevel, score) => {
  try {
    let scoresMap = new Map();

    //1) get the scores from scores.json file
    if (await checkFileExists(filePath)) {
      let file = JSON.parse(await fs.readFile(filePath, "utf-8"));

      scoresMap = new Map(file);
    }

    //2) update the score for the given difficulty level
    let oldScore = scoresMap.get(difficultyLevel);

    if (oldScore && score < oldScore) {
      scoresMap.set(difficultyLevel, score);
      //3) save the updated scores back to scores.json file
      await fs.writeFile(filePath, JSON.stringify([...scoresMap], null, 2));

      return;
    }
  } catch (error) {
    console.log("error in saving score", error);
  }
};

const getScore = async (difficultyLevel) => {
  try {
    if (await checkFileExists(filePath)) {
      let file = JSON.parse(await fs.readFile(filePath, "utf-8"));
      return file.find((item) => item[0] === difficultyLevel)[1];
    }
  } catch (error) {
    console.log("error in getting score", error);
  }
};

module.exports = { saveScore, getScore };
