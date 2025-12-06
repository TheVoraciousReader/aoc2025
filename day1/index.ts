import fs from "fs/promises";
const data = await fs.readFile("input.txt", "utf8");

const START = 50;
const TOTAL = 100;

function partOne(rotations: string[]) {
  let curr = START,
    password = 0;

  rotations.forEach((data) => {
    let rotation = data[0] === "L" ? -1 : 1;
    let turns = +data.slice(1) * rotation;
    let val = curr + turns;

    while (val < 0) {
      val += TOTAL;
    }

    //offset overflow amount
    curr = val % TOTAL;

    if (curr === 0) {
      password += 1;
    }
  });
  console.log("password", password);
  return password;
}

partOne(data.split("\n"));
