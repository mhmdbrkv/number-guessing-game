const fs = require("node:fs/promises");
const path = require("node:path");

const filePath = path.join(__dirname, "score.json");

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
    let scoreArray = [];

    //1) get the scores from score.json file
    if (await checkFileExists(filePath)) {
      let file = JSON.parse(await fs.readFile(filePath, "utf-8"));

      if (!Array.isArray(file) || file.length === 0) scoreArray = [];

      scoreArray = file;
    }

    //1) convert the score array to map
    let scoreMap = new Map(scoreArray);

    //2) update the score for the given difficulty level
    let oldScore = scoreMap.get(difficultyLevel) || 1000;

    if (score <= oldScore) {
      scoreMap.set(difficultyLevel, score);
      //3) save the updated scores back to score.json file
      await fs.writeFile(filePath, JSON.stringify([...scoreMap], null, 2));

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
      let attempts = file?.find((item) => item[0] === difficultyLevel);

      if (Array.isArray(attempts)) return attempts[1];

      return 0;
    }
  } catch (error) {
    console.log("error in getting score", error);
  }
};

module.exports = { saveScore, getScore };
