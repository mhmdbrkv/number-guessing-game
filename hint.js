const hint = (number, level, chances) => {
  let flag = false;
  if (level === "Easy" && chances === 6) {
    flag = true;
  } else if (level === "Medium" && chances === 3) {
    flag = true;
  } else if (level === "Hard" && chances === 2) {
    flag = true;
  }

  if (flag) {
    let digits = number.toString().split("");
    let num;
    switch (digits.length) {
      case 1:
        console.log(`\n~ Hint: The number is a single digit number.`);
        break;
      case 2:
        num = digits[0] * 10;
        console.log(`\n~ Hint: The number is between ${num} and ${num + 10}.`);
        break;
      case 3:
        num = digits[0] * 100;
        console.log(`\n~ Hint: The number is between ${num - 10} and ${num}.`);
        break;
    }
  }
};

module.exports = { hint };
