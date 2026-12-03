// ============================================================
//  OBJECTS · MAP · SET · HARD (#41 – #60)
//  Scop: probleme de interviu unde alegerea structurii (Object vs Map vs Set
//  vs WeakMap) face diferența: recursivitate pe obiecte, imutabilitate,
//  cache-uri, grafuri, closures cu state.
// ============================================================

import type {
  DeepDiffEntry,
  Emitter,
  History,
  Json,
  JsonObject,
  Listener,
  LRUCache,
  RateLimiter,
  RoleDefinition,
  StockOperation,
  StockResult,
  UserEvent,
} from "../types";

/**
 * #41 · deepEqual
 * Egalitate „în adâncime” pentru primitive, array-uri și obiecte simple.
 * - NaN e egal cu NaN
 * - un array nu e egal cu un obiect, chiar dacă au aceleași chei
 * - ordinea cheilor din obiecte NU contează; ordinea din array-uri contează
 *
 * @example deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }) // true
 * 💡 Hint: recursivitate; Array.isArray; Object.keys + every
 */
export function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b) || a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(
    (k) => Object.hasOwn(b, k) && deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]),
  );
}

/**
 * #42 · deepMerge
 * Unește `source` peste `target` în adâncime, FĂRĂ să modifici niciunul:
 * - dacă ambele valori sunt obiecte simple → le unești recursiv
 * - altfel (primitive, array-uri, null) → valoarea din `source` câștigă
 *
 * @example deepMerge({ ui: { theme: "light", font: 14 }, tags: [1] }, { ui: { theme: "dark" }, tags: [2] })
 * // { ui: { theme: "dark", font: 14 }, tags: [2] }
 */
export function deepMerge(target: JsonObject, source: JsonObject): JsonObject {
  const isPlain = (v: Json | undefined): v is JsonObject =>
    v !== null && typeof v === "object" && !Array.isArray(v);
  const result: JsonObject = { ...target };
  for (const [key, value] of Object.entries(source)) {
    const existing = result[key];
    result[key] = isPlain(existing) && isPlain(value) ? deepMerge(existing, value) : value;
  }
  return result;
}

/**
 * #43 · unflattenObject
 * Inversul lui flattenObject (#28 medium): cheile cu punct devin obiecte imbricate.
 *
 * @example unflattenObject({ a: 1, "b.c": 2, "b.d.e": 3 }) // { a: 1, b: { c: 2, d: { e: 3 } } }
 * 💡 Hint: pentru fiecare cheie: split(".") și „cobori”, creând obiecte cu ??= pe drum
 */
export function unflattenObject(flat: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [path, value] of Object.entries(flat)) {
    const keys = path.split(".");
    const lastKey = keys.pop()!;
    let node = result;
    for (const key of keys) {
      node = (node[key] ??= {}) as Record<string, unknown>;
    }
    node[lastKey] = value;
  }
  return result;
}

/**
 * #44 · setIn
 * Setează o valoare la un path, IMUTABIL, cu „structural sharing”:
 * - obiectele de pe drum sunt COPIATE (referințe noi)
 * - ramurile care nu sunt pe drum rămân ACELEAȘI referințe (asta face Redux/Immer)
 * - obiectele lipsă de pe drum se creează
 *
 * @example setIn({ a: { b: 1 }, c: { d: 2 } }, ["a", "b"], 5) // { a: { b: 5 }, c: <aceeași referință> }
 * 💡 Hint: recursiv: { ...obj, [head]: setIn(obj[head] ?? {}, rest, value) }
 */
export function setIn<T extends object>(obj: T, path: string[], value: unknown): T {
  if (path.length === 0) return value as T;
  const [head, ...rest] = path as [string, ...string[]];
  const current = obj as Record<string, unknown>;
  const child = current[head];
  const nextChild =
    rest.length === 0
      ? value
      : setIn((child !== null && typeof child === "object" ? child : {}) as object, rest, value);
  return { ...current, [head]: nextChild } as T;
}

