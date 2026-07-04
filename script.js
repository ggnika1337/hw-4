// 1.

function removeLastChar(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    const word = arr[i];
    result.push(word.slice(0, -1));
  }

  return console.log(result);
}

removeLastChar(["one", "two", "three"]);

// 2.
function sumSmallestNumbers(arr) {
  const sorted = arr.sort((a, b) => a - b);

  return console.log(sorted[0] + sorted[1]);
}

sumSmallestNumbers([19, 5, 42, 2, 77]);

// 3.
function sumArray(arr) {
  let sum = 0;

  arr.forEach((num) => {
    sum += num;
  });

  return console.log(sum);
}

sumArray([10, 12, 4, 2]);

// 4.
function makeString(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > 5) {
      result.push(arr[i].toUpperCase());
    }
  }

  return console.log(result.join("#"));
}

makeString(["cat", "parrot", "dog", "elephant"]);

// 5.
function getAverages(arr) {
  const groups = {};

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];

    if (!groups[item.class]) {
      groups[item.class] = { sum: 0, count: 0 };
    }

    groups[item.class].sum += item.grade;
    groups[item.class].count += 1;
  }

  const result = {};
  console.log(groups);
  for (const key in groups) {
    result[key] = groups[key].sum / groups[key].count;
  }

  return console.log(result);
}

getAverages([
  { name: "Ann", class: "A", grade: 90 },
  { name: "Ben", class: "B", grade: 75 },
  { name: "Cara", class: "A", grade: 80 },
]);
