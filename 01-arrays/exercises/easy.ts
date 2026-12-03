// 👉 FIȘIERUL TĂU DE LUCRU: înlocuiește fiecare `throw` cu soluția ta.
//    Rulează testele cu: npm test (sau npm run test:arrays / test:objects)

// ============================================================
//  ARRAYS · EASY (#01 – #35) 
//  Scop: să folosești metoda potrivită, fără să cauți pe net.
//  Regulă: NU modifica array-ul primit (decât dacă enunțul cere).
// ============================================================

import { validateHeaderName } from "node:http";
import type { User } from "../types";

/**
 * #01 · getNames
 * Returnează un array cu numele tuturor userilor, în aceeași ordine.
 *
 * @example getNames([{ name: "Ana", ... }, { name: "Dan", ... }]) // ["Ana", "Dan"]
 * 💡 Hint: map
 */
export function getNames(users: User[]): string[] {
    console.log(users);
    // ✍️ Scrie soluția aici
    return users.map(user => user.name)
}

/**
 * #02 · doubleAll
 * Returnează un array nou cu fiecare număr înmulțit cu 2.
 *
 * @example doubleAll([1, 2, 3]) // [2, 4, 6]
 * 💡 Hint: map
 */
export function doubleAll(nums: number[]): number[] {
    // ✍️ Scrie soluția aici
    return nums.map(num => num * 2);
}

/**
 * #03 · sumArray
 * Returnează suma numerelor. Pentru array gol → 0.
 *
 * @example sumArray([1, 2, 3, 4]) // 10
 * 💡 Hint: reduce (cu valoare inițială!)
 */
export function sumArray(nums: number[]): number {
    // ✍️ Scrie soluția aici
    return nums.reduce((n, numb) => n + numb, 0)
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
    // ✍️ Scrie soluția aici
    // Math.max nu ia array ia (3, 4, 6, 100, 49) de aceea trebuie ...nums (spread)
    // return Math.max(...nums);
    if (nums.length === 0) return undefined;
    return nums.reduce((acc, num) => {
        if (num > acc) return num;
        return acc

        /*
            is 3 > -Infinity ? da, acc = 3
            is 4 > 3         ? da, acc = 4
            is 6 > 4         ? da, acc = 6
            is 100 > 6       ? da, acc =  100
            is 49 > 100      ? nu, acc = 100
        */
    }, -Infinity)
}

/**
 * #05 · countEven
 * Câte numere pare sunt în array?
 *
 * @example countEven([1, 2, 3, 4, 6]) // 3
 * 💡 Hint: filter + length, sau reduce
 */
export function countEven(nums: number[]): number {
    // ✍️ Scrie soluția aici
    // const countEven = nums.filter(num => num % 2 === 0);
    // return countEven.length;

    return nums.reduce((acc, num) => {
        return num % 2 === 0 ? acc + 1 : acc
    }, 0)

}

/**
 * #06 · onlyPositives
 * Păstrează doar numerele strict pozitive (> 0).
 *
 * @example onlyPositives([-2, 0, 3, -1, 5]) // [3, 5]
 * 💡 Hint: filter
 */
export function onlyPositives(nums: number[]): number[] {
    // ✍️ Scrie soluția aici
    return nums.filter(num => num > 0)
}

/**
 * #07 · firstAdult
 * Returnează PRIMUL user cu age >= 18, sau undefined dacă nu există.
 *
 * 💡 Hint: find (nu filter()[0] — de ce?)
 */

export function firstAdult(users: User[]): User | undefined {
    // ✍️ Scrie soluția aici
    return users.find(n => n.age >= 18);
}

/**
 * #08 · hasNegative
 * true dacă există cel puțin un număr negativ.
 *
 * @example hasNegative([1, -3, 4]) // true
 * 💡 Hint: some
 */
export function hasNegative(nums: number[]): boolean {
    // ✍️ Scrie soluția aici
    return nums.some(num => num < 0)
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
    // ✍️ Scrie soluția aici
    return arr.every(item => typeof item === 'string')
}

/**
 * #10 · containsValue
 * true dacă `value` se află în array. Trebuie să meargă și pentru NaN.
 *
 * @example containsValue([1, NaN], NaN) // true
 * 💡 Hint: includes vs indexOf — care găsește NaN?
 */
export function containsValue<T>(arr: T[], value: T): boolean {
    // ✍️ Scrie soluția aici
    // return arr.includes(value);

    if (Number.isNaN(value)) {
        return arr.some(e => {
            console.log(Number.isNaN(e));
            return Number.isNaN(e);
        });
    }

    return arr.includes(value);
}

