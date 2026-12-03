// 👉 FIȘIERUL TĂU DE LUCRU: înlocuiește fiecare `throw` cu soluția ta.
//    Rulează testele cu: npm test (sau npm run test:arrays / test:objects)

// ============================================================
//  OBJECTS · MAP · SET · MEDIUM (#21 – #40)
//  Scop: transformări de obiecte (entries → map/filter → fromEntries),
//  Map/Set pentru numărare și lookup, update-uri imutabile, recursivitate.
// ============================================================

import type { Entity, Normalized } from "../types";

/**
 * #21 · mapValues
 * Aplică `fn` pe fiecare valoare, păstrând cheile.
 *
 * @example mapValues({ a: 1, b: 2 }, n => n * 10) // { a: 10, b: 20 }
 * 💡 Hint: Object.entries → map → Object.fromEntries (pattern-ul de bază pentru obiecte!)
 */
export function mapValues<V, R>(obj: Record<string, V>, fn: (value: V, key: string) => R): Record<string, R> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: mapValues");
}

/**
 * #22 · filterObject
 * Păstrează doar perechile pentru care `predicate(value, key)` e true.
 *
 * @example filterObject({ a: 1, b: 0, c: 3 }, v => v > 0) // { a: 1, c: 3 }
 */
export function filterObject<V>(
  obj: Record<string, V>,
  predicate: (value: V, key: string) => boolean,
): Record<string, V> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: filterObject");
}

/**
 * #23 · sortByValueDesc
 * Returnează perechile [cheie, valoare] sortate după valoare DESC; la egalitate după cheie ASC.
 *
 * @example sortByValueDesc({ js: 5, ts: 9, go: 5 }) // [["ts", 9], ["go", 5], ["js", 5]]
 * 💡 Hint: Object.entries + toSorted
 */
export function sortByValueDesc(obj: Record<string, number>): [string, number][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: sortByValueDesc");
}

/**
 * #24 · countWords
 * Numără cuvintele dintr-un text: lowercase, ignoră punctuația. Returnează un Map
 * (în ordinea primei apariții).
 *
 * @example countWords("Salut, lume! Salut din nou.") // Map { salut → 2, lume → 1, din → 1, nou → 1 }
 * 💡 Hint: toLowerCase + match(/[\p{L}\p{N}]+/gu) (prinde și diacriticele) + Map
 */
export function countWords(text: string): Map<string, number> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: countWords");
}

/**
 * #25 · groupByToMap
 * Ca groupBy, dar returnează un Map, deci cheia poate fi ORICE (număr, boolean, obiect).
 *
 * @example groupByToMap([1, 2, 3, 4], n => n % 2 === 0) // Map { false → [1, 3], true → [2, 4] }
 * 💡 Hint: Map.get ?? []; sau Map.groupBy (ES2024), dar încearcă întâi manual
 */
export function groupByToMap<T, K>(arr: T[], keyFn: (item: T) => K): Map<K, T[]> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: groupByToMap");
}

/**
 * #26 · shallowEqual
 * Aceleași chei și aceleași valori (===) la primul nivel.
 * (Asta face React.memo / PureComponent ca să decidă dacă re-randează.)
 *
 * @example shallowEqual({ a: 1, b: "x" }, { b: "x", a: 1 }) // true
 * @example shallowEqual({ a: {} }, { a: {} })               // false (referințe diferite)
 */
export function shallowEqual(a: Record<string, unknown>, b: Record<string, unknown>): boolean {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: shallowEqual");
}

/**
 * #27 · changedFields
 * Ce câmpuri s-au schimbat între două versiuni (shallow)? Include și cheile adăugate
 * sau șterse (valoarea lipsă = undefined). Util pentru „audit log” sau un PATCH request.
 *
 * @example changedFields({ name: "Ana", age: 20 }, { name: "Ana", age: 21, city: "Cluj" })
 * // { age: { from: 20, to: 21 }, city: { from: undefined, to: "Cluj" } }
 * 💡 Hint: new Set([...Object.keys(a), ...Object.keys(b)])
 */
export function changedFields(
  before: Record<string, unknown>,
  after: Record<string, unknown>,
): Record<string, { from: unknown; to: unknown }> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: changedFields");
}

/**
 * #28 · flattenObject
 * Aplatizează un obiect imbricat în chei cu punct. Array-urile și null sunt valori (nu intri în ele).
 * Obiectele goale dispar.
 *
 * @example flattenObject({ a: 1, b: { c: 2, d: { e: 3 } }, f: [1, 2] })
 * // { a: 1, "b.c": 2, "b.d.e": 3, f: [1, 2] }
 * 💡 Hint: recursivitate + Object.entries + flatMap (sau reduce). Parametru `prefix`.
 */
export function flattenObject(obj: Record<string, unknown>, prefix = ""): Record<string, unknown> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: flattenObject");
}

/**
 * #29 · parseQueryString
 * Parsează un query string. `?` de la început e opțional. Valorile se decodează.
 * O cheie care apare de mai multe ori → array de valori.
 *
 * @example parseQueryString("?q=laptop%20gaming&tag=a&tag=b") // { q: "laptop gaming", tag: ["a", "b"] }
 * 💡 Hint: URLSearchParams + un for...of peste el; sau split("&") + split("=")
 */
export function parseQueryString(qs: string): Record<string, string | string[]> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: parseQueryString");
}

