// Fișier de „scratch”: importă funcțiile tale și testează-le cu console.log.
// Rulezi cu:  node 01-arrays/play.ts   (Node 22.18+ / 24)
// Fără testele vitest.
import {
  getNames,
  sumArray,
  maxOf,
  countEven,
  firstAdult,
  allStrings,
  containsValue,
  indexOfName,
  firstN,
  sortNumbersAsc,
  sortAlphabetically,
  joinWithComma,
  splitWords,
  flattenOnce,
  range,
  repeatValue,
  removeFalsy,
  uniqueValues,
  squareOdds,
  average,
  countOccurrences,
  countAll,
  insertAt,
  removeAt
} from "./exercises/easy.ts";
import type { User } from "./types.ts";

const users: User[] = [
  { id: 1, name: "Ana", email: "ana@mail.ro", age: 25, active: true, role: "editor" },
  { id: 2, name: "Dan", email: "dan@mail.ro", age: 31, active: false, role: "admin" },
];


// console.log("getNames:", getNames(users));
// console.log("maxOf:", maxOf([]));
// console.log("countEven: ", countEven([]))
// console.log("firstAdult: ", firstAdult(users));
// console.log("allStrings: ", allStrings(['1', 1]))
// console.log(joinWithComma(["banana", "Apple", "donk", "căpusă"]))
// console.log(splitWords('this  is my first  sentence'));
// console.log(flattenOnce([[1, 2], [3]]))
// console.log(range(2, 6));
// console.log(repeatValue(4, 'wow'))
// console.log(removeFalsy([0, 1, "", "a", null, undefined, false, NaN]))
// console.log(uniqueValues([1, 2, 2, 3, 4, 4, 5]))
// console.log(average([2, 4, 6]))
// console.log(countOccurrences(["a", "b", "a"], "a"));
// console.log(countAll(['a', 'b', 'b', 'a', 'a', 'c']));
// console.log(insertAt(["a", "c"], 1, "b"));
console.log(removeAt(["a", "b", "c"], 1),);

