# JS Data Structures: pregătire de interviu

Teorie + **160 de exerciții** în TypeScript, cu teste automate.

| Partea | Teorie | Exerciții |
| --- | --- | --- |
| **1. Arrays** | [`01-arrays/THEORY.md`](01-arrays/THEORY.md) | 100 · easy 35 · medium 35 · hard 30 |
| **2. Objects, Map, Set** | [`02-objects-maps-sets/THEORY.md`](02-objects-maps-sets/THEORY.md) | 60 · easy 20 · medium 20 · hard 20 |

## Pornire

Ai nevoie de **Node 20+** (recomandat 22). Verifică cu `node -v`.

```bash
cd ~/proiecte/js-data-structures
npm install
npm run test:arrays      # sau: npm run test:objects
```
 return nums.some(num => num < 0)
Testele rulează în **watch mode**: la fiecare salvare a unui fișier se reiau automat. La început pică toate,
pentru că funcțiile sunt goale.

## Cum lucrezi

1. Citește o secțiune din `THEORY.md`.
2. Deschide `exercises/easy.ts` (apoi `medium.ts`, `hard.ts`). Fiecare exercițiu are enunț, exemple,
   tipuri și, unde e cazul, un **💡 Hint** cu metodele de folosit.
3. Înlocuiește `throw new Error("TODO: ...")` cu soluția ta și salvează.
4. Urmărește în terminal testul cu numărul exercițiului (ex. `#07 firstAdult`): verde = rezolvat.

**Reguli ca să-ți refaci „mușchiul”:**

- ❌ fără AI, fără Copilot / autocomplete AI (dezactivează-l în VS Code pentru folderul ăsta), fără Google
- ✅ MDN e ok **după** ce ai încercat singur, doar ca să verifici o semnătură
- 🗣️ spune cu voce tare ce metodă alegi și **de ce**, plus complexitatea (O(n)? O(n²)?)
- ⏱️ blocat peste 15 minute? Uită-te în `solutions/`, închide fișierul și **refă exercițiul mâine** de la zero

## Comenzi utile

```bash
npm test                              # toate testele (watch)
npm run test:arrays                   # doar arrays
npm run test:objects                  # doar objects / map / set
npx vitest 01-arrays/tests/easy       # doar un fișier
npx vitest 01-arrays -t "#07"         # doar un exercițiu
npm run typecheck                     # verificare TypeScript pentru tot proiectul
npm run test:solutions                # rulează testele pe soluțiile oficiale (ar trebui 160/160)
```

## Structură

```
01-arrays/
  THEORY.md        ← teoria: metode, exemple TS, capcane, pattern-uri de interviu
  types.ts         ← tipurile comune (User, Order, ...)
  exercises/       ← 👉 AICI lucrezi tu
  tests/           ← testele (nu le modifica)
  solutions/       ← soluțiile, deschide-le DOAR după ce ai încercat
02-objects-maps-sets/
  (aceeași structură)
```

> Testele importă din `exercises/` prin alias-urile `@arrays/*` și `@objects/*`
> (vezi `vitest.config.ts`). Cu `SOLUTIONS=1` aceleași teste rulează pe `solutions/`.
# learning