/**
 * #45 · createLRUCache
 * Un cache LRU (Least Recently Used) cu capacitate fixă:
 * - get(key): returnează valoarea și marchează cheia ca „folosită recent”
 * - set(key, value): adaugă/actualizează și marchează ca recentă; dacă depășește capacitatea,
 *   scoate cheia folosită cel mai DEMULT
 * - keys(): cheile, de la cea mai veche la cea mai recentă
 * - size: numărul de elemente
 *
 * 💡 Hint: Map păstrează ordinea inserării. delete + set = „mută la final”.
 *          map.keys().next().value = cea mai veche cheie. Toate operațiile O(1)!
 */
export function createLRUCache<K, V>(capacity: number): LRUCache<K, V> {
  const map = new Map<K, V>();
  return {
    get(key) {
      if (!map.has(key)) return undefined;
      const value = map.get(key)!;
      map.delete(key);
      map.set(key, value);
      return value;
    },
    set(key, value) {
      map.delete(key);
      map.set(key, value);
      if (map.size > capacity) {
        const oldest = map.keys().next().value as K;
        map.delete(oldest);
      }
    },
    keys() {
      return [...map.keys()];
    },
    get size() {
      return map.size;
    },
  };
}

/**
 * #46 · wordPattern
 * true dacă `s` urmează `pattern`: fiecare literă corespunde EXACT unui cuvânt și invers (bijecție).
 *
 * @example wordPattern("abba", "dog cat cat dog")  // true
 * @example wordPattern("abba", "dog dog dog dog")  // false (a și b → același cuvânt)
 * 💡 Hint: DOUĂ Map-uri (literă→cuvânt și cuvânt→literă)
 */
export function wordPattern(pattern: string, s: string): boolean {
  const words = s.split(" ");
  if (words.length !== pattern.length) return false;
  const charToWord = new Map<string, string>();
  const wordToChar = new Map<string, string>();
  return words.every((word, i) => {
    const ch = pattern[i]!;
    if (charToWord.has(ch) && charToWord.get(ch) !== word) return false;
    if (wordToChar.has(word) && wordToChar.get(word) !== ch) return false;
    charToWord.set(ch, word);
    wordToChar.set(word, ch);
    return true;
  });
}

/**
 * #47 · longestUniqueSubstring
 * Lungimea celui mai lung substring FĂRĂ caractere repetate.
 *
 * @example longestUniqueSubstring("abcabcbb") // 3  ("abc")
 * @example longestUniqueSubstring("pwwkew")   // 3  ("wke")
 * 💡 Hint: sliding window + Map<caracter, ultimul index văzut>
 */
export function longestUniqueSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let start = 0;
  let best = 0;
  [...s].forEach((ch, i) => {
    const prev = lastSeen.get(ch);
    if (prev !== undefined && prev >= start) start = prev + 1;
    lastSeen.set(ch, i);
    best = Math.max(best, i - start + 1);
  });
  return best;
}

/**
 * #48 · shortestPath
 * Graf NEORIENTAT dat ca listă de muchii. Returnează cel mai scurt drum (lista de noduri)
 * de la `start` la `end`, sau null dacă nu există. start === end → [start].
 * La drumuri de aceeași lungime: vecinii se explorează în ordinea în care apar muchiile.
 *
 * @example shortestPath([["A","B"],["B","C"],["A","D"],["D","C"]], "A", "C") // ["A", "B", "C"]
 * 💡 Hint: Map<nod, vecini[]> (listă de adiacență) + BFS cu coadă + Map<nod, părinte>
 */
