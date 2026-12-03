# Arrays în JavaScript / TypeScript: teorie pentru interviu

> Citește o secțiune, apoi fă exercițiile marcate cu numerele de la final. Nu învăța pe de rost:
> pentru fiecare metodă trebuie să știi **ce primește, ce returnează, dacă modifică originalul și complexitatea**.

Date folosite în exemple:

```ts
interface User {
  id: number;
  name: string;
  age: number;
  active: boolean;
}

const nums = [5, 1, 4, 2, 3];
const users: User[] = [
  { id: 1, name: "Ana", age: 25, active: true },
  { id: 2, name: "Dan", age: 31, active: false },
  { id: 3, name: "Ioana", age: 19, active: true },
];
```

---

## Cuprins

1. [Tipuri de array în TypeScript](#1-tipuri-de-array-în-typescript)
2. [Creare](#2-creare)
3. [Acces: index, `at`, `length`](#3-acces)
4. [Regula de aur: mutează sau nu?](#4-regula-de-aur-mutează-sau-nu)
5. [Transformare: `map`, `filter`, `flat`, `flatMap`](#5-transformare)
6. [Căutare: `find`, `findIndex`, `findLast`, `indexOf`, `includes`, `some`, `every`](#6-căutare)
7. [`reduce`: metoda care le face pe toate](#7-reduce)
8. [Tăiere și combinare: `slice`, `splice`, `concat`, spread, `join`](#8-tăiere-și-combinare)
9. [Sortare: `sort`, `toSorted`, comparatori](#9-sortare)
10. [Metodele imutabile noi (ES2023): `toSorted`, `toReversed`, `toSpliced`, `with`](#10-metodele-imutabile-es2023)
11. [Iterare: `for...of`, `forEach`, `entries`](#11-iterare)
12. [Set și Map: pe scurt, pentru exercițiile cu arrays](#12-set-și-map-pentru-arrays)
13. [Complexitate (Big O)](#13-complexitate)
14. [Pattern-uri de interviu](#14-pattern-uri-de-interviu)
15. [Capcane clasice](#15-capcane-clasice)
16. [Cheat sheet](#16-cheat-sheet)

---

## 1. Tipuri de array în TypeScript

```ts
const a: number[] = [1, 2, 3];             // forma uzuală
const b: Array<number> = [1, 2, 3];        // echivalent (generic)
const c: (string | number)[] = [1, "a"];   // union (paranteze obligatorii!)
const d: readonly number[] = [1, 2];       // nu poți face push / sort / etc.
const e: ReadonlyArray<number> = [1, 2];   // echivalent

// Tuple = lungime și tip fix pe fiecare poziție
const pair: [string, number] = ["Ana", 25];
const named: [name: string, age: number] = ["Ana", 25]; // etichete, doar pentru lizibilitate

// `as const` → tuple readonly cu tipuri literale
const roles = ["admin", "editor"] as const; // readonly ["admin", "editor"]
type Role = (typeof roles)[number];          // "admin" | "editor"
```

### `noUncheckedIndexedAccess`

În proiect e activat (ca în multe proiecte reale). Înseamnă:

```ts
const first = nums[0]; // tipul e number | undefined, nu number
```

TS te obligă să tratezi cazul în care indexul nu există. Variante:

```ts
const first = nums[0] ?? 0;   // valoare implicită
if (first !== undefined) { ... } // narrowing
const sure = nums[0]!;        // „știu eu că există”: folosește DOAR când chiar e garantat
```

### Generics: funcții care merg pe orice tip de array

```ts
function last<T>(arr: T[]): T | undefined {
  return arr.at(-1);
}
last([1, 2]);       // number | undefined
last(["a", "b"]);   // string | undefined
```

`T` e „tipul elementului”, dedus automat din argument. Majoritatea exercițiilor folosesc asta.

---

## 2. Creare

```ts
[1, 2, 3]                                   // literal
Array.of(7)                                 // [7]
new Array(3)                                // [ <3 empty items> ]  ⚠️ găuri, nu undefined
new Array(3).fill(0)                        // [0, 0, 0]
Array.from({ length: 3 }, (_, i) => i * 2)  // [0, 2, 4]  ← cel mai util
Array.from("abc")                           // ["a", "b", "c"]
Array.from(new Set([1, 1, 2]))              // [1, 2]
[...new Set([1, 1, 2])]                     // [1, 2]  (spread, echivalent)
```

⚠️ **`fill` cu obiecte pune ACEEAȘI referință peste tot:**

```ts
const grid = new Array(2).fill([]);
grid[0].push(1);
console.log(grid); // [[1], [1]]  ← ambele „rânduri” sunt același array!

const ok = Array.from({ length: 2 }, () => []); // fiecare are array-ul lui
```

**Exerciții:** #21, #22

---

## 3. Acces

```ts
nums[0]        // 5
nums[99]       // undefined (nu aruncă eroare)
nums.at(0)     // 5
nums.at(-1)    // 3  ← ultimul element; nums[-1] e undefined!
nums.length    // 5
Array.isArray(nums) // true; typeof [] e "object", deci nu-ți spune nimic
```

**Exerciții:** #12

---

## 4. Regula de aur: mutează sau nu?

Asta e **cea mai întrebată chestie** la interviurile de React: state-ul nu se mutează.

| Mutează originalul ❌            | Returnează array nou ✅                         |
| -------------------------------- | ---------------------------------------------- |
| `push`, `pop`                    | `concat`, `[...arr, x]`                        |
| `shift`, `unshift`               | `slice`                                        |
| `splice`                         | `toSpliced`                                    |
| `sort`                           | `toSorted`                                     |
| `reverse`                        | `toReversed`                                   |
| `fill`, `copyWithin`             | `with(index, value)`                           |
| `arr[i] = x`, `arr.length = 0`   | `map`, `filter`, `flat`, `flatMap`             |

```ts
// ❌ în React, componenta NU se re-randează (aceeași referință)
setItems((prev) => { prev.push(newItem); return prev; });

// ✅
setItems((prev) => [...prev, newItem]);
setItems((prev) => prev.filter((i) => i.id !== id));            // ștergere
setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: true } : i))); // update
```

**Copie shallow:** `[...arr]`, `arr.slice()`, `Array.from(arr)` copiază doar „primul nivel”.
Obiectele din interior sunt **aceleași referințe**:

```ts
const copy = [...users];
copy[0].name = "X";
console.log(users[0].name); // "X" 😱  (pentru deep copy: structuredClone(users))
```

**Exerciții:** #15, #16, #29, #30, #31, #59, #91 (singurul unde TREBUIE să mutezi)

---

## 5. Transformare

### `map(fn)`: același număr de elemente, transformate

```ts
arr.map((element, index, array) => newValue): U[]
```

```ts
nums.map((n) => n * 2);                    // [10, 2, 8, 4, 6]
users.map((u) => u.name);                  // ["Ana", "Dan", "Ioana"]
users.map(({ id, name }) => ({ id, name })); // obiecte noi, doar cu id și name
users.map((u, i) => `${i + 1}. ${u.name}`);  // folosește indexul
```

- Returnează **mereu** un array de aceeași lungime.
- Dacă nu returnezi nimic → `undefined` pe poziția aia. Atenție la `{}` în arrow function:
  `users.map(u => { u.name })` returnează `[undefined, ...]`. Corect: `u => u.name` sau `u => { return u.name; }`.
- Pentru obiect literal pune paranteze: `u => ({ id: u.id })`.
- ⚠️ `["1", "2", "3"].map(parseInt)` → `[1, NaN, NaN]`, pentru că `parseInt` primește și indexul ca bază. Folosește `.map(Number)` sau `.map(s => parseInt(s, 10))`.

### `filter(predicate)`: păstrează ce trece testul

```ts
arr.filter((element, index, array) => boolean): T[]
```

```ts
nums.filter((n) => n > 2);           // [5, 4, 3]
users.filter((u) => u.active);       // Ana, Ioana
nums.filter((_, i) => i % 2 === 0);  // elementele de pe poziții pare
```

**În TypeScript, `filter` cu type predicate îngustează tipul:**

```ts
const mixed: (string | null)[] = ["a", null, "b"];

const a = mixed.filter((x) => x !== null);
// TS ≥ 5.5: string[] (deduce singur predicatul)

const b = mixed.filter((x): x is string => x !== null);
// explicit: string[], merge în orice versiune

const c = mixed.filter(Boolean);
// ⚠️ TS NU îngustează aici: rămâne (string | null)[]
```

### `flat(depth = 1)` și `flatMap(fn)`

```ts
[1, [2, [3, [4]]]].flat();         // [1, 2, [3, [4]]]
[1, [2, [3, [4]]]].flat(2);        // [1, 2, 3, [4]]
[1, [2, [3, [4]]]].flat(Infinity); // [1, 2, 3, 4]

// flatMap = map + flat(1). Util când fiecare element produce 0, 1 sau mai multe rezultate
const orders = [{ items: ["a", "b"] }, { items: ["c"] }];
orders.flatMap((o) => o.items);                    // ["a", "b", "c"]
nums.flatMap((n) => (n > 2 ? [n] : []));           // filter + map într-un pas
["salut lume", "hey"].flatMap((s) => s.split(" ")); // ["salut", "lume", "hey"]
```

**Exerciții:** #01, #02, #06, #20, #23, #25, #32, #33, #53, #93, #96

---

## 6. Căutare

| Metodă                    | Returnează                     | Se oprește la prima potrivire? |
| ------------------------- | ------------------------------ | ------------------------------ |
| `find(fn)`                | elementul sau `undefined`      | da                             |
| `findIndex(fn)`           | indexul sau `-1`               | da                             |
| `findLast(fn)` / `findLastIndex(fn)` | la fel, de la final | da                             |
| `indexOf(value)`          | indexul sau `-1` (compară cu `===`) | da                        |
| `includes(value)`         | `boolean` (găsește și `NaN`)   | da                             |
| `some(fn)`                | `true` dacă **cel puțin unul** trece | da, la primul `true`     |
| `every(fn)`               | `true` dacă **toate** trec     | da, la primul `false`          |

```ts
users.find((u) => u.id === 2);        // { id: 2, name: "Dan", ... }   tip: User | undefined
users.findIndex((u) => u.id === 99);  // -1
nums.includes(4);                     // true
[NaN].includes(NaN);                  // true
[NaN].indexOf(NaN);                   // -1  ← diferența clasică
users.some((u) => !u.active);         // true
users.every((u) => u.age >= 18);      // true
[].every(() => false);                // true  ← „vacuous truth”
[].some(() => true);                  // false
```

**`find` vs `filter()[0]`:** `find` se oprește la prima potrivire și returnează direct elementul.
`filter` parcurge tot și creează un array. La interviu, `filter(...)[0]` e un mic semnal negativ.

**`includes` cu obiecte** compară referințe, nu conținut:

```ts
users.includes({ id: 1, name: "Ana", age: 25, active: true }); // false, alt obiect
users.some((u) => u.id === 1);                                  // ✅ asta vrei
```

**Exerciții:** #07, #08, #09, #10, #11, #35, #62

---

## 7. `reduce`

```ts
arr.reduce((accumulator, element, index, array) => newAccumulator, initialValue)
```

Parcurge array-ul și „acumulează” un singur rezultat, care poate fi **orice**: număr, string, obiect, Map, alt array.

```ts
// sumă
nums.reduce((sum, n) => sum + n, 0); // 15

// max
nums.reduce((max, n) => (n > max ? n : max), -Infinity);

// numărare (frecvență)
["a", "b", "a"].reduce<Record<string, number>>((acc, x) => {
  acc[x] = (acc[x] ?? 0) + 1;
  return acc;               // ⚠️ nu uita return-ul!
}, {});
// { a: 2, b: 1 }

// grupare
users.reduce<Record<string, User[]>>((acc, u) => {
  const key = u.active ? "active" : "inactive";
  (acc[key] ??= []).push(u);  // ??= : atribuie doar dacă e null/undefined
  return acc;
}, {});

// indexare după id (lookup O(1) după aceea)
const byId = users.reduce<Record<number, User>>((acc, u) => {
  acc[u.id] = u;
  return acc;
}, {});
```

### Tipare în TypeScript

Dacă valoarea inițială e `{}` sau `[]`, TS nu știe ce va conține. Ai două variante:

```ts
nums.reduce<Record<string, number>>((acc, n) => ..., {});  // generic pe reduce ✅
nums.reduce((acc, n) => ..., {} as Record<string, number>); // cast pe valoarea inițială
```

### Mereu cu valoare inițială

```ts
[].reduce((a, b) => a + b);     // 💥 TypeError: Reduce of empty array with no initial value
[].reduce((a, b) => a + b, 0);  // 0 ✅
```

### `reduceRight`

E la fel, dar parcurge de la final spre început.

### Când NU folosești `reduce`

Dacă un `filter` + `map` sau un `for...of` e mai lizibil, alege-l pe acela. La interviu contează
și lizibilitatea. `reduce` excelează la grupare, numărare, indexare și construire de obiecte.

> 💡 În JS modern există `Object.groupBy(arr, fn)` și `Map.groupBy(arr, fn)` (ES2024).
> La interviuri ți se cere de multe ori să-l scrii tu cu `reduce`, ca în #38.

**Exerciții:** #03, #26, #27, #34, #36, #37, #38, #47, #63, #64, #71, #80, #86, #88, #96

---

## 8. Tăiere și combinare

### `slice(start?, end?)`: copie a unei bucăți, NU mutează

`end` e **exclusiv**. Indicii negativi se numără de la final.

```ts
const a = [10, 20, 30, 40, 50];
a.slice(1, 3);   // [20, 30]
a.slice(2);      // [30, 40, 50]
a.slice(-2);     // [40, 50]
a.slice(1, -1);  // [20, 30, 40]
a.slice();       // copie completă (shallow)
```

### `splice(start, deleteCount, ...items)`: MUTEAZĂ, returnează ce a șters

```ts
const a = [10, 20, 30, 40];
a.splice(1, 2);          // returnează [20, 30]; a devine [10, 40]
a.splice(1, 0, 15, 17);  // inserează; a devine [10, 15, 17, 40]
a.splice(-1, 1);         // șterge ultimul
```

> 🧠 **slice** = „feliez” (nu stric nimic). **splice** = „operez” (modific pacientul).

### `concat`, spread, `join`, `split`

```ts
[1, 2].concat([3], 4);      // [1, 2, 3, 4]
[...[1, 2], ...[3], 4];     // [1, 2, 3, 4]  ← varianta modernă
["a", "b", "c"].join(", "); // "a, b, c"
["a", "b"].join("");        // "ab"
"a,b,,c".split(",");        // ["a", "b", "", "c"]
"  a  b ".trim().split(/\s+/); // ["a", "b"]
```

**Exerciții:** #13, #14, #18, #19, #28, #39, #51, #65

---

## 9. Sortare

### `sort(compareFn?)` MUTEAZĂ și returnează **același** array

⚠️ **Fără comparator, sortează ca string-uri:**

```ts
[10, 2, 1].sort();               // [1, 10, 2]  😱
[10, 2, 1].sort((a, b) => a - b); // [1, 2, 10] ✅ crescător
[10, 2, 1].sort((a, b) => b - a); // [10, 2, 1] descrescător
```

### Cum funcționează comparatorul

`compare(a, b)` returnează:

- **negativ** → `a` vine înaintea lui `b`
- **pozitiv** → `b` vine înaintea lui `a`
- **0** → ordinea rămâne (sortarea e **stabilă** din ES2019)

```ts
// string-uri
words.sort((a, b) => a.localeCompare(b));                                // ține cont de diacritice
words.sort((a, b) => a.localeCompare(b, "ro", { sensitivity: "base" })); // case-insensitive

// obiecte
users.toSorted((a, b) => a.age - b.age);              // după vârstă crescător
users.toSorted((a, b) => a.name.localeCompare(b.name));

// mai multe criterii: `||` trece la următorul doar dacă primul e 0
users.toSorted((a, b) => b.age - a.age || a.name.localeCompare(b.name));

// boolean: activii primii
users.toSorted((a, b) => Number(b.active) - Number(a.active));

// date ISO: se compară corect ca string-uri
orders.toSorted((a, b) => b.date.localeCompare(a.date)); // cele mai noi primele
```

### Nu muta state-ul

```ts
const sorted = [...arr].sort(cmp); // varianta clasică
const sorted = arr.toSorted(cmp);  // varianta modernă (ES2023) ✅
```

**Complexitate:** `O(n log n)`. Dacă poți rezolva fără sortare în `O(n)` (cu Set/Map),
intervievatorul va aprecia. Vezi #50, #78.

**Exerciții:** #16, #17, #48, #49, #74, #89, #92, #94

---

## 10. Metodele imutabile (ES2023)

Variantele „sigure” pentru React state. Returnează un array **nou**.

```ts
const a = [3, 1, 2];
a.toSorted((x, y) => x - y); // [1, 2, 3]   (a rămâne [3, 1, 2])
a.toReversed();              // [2, 1, 3]
a.toSpliced(1, 1);           // [3, 2]      (ca splice, dar fără mutație)
a.toSpliced(1, 0, 99);       // [3, 99, 1, 2]
a.with(0, 100);              // [100, 1, 2] (înlocuiește un element)
```

> Merg în Node 20+ și în toate browserele moderne. În TypeScript ai nevoie de `"lib": ["ES2023"]` sau mai nou.

**Exerciții:** #15, #29, #31, #85, #87

---

## 11. Iterare

```ts
for (const n of nums) { ... }               // valori; merge cu break / continue / return
for (const [i, n] of nums.entries()) { ... } // index + valoare
nums.forEach((n, i) => { ... });             // NU se poate opri cu break; returnează undefined
for (let i = 0; i < nums.length; i++) { ... } // clasic; util la two pointers / pași diferiți de 1
```

- `for...in` pe array-uri: **nu**. Iterează chei (string-uri) și poate prinde proprietăți moștenite.
- `forEach` cu `async`: **nu așteaptă**. Folosește `for...of` cu `await` (secvențial) sau `await Promise.all(arr.map(async ...))` (paralel).

---

## 12. Set și Map pentru arrays

Detaliile sunt în partea 2. Ce trebuie să știi pentru exercițiile cu arrays:

```ts
// Set: valori unice, `has` în O(1)
const unique = [...new Set([1, 2, 2, 3])]; // [1, 2, 3]
const banned = new Set([2, 4]);
nums.filter((n) => !banned.has(n));        // O(n), față de O(n·m) cu includes

// Map: cheie → valoare, păstrează ordinea inserării, cheile pot fi orice tip
const counts = new Map<string, number>();
for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1);
[...counts.entries()]; // [["a", 2], ["b", 1]]
```

**Regula de interviu:** dacă vezi `includes` / `indexOf` / `find` **în interiorul** unui `map`, `filter`
sau `for`, ai `O(n²)`. Pune elementele într-un `Set` sau `Map` înainte → `O(n)`.

**Exerciții:** #24, #42–#45, #54, #58, #60, #76–#78, #95

### Numărarea frecvenței: de câte ori apare fiecare element

Pornești de la un obiect gol și, pentru fiecare element, te întrebi: „îl am deja în `counts`?”

```ts
function countAll(arr: string[]): Record<string, number> {
    const counts: Record<string, number> = {};

    for (const item of arr) {
        counts[item] = (counts[item] ?? 0) + 1;
    }

    return counts; // după buclă, nu în interiorul ei
}

countAll(["a", "b", "b", "a", "a", "c"]); // { a: 3, b: 2, c: 1 }
```

- Prima apariție: `counts[item]` e `undefined` → `?? 0` pornește de la 0 → rezultă 1.
- Următoarele: `counts[item]` există → adaugi 1.
- `??` reacționează doar la `null`/`undefined`; `||` reacționează la orice falsy (`0`, `""`, `false`).

Variante echivalente:

```ts
// if explicit (cel mai lizibil)
if (counts[item] === undefined) counts[item] = 1;
else counts[item]++;

// ternar cu valoare
counts[item] = counts[item] === undefined ? 1 : counts[item] + 1;

// ??= apoi ++
counts[item] ??= 0;
counts[item]++;
```

Pentru chei care nu sunt string-uri folosește `Map` (cheile unui obiect devin string-uri).
Dacă apelezi `countOccurrences(arr, x)` pentru fiecare element unic, parcurgi array-ul de mai multe ori
(O(n²)); varianta cu obiect/Map îl parcurge o singură dată (O(n)).

---

## 13. Complexitate

| Operație                                    | Complexitate |
| ------------------------------------------- | ------------ |
| `arr[i]`, `at`, `push`, `pop`, `length`     | O(1)         |
| `shift`, `unshift`, `splice` la început     | O(n), mută toate elementele |
| `map`, `filter`, `reduce`, `find`, `some`, `includes`, `indexOf`, `slice`, spread | O(n) |
| `sort`, `toSorted`                          | O(n log n)   |
| `Set.has`, `Map.get`, `Map.set`             | O(1) în medie |
| metodă O(n) în interiorul altei metode O(n) | O(n²) ⚠️     |

**Lanțurile** `filter().map().reduce()` sunt tot O(n) (3 treceri = O(3n) = O(n)).
De obicei lizibilitatea e mai importantă decât o singură trecere.

---

## 14. Pattern-uri de interviu

| Pattern | Când îl recunoști | Exerciții |
| --- | --- | --- |
| **Hash map / set lookup** | „există perechea?”, „duplicate?”, „frecvență” | #42, #58, #60, #78, #90 |
| **Group by / count by** | „pe categorie”, „per client”, „statistici” | #38, #47, #63, #71, #89 |
| **Sortare + parcurgere** | „intervale”, „triplete”, „clasament” | #75, #83, #94 |
| **Two pointers** | array sortat, perechi, merge | #83, #84 |
| **Sliding window** | „subarray de lungime k”, „medie mobilă” | #82 |
| **Prefix sums** | „suma unui subarray”, „cumulativ” | #57, #79, #90 |
| **Kadane / „continui sau o iei de la capăt”** | „subarray maxim”, „cel mai bun profit” | #80, #81 |
| **Recursivitate + flatMap** | permutări, combinații, arbori | #87, #93, #96 |
| **Liste plate ↔ arbori** | meniuri, comentarii, categorii | #72, #93 |
| **Binary search** | array sortat, „găsește repede” | #100 |

### Cum abordezi o problemă la interviu

1. **Repetă problema** cu cuvintele tale și întreabă de cazurile limită (array gol? duplicate? negative?).
2. **Dă un exemplu** mic și rezolvă-l de mână.
3. **Spune varianta brute force** și complexitatea ei, chiar dacă nu o scrii.
4. **Optimizează**: aproape mereu înseamnă Set/Map sau sortare.
5. **Scrie codul** vorbind.
6. **Testează** pe exemplu și pe cazurile limită.

---

## 15. Capcane clasice

```ts
[10, 2, 1].sort()                 // [1, 10, 2]: fără comparator sortează ca string
["1", "2", "3"].map(parseInt)     // [1, NaN, NaN]
[1, 2, 3] === [1, 2, 3]           // false: referințe diferite
typeof []                         // "object": folosește Array.isArray
[].reduce((a, b) => a + b)        // TypeError: lipsește valoarea inițială
new Array(3).fill({})             // 3 referințe la ACELAȘI obiect
const copy = [...arr]             // shallow: obiectele din interior sunt comune
arr.length = 0                    // golește array-ul (mutație!)
[,1].length                       // 2: „găuri”, pe care map/forEach le sar
Math.max(...[])                   // -Infinity
Math.max(...hugeArray)            // poate da "Maximum call stack size exceeded" la ~100k+ elemente
arr.indexOf(NaN)                  // -1, dar arr.includes(NaN) e true
0.1 + 0.2 === 0.3                 // false: rotunjește banii, ex. Math.round(x * 100) / 100
```

### `x++` vs `x + 1`

```ts
let x = 5;
let y = x + 1;  // x = 5, y = 6: `x + 1` doar calculează, nu modifică x

let a = 5;
let b = a++;    // a = 6, b = 5: `a++` returnează valoarea VECHE, apoi modifică a
let c = ++a;    // prefix: crește întâi, returnează valoarea NOUĂ

let m = 1;
m = m++;        // m = 1 ❌: m++ crește la 2, dar returnează 1, iar atribuirea pune 1 înapoi
```

**Regulă:** nu combina `=` cu `++`/`--` pe aceeași variabilă. Folosește fie `n = n + 1`, fie `n++;` singur.

---

## 16. Cheat sheet

```
VREAU SĂ...                                  FOLOSESC
──────────────────────────────────────────────────────────────────────
transform fiecare element                    map
păstrez doar unele                           filter
găsesc UN element                            find / findIndex / findLast
verific dacă există / toate                  some / every / includes
reduc la o valoare / obiect / grup           reduce
aplatizez                                    flat / flatMap
iau o bucată (fără mutație)                  slice
inserez / șterg (fără mutație)               toSpliced / filter / [...a, x]
înlocuiesc un element (fără mutație)         with / map cu index
sortez (fără mutație)                        toSorted((a, b) => ...)
inversez (fără mutație)                      toReversed
elimin duplicate                             [...new Set(arr)]
lookup rapid                                 new Set(arr) / new Map(...)
creez un array de N elemente                 Array.from({ length: N }, (_, i) => ...)
transform în string                          join
string → array                               split / Array.from
```

---

### Ordinea recomandată de lucru

1. Citește secțiunile 1–6 → **Easy #01–#35**
2. Citește 7–12 → **Medium #36–#70**
3. Citește 13–15 → **Hard #71–#100**
4. Oricând rămâi blocat: notează unde, uită-te în `solutions/` **după** ce ai încercat cel puțin 15 minute, apoi refă exercițiul mâine fără să te uiți.