/**
 * #11 · indexOfName
 * Returnează indexul userului cu numele `name`, sau -1.
 *
 * 💡 Hint: findIndex
 */
export function indexOfName(users: User[], name: string): number {
    // ✍️ Scrie soluția aici
    const index = users.findIndex((user) => user.name === name);
    return index;
}

/**
 * #12 · lastElement
 * Returnează ultimul element (sau undefined pentru array gol).
 *
 * @example lastElement([1, 2, 3]) // 3
 * 💡 Hint: at(-1)
 */
export function lastElement<T>(arr: T[]): T | undefined {
    // ✍️ Scrie soluția aici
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
    return n > arr.length ? arr : arr.slice(0, n);
    // ✍️ Scrie soluția aici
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
    // ✍️ Scrie soluția aici
    return arr.slice(1, -1);
}

/**
 * #15 · reverseCopy
 * Returnează array-ul inversat FĂRĂ să-l modifice pe cel original.
 *
 * 💡 Hint: reverse() mutează! Variante: [...arr].reverse() sau toReversed()
 */
export function reverseCopy<T>(arr: T[]): T[] {
    // ✍️ Scrie soluția aici
    return [...arr].reverse();
}

/**
 * #16 · sortNumbersAsc
 * Sortează crescător, fără să modifici originalul.
 *
 * @example sortNumbersAsc([10, 2, 33, 1]) // [1, 2, 10, 33]
 * 💡 Hint: ce face sort() fără comparator cu [10, 2, 1]?
 */
export function sortNumbersAsc(nums: number[]): number[] {
    // ✍️ Scrie soluția aici
    return [...nums].sort((a, b) => a - b);
}

/**
 * #17 · sortAlphabetically
 * Sortează alfabetic, case-insensitive, fără să modifici originalul.
 *
 * @example sortAlphabetically(["banana", "Apple", "cherry"]) // ["Apple", "banana", "cherry"]
 * 💡 Hint: localeCompare cu { sensitivity: "base" }
 */
export function sortAlphabetically(words: string[]): string[] {
    // return [...words].sort()
    return [...words].sort((a, b) => a.localeCompare(b))
    // ✍️ Scrie soluția aici
}

/**
 * #18 · joinWithComma
 * Unește cuvintele cu ", ".
 *
 * @example joinWithComma(["a", "b", "c"]) // "a, b, c"
 * 💡 Hint: join
 */
export function joinWithComma(words: string[]): string {
    return words.join(', ')
}

/**
 * #19 · splitWords
 * Împarte o propoziție în cuvinte. Ignoră spațiile multiple și cele de la capete.
 *
 * @example splitWords("  salut   lume  frumoasă ") // ["salut", "lume", "frumoasă"]
 * 💡 Hint: trim + split cu regex, sau split + filter
 */
export function splitWords(sentence: string): string[] {
    // ✍️ Scrie soluția aici
    return sentence.split(' ').filter(s => s !== '');
    throw new Error("TODO: splitWords");
}

/**
 * #20 · flattenOnce
 * Aplatizează un nivel.
 *
 * @example flattenOnce([[1, 2], [3], []]) // [1, 2, 3]
 * 💡 Hint: flat
 */
export function flattenOnce<T>(arr: T[][]): T[] {
    // return arr.flat()
    const result: T[] = [];
    for (const inner of arr) {
        result.push(...inner)
    }

    return result;
}

/**
 * #21 · range
 * Numere de la `start` (inclusiv) la `end` (exclusiv), din 1 în 1.
 * Dacă start >= end → [].
 *
 * @example range(2, 6) // [2, 3, 4, 5]
 * 💡 Hint: Array.from({ length }, (_, i) => ...)
 */
export function range(start: number, stop: number): number[] {
    if (start >= stop) return [];

    return Array.from({ length: stop - start }, (_, index) => {
        return index + start
    })
}

/**
 * #22 · repeatValue
 * Creează un array de lungime `n` cu aceeași valoare.
 *
 * @example repeatValue(3, "x") // ["x", "x", "x"]
 * 💡 Hint: new Array(n).fill(...) — atenție la fill cu obiecte!
 */
export function repeatValue<T>(n: number, value: T): T[] {
    return new Array(n).fill(value)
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
    // `v is T`: callback-ul din filter returnează true/false, iar `is T` îi spune
    // compilatorului că elementele păstrate sunt de tip T (deci rezultatul e T[]).
    // Boolean(v): un type predicate trebuie să returneze boolean, nu direct `v`.
    // return arr.filter((v): v is T => {
    //     if (typeof v === 'string' || typeof v === 'number') return Boolean(v);
    //     return false;
    // });
    return arr.filter(v => v) as T[];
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
    const odd: number[] = [];
    nums.filter(n => {
        if (n % 2 === 1 || n % 2 === -1) {
            console.log(n)
            odd.push(n);
        }
    });

    return odd.map((n: number) => n ** 2)
}