export function shortestPath(edges: [string, string][], start: string, end: string): string[] | null {
  const graph = new Map<string, string[]>();
  for (const [a, b] of edges) {
    graph.set(a, [...(graph.get(a) ?? []), b]);
    graph.set(b, [...(graph.get(b) ?? []), a]);
  }
  const parent = new Map<string, string | null>([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const node = queue.shift()!;
    if (node === end) {
      const path: string[] = [];
      for (let cur: string | null = end; cur !== null; cur = parent.get(cur) ?? null) path.unshift(cur);
      return path;
    }
    for (const next of graph.get(node) ?? []) {
      if (!parent.has(next)) {
        parent.set(next, node);
        queue.push(next);
      }
    }
  }
  return null;
}

/**
 * #49 · buildOrder
 * `deps[x]` = lista de pachete de care depinde `x`. Returnează o ordine de build în care
 * fiecare pachet apare DUPĂ toate dependențele lui (sortare topologică).
 * Pachetele care apar doar ca dependențe sunt incluse și ele.
 * Dacă există o dependență circulară → null.
 *
 * @example buildOrder({ app: ["ui", "api"], ui: ["utils"], api: ["utils"] })
 * // ex. ["utils", "ui", "api", "app"] (orice ordine validă e acceptată)
 * 💡 Hint: DFS cu două Set-uri: `visiting` (pe drumul curent → ciclu) și `done`
 */
export function buildOrder(deps: Record<string, string[]>): string[] | null {
  const order: string[] = [];
  const visiting = new Set<string>();
  const done = new Set<string>();

  const visit = (node: string): boolean => {
    if (done.has(node)) return true;
    if (visiting.has(node)) return false;
    visiting.add(node);
    for (const dep of deps[node] ?? []) {
      if (!visit(dep)) return false;
    }
    visiting.delete(node);
    done.add(node);
    order.push(node);
    return true;
  };

  for (const node of Object.keys(deps)) {
    if (!visit(node)) return null;
  }
  return order;
}

/**
 * #50 · createEmitter
 * Un event emitter (ca în Node sau în orice event bus din frontend):
 * - on(event, fn): abonează; returnează o funcție de dezabonare
 * - off(event, fn): dezabonează
 * - emit(event, ...args): apelează listenerii (în ordinea abonării); returnează câți au fost apelați
 * - același listener adăugat de două ori la același event se apelează O SINGURĂ dată
 * - un listener care se dezabonează în timpul unui emit nu trebuie să strice iterarea
 *
 * 💡 Hint: Map<string, Set<Listener>>. Iterează peste o COPIE a set-ului la emit.
 */
export function createEmitter(): Emitter {
  const listeners = new Map<string, Set<Listener>>();
  const off = (event: string, listener: Listener) => {
    listeners.get(event)?.delete(listener);
  };
  return {
    on(event, listener) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(listener);
      return () => off(event, listener);
    },
    off,
    emit(event, ...args) {
      const set = listeners.get(event);
      if (!set) return 0;
      const snapshot = [...set];
      snapshot.forEach((fn) => fn(...args));
      return snapshot.length;
    },
  };
}

/**
 * #51 · latestEventPerUser
 * Păstrează doar CEL MAI RECENT event (timestamp maxim) pentru fiecare user.
 * Rezultatul sortat după timestamp DESC.
 *
 * 💡 Hint: Map<userId, UserEvent>; înlocuiești doar dacă timestamp-ul e mai mare
 */
export function latestEventPerUser(events: UserEvent[]): UserEvent[] {
  const latest = new Map<number, UserEvent>();
  for (const e of events) {
    const prev = latest.get(e.userId);
    if (!prev || e.timestamp > prev.timestamp) latest.set(e.userId, e);
  }
  return [...latest.values()].toSorted((a, b) => b.timestamp - a.timestamp);
}

/**
 * #52 · deepDiff
 * Toate diferențele dintre două obiecte JSON, cu path-uri cu punct:
 * - "added":   cheia există doar în b
 * - "removed": cheia există doar în a
 * - "changed": există în ambele, dar diferă. Dacă AMBELE valori sunt obiecte simple,
 *              intri în ele (raportezi diferențele din interior, nu obiectul întreg).
 *              Array-urile se compară ca valori întregi (cu deepEqual).
 * Ordinea în rezultat nu contează. Poți refolosi deepEqual de la #41.
 *
 * @example deepDiff({ a: 1, b: { c: 2 }, d: 1 }, { a: 1, b: { c: 3 }, e: 1 })
 * // [{ path: "b.c", type: "changed" }, { path: "d", type: "removed" }, { path: "e", type: "added" }]
 */
