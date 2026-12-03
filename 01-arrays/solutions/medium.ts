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
  return nums.reduce((sum, n) => (n % 2 === 0 ? sum + n * n : sum), 0);
}

/**
 * #37 · frequency
 * Returnează un obiect cu de câte ori apare fiecare string.
 *
 * @example frequency(["a", "b", "a"]) // { a: 2, b: 1 }
 * 💡 Hint: reduce cu acumulator Record<string, number>
 */
export function frequency(words: string[]): Record<string, number> {
  return words.reduce<Record<string, number>>((acc, w) => {
    acc[w] = (acc[w] ?? 0) + 1;
    return acc;
  }, {});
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
  return arr.reduce(
    (acc, item) => {
      const key = keyFn(item);
      (acc[key] ??= []).push(item);
      return acc;
    },
    {} as Record<K, T[]>,
  );
}

/**
 * #39 · chunk
 * Împarte array-ul în bucăți de mărime `size` (ultima poate fi mai mică).
 *
 * @example chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
 * 💡 Hint: for cu pas `size` + slice, sau Array.from
 */
export function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * #40 · zip
 * Combină două array-uri în perechi. Lungimea rezultatului = lungimea celui mai scurt.
 *
 * @example zip([1, 2, 3], ["a", "b"]) // [[1, "a"], [2, "b"]]
 */
export function zip<A, B>(a: A[], b: B[]): [A, B][] {
  const len = Math.min(a.length, b.length);
  return Array.from({ length: len }, (_, i) => [a[i]!, b[i]!]);
}

/**
 * #41 · unzip
 * Inversul lui zip.
 *
 * @example unzip([[1, "a"], [2, "b"]]) // [[1, 2], ["a", "b"]]
 */
export function unzip<A, B>(pairs: [A, B][]): [A[], B[]] {
  return [pairs.map(([a]) => a), pairs.map(([, b]) => b)];
}

/**
 * #42 · difference
 * Elementele din `a` care NU sunt în `b`. Țintă: O(n + m), nu O(n * m).
 *
 * @example difference([1, 2, 3, 4], [2, 4]) // [1, 3]
 * 💡 Hint: Set pentru lookup
 */
export function difference<T>(a: T[], b: T[]): T[] {
  const exclude = new Set(b);
  return a.filter((x) => !exclude.has(x));
}

/**
 * #43 · intersection
 * Elementele comune, fără duplicate, în ordinea din `a`.
 *
 * @example intersection([1, 2, 2, 3], [2, 3, 4]) // [2, 3]
 */
export function intersection<T>(a: T[], b: T[]): T[] {
  const inB = new Set(b);
  return [...new Set(a)].filter((x) => inB.has(x));
}

/**
 * #44 · union
 * Toate elementele din ambele, fără duplicate, în ordinea primei apariții.
 *
 * @example union([1, 2], [2, 3]) // [1, 2, 3]
 */
export function union<T>(a: T[], b: T[]): T[] {
  return [...new Set([...a, ...b])];
}

/**
 * #45 · uniqueBy
 * Elimină duplicatele după o cheie, păstrând PRIMA apariție.
 *
 * @example uniqueBy(users, u => u.email)
 * 💡 Hint: Set cu cheile deja văzute
 */
export function uniqueBy<T, K>(arr: T[], keyFn: (item: T) => K): T[] {
  const seen = new Set<K>();
  return arr.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * #46 · partition
 * Împarte în [cele care trec testul, cele care nu trec]. O singură trecere.
 *
 * @example partition([1, 2, 3, 4], n => n % 2 === 0) // [[2, 4], [1, 3]]
 */
export function partition<T>(arr: T[], predicate: (item: T) => boolean): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  for (const item of arr) {
    (predicate(item) ? pass : fail).push(item);
  }
  return [pass, fail];
}

/**
 * #47 · countBy
 * Câte elemente sunt în fiecare categorie.
 *
 * @example countBy(users, u => u.role) // { admin: 1, editor: 2, viewer: 1 }
 */
export function countBy<T>(arr: T[], keyFn: (item: T) => string): Record<string, number> {
  const result: Record<string, number> = {};
  for (const item of arr) {
    const key = keyFn(item);
    result[key] = (result[key] ?? 0) + 1;
  }
  return result;
}

