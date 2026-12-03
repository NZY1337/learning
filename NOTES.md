# Notițele mele

---

## `reduce`: logica

`reduce` parcurge array-ul și „adună” totul într-**o singură valoare** (număr, obiect, array).

```ts
arr.reduce((acc, num) => /* valoarea nouă */, valoareInițială)
```

- **`acc`** = ce țin minte de la un pas la altul (acumulatorul)
- **`num`** = elementul curent
- **ce RETURNEZ devine noul `acc`** la pasul următor
- **ultimul argument** = valoarea inițială (ce țin minte înainte să citesc ceva)
- rezultatul final = ce am returnat la ultimul pas

### Exemplu: suma, pas cu pas, pe `[0, 3, 10, 100]`

```ts
[0, 3, 10, 100].reduce((acc, num) => acc + num, 0);
```

| pas | `acc` | `num` | returnez |
| --- | --- | --- | --- |
| 1 | 0 | 0 | 0 |
| 2 | 0 | 3 | 3 |
| 3 | 3 | 10 | 13 |
| 4 | 13 | 100 | **113** |

### Valoarea inițială

Întrebare: **„ce valoare nu schimbă niciodată rezultatul?”**

| operație | valoare inițială |
| --- | --- |
| sumă | `0` |
| produs | `1` |
| contor | `0` |
| maxim | `-Infinity` |
| minim | `Infinity` |

La maxim, `0` nu merge: pe `[-3, -9, -1]` ar rămâne `0`. Cu `-Infinity` rezultatul e `-1`.

### Reguli

1. **Returnez pe fiecare ramură.** Dacă uit `return` într-un `if`, la pasul următor `acc` e `undefined`.
2. **Dau mereu valoare inițială.** Pe `[]` fără ea: `TypeError`.
3. **Nu declar o variabilă în plus** pentru rezultat: acumulatorul e variabila aceea.

---

## `find` vs `filter`

| | `find` | `filter` |
| --- | --- | --- |
| returnează | **un** element | **un array** |
| dacă nu găsește | `undefined` | `[]` |
| se oprește la prima potrivire | da | nu, parcurge tot |
| tip | `T \| undefined` | `T[]` |

```ts
users.find((u) => u.age > 30);    // { id: 2, ... }             primul, sau undefined
users.filter((u) => u.age > 30);  // [{ id: 2, ... }, { ... }]  toți, sau []
```

- Vreau **unul** → `find`
- Vreau **o listă** → `filter`
- Nu `filter(...)[0]`: parcurge tot și creează un array degeaba.

---

## `includes` vs `indexOf` și `NaN`

`indexOf` compară cu `===`, iar în JavaScript **`NaN === NaN` e `false`** (`NaN` nu e egal cu el însuși).

```ts
[1, NaN].indexOf(NaN);   // -1    (nu-l găsește)
[1, NaN].includes(NaN);  // true  (folosește SameValueZero, care tratează NaN ca egal cu NaN)
```

- Vreau doar să știu **dacă există** → `includes`
- Am nevoie de **poziție** → `indexOf` (sau `findIndex`)
- Verific dacă o valoare e `NaN`: `Number.isNaN(x)` sau `Object.is(x, NaN)`, **nu** `x === NaN`

---

## `slice` vs `splice`

| | `slice` | `splice` |
| --- | --- | --- |
| ce face | **copiază** o bucată | **șterge / inserează / înlocuiește** pe loc |
| modifică originalul? | **nu** | **da** |
| returnează | array nou cu bucata copiată | array cu elementele **șterse** |
| argumente | `slice(start, end)` | `splice(start, deleteCount, ...items)` |

> 🧠 `slice` = „feliez” (nu stric nimic). `splice` = „operez” (modific pacientul).

### `slice(start, end)`: `end` este EXCLUSIV

```ts
const a = [10, 20, 30, 40, 50];

a.slice(1, 3);   // [20, 30]          indecșii 1 și 2 (3 nu intră)
a.slice(2);      // [30, 40, 50]      de la indexul 2 până la final
a.slice(-2);     // [40, 50]          ultimele 2
a.slice(1, -1);  // [20, 30, 40]      fără primul și ultimul
a.slice();       // [10, 20, 30, 40, 50]   copie a întregului array

a;               // [10, 20, 30, 40, 50]   ← neschimbat
```

### Indici negativi: numeri de la coadă

Un index negativ înseamnă „de la sfârșit”: `-1` = ultimul, `-2` = penultimul etc. JS face intern `length + index`.

| element | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| index de la început | 0 | 1 | 2 | 3 | 4 |
| index de la sfârșit | -5 | -4 | -3 | -2 | -1 |

```ts
const a = [10, 20, 30, 40, 50];

a.slice(-2);              // [40, 50]       5 + (-2) = 3 → a.slice(3)
a.slice(a.length - 2);    // [40, 50]       același lucru, mai greu de citit
a.slice(1, -1);           // [20, 30, 40]   fără primul și ultimul
a.slice(-3, -1);          // [30, 40]       de la antepenultim, până ÎNAINTE de ultim

a.at(-1);                 // 50             ultimul element
a[-1];                    // undefined      ⚠️ cu [] NU merge, -1 e doar o cheie
a.splice(-1, 1);          // șterge ultimul (și modifică a!)
```

> 🧠 „Ultimele N elemente” = `arr.slice(-N)`, fără să știi lungimea.

### `splice(start, deleteCount, ...items)`: modifică array-ul

```ts
// 1. ȘTERGE: splice(start, câte)
const b = [10, 20, 30, 40, 50];
b.splice(1, 2);          // returnează [20, 30]  (ce a șters)
b;                       // [10, 40, 50]         ← modificat!

// 2. INSEREAZĂ: deleteCount = 0
const c = [10, 40];
c.splice(1, 0, 20, 30);  // nu șterge nimic, adaugă 20 și 30 la poziția 1
c;                       // [10, 20, 30, 40]

// 3. ÎNLOCUIEȘTE: șterge și pune în loc
const d = [10, 20, 30];
d.splice(1, 1, 99);      // șterge 20, pune 99
d;                       // [10, 99, 30]

// 4. index negativ: de la final
const e = [10, 20, 30, 40];
e.splice(-1, 1);         // șterge ultimul
e;                       // [10, 20, 30]
```

### Diferența cheie în 3 puncte

1. **`slice` nu strică originalul, `splice` îl modifică.** Pentru React state / cod imutabil, `splice` e interzis direct pe state.
2. **Al doilea argument diferă:** la `slice` e *indexul unde te oprești* (exclusiv), la `splice` e *câte elemente ștergi*.
3. **Ce returnează:** `slice` → bucata copiată; `splice` → elementele șterse (nu array-ul rămas!).

### Varianta imutabilă a lui `splice`

```ts
const f = [1, 2, 3, 4];
f.toSpliced(1, 2);   // [1, 4]   array NOU
f;                   // [1, 2, 3, 4]   ← neschimbat
```

`toSpliced` are aceiași parametri ca `splice`, dar nu modifică originalul. În cod de React folosesc `toSpliced`, `filter` sau `slice` + spread.