/**
 * #30 · setOperations
 * Calculează reuniunea, intersecția și diferența (a − b) a două Set-uri.
 *
 * @example setOperations(new Set([1, 2, 3]), new Set([2, 3, 4]))
 * // { union: Set{1,2,3,4}, intersection: Set{2,3}, difference: Set{1} }
 * 💡 Hint: spread + filter + has. (În Node 22+ există a.union(b) etc., dar fă-l manual.)
 */
export function setOperations<T>(a: Set<T>, b: Set<T>): { union: Set<T>; intersection: Set<T>; difference: Set<T> } {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: setOperations");
}

/**
 * #31 · isSubset
 * true dacă toate elementele din `a` sunt și în `b`.
 *
 * @example isSubset(new Set(["read"]), new Set(["read", "write"])) // true
 */
export function isSubset<T>(a: Set<T>, b: Set<T>): boolean {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: isSubset");
}

/**
 * #32 · firstUniqueChar
 * Indexul primului caracter care apare O SINGURĂ dată, sau -1.
 *
 * @example firstUniqueChar("leetcode")     // 0
 * @example firstUniqueChar("loveleetcode") // 2
 * 💡 Hint: o trecere ca să numeri (Map), a doua ca să găsești. O(n).
 */
export function firstUniqueChar(s: string): number {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: firstUniqueChar");
}

/**
 * #33 · memoize
 * Returnează o versiune a lui `fn` care ține minte rezultatele (cache) după argument.
 * La al doilea apel cu același argument, `fn` NU se mai apelează.
 *
 * @example const slowSquare = (n: number) => n * n;
 *          const fast = memoize(slowSquare); fast(4); fast(4); // slowSquare rulează o singură dată
 * 💡 Hint: closure + Map. De ce Map și nu {} ? (gândește-te la cheile 1 și "1")
 */
export function memoize<A, R>(fn: (arg: A) => R): (arg: A) => R {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: memoize");
}

/**
 * #34 · getPath
 * Citește o valoare după un path cu puncte (indicii de array merg și ei), ca lodash.get.
 * Dacă ceva lipsește pe drum → `defaultValue`.
 *
 * @example getPath({ a: { b: [{ c: 5 }] } }, "a.b.0.c")    // 5
 * @example getPath({ a: null }, "a.b.c", "N/A")          // "N/A"
 * 💡 Hint: split(".") + reduce cu ?.
 */
export function getPath(obj: unknown, path: string, defaultValue?: unknown): unknown {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: getPath");
}

/**
 * #35 · normalize
 * Normalizează o listă (ca în Redux Toolkit / entity adapter):
 * { byId: { [id]: entitate }, allIds: [id-uri în ordinea din listă] }
 * La id-uri duplicate câștigă ultima apariție, dar id-ul apare o singură dată în allIds.
 *
 * @example normalize([{ id: 1, name: "A" }, { id: 2, name: "B" }])
 * // { byId: { 1: {...}, 2: {...} }, allIds: [1, 2] }
 */
export function normalize<T extends Entity>(items: T[]): Normalized<T> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: normalize");
}

/**
 * #36 · groupKeysByValue
 * Grupează cheile după valoarea lor.
 *
 * @example groupKeysByValue({ ana: "admin", dan: "user", ioana: "admin" })
 * // { admin: ["ana", "ioana"], user: ["dan"] }
 */
export function groupKeysByValue(obj: Record<string, string | number>): Record<string, string[]> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: groupKeysByValue");
}

/**
 * #37 · mergeCounts
 * Adună mai multe obiecte de numărare.
 *
 * @example mergeCounts({ a: 1, b: 2 }, { b: 3, c: 1 }) // { a: 1, b: 5, c: 1 }
 */
export function mergeCounts(...records: Record<string, number>[]): Record<string, number> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: mergeCounts");
}

/**
 * #38 · deepFreeze
 * Object.freeze e SHALLOW. Scrie deepFreeze: îngheață obiectul și tot ce e în el
 * (obiecte și array-uri, la orice adâncime). Returnează același obiect.
 *
 * 💡 Hint: Object.values + recursivitate; Object.isFrozen pentru verificare
 */
export function deepFreeze<T>(obj: T): T {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: deepFreeze");
}

/**
 * #39 · topEntries
 * Primele `n` intrări dintr-un Map<string, number>, după valoare DESC (egalitate → cheie ASC).
 *
 * @example topEntries(new Map([["a", 1], ["b", 5], ["c", 3]]), 2) // [["b", 5], ["c", 3]]
 * 💡 Hint: [...map] sau [...map.entries()] → toSorted → slice
 */
export function topEntries(map: Map<string, number>, n: number): [string, number][] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: topEntries");
}

/**
 * #40 · mergeById
 * Unește două liste de entități după id (ex. date din cache + date noi de la API):
 * - entitățile cu același id se combină: câmpurile din `incoming` câștigă
 * - ordinea: întâi ordinea din `current`, apoi entitățile noi din `incoming`
 *
 * @example mergeById([{ id: 1, name: "A", x: 1 }], [{ id: 1, name: "A2" }, { id: 2, name: "B" }])
 * // [{ id: 1, name: "A2", x: 1 }, { id: 2, name: "B" }]
 * 💡 Hint: Map<id, entitate> (păstrează ordinea inserării!) + spread
 */
export function mergeById<T extends { id: number }>(current: T[], incoming: Partial<T>[]): T[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: mergeById");
}
