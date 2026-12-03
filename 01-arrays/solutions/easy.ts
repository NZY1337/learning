// ============================================================
//  ARRAYS · EASY (#01 – #35)
//  Scop: să folosești metoda potrivită, fără să cauți pe net.
//  Regulă: NU modifica array-ul primit (decât dacă enunțul cere).
// ============================================================

import type { User } from "../types";

/**
 * #01 · getNames
 * Returnează un array cu numele tuturor userilor, în aceeași ordine.
 *
 * @example getNames([{ name: "Ana", ... }, { name: "Dan", ... }]) // ["Ana", "Dan"]
 * 💡 Hint: map
 */
export function getNames(users: User[]): string[] {
  return users.map((u) => u.name);
}

/**
 * #02 · doubleAll
 * Returnează un array nou cu fiecare număr înmulțit cu 2.
 *
 * @example doubleAll([1, 2, 3]) // [2, 4, 6]
 * 💡 Hint: map
 */
export function doubleAll(nums: number[]): number[] {
  return nums.map((n) => n * 2);
}

/**
 * #03 · sumArray
 * Returnează suma numerelor. Pentru array gol → 0.
 *
 * @example sumArray([1, 2, 3, 4]) // 10
 * 💡 Hint: reduce (cu valoare inițială!)
 */
export function sumArray(nums: number[]): number {
  return nums.reduce((sum, n) => sum + n, 0);
}

/**
 * #04 · maxOf
 * Returnează cel mai mare număr. Pentru array gol → undefined.
 *
 * @example maxOf([3, 9, 2]) // 9
 * @example maxOf([])        // undefined
 * 💡 Hint: Math.max(...arr) sau reduce. Ce returnează Math.max() fără argumente?
 */
export function maxOf(nums: number[]): number | undefined {
  if (nums.length === 0) return undefined;
  return Math.max(...nums);
}

/**
 * #05 · countEven
 * Câte numere pare sunt în array?
 *
 * @example countEven([1, 2, 3, 4, 6]) // 3
 * 💡 Hint: filter + length, sau reduce
 */
export function countEven(nums: number[]): number {
  return nums.filter((n) => n % 2 === 0).length;
}

/**
 * #06 · onlyPositives
 * Păstrează doar numerele strict pozitive (> 0).
 *
 * @example onlyPositives([-2, 0, 3, -1, 5]) // [3, 5]
 * 💡 Hint: filter
 */
export function onlyPositives(nums: number[]): number[] {
  return nums.filter((n) => n > 0);
}

/**
 * #07 · firstAdult
 * Returnează PRIMUL user cu age >= 18, sau undefined dacă nu există.
 *
 * 💡 Hint: find (nu filter()[0] — de ce?)
 */
export function firstAdult(users: User[]): User | undefined {
  return users.find((u) => u.age >= 18);
}

/**
 * #08 · hasNegative
 * true dacă există cel puțin un număr negativ.
 *
 * @example hasNegative([1, -3, 4]) // true
 * 💡 Hint: some
 */
export function hasNegative(nums: number[]): boolean {
  return nums.some((n) => n < 0);
}

/**
 * #09 · allStrings
 * true dacă TOATE elementele sunt string-uri. (Pentru [] → true. De ce?)
 *
 * @example allStrings(["a", "b"]) // true
 * @example allStrings(["a", 1])   // false
 * 💡 Hint: every + typeof
 */
export function allStrings(arr: unknown[]): boolean {
  return arr.every((x) => typeof x === "string");
}

/**
 * #10 · containsValue
 * true dacă `value` se află în array. Trebuie să meargă și pentru NaN.
 *
 * @example containsValue([1, NaN], NaN) // true
 * 💡 Hint: includes vs indexOf — care găsește NaN?
 */
export function containsValue<T>(arr: T[], value: T): boolean {
  return arr.includes(value);
}

/**
 * #11 · indexOfName
 * Returnează indexul userului cu numele `name`, sau -1.
 *
 * 💡 Hint: findIndex
 */
export function indexOfName(users: User[], name: string): number {
  return users.findIndex((u) => u.name === name);
}

/**
 * #12 · lastElement
 * Returnează ultimul element (sau undefined pentru array gol).
 *
 * @example lastElement([1, 2, 3]) // 3
 * 💡 Hint: at(-1)
 */
export function lastElement<T>(arr: T[]): T | undefined {
  return arr.at(-1);
}

