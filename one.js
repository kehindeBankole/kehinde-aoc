function one(input) {
  let counts = {};

  const lines = input.split("\n");

  for (var i = 0; i < lines.length; i++) {
    counts[lines[i]] = counts[lines[i]] ? counts[lines[i]] + 1 : 1;
  }

  let idsByCount = Object.entries(counts).sort((a, b) => b[1] - a[1]).map((item) => item[0]);
  
  const first3 = idsByCount.slice(0, 3);

  let multiplied = 1

  for (let i = 0; i < first3.length; i++) {
    multiplied *= first3[i];
  }
  return multiplied;
}


function two(input) {
  let counts = {};

  const lines = input.trim().split("\n");

  for (var i = 0; i < lines.length; i++) {
    counts[lines[i]] = counts[lines[i]] ? counts[lines[i]] + 1 : 1;
  }

  let idsByCount = Object.entries(counts).sort((a, b) => b[1] - a[1]).map((item) => item[0]);
  
  const last3 = idsByCount.slice(-3);

  let multiplied = 1

  for (let i = 0; i < last3.length; i++) {
    multiplied *= last3[i];
  }
  return multiplied;
}

const input = require("fs").readFileSync(__dirname + "/input.txt", "utf8");

console.log(one(input));
console.log(two(input));
