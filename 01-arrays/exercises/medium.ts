// 👉 FIȘIERUL TĂU DE LUCRU: înlocuiește fiecare `throw` cu soluția ta.
//    Rulează testele cu: npm test (sau npm run test:arrays / test:objects)

// ============================================================
//  ARRAYS · MEDIUM (#36 – #70)
//  Scop: combini metode, folosești reduce, Set/Map pentru lookup O(1),
//  gândești complexitatea. Exact tipul de întrebări din primul tehnic.
// ============================================================

import type { CartItem, NestedArray, Page, Transaction, User } from "../types";

/**
 * #36 · sumOfEvenSquares
 * Suma pătratelor numerelor pare.
 *
 * @example sumOfEvenSquares([1, 2, 3, 4]) // 4 + 16 = 20
 * 💡 Hint: filter → map → reduce (sau doar reduce, într-o trecere)
 */
export function sumOfEvenSquares(nums: number[]): number {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: sumOfEvenSquares");
}

/**
 * #37 · frequency
 * Returnează un obiect cu de câte ori apare fiecare string.
 *
 * @example frequency(["a", "b", "a"]) // { a: 2, b: 1 }
 * 💡 Hint: reduce cu acumulator Record<string, number>
 */
export function frequency(words: string[]): Record<string, number> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: frequency");
}

/**
 * #38 · groupBy
 * Grupează elementele după cheia returnată de `keyFn`.
 * Implementează-l TU cu reduce (nu folosi Object.groupBy).
 *
 * @example groupBy([1, 2, 3, 4], n => (n % 2 ? "odd" : "even")) // { odd: [1, 3], even: [2, 4] }
 * 💡 Hint: generic K extends PropertyKey
 */
export function groupBy<T, K extends PropertyKey>(arr: T[], keyFn: (item: T) => K): Record<K, T[]> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: groupBy");
}

/**
 * #39 · chunk
 * Împarte array-ul în bucăți de mărime `size` (ultima poate fi mai mică).
 *
 * @example chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
 * 💡 Hint: for cu pas `size` + slice, sau Array.from
 */
export function chunk<T>(arr: T[], size: number): T[][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: chunk");
}

/**
 * #40 · zip
 * Combină două array-uri în perechi. Lungimea rezultatului = lungimea celui mai scurt.
 *
 * @example zip([1, 2, 3], ["a", "b"]) // [[1, "a"], [2, "b"]]
 */
export function zip<A, B>(a: A[], b: B[]): [A, B][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: zip");
}

/**
 * #41 · unzip
 * Inversul lui zip.
 *
 * @example unzip([[1, "a"], [2, "b"]]) // [[1, 2], ["a", "b"]]
 */
export function unzip<A, B>(pairs: [A, B][]): [A[], B[]] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: unzip");
}

/**
 * #42 · difference
 * Elementele din `a` care NU sunt în `b`. Țintă: O(n + m), nu O(n * m).
 *
 * @example difference([1, 2, 3, 4], [2, 4]) // [1, 3]
 * 💡 Hint: Set pentru lookup
 */
export function difference<T>(a: T[], b: T[]): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: difference");
}

/**
 * #43 · intersection
 * Elementele comune, fără duplicate, în ordinea din `a`.
 *
 * @example intersection([1, 2, 2, 3], [2, 3, 4]) // [2, 3]
 */
export function intersection<T>(a: T[], b: T[]): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: intersection");
}

/**
 * #44 · union
 * Toate elementele din ambele, fără duplicate, în ordinea primei apariții.
 *
 * @example union([1, 2], [2, 3]) // [1, 2, 3]
 */
export function union<T>(a: T[], b: T[]): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: union");
}

/**
 * #45 · uniqueBy
 * Elimină duplicatele după o cheie, păstrând PRIMA apariție.
 *
 * @example uniqueBy(users, u => u.email)
 * 💡 Hint: Set cu cheile deja văzute
 */
export function uniqueBy<T, K>(arr: T[], keyFn: (item: T) => K): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: uniqueBy");
}

/**
 * #46 · partition
 * Împarte în [cele care trec testul, cele care nu trec]. O singură trecere.
 *
 * @example partition([1, 2, 3, 4], n => n % 2 === 0) // [[2, 4], [1, 3]]
 */
export function partition<T>(arr: T[], predicate: (item: T) => boolean): [T[], T[]] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: partition");
}