/**
 * #13 · firstN
 * Returnează primele `n` elemente. Dacă n > length → tot array-ul.
 *
 * @example firstN([1, 2, 3, 4], 2) // [1, 2]
 * 💡 Hint: slice
 */
export function firstN<T>(arr: T[], n: number): T[] {
  return arr.slice(0, n);
}

/**
 * #14 · withoutFirstAndLast
 * Returnează array-ul fără primul și ultimul element.
 *
 * @example withoutFirstAndLast([1, 2, 3, 4]) // [2, 3]
 * @example withoutFirstAndLast([1])          // []
 * 💡 Hint: slice cu index negativ
 */
export function withoutFirstAndLast<T>(arr: T[]): T[] {
  return arr.slice(1, -1);
}

/**
 * #15 · reverseCopy
 * Returnează array-ul inversat FĂRĂ să-l modifice pe cel original.
 *
 * 💡 Hint: reverse() mutează! Variante: [...arr].reverse() sau toReversed()
 */
export function reverseCopy<T>(arr: T[]): T[] {
  return arr.toReversed();
}

/**
 * #16 · sortNumbersAsc
 * Sortează crescător, fără să modifici originalul.
 *
 * @example sortNumbersAsc([10, 2, 33, 1]) // [1, 2, 10, 33]
 * 💡 Hint: ce face sort() fără comparator cu [10, 2, 1]?
 */
export function sortNumbersAsc(nums: number[]): number[] {
  return nums.toSorted((a, b) => a - b);
}

/**
 * #17 · sortAlphabetically
 * Sortează alfabetic, case-insensitive, fără să modifici originalul.
 *
 * @example sortAlphabetically(["banana", "Apple", "cherry"]) // ["Apple", "banana", "cherry"]
 * 💡 Hint: localeCompare cu { sensitivity: "base" }
 */