/**
 * #48 · sortUsers
 * Sortează după age DEScrescător; la vârstă egală, după name crescător.
 * Nu modifica originalul.
 *
 * 💡 Hint: comparator care returnează prima diferență nenulă
 */
export function sortUsers(users: User[]): User[] {
  return users.toSorted((a, b) => b.age - a.age || a.name.localeCompare(b.name));
}

/**
 * #49 · topN
 * Cele mai mari `n` numere, în ordine descrescătoare. Nu modifica originalul.
 *
 * @example topN([5, 1, 9, 3, 7], 3) // [9, 7, 5]
 */
export function topN(nums: number[], n: number): number[] {
  return nums.toSorted((a, b) => b - a).slice(0, n);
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
  let first = -Infinity;
  let second = -Infinity;
  for (const n of nums) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n < first && n > second) {
      second = n;
    }
  }
  return second === -Infinity ? undefined : second;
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
  const n = arr.length;
  if (n === 0) return [];
  const shift = ((k % n) + n) % n;
  return [...arr.slice(n - shift), ...arr.slice(0, n - shift)];
}

/**
 * #52 · transpose
 * Transpune o matrice (rândurile devin coloane).
 *
 * @example transpose([[1, 2, 3], [4, 5, 6]]) // [[1, 4], [2, 5], [3, 6]]
 */
export function transpose<T>(matrix: T[][]): T[][] {
  if (matrix.length === 0) return [];
  return matrix[0]!.map((_, col) => matrix.map((row) => row[col]!));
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
  return (arr as unknown[]).flat(Infinity) as T[];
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
  const counts = new Map<T, number>();
  for (const x of arr) counts.set(x, (counts.get(x) ?? 0) + 1);
  let best: T | undefined;
  let bestCount = 0;
  for (const [value, count] of counts) {
    if (count > bestCount) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}

/**
 * #55 · indexById
 * Transformă lista într-un obiect indexat după id, pentru lookup O(1).
 * (Pattern foarte des în Redux / normalizarea datelor.)
 *
 * @example indexById([{ id: 1, ... }, { id: 2, ... }]) // { 1: {...}, 2: {...} }
 */
export function indexById<T extends { id: number }>(arr: T[]): Record<number, T> {
  return Object.fromEntries(arr.map((item) => [item.id, item]));
}

/**
 * #56 · pluck
 * Extrage valoarea unei chei din fiecare obiect. Tipul returnat trebuie să fie corect!
 *
 * @example pluck(users, "email") // string[]
 * 💡 Hint: K extends keyof T, returnează T[K][]
 */
export function pluck<T, K extends keyof T>(arr: T[], key: K): T[K][] {
  return arr.map((item) => item[key]);
}

/**
 * #57 · runningSum
 * Suma cumulativă (prefix sums).
 *
 * @example runningSum([1, 2, 3, 4]) // [1, 3, 6, 10]
 */
export function runningSum(nums: number[]): number[] {
  let sum = 0;
  return nums.map((n) => (sum += n));
}

/**
 * #58 · twoSum
 * Returnează indicii [i, j] (i < j) a două numere care adunate dau `target`.
 * Dacă nu există → null. Țintă: O(n) cu Map, nu O(n²).
 *
 * @example twoSum([2, 7, 11, 15], 9) // [0, 1]
 */
export function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>(); // valoare → index
  for (let j = 0; j < nums.length; j++) {
    const need = target - nums[j]!;
    const i = seen.get(need);
    if (i !== undefined) return [i, j];
    seen.set(nums[j]!, j);
  }
  return null;
}

/**
 * #59 · moveZerosToEnd
 * Mută toate zerourile la final, păstrând ordinea celorlalte. Fără mutație.
 *
 * @example moveZerosToEnd([0, 1, 0, 3, 12]) // [1, 3, 12, 0, 0]
 */
export function moveZerosToEnd(nums: number[]): number[] {
  const nonZero = nums.filter((n) => n !== 0);
  return [...nonZero, ...new Array<number>(nums.length - nonZero.length).fill(0)];
}