/**
 * #47 · countBy
 * Câte elemente sunt în fiecare categorie.
 *
 * @example countBy(users, u => u.role) // { admin: 1, editor: 2, viewer: 1 }
 */
export function countBy<T>(arr: T[], keyFn: (item: T) => string): Record<string, number> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: countBy");
}

/**
 * #48 · sortUsers
 * Sortează după age DEScrescător; la vârstă egală, după name crescător.
 * Nu modifica originalul.
 *
 * 💡 Hint: comparator care returnează prima diferență nenulă
 */
export function sortUsers(users: User[]): User[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: sortUsers");
}

/**
 * #49 · topN
 * Cele mai mari `n` numere, în ordine descrescătoare. Nu modifica originalul.
 *
 * @example topN([5, 1, 9, 3, 7], 3) // [9, 7, 5]
 */
export function topN(nums: number[], n: number): number[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: topN");
}

/**
 * #50 · secondLargest
 * Al doilea cel mai mare număr DISTINCT. Dacă nu există → undefined.
 * Țintă: O(n), fără sortare.
 *
 * @example secondLargest([5, 9, 9, 3]) // 5
 * @example secondLargest([4, 4])       // undefined
 */
export function secondLargest(nums: number[]): number | undefined {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: secondLargest");
}

/**
 * #51 · rotateRight
 * Rotește la dreapta cu `k` poziții. `k` poate fi > length sau negativ (rotire la stânga).
 *
 * @example rotateRight([1, 2, 3, 4, 5], 2)  // [4, 5, 1, 2, 3]
 * @example rotateRight([1, 2, 3, 4, 5], -1) // [2, 3, 4, 5, 1]
 * 💡 Hint: modulo, apoi slice
 */
export function rotateRight<T>(arr: T[], k: number): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: rotateRight");
}

/**
 * #52 · transpose
 * Transpune o matrice (rândurile devin coloane).
 *
 * @example transpose([[1, 2, 3], [4, 5, 6]]) // [[1, 4], [2, 5], [3, 6]]
 */
export function transpose<T>(matrix: T[][]): T[][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: transpose");
}

/**
 * #53 · flattenDeep
 * Aplatizează complet, la orice adâncime.
 *
 * @example flattenDeep([1, [2, [3, [4]]], 5]) // [1, 2, 3, 4, 5]
 * 💡 Hint: flat acceptă un argument `depth`. Ce valoare înseamnă „oricât de adânc”?
 *          TS nu poate deduce tipul aici: e ok un cast, ex. (arr as unknown[]).flat(...) as T[]
 */
export function flattenDeep<T>(arr: NestedArray<T>): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: flattenDeep");
}

/**
 * #54 · mostFrequent
 * Elementul cu cele mai multe apariții. La egalitate → cel care a apărut primul.
 * Array gol → undefined.
 *
 * @example mostFrequent(["a", "b", "b", "a", "c"]) // "a"
 * 💡 Hint: Map păstrează ordinea inserării
 */
export function mostFrequent<T>(arr: T[]): T | undefined {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: mostFrequent");
}

/**
 * #55 · indexById
 * Transformă lista într-un obiect indexat după id, pentru lookup O(1).
 * (Pattern foarte des în Redux / normalizarea datelor.)
 *
 * @example indexById([{ id: 1, ... }, { id: 2, ... }]) // { 1: {...}, 2: {...} }
 */
export function indexById<T extends { id: number }>(arr: T[]): Record<number, T> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: indexById");
}

/**
 * #56 · pluck
 * Extrage valoarea unei chei din fiecare obiect. Tipul returnat trebuie să fie corect!
 *
 * @example pluck(users, "email") // string[]
 * 💡 Hint: K extends keyof T, returnează T[K][]
 */
export function pluck<T, K extends keyof T>(arr: T[], key: K): T[K][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: pluck");
}

/**
 * #57 · runningSum
 * Suma cumulativă (prefix sums).
 *
 * @example runningSum([1, 2, 3, 4]) // [1, 3, 6, 10]
 */
export function runningSum(nums: number[]): number[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: runningSum");
}

/**
 * #58 · twoSum
 * Returnează indicii [i, j] (i < j) a două numere care adunate dau `target`.
 * Dacă nu există → null. Țintă: O(n) cu Map, nu O(n²).
 *
 * @example twoSum([2, 7, 11, 15], 9) // [0, 1]
 */
export function twoSum(nums: number[], target: number): [number, number] | null {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: twoSum");
}

