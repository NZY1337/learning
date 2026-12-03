// 👉 FIȘIERUL TĂU DE LUCRU: înlocuiește fiecare `throw` cu soluția ta.
//    Rulează testele cu: npm test (sau npm run test:arrays / test:objects)

// ============================================================
//  OBJECTS · MAP · SET · EASY (#01 – #20)
//  Scop: Object.keys/values/entries/fromEntries, spread, destructuring,
//  optional chaining, Set și Map de bază.
//  Regulă: NU modifica obiectele primite (decât dacă enunțul cere).
// ============================================================

import type { Config, Profile } from "../types";

/**
 * #01 · sumValues
 * Suma tuturor valorilor unui obiect.
 *
 * @example sumValues({ a: 1, b: 2, c: 3 }) // 6
 * 💡 Hint: Object.values + reduce
 */
export function sumValues(obj: Record<string, number>): number {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: sumValues");
}

/**
 * #02 · keysWithValue
 * Cheile care au exact valoarea `value`.
 *
 * @example keysWithValue({ a: 1, b: 2, c: 1 }, 1) // ["a", "c"]
 * 💡 Hint: Object.entries + filter + map (sau Object.keys + filter)
 */
export function keysWithValue(obj: Record<string, unknown>, value: unknown): string[] {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: keysWithValue");
}

/**
 * #03 · toQueryString
 * Transformă un obiect în query string. Valorile se encodează cu encodeURIComponent.
 *
 * @example toQueryString({ q: "laptop gaming", page: 2 }) // "q=laptop%20gaming&page=2"
 * 💡 Hint: Object.entries + map + join (bonus: new URLSearchParams(...) — ce diferență vezi?)
 */
export function toQueryString(params: Record<string, string | number | boolean>): string {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: toQueryString");
}

/**
 * #04 · fromPairs
 * Construiește un obiect din perechi [cheie, valoare].
 *
 * @example fromPairs([["a", 1], ["b", 2]]) // { a: 1, b: 2 }
 * 💡 Hint: Object.fromEntries
 */
export function fromPairs<V>(pairs: [string, V][]): Record<string, V> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: fromPairs");
}

/**
 * #05 · hasOwnKey
 * true dacă obiectul are cheia `key` ca proprietate PROPRIE (nu moștenită din prototip).
 *
 * @example hasOwnKey({ a: undefined }, "a")   // true
 * @example hasOwnKey({}, "toString")          // false  ("toString" in {} este true!)
 * 💡 Hint: Object.hasOwn vs operatorul `in` vs obj[key] !== undefined
 */
export function hasOwnKey(obj: object, key: string): boolean {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: hasOwnKey");
}

/**
 * #06 · pick
 * Obiect nou doar cu cheile cerute (cele care există).
 *
 * @example pick({ id: 1, name: "Ana", email: "a@x.ro" }, ["id", "name"]) // { id: 1, name: "Ana" }
 * 💡 Hint: K extends keyof T, return Pick<T, K>. Object.fromEntries + map, sau un for.
 */
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: pick");
}

/**
 * #07 · omit
 * Obiect nou FĂRĂ cheile date.
 *
 * @example omit({ id: 1, name: "Ana", password: "x" }, ["password"]) // { id: 1, name: "Ana" }
 * 💡 Hint: Object.entries + filter + Object.fromEntries. Return Omit<T, K>.
 */
export function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: omit");
}

/**
 * #08 · removePassword
 * Returnează userul fără câmpul `password`. Folosește DESTRUCTURING cu rest.
 *
 * @example removePassword({ id: 1, name: "Ana", password: "x" }) // { id: 1, name: "Ana" }
 * 💡 Hint: const { password, ...rest } = user
 */
export function removePassword<T extends { password: string }>(user: T): Omit<T, "password"> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: removePassword");
}

/**
 * #09 · withDefaults
 * Completează opțiunile lipsă cu valorile implicite:
 * { theme: "light", language: "ro", pageSize: 20, notifications: true }
 *
 * @example withDefaults({ theme: "dark" }) // { theme: "dark", language: "ro", pageSize: 20, notifications: true }
 * 💡 Hint: spread: ordinea contează! Ce se întâmplă cu { pageSize: undefined }?
 *          (în testul ăsta undefined înseamnă „folosește default-ul”)
 */
export function withDefaults(options: Partial<Config>): Config {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: withDefaults");
}