/**
 * #26 · average
 * Media aritmetică. Pentru array gol → 0.
 *
 * @example average([2, 4, 6]) // 4
 */
export function average(nums: number[]): number {
    const total = nums.reduce((prev, n) => prev + n, 0)
    return nums.length > 0 ? total / nums.length : 0
}

/**
 * #27 · countOccurrences
 * De câte ori apare `value` în array?
 *
 * @example countOccurrences(["a", "b", "a"], "a") // 2
 */
export function countOccurrences<T>(arr: T[], value: T): number {
    let times = 0;

    for (const occ of arr) {
        if (occ === value) times++
    }

    return times;
}

/**
 * #28 · concatArrays
 * Unește două array-uri într-unul nou.
 *
 * @example concatArrays([1, 2], [3]) // [1, 2, 3]
 * 💡 Hint: spread sau concat
 */
export function concatArrays<T>(a: T[], b: T[]): T[] {
    // return a.concat(b);
    return [...a, ...b]
}

/**
 * #29 · insertAt
 * Inserează `value` la poziția `index`, FĂRĂ să modifici originalul.
 *
 * @example insertAt(["a", "c"], 1, "b") // ["a", "b", "c"]
 * 💡 Hint: toSpliced, sau slice + spread
 */
export function insertAt<T>(arr: T[], index: number, value: T): T[] {
    return arr.toSpliced(index, 0, value)
}

/**
 * #30 · removeAt
 * Elimină elementul de la `index`, FĂRĂ să modifici originalul.
 *
 * @example removeAt(["a", "b", "c"], 1) // ["a", "c"]
 */
export function removeAt<T>(arr: T[], index: number): T[] {
    // ✍️ Scrie soluția aici
    return arr.toSpliced(index, 1)
    throw new Error("TODO: removeAt");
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
    // ✍️ Scrie soluția aici
    throw new Error("TODO: replaceAt");
}

/**
 * #32 · capitalizeAll
 * Prima literă mare, restul mici, pentru fiecare cuvânt.
 *
 * @example capitalizeAll(["ana", "DAN", "mIhAi"]) // ["Ana", "Dan", "Mihai"]
 */
export function capitalizeAll(words: string[]): string[] {
    // ✍️ Scrie soluția aici
    throw new Error("TODO: capitalizeAll");
}

/**
 * #33 · lengths
 * Returnează lungimea fiecărui cuvânt.
 *
 * @example lengths(["a", "abc", ""]) // [1, 3, 0]
 */
export function lengths(words: string[]): number[] {
    // ✍️ Scrie soluția aici
    throw new Error("TODO: lengths");
}

/**
 * #34 · minMax
 * Returnează { min, max } într-o SINGURĂ trecere prin array. Array gol → null.
 *
 * @example minMax([4, -1, 9, 3]) // { min: -1, max: 9 }
 * 💡 Hint: reduce sau un for...of. O(n), nu sortare.
 */
export function minMax(nums: number[]): { min: number; max: number } | null {
    // ✍️ Scrie soluția aici
    throw new Error("TODO: minMax");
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
    // ✍️ Scrie soluția aici
    throw new Error("TODO: isSortedAsc");
}

/**
 * Bonus · flatten
 * Aplatizează la orice adâncime.
 *
 * @example flatten([1, [2, [3, [4]]], []]) // [1, 2, 3, 4]
 */
export function flatten(arr: unknown[]): unknown[] {
    const result: unknown[] = [];
    for (const item of arr) {
        if (Array.isArray(item)) {
            for (const inner of flatten(item)) {
                result.push(inner);
            }
        } else {
            result.push(item);
        }
    }
    return result;
}

export function countAll(arr: string[]): Record<string, number> {
    // item = 'a' (prima dată)
    // counts['a']                   // undefined → setezi 1    → { a: 1 }
    // item = 'b'
    // counts['b']                   // undefined → setezi 1    → { a: 1, b: 1 }
    // item = 'a' (a doua oară)
    // counts['a']                   // 1 → incrementezi        → { a: 2, b: 1 }
    const counts: Record<string, number> = {};

    for (const item of arr) {
        counts[item] = counts[item] === undefined ? 1 : counts[item] + 1
    }

    return counts;
}