/**
 * #59 · moveZerosToEnd
 * Mută toate zerourile la final, păstrând ordinea celorlalte. Fără mutație.
 *
 * @example moveZerosToEnd([0, 1, 0, 3, 12]) // [1, 3, 12, 0, 0]
 */
export function moveZerosToEnd(nums: number[]): number[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: moveZerosToEnd");
}

/**
 * #60 · findDuplicates
 * Valorile care apar de mai multe ori, fiecare o singură dată,
 * în ordinea în care devin duplicate.
 *
 * @example findDuplicates([1, 2, 3, 2, 1, 2]) // [2, 1]
 */
export function findDuplicates<T>(arr: T[]): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: findDuplicates");
}

/**
 * #61 · missingNumber
 * Array-ul conține n numere distincte din intervalul 0..n. Unul lipsește. Care?
 * Țintă: O(n) timp, O(1) memorie.
 *
 * @example missingNumber([3, 0, 1]) // 2
 * 💡 Hint: suma 0..n = n(n+1)/2
 */
export function missingNumber(nums: number[]): number {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: missingNumber");
}

/**
 * #62 · arraysEqual
 * Egalitate shallow: aceeași lungime și aceleași elemente pe aceleași poziții (===).
 * De ce `[1,2] === [1,2]` e false?
 *
 * @example arraysEqual([1, 2], [1, 2]) // true
 */
export function arraysEqual<T>(a: T[], b: T[]): boolean {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: arraysEqual");
}

/**
 * #63 · sumByCategory
 * Totalul `amount` pe fiecare categorie.
 *
 * @example sumByCategory([{ category: "food", amount: 10 }, { category: "food", amount: 5 }])
 * // { food: 15 }
 */
export function sumByCategory(transactions: Transaction[]): Record<string, number> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: sumByCategory");
}

/**
 * #64 · cartTotal
 * Totalul coșului: suma (price * qty * (1 - discount)). discount lipsă = 0.
 * Rotunjește rezultatul la 2 zecimale.
 *
 * @example cartTotal([{ name: "A", price: 10, qty: 2 }, { name: "B", price: 100, qty: 1, discount: 0.1 }])
 * // 110
 */
export function cartTotal(items: CartItem[]): number {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: cartTotal");
}

/**
 * #65 · paginate
 * Returnează pagina `page` (începe de la 1) cu `pageSize` elemente + metadate.
 * Dacă pagina nu există → items: [].
 *
 * @example paginate([1,2,3,4,5], 2, 2)
 * // { items: [3, 4], page: 2, pageSize: 2, totalItems: 5, totalPages: 3 }
 */
export function paginate<T>(arr: T[], page: number, pageSize: number): Page<T> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: paginate");
}

/**
 * #66 · searchUsers
 * Filtrează userii ACTIVI al căror name SAU email conține `query` (case-insensitive).
 * Query gol (sau doar spații) → toți userii activi.
 */
export function searchUsers(users: User[], query: string): User[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: searchUsers");
}

/**
 * #67 · consecutiveGroups
 * Primești un array SORTAT de numere întregi. Grupează secvențele consecutive.
 *
 * @example consecutiveGroups([1, 2, 3, 5, 6, 9]) // [[1, 2, 3], [5, 6], [9]]
 */
export function consecutiveGroups(nums: number[]): number[][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: consecutiveGroups");
}

/**
 * #68 · everyNth
 * Fiecare al n-lea element (al n-lea, al 2n-lea, ...).
 *
 * @example everyNth([1, 2, 3, 4, 5, 6, 7], 3) // [3, 6]
 */
export function everyNth<T>(arr: T[], n: number): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: everyNth");
}

/**
 * #69 · interleave
 * Alternează elementele din a și b; ce rămâne din cel mai lung se adaugă la final.
 *
 * @example interleave([1, 3, 5, 7], [2, 4]) // [1, 2, 3, 4, 5, 7]
 */
export function interleave<T>(a: T[], b: T[]): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: interleave");
}

/**
 * #70 · runLengthEncode
 * Comprimă secvențele de elemente identice ALĂTURATE în perechi [valoare, câte].
 *
 * @example runLengthEncode(["a", "a", "b", "c", "c", "c", "a"])
 * // [["a", 2], ["b", 1], ["c", 3], ["a", 1]]
 */
export function runLengthEncode<T>(arr: T[]): [T, number][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: runLengthEncode");
}