/**
 * #10 · renameKey
 * Redenumește o cheie, fără să modifici originalul. Dacă cheia nu există → copie identică.
 *
 * @example renameKey({ first_name: "Ana", age: 20 }, "first_name", "firstName")
 * // { firstName: "Ana", age: 20 }
 */
export function renameKey(obj: Record<string, unknown>, oldKey: string, newKey: string): Record<string, unknown> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: renameKey");
}

/**
 * #11 · invert
 * Inversează cheile cu valorile.
 *
 * @example invert({ ro: "Romania", fr: "France" }) // { Romania: "ro", France: "fr" }
 * 💡 Hint: Object.entries + map([k, v] => [v, k]) + Object.fromEntries
 */
export function invert(obj: Record<string, string>): Record<string, string> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: invert");
}

/**
 * #12 · isEmptyObject
 * true dacă obiectul nu are nicio proprietate proprie.
 *
 * @example isEmptyObject({}) // true
 * 💡 Hint: de ce `obj === {}` e mereu false?
 */
export function isEmptyObject(obj: object): boolean {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: isEmptyObject");
}

/**
 * #13 · getCity
 * Returnează orașul userului sau "Necunoscut" dacă lipsește ceva pe drum.
 *
 * @example getCity({ id: 1, name: "Ana", email: "", address: { city: "Cluj" } }) // "Cluj"
 * @example getCity({ id: 1, name: "Ana", email: "" })                              // "Necunoscut"
 * 💡 Hint: optional chaining ?. și nullish coalescing ??  (de ce nu || ?)
 */
export function getCity(user: Profile): string {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: getCity");
}

/**
 * #14 · updateCity
 * Returnează un user NOU cu orașul schimbat. Nu modifica userul și nici address-ul original.
 * (Exact pattern-ul din React: setUser(prev => ...).)
 *
 * 💡 Hint: spread pe fiecare nivel: { ...user, address: { ...user.address, city } }
 */
export function updateCity(user: Profile, city: string): Profile {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: updateCity");
}

/**
 * #15 · countDistinct
 * Câte valori distincte sunt în array?
 *
 * @example countDistinct([1, 2, 2, 3, 3, 3]) // 3
 * 💡 Hint: new Set(...).size
 */
export function countDistinct<T>(arr: T[]): number {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: countDistinct");
}

/**
 * #16 · hasAll
 * true dacă set-ul conține TOATE valorile.
 *
 * @example hasAll(new Set(["read", "write"]), ["read"]) // true
 * 💡 Hint: every + has
 */
export function hasAll<T>(set: Set<T>, values: T[]): boolean {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: hasAll");
}

/**
 * #17 · objectToMap
 * Transformă un obiect într-un Map.
 *
 * @example objectToMap({ a: 1 }) // Map { "a" => 1 }
 * 💡 Hint: new Map(Object.entries(obj))
 */
export function objectToMap<V>(obj: Record<string, V>): Map<string, V> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: objectToMap");
}

/**
 * #18 · mapToObject
 * Transformă un Map cu chei string într-un obiect.
 *
 * 💡 Hint: Object.fromEntries acceptă orice iterabil de perechi, inclusiv un Map
 */
export function mapToObject<V>(map: Map<string, V>): Record<string, V> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: mapToObject");
}

/**
 * #19 · toggleInSet
 * Returnează un Set NOU: dacă valoarea există o scoate, altfel o adaugă.
 * Nu modifica set-ul original. (Ex.: id-urile selectate într-un tabel în React.)
 *
 * @example toggleInSet(new Set([1, 2]), 2) // Set {1}
 * @example toggleInSet(new Set([1, 2]), 3) // Set {1, 2, 3}
 */
export function toggleInSet<T>(set: Set<T>, value: T): Set<T> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: toggleInSet");
}

/**
 * #20 · mergeSettings
 * Unește mai multe obiecte de setări; cele de la final câștigă.
 *
 * @example mergeSettings({ a: 1 }, { b: 2 }, { a: 3 }) // { a: 3, b: 2 }
 * 💡 Hint: rest parameters + reduce cu spread, sau Object.assign({}, ...objs)
 */
export function mergeSettings(...objs: Record<string, unknown>[]): Record<string, unknown> {
  // ✍️ Scrie soluția aici
  throw new Error("TODO: mergeSettings");
}