/**
 * #60 · findDuplicates
 * Valorile care apar de mai multe ori, fiecare o singură dată,
 * în ordinea în care devin duplicate.
 *
 * @example findDuplicates([1, 2, 3, 2, 1, 2]) // [2, 1]
 */
export function findDuplicates<T>(arr: T[]): T[] {
  const seen = new Set<T>();
  const dupes = new Set<T>();
  for (const x of arr) {
    if (seen.has(x)) dupes.add(x);
    else seen.add(x);
  }
  return [...dupes];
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
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  return expected - nums.reduce((s, x) => s + x, 0);
}

/**
 * #62 · arraysEqual
 * Egalitate shallow: aceeași lungime și aceleași elemente pe aceleași poziții (===).
 * De ce `[1,2] === [1,2]` e false?
 *
 * @example arraysEqual([1, 2], [1, 2]) // true
 */
export function arraysEqual<T>(a: T[], b: T[]): boolean {
  return a.length === b.length && a.every((x, i) => x === b[i]);
}

/**
 * #63 · sumByCategory
 * Totalul `amount` pe fiecare categorie.
 *
 * @example sumByCategory([{ category: "food", amount: 10 }, { category: "food", amount: 5 }])
 * // { food: 15 }
 */
export function sumByCategory(transactions: Transaction[]): Record<string, number> {
  return transactions.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount;
    return acc;
  }, {});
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
  const total = items.reduce((sum, { price, qty, discount = 0 }) => sum + price * qty * (1 - discount), 0);
  return Math.round(total * 100) / 100;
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
  const start = (page - 1) * pageSize;
  return {
    items: page < 1 ? [] : arr.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems: arr.length,
    totalPages: Math.ceil(arr.length / pageSize),
  };
}

/**
 * #66 · searchUsers
 * Filtrează userii ACTIVI al căror name SAU email conține `query` (case-insensitive).
 * Query gol (sau doar spații) → toți userii activi.
 */
export function searchUsers(users: User[], query: string): User[] {
  const q = query.trim().toLowerCase();
  return users.filter(
    (u) => u.active && (u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)),
  );
}

/**
 * #67 · consecutiveGroups
 * Primești un array SORTAT de numere întregi. Grupează secvențele consecutive.
 *
 * @example consecutiveGroups([1, 2, 3, 5, 6, 9]) // [[1, 2, 3], [5, 6], [9]]
 */
export function consecutiveGroups(nums: number[]): number[][] {
  const groups: number[][] = [];
  for (const n of nums) {
    const last = groups.at(-1);
    if (last && last.at(-1)! + 1 === n) last.push(n);
    else groups.push([n]);
  }
  return groups;
}

/**
 * #68 · everyNth
 * Fiecare al n-lea element (al n-lea, al 2n-lea, ...).
 *
 * @example everyNth([1, 2, 3, 4, 5, 6, 7], 3) // [3, 6]
 */
export function everyNth<T>(arr: T[], n: number): T[] {
  return arr.filter((_, i) => (i + 1) % n === 0);
}

/**
 * #69 · interleave
 * Alternează elementele din a și b; ce rămâne din cel mai lung se adaugă la final.
 *
 * @example interleave([1, 3, 5, 7], [2, 4]) // [1, 2, 3, 4, 5, 7]
 */
export function interleave<T>(a: T[], b: T[]): T[] {
  const result: T[] = [];
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i++) {
    if (i < a.length) result.push(a[i]!);
    if (i < b.length) result.push(b[i]!);
  }
  return result;
}

/**
 * #70 · runLengthEncode
 * Comprimă secvențele de elemente identice ALĂTURATE în perechi [valoare, câte].
 *
 * @example runLengthEncode(["a", "a", "b", "c", "c", "c", "a"])
 * // [["a", 2], ["b", 1], ["c", 3], ["a", 1]]
 */
export function runLengthEncode<T>(arr: T[]): [T, number][] {
  const result: [T, number][] = [];
  for (const x of arr) {
    const last = result.at(-1);
    if (last && last[0] === x) last[1]++;
    else result.push([x, 1]);
  }
  return result;
}