export function sortAlphabetically(words: string[]): string[] {
  return words.toSorted((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

/**
 * #18 · joinWithComma
 * Unește cuvintele cu ", ".
 *
 * @example joinWithComma(["a", "b", "c"]) // "a, b, c"
 * 💡 Hint: join
 */
export function joinWithComma(words: string[]): string {
  return words.join(", ");
}

/**
 * #19 · splitWords
 * Împarte o propoziție în cuvinte. Ignoră spațiile multiple și cele de la capete.
 *
 * @example splitWords("  salut   lume  frumoasă ") // ["salut", "lume", "frumoasă"]
 * 💡 Hint: trim + split cu regex, sau split + filter
 */
export function splitWords(sentence: string): string[] {
  const trimmed = sentence.trim();
  return trimmed === "" ? [] : trimmed.split(/\s+/);
}

/**
 * #20 · flattenOnce
 * Aplatizează un nivel.
 *
 * @example flattenOnce([[1, 2], [3], []]) // [1, 2, 3]
 * 💡 Hint: flat
 */
export function flattenOnce<T>(arr: T[][]): T[] {
  return arr.flat();
}

/**
 * #21 · range
 * Numere de la `start` (inclusiv) la `end` (exclusiv), din 1 în 1.
 * Dacă start >= end → [].
 *
 * @example range(2, 6) // [2, 3, 4, 5]
 * 💡 Hint: Array.from({ length }, (_, i) => ...)
 */
export function range(start: number, end: number): number[] {
  return Array.from({ length: Math.max(0, end - start) }, (_, i) => start + i);
}

/**
 * #22 · repeatValue
 * Creează un array de lungime `n` cu aceeași valoare.
 *
 * @example repeatValue(3, "x") // ["x", "x", "x"]
 * 💡 Hint: new Array(n).fill(...) — atenție la fill cu obiecte!
 */
export function repeatValue<T>(n: number, value: T): T[] {
  return new Array<T>(n).fill(value);
}

/**
 * #23 · removeFalsy
 * Elimină valorile falsy (false, 0, "", null, undefined, NaN).
 * Tipul returnat NU trebuie să mai conțină null/undefined/false.
 *
 * @example removeFalsy([0, 1, "", "a", null, undefined, false, NaN]) // [1, "a"]
 * 💡 Hint: filter cu type predicate: (x): x is ... => Boolean(x)
 */
export function removeFalsy<T>(arr: Array<T | null | undefined | false | 0 | "">): T[] {
  return arr.filter((x): x is T => Boolean(x));
}

/**
 * #24 · uniqueValues
 * Elimină duplicatele, păstrând ordinea primei apariții.
 *
 * @example uniqueValues([3, 1, 3, 2, 1]) // [3, 1, 2]
 * 💡 Hint: Set
 */
export function uniqueValues<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

/**
 * #25 · squareOdds
 * Păstrează doar numerele impare și ridică-le la pătrat.
 *
 * @example squareOdds([1, 2, 3, 4, 5]) // [1, 9, 25]
 * 💡 Hint: filter apoi map (ordinea contează?)
 */
export function squareOdds(nums: number[]): number[] {
  return nums.filter((n) => n % 2 !== 0).map((n) => n * n);
}

/**
 * #26 · average
 * Media aritmetică. Pentru array gol → 0.
 *
 * @example average([2, 4, 6]) // 4
 */
export function average(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((s, n) => s + n, 0) / nums.length;
}

/**
 * #27 · countOccurrences
 * De câte ori apare `value` în array?
 *
 * @example countOccurrences(["a", "b", "a"], "a") // 2
 */
export function countOccurrences<T>(arr: T[], value: T): number {
  return arr.reduce((count, x) => (x === value ? count + 1 : count), 0);
}

/**
 * #28 · concatArrays
 * Unește două array-uri într-unul nou.
 *
 * @example concatArrays([1, 2], [3]) // [1, 2, 3]
 * 💡 Hint: spread sau concat
 */
export function concatArrays<T>(a: T[], b: T[]): T[] {
  return [...a, ...b];
}

/**
 * #29 · insertAt
 * Inserează `value` la poziția `index`, FĂRĂ să modifici originalul.
 *
 * @example insertAt(["a", "c"], 1, "b") // ["a", "b", "c"]
 * 💡 Hint: toSpliced, sau slice + spread
 */
export function insertAt<T>(arr: T[], index: number, value: T): T[] {
  return arr.toSpliced(index, 0, value);
}

/**
 * #30 · removeAt
 * Elimină elementul de la `index`, FĂRĂ să modifici originalul.
 *
 * @example removeAt(["a", "b", "c"], 1) // ["a", "c"]
 */
export function removeAt<T>(arr: T[], index: number): T[] {
  return arr.filter((_, i) => i !== index);
}

/**
 * #31 · replaceAt
 * Înlocuiește elementul de la `index` cu `value`, FĂRĂ să modifici originalul.
 * (Exact ce faci în React când actualizezi un element din state.)
 *
 * @example replaceAt([1, 2, 3], 1, 20) // [1, 20, 3]
 * 💡 Hint: with() sau map cu index
 */
export function replaceAt<T>(arr: T[], index: number, value: T): T[] {
  return arr.with(index, value);
}

/**
 * #32 · capitalizeAll
 * Prima literă mare, restul mici, pentru fiecare cuvânt.
 *
 * @example capitalizeAll(["ana", "DAN", "mIhAi"]) // ["Ana", "Dan", "Mihai"]
 */
export function capitalizeAll(words: string[]): string[] {
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}

/**
 * #33 · lengths
 * Returnează lungimea fiecărui cuvânt.
 *
 * @example lengths(["a", "abc", ""]) // [1, 3, 0]
 */
export function lengths(words: string[]): number[] {
  return words.map((w) => w.length);
}

/**
 * #34 · minMax
 * Returnează { min, max } într-o SINGURĂ trecere prin array. Array gol → null.
 *
 * @example minMax([4, -1, 9, 3]) // { min: -1, max: 9 }
 * 💡 Hint: reduce sau un for...of. O(n), nu sortare.
 */
export function minMax(nums: number[]): { min: number; max: number } | null {
  if (nums.length === 0) return null;
  let min = Infinity;
  let max = -Infinity;
  for (const n of nums) {
    if (n < min) min = n;
    if (n > max) max = n;
  }
  return { min, max };
}

/**
 * #35 · isSortedAsc
 * true dacă array-ul este sortat crescător (egalitățile sunt permise).
 *
 * @example isSortedAsc([1, 2, 2, 5]) // true
 * @example isSortedAsc([1, 3, 2])    // false
 * 💡 Hint: every cu (n, i, arr) — compară cu elementul anterior
 */
export function isSortedAsc(nums: number[]): boolean {
  return nums.every((n, i) => i === 0 || nums[i - 1]! <= n);
}