export function deepDiff(a: JsonObject, b: JsonObject, prefix = ""): DeepDiffEntry[] {
  const isPlain = (v: Json | undefined): v is JsonObject =>
    v !== null && typeof v === "object" && !Array.isArray(v);
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].flatMap((key): DeepDiffEntry[] => {
    const path = prefix ? `${prefix}.${key}` : key;
    const inA = Object.hasOwn(a, key);
    const inB = Object.hasOwn(b, key);
    if (!inA) return [{ path, type: "added" }];
    if (!inB) return [{ path, type: "removed" }];
    const va = a[key];
    const vb = b[key];
    if (isPlain(va) && isPlain(vb)) return deepDiff(va, vb, path);
    return deepEqual(va, vb) ? [] : [{ path, type: "changed" }];
  });
}

/**
 * #53 · createRateLimiter
 * Rate limiter cu fereastră glisantă: maximum `limit` cereri per user în orice interval de
 * `windowMs` milisecunde. O cerere la momentul `now` numără cererile din (now − windowMs, now].
 * Cererile respinse NU se înregistrează.
 *
 * @example const rl = createRateLimiter(2, 1000);
 *          rl.tryRequest("ana", 0)    // true
 *          rl.tryRequest("ana", 500)  // true
 *          rl.tryRequest("ana", 900)  // false (2 cereri în ultima secundă)
 *          rl.tryRequest("ana", 1000) // true  (cererea de la 0 a ieșit din fereastră)
 * 💡 Hint: Map<userId, number[]> cu timestamp-uri; filter pe cele din fereastră
 */
export function createRateLimiter(limit: number, windowMs: number): RateLimiter {
  const requests = new Map<string, number[]>();
  return {
    tryRequest(userId, now) {
      const recent = (requests.get(userId) ?? []).filter((t) => t > now - windowMs);
      if (recent.length >= limit) {
        requests.set(userId, recent);
        return false;
      }
      requests.set(userId, [...recent, now]);
      return true;
    },
  };
}

/**
 * #54 · suggestFriends
 * Graf de prietenii (simetric): graph[user] = lista prietenilor.
 * Sugerează „prieteni ai prietenilor” care NU sunt deja prieteni și nu sunt userul însuși,
 * sortați după numărul de prieteni comuni DESC, apoi după nume ASC.
 *
 * @example suggestFriends({ ana: ["dan", "ioana"], dan: ["ana", "mihai"], ioana: ["ana", "mihai", "vlad"], mihai: ["dan", "ioana"], vlad: ["ioana"] }, "ana")
 * // ["mihai", "vlad"]  (mihai are 2 prieteni comuni cu ana, vlad 1)
 * 💡 Hint: Set cu prietenii direcți + Map<candidat, prieteni comuni>
 */
export function suggestFriends(graph: Record<string, string[]>, user: string): string[] {
  const friends = new Set(graph[user] ?? []);
  const mutual = new Map<string, number>();
  for (const friend of friends) {
    for (const candidate of graph[friend] ?? []) {
      if (candidate === user || friends.has(candidate)) continue;
      mutual.set(candidate, (mutual.get(candidate) ?? 0) + 1);
    }
  }
  return [...mutual]
    .toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}

/**
 * #55 · applyStockOperations
 * Aplică operațiile de stoc în ordine, IMUTABIL (nu modifica `stock`).
 * Un SKU necunoscut pornește de la 0. Dacă o operație ar duce stocul sub 0,
 * e respinsă (nu se aplică) și se adaugă în `rejected`.
 *
 * @example applyStockOperations({ A: 5 }, [{ sku: "A", delta: -3 }, { sku: "A", delta: -3 }, { sku: "B", delta: 2 }])
 * // { stock: { A: 2, B: 2 }, rejected: [{ sku: "A", delta: -3 }] }
 */
export function applyStockOperations(stock: Record<string, number>, ops: StockOperation[]): StockResult {
  const next = { ...stock };
  const rejected: StockOperation[] = [];
  for (const op of ops) {
    const updated = (next[op.sku] ?? 0) + op.delta;
    if (updated < 0) rejected.push(op);
    else next[op.sku] = updated;
  }
  return { stock: next, rejected };
}

