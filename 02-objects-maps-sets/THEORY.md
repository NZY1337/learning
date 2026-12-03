# Objects, Map, Set: teorie pentru interviu

> Aceeași regulă ca la arrays: pentru fiecare metodă trebuie să știi **ce primește, ce returnează,
> dacă modifică originalul și complexitatea**. Exercițiile relevante sunt la finalul fiecărei secțiuni.

```ts
interface User {
  id: number;
  name: string;
  email: string;
  address?: { city?: string; street?: string };
}

const user: User = { id: 1, name: "Ana", email: "ana@mail.ro", address: { city: "Cluj" } };
```

---

## Cuprins

1. [Obiecte: bazele](#1-obiecte-bazele)
2. [Tipuri pentru obiecte în TypeScript](#2-tipuri-pentru-obiecte-în-typescript)
3. [`Object.keys` / `values` / `entries` / `fromEntries`](#3-objectkeys--values--entries--fromentries)
4. [Destructuring și rest](#4-destructuring-și-rest)
5. [Spread, `Object.assign` și ordinea](#5-spread-objectassign-și-ordinea)
6. [Optional chaining `?.` și nullish `??`](#6-optional-chaining--și-nullish-)
7. [Referințe, copii shallow vs deep](#7-referințe-copii-shallow-vs-deep)
8. [Update-uri imutabile (React / Redux)](#8-update-uri-imutabile-react--redux)
9. [`in`, `hasOwn`, `freeze`, și alte utilitare](#9-in-hasown-freeze-și-alte-utilitare)
10. [Map](#10-map)
11. [Set](#11-set)
12. [Object vs Map: când pe care](#12-object-vs-map-când-pe-care)
13. [WeakMap și WeakSet](#13-weakmap-și-weakset)
14. [JSON](#14-json)
15. [Closures cu state: cache-uri, emitters, factories](#15-closures-cu-state)
16. [Grafuri cu Map și Set](#16-grafuri-cu-map-și-set)
17. [Capcane clasice](#17-capcane-clasice)
18. [Cheat sheet](#18-cheat-sheet)

---

## 1. Obiecte: bazele

```ts
user.name;            // dot notation
user["name"];         // bracket notation: obligatoriu când cheia e în variabilă
const key = "email";
user[key];

// computed keys: cheia calculată la creare
const field = "role";
const obj = { [field]: "admin", [`${field}Id`]: 3 }; // { role: "admin", roleId: 3 }

// shorthand
const name = "Ana", age = 25;
const person = { name, age }; // { name: "Ana", age: 25 }

// ștergere (MUTEAZĂ): în cod imutabil folosește rest (secțiunea 4)
delete obj.role;
```

**Ordinea cheilor:** cheile care arată ca numere întregi vin primele, crescător, apoi restul în ordinea inserării:

```ts
Object.keys({ b: 1, 2: 1, a: 1, 1: 1 }); // ["1", "2", "b", "a"]
```

Cheile obiectelor sunt **mereu string-uri** (sau Symbol). `obj[1]` și `obj["1"]` sunt aceeași cheie.

---

## 2. Tipuri pentru obiecte în TypeScript

```ts
// index signature / Record: chei dinamice
const counts: Record<string, number> = {};
const byId: { [id: number]: User } = {};

// utility types (le folosești zilnic)
Partial<User>                // toate opționale        → pentru update-uri, opțiuni
Required<User>               // toate obligatorii
Readonly<User>               // nu poți reatribui câmpurile
Pick<User, "id" | "name">    // doar unele chei
Omit<User, "email">          // fără unele chei
Record<"admin" | "user", string[]>

// keyof + generics: funcții care lucrează cu chei REALE ale obiectului
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
getProp(user, "name"); // string
getProp(user, "nope"); // ❌ eroare de compilare

// typeof pe valori
const defaults = { theme: "light", pageSize: 20 };
type Defaults = typeof defaults; // { theme: string; pageSize: number }

// satisfies: verifică tipul fără să-l „lărgească”
const routes = { home: "/", about: "/about" } satisfies Record<string, string>;
routes.home; // tipul rămâne cunoscut exact
```

### `Object.keys` returnează `string[]`, nu `(keyof T)[]`

```ts
Object.keys(user); // string[]: TS nu poate garanta că obiectul nu are chei în plus
```

De aceea, în funcțiile generice ai nevoie uneori de `as`. E normal, nu e „hack”.

**Exerciții:** #06, #07, #08, #09

---

## 3. `Object.keys` / `values` / `entries` / `fromEntries`

**Cel mai important pattern pentru obiecte:** `entries → metode de array → fromEntries`.

```ts
const prices = { apple: 3, banana: 1, cherry: 10 };

Object.keys(prices);    // ["apple", "banana", "cherry"]
Object.values(prices);  // [3, 1, 10]
Object.entries(prices); // [["apple", 3], ["banana", 1], ["cherry", 10]]
Object.fromEntries([["a", 1], ["b", 2]]); // { a: 1, b: 2 }

// mapValues
Object.fromEntries(Object.entries(prices).map(([k, v]) => [k, v * 1.19]));

// filter pe obiect
Object.fromEntries(Object.entries(prices).filter(([, v]) => v > 2));

// invert
Object.fromEntries(Object.entries(prices).map(([k, v]) => [v, k]));

// sortare după valoare
Object.entries(prices).toSorted((a, b) => b[1] - a[1]);

// sumă
Object.values(prices).reduce((s, n) => s + n, 0);

// fromEntries primește ORICE iterabil de perechi: inclusiv un Map sau URLSearchParams
Object.fromEntries(new Map([["x", 1]]));          // { x: 1 }
Object.fromEntries(new URLSearchParams("a=1&b=2")); // { a: "1", b: "2" }
```

Toate sunt **O(n)** și returnează doar proprietățile **proprii**, enumerabile, cu cheie string.

**Exerciții:** #01, #02, #03, #04, #11, #21, #22, #23, #36

---

## 4. Destructuring și rest

```ts
const { name, email } = user;
const { name: userName } = user;              // redenumire
const { role = "viewer" } = user as any;      // valoare implicită (doar pentru undefined!)
const { address: { city } = {} } = user;      // imbricat, cu fallback
const { password, ...safeUser } = withPassword; // REST: „tot în afară de password” ✅ imutabil

// cheie dinamică
const { [key]: value, ...others } = obj;

// în parametrii funcției (foarte des în React props)
function Card({ title, children, ...rest }: Props) { ... }

// array destructuring
const [first, , third] = [1, 2, 3];
const [head, ...tail] = [1, 2, 3];
for (const [key, value] of Object.entries(obj)) { ... }
```

**Exerciții:** #08, #10

---

## 5. Spread, `Object.assign` și ordinea

```ts
const a = { x: 1, y: 2 };
const b = { y: 20, z: 30 };

{ ...a, ...b }        // { x: 1, y: 20, z: 30 }: ULTIMUL câștigă
{ ...b, ...a }        // { y: 2, z: 30, x: 1 }
{ ...a, y: 99 }       // suprascrie un câmp
Object.assign({}, a, b) // la fel ca spread
Object.assign(a, b)   // ⚠️ MUTEAZĂ `a`!
```

**Defaults:** `{ ...defaults, ...options }`. Atenție la `undefined`:

```ts
const defaults = { pageSize: 20 };
({ ...defaults, ...{ pageSize: undefined } }); // { pageSize: undefined } 😬
```

Spread copiază și cheile cu valoarea `undefined`. Dacă vrei ca `undefined` să însemne „folosește
default-ul”, filtrează-le întâi (vezi #09).

**Spread pe `null`/`undefined` e ok:** `{ ...null }` → `{}`. De aceea `{ ...user.address, city }` merge și când `address` lipsește.

**Exerciții:** #09, #14, #20, #40

---

## 6. Optional chaining `?.` și nullish `??`

```ts
user.address?.city              // undefined dacă address e null/undefined (nu crapă)
user.getAge?.()                 // apelează doar dacă metoda există
users[0]?.name
obj?.[dynamicKey]

user.address?.city ?? "Necunoscut"  // ?? = fallback DOAR pentru null/undefined
```

### `??` vs `||`

```ts
0 || 10      // 10   ← `||` tratează 0, "", false ca „lipsă”
0 ?? 10      // 0    ← `??` doar null/undefined
"" || "N/A"  // "N/A"
"" ?? "N/A"  // ""
```

La interviu: **`??` pentru valori implicite**, aproape mereu.

### `??=` și `||=`

```ts
(groups[key] ??= []).push(item); // creează array-ul doar dacă nu există: perfect pentru grupare
```

**Exerciții:** #13, #34

---

## 7. Referințe, copii shallow vs deep

Obiectele (și array-urile, Map, Set) se transmit **prin referință**:

```ts
const a = { n: 1 };
const b = a;      // aceeași referință
b.n = 2;
a.n;              // 2

{ n: 1 } === { n: 1 } // false: obiecte diferite
```

| Copiere                          | Nivel   | Observații                                          |
| -------------------------------- | ------- | --------------------------------------------------- |
| `{ ...obj }`, `Object.assign({}, obj)` | shallow | obiectele din interior rămân comune            |
| `structuredClone(obj)`           | deep    | merge cu Date, Map, Set, cicluri; NU cu funcții, clase |
| `JSON.parse(JSON.stringify(obj))` | deep   | pierde `undefined`, funcții, Date → string, Map → `{}` |

```ts
const original = { name: "Ana", address: { city: "Cluj" } };
const shallow = { ...original };
shallow.address.city = "Iași";
original.address.city; // "Iași" 😱

const deep = structuredClone(original);
deep.address.city = "Arad";
original.address.city; // neschimbat ✅
```

### Egalitate

- `===` compară **referințe**.
- **Shallow equal**: aceleași chei, valori `===` (asta face `React.memo`). Vezi #26.
- **Deep equal**: recursiv (#41). Nu există built-in în JS.

**Exerciții:** #26, #41

---

## 8. Update-uri imutabile (React / Redux)

Regula: **copiezi fiecare nivel de pe drumul până la ce schimbi**. Restul rămâne aceeași referință
(asta se numește *structural sharing* și e ce face Immer).

```ts
// un câmp
setUser((u) => ({ ...u, name: "Dan" }));

// imbricat
setUser((u) => ({ ...u, address: { ...u.address, city: "Iași" } }));

// element dintr-o listă din obiect
setState((s) => ({
  ...s,
  todos: s.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
}));

// ștergere de cheie
setState(({ [idToRemove]: _, ...rest }) => rest);

// obiect normalizat (Redux)
setState((s) => ({ ...s, byId: { ...s.byId, [item.id]: item } }));
```

**De ce contează:** React compară referințe. Dacă mutezi și returnezi același obiect, React crede
că nu s-a schimbat nimic și nu re-randează.

**Exerciții:** #14, #19, #35, #40, #42, #44, #55

---

## 9. `in`, `hasOwn`, `freeze` și alte utilitare

```ts
"name" in user          // true: include și proprietățile moștenite din prototip!
"toString" in {}        // true 😬
Object.hasOwn(user, "name") // true: doar proprii ✅ (modern; înlocuiește obj.hasOwnProperty(...))
user.name !== undefined // ⚠️ greșit dacă valoarea chiar e undefined

Object.freeze(obj)      // nu mai poți adăuga/modifica/șterge: SHALLOW!
Object.isFrozen(obj)
Object.seal(obj)        // poți modifica, dar nu adăuga/șterge

Object.groupBy(users, (u) => u.role) // ES2024: { admin: [...], user: [...] }
Map.groupBy(users, (u) => u.age > 30) // ES2024: Map cu chei de orice tip
```

`Object.freeze` e shallow: `Object.freeze({ a: { b: 1 } }).a.b = 2` **merge**. Vezi #38.

**Exerciții:** #05, #12, #38

---

## 10. Map

Un dicționar **cheie → valoare** unde cheia poate fi **orice** (număr, obiect, funcție) și ordinea inserării e garantată.

```ts
const m = new Map<string, number>();
m.set("a", 1).set("b", 2);   // set returnează map-ul (chainable)
m.get("a");                  // 1
m.get("zzz");                // undefined
m.has("a");                  // true
m.delete("a");               // true dacă exista
m.size;                      // 1  (proprietate, NU metodă și NU .length)
m.clear();

// creare din perechi / obiect
new Map([["a", 1], ["b", 2]]);
new Map(Object.entries({ a: 1 }));

// iterare (în ordinea inserării)
for (const [key, value] of m) { ... }
m.forEach((value, key) => { ... }); // ⚠️ value e PRIMUL
[...m.keys()]; [...m.values()]; [...m.entries()]; [...m];

// înapoi în obiect
Object.fromEntries(m);
```

### Pattern-uri

```ts
// numărare
counts.set(x, (counts.get(x) ?? 0) + 1);

// grupare
const group = map.get(key);
if (group) group.push(item);
else map.set(key, [item]);

// cheie = obiect
const visits = new Map<User, number>();
visits.set(user, 1);
```

### Map ca LRU cache

`set` pe o cheie **existentă** păstrează poziția; `delete` + `set` o mută **la final**.
Prima cheie din `map.keys()` e cea mai veche:

```ts
map.delete(key); map.set(key, value);          // „folosită recent”
const oldest = map.keys().next().value;        // de eliminat
```

**Exerciții:** #17, #18, #24, #25, #32, #33, #39, #40, #45, #46, #47, #51, #53

---

## 11. Set

O colecție de **valori unice**, cu `has` în O(1).

```ts
const s = new Set<number>([1, 2, 2, 3]); // Set {1, 2, 3}
s.add(4);         // chainable
s.has(2);         // true  ← O(1), față de array.includes O(n)
s.delete(2);
s.size;           // 3
[...s];           // înapoi în array
for (const v of s) { ... }

// unicitatea folosește SameValueZero: NaN e egal cu NaN, dar obiectele se compară prin referință
new Set([{ a: 1 }, { a: 1 }]).size; // 2
```

### Operații pe mulțimi

```ts
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);

new Set([...a, ...b]);                   // reuniune  {1, 2, 3, 4}
new Set([...a].filter((x) => b.has(x)));  // intersecție {2, 3}
new Set([...a].filter((x) => !b.has(x))); // diferență {1}
[...a].every((x) => b.has(x));           // a ⊆ b ?

// ES2025 (Node 22+, browsere moderne): metode native
a.union(b); a.intersection(b); a.difference(b);
a.symmetricDifference(b); a.isSubsetOf(b); a.isSupersetOf(b); a.isDisjointFrom(b);
```

### Set imutabil (React state)

```ts
setSelected((prev) => {
  const next = new Set(prev);
  next.has(id) ? next.delete(id) : next.add(id);
  return next; // referință nouă → re-render
});
```

**Exerciții:** #15, #16, #19, #30, #31, #49, #54, #56

---

## 12. Object vs Map: când pe care

|                         | Object                          | Map                                  |
| ----------------------- | ------------------------------- | ------------------------------------ |
| Tipul cheilor           | string / Symbol (numerele devin string) | **orice**                    |
| Ordinea                 | întregi primele, apoi inserare  | **mereu ordinea inserării**          |
| Mărime                  | `Object.keys(o).length` (O(n))  | `map.size` (O(1))                    |
| Iterare                 | prin `Object.entries`           | direct (`for...of`)                  |
| Adăugări/ștergeri dese  | mai lent                        | **optimizat pentru asta**            |
| Chei „periculoase”      | `__proto__`, `constructor`      | fără probleme                        |
| JSON                    | ✅ direct                        | ❌ trebuie convertit                  |
| Destructuring / spread  | ✅                               | ❌                                    |

**Regulă practică:**

- **Object** pentru date cu formă cunoscută (un user, config, props, răspuns de API, JSON).
- **Map** pentru dicționare dinamice: cache-uri, numărare, grupare cu chei non-string, adăugat/șters des.
- **Set** oricând întrebi „am mai văzut asta?” sau vrei valori unice.

---

## 13. WeakMap și WeakSet

- Cheile **trebuie să fie obiecte**.
- Referința e „slabă”: dacă obiectul nu mai e folosit nicăieri, garbage collector-ul îl poate șterge,
  inclusiv din WeakMap.
- **Nu** se pot itera și n-au `size` (conținutul se poate schimba oricând din cauza GC).

```ts
const cache = new WeakMap<object, string>();
// cazuri tipice: cache pe obiecte, date private asociate unui obiect sau unui nod DOM,
// „am procesat deja obiectul ăsta?” (WeakSet)
```

**Exerciții:** #59

---

## 14. JSON

```ts
JSON.stringify({ a: 1, b: undefined, c: () => 1, d: new Date(0) });
// '{"a":1,"d":"1970-01-01T00:00:00.000Z"}': undefined și funcțiile dispar, Date devine string

JSON.stringify(new Map([["a", 1]])); // '{}'  ← Map nu se serializează!
JSON.stringify(obj, null, 2);        // formatat
JSON.parse('{"a":1}');               // { a: 1 }, tipat `any` → validează (ex. zod)
```

Ordinea cheilor din `JSON.stringify` = ordinea din obiect, deci `{a,b}` și `{b,a}` dau string-uri diferite. Vezi #58.

**Exerciții:** #58

---

## 15. Closures cu state

Multe întrebări de interviu cer o funcție care **returnează un obiect cu metode** și ține state privat
(un „modul”). Asta e baza pentru hooks, store-uri și cache-uri.

```ts
function createCounter() {
  let count = 0;                       // privat: nu se poate accesa din afară
  return {
    increment: () => ++count,
    get value() { return count; },     // getter → se citește ca proprietate: counter.value
  };
}

function memoize<A, R>(fn: (a: A) => R) {
  const cache = new Map<A, R>();       // trăiește cât trăiește funcția returnată
  return (a: A) => {
    if (!cache.has(a)) cache.set(a, fn(a));
    return cache.get(a)!;
  };
}
```

**Exerciții:** #33, #45, #50, #53, #59, #60

---

## 16. Grafuri cu Map și Set

Un graf se reprezintă cel mai simplu ca **listă de adiacență**: `Map<nod, vecini[]>`.

```ts
const graph = new Map<string, string[]>();
for (const [a, b] of edges) {
  graph.set(a, [...(graph.get(a) ?? []), b]);
  graph.set(b, [...(graph.get(b) ?? []), a]); // dacă e neorientat
}

// BFS: cel mai scurt drum (în număr de pași)
const visited = new Set([start]);
const queue = [start];
while (queue.length) {
  const node = queue.shift()!;
  for (const next of graph.get(node) ?? []) {
    if (!visited.has(next)) { visited.add(next); queue.push(next); }
  }
}

// DFS: recursiv; pentru detectarea ciclurilor folosești un Set „pe drumul curent”
```

Unde apar în frontend: dependențe între pachete sau task-uri, rețele de prieteni, permisiuni moștenite, rute.

**Exerciții:** #48, #49, #54, #56

---

## 17. Capcane clasice

```ts
{} === {}                          // false
typeof null                        // "object"
"toString" in {}                   // true: folosește Object.hasOwn
Object.keys({ 10: 1, 2: 1, b: 1 }) // ["2", "10", "b"]: cheile numerice sunt sortate
obj[1] === obj["1"]                // true: cheile devin string
{ ...a, nested: { ...a.nested } }  // trebuie spread pe FIECARE nivel schimbat
Object.freeze(obj)                 // shallow
JSON.stringify(new Map())          // "{}"
structuredClone({ fn() {} })       // 💥 DataCloneError: funcțiile nu se clonează
map.size vs set.size vs arr.length vs Object.keys(o).length
map.forEach((value, key) => ...)   // value primul!
new Map({ a: 1 })                  // 💥 TypeError: trebuie un iterabil de perechi → new Map(Object.entries(...))
const { a = 5 } = { a: null }      // a e null: default-ul se aplică doar pentru undefined
```

---

## 18. Cheat sheet

```
VREAU SĂ...                                    FOLOSESC
──────────────────────────────────────────────────────────────────────────
transform valorile unui obiect                 fromEntries(entries(o).map(...))
filtrez un obiect                              fromEntries(entries(o).filter(...))
scot o cheie (imutabil)                        const { key, ...rest } = o
iau doar unele chei                            pick / fromEntries + filter
combin obiecte                                 { ...a, ...b }  (ultimul câștigă)
update imbricat (imutabil)                     spread pe fiecare nivel
copie deep                                     structuredClone
verific dacă există o cheie                    Object.hasOwn(o, k)
valoare implicită                              ??  (nu ||)
acces sigur imbricat                           a?.b?.c
dicționar dinamic / chei non-string            Map
numărare / grupare                             Map sau reduce în Record
valori unice / „am mai văzut?”                 Set
cache pe obiecte fără memory leak              WeakMap
LRU                                            Map (delete + set mută la final)
graf                                           Map<nod, vecini[]> + Set visited
```

---

### Ordinea recomandată de lucru

1. Secțiunile 1–9 → **Easy #01–#20**
2. Secțiunile 10–12 → **Medium #21–#40**
3. Secțiunile 13–17 → **Hard #41–#60**