/**
 * #56 · resolvePermissions
 * Rolurile pot moșteni alte roluri (`inherits`), pe mai multe niveluri.
 * Returnează TOATE permisiunile unui rol (Set). Rol necunoscut → Set gol.
 * Atenție: pot exista moșteniri circulare (admin → editor → admin): nu intra în buclă infinită!
 *
 * @example resolvePermissions({ viewer: { permissions: ["read"] }, editor: { permissions: ["write"], inherits: ["viewer"] } }, "editor")
 * // Set { "write", "read" }
 * 💡 Hint: recursivitate (sau stivă) + Set de roluri deja vizitate
 */
export function resolvePermissions(roles: Record<string, RoleDefinition>, role: string): Set<string> {
  const permissions = new Set<string>();
  const visited = new Set<string>();
  const stack = [role];
  while (stack.length > 0) {
    const current = stack.pop()!;
    if (visited.has(current)) continue;
    visited.add(current);
    const def = roles[current];
    if (!def) continue;
    def.permissions.forEach((p) => permissions.add(p));
    stack.push(...(def.inherits ?? []));
  }
  return permissions;
}

/**
 * #57 · nestedGroupBy
 * Grupare pe două niveluri.
 *
 * @example nestedGroupBy(sales, s => s.year, s => s.region)
 * // { "2025": { North: [...], South: [...] }, "2026": { North: [...] } }
 */
export function nestedGroupBy<T>(
  arr: T[],
  outerKey: (item: T) => string | number,
  innerKey: (item: T) => string | number,
): Record<string, Record<string, T[]>> {
  const result: Record<string, Record<string, T[]>> = {};
  for (const item of arr) {
    const outer = (result[String(outerKey(item))] ??= {});
    (outer[String(innerKey(item))] ??= []).push(item);
  }
  return result;
}

/**
 * #58 · stableStringify
 * Ca JSON.stringify (fără spații), dar cu cheile obiectelor SORTATE alfabetic la fiecare nivel.
 * Așa, două obiecte egale „ca date” dau același string, util pentru chei de cache (ex. React Query).
 *
 * @example stableStringify({ b: 1, a: [3, { d: 1, c: 2 }] }) // '{"a":[3,{"c":2,"d":1}],"b":1}'
 * 💡 Hint: recursivitate; pentru primitive folosește JSON.stringify
 */
export function stableStringify(value: Json): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const body = Object.keys(value)
      .toSorted()
      .map((k) => `${JSON.stringify(k)}:${stableStringify(value[k]!)}`)
      .join(",");
    return `{${body}}`;
  }
  return JSON.stringify(value);
}

/**
 * #59 · createObjectCache
 * Ca memoize, dar argumentul e un OBIECT: ține minte rezultatul pe REFERINȚA obiectului,
 * fără să împiedice garbage collection-ul (când obiectul nu mai e folosit, dispare și din cache).
 *
 * 💡 Hint: WeakMap. De ce nu Map? De ce nu poți itera un WeakMap?
 */
export function createObjectCache<O extends object, R>(fn: (obj: O) => R): (obj: O) => R {
  const cache = new WeakMap<O, R>();
  return (obj) => {
    if (cache.has(obj)) return cache.get(obj)!;
    const result = fn(obj);
    cache.set(obj, result);
    return result;
  };
}

/**
 * #60 · createHistory
 * Undo / redo pentru o valoare (ex. un editor):
 * - get(): valoarea curentă
 * - set(v): valoare nouă; istoria „viitoare” (redo) se pierde
 * - undo() / redo(): nu fac nimic dacă nu se poate
 * - canUndo() / canRedo()
 *
 * 💡 Hint: două stive (past, future) + valoarea curentă, în closure
 */
export function createHistory<T>(initial: T): History<T> {
  let present = initial;
  const past: T[] = [];
  let future: T[] = [];
  return {
    get: () => present,
    set(value) {
      past.push(present);
      present = value;
      future = [];
    },
    undo() {
      if (past.length === 0) return;
      future.push(present);
      present = past.pop()!;
    },
    redo() {
      if (future.length === 0) return;
      past.push(present);
      present = future.pop()!;
    },
    canUndo: () => past.length > 0,
    canRedo: () => future.length > 0,
  };
}
