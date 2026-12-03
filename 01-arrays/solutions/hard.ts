// ============================================================
//  ARRAYS · HARD (#71 – #100)
//  Scop: aplici metodele pe probleme reale de interviu: date „murdare”,
//  lanțuri lungi de metode, Map/Set pentru performanță, câteva clasice.
//  Înainte să scrii cod: spune-ți cu voce tare pașii și complexitatea.
// ============================================================

import type {
  ArrayDiff,
  CustomerSummary,
  DepartmentStats,
  Employee,
  FlatItem,
  FlatNode,
  HistogramBucket,
  Interval,
  Order,
  Page,
  Ranked,
  SortCriterion,
  TableQuery,
  TreeNode,
} from "../types";

/**
 * #71 · aggregateOrders
 * Pentru fiecare client calculează: numărul de comenzi, totalul, media pe comandă
 * și data ultimei comenzi. Total și medie rotunjite la 2 zecimale.
 * Sortează după total DESC; la egalitate după numele clientului ASC.
 *
 * @example aggregateOrders([
 *   { id: 1, customer: "Ana", total: 100, date: "2026-01-10" },
 *   { id: 2, customer: "Ana", total: 50,  date: "2026-03-01" },
 *   { id: 3, customer: "Dan", total: 80,  date: "2026-02-05" },
 * ])
 * // [ { customer: "Ana", orders: 2, total: 150, average: 75, lastOrderDate: "2026-03-01" },
 * //   { customer: "Dan", orders: 1, total: 80,  average: 80, lastOrderDate: "2026-02-05" } ]
 * 💡 Hint: reduce într-un Map<customer, ...> → [...map.values()] → map → toSorted.
 *          Datele ISO se pot compara direct ca string-uri. De ce?
 */
export function aggregateOrders(orders: Order[]): CustomerSummary[] {
  const round2 = (n: number) => Math.round(n * 100) / 100;
  const byCustomer = orders.reduce((map, o) => {
    const prev = map.get(o.customer) ?? { customer: o.customer, orders: 0, total: 0, lastOrderDate: "" };
    map.set(o.customer, {
      customer: o.customer,
      orders: prev.orders + 1,
      total: prev.total + o.total,
      lastOrderDate: o.date > prev.lastOrderDate ? o.date : prev.lastOrderDate,
    });
    return map;
  }, new Map<string, Omit<CustomerSummary, "average">>());

  return [...byCustomer.values()]
    .map((c) => ({ ...c, total: round2(c.total), average: round2(c.total / c.orders) }))
    .toSorted((a, b) => b.total - a.total || a.customer.localeCompare(b.customer));
}

/**
 * #72 · buildTree
 * Primești o listă plată cu { id, parentId, name } (parentId null = rădăcină).
 * Construiește arborele: fiecare nod are `children` (în ordinea din input).
 * Elementele cu un parentId inexistent se ignoră.
 * (Clasic la interviuri de frontend: meniuri, comentarii, categorii.)
 *
 * @example buildTree([
 *   { id: 1, parentId: null, name: "Root" },
 *   { id: 2, parentId: 1, name: "Child" },
 * ]) // [{ id: 1, name: "Root", children: [{ id: 2, name: "Child", children: [] }] }]
 * 💡 Hint: map → Map<id, TreeNode>, apoi forEach ca să legi copiii de părinți. O(n), nu O(n²).
 */
export function buildTree(items: FlatItem[]): TreeNode[] {
  const nodes = new Map<number, TreeNode>(
    items.map((it) => [it.id, { id: it.id, name: it.name, children: [] }]),
  );
  const roots: TreeNode[] = [];
  items.forEach((it) => {
    const node = nodes.get(it.id)!;
    if (it.parentId === null) roots.push(node);
    else nodes.get(it.parentId)?.children.push(node);
  });
  return roots;
}

/**
 * #73 · diffById
 * Compară două versiuni ale unei liste (ex. ce era în state vs ce a venit de la API).
 * - added:   există în newList, nu în oldList (ordinea din newList)
 * - removed: există în oldList, nu în newList (ordinea din oldList)
 * - updated: există în ambele, dar diferă cel puțin o proprietate (comparare shallow, ===);
 *            returnează versiunea NOUĂ (ordinea din newList)
 *
 * 💡 Hint: Map pe id pentru ambele liste, filter, Object.keys + some
 */
export function diffById<T extends { id: number }>(oldList: T[], newList: T[]): ArrayDiff<T> {
  const oldById = new Map(oldList.map((x) => [x.id, x]));
  const newIds = new Set(newList.map((x) => x.id));
  const changed = (a: T, b: T) =>
    Object.keys({ ...a, ...b }).some(
      (k) => (a as Record<string, unknown>)[k] !== (b as Record<string, unknown>)[k],
    );

  return {
    added: newList.filter((x) => !oldById.has(x.id)),
    removed: oldList.filter((x) => !newIds.has(x.id)),
    updated: newList.filter((x) => {
      const prev = oldById.get(x.id);
      return prev !== undefined && changed(prev, x);
    }),
  };
}

/**
 * #74 · multiSort
 * Sortează după o listă de criterii, în ordine: primul criteriu decide,
 * la egalitate trece la al doilea etc. String-urile se compară cu localeCompare,
 * numerele numeric. Nu modifica originalul.
 *
 * @example multiSort(users, [{ key: "role", order: "asc" }, { key: "age", order: "desc" }])
 * 💡 Hint: toSorted; în comparator parcurgi criteriile și returnezi prima diferență ≠ 0
 */
export function multiSort<T>(arr: T[], criteria: SortCriterion<T>[]): T[] {
  return arr.toSorted((a, b) => {
    for (const { key, order } of criteria) {
      const x = a[key];
      const y = b[key];
      const diff =
        typeof x === "string" && typeof y === "string"
          ? x.localeCompare(y)
          : Number(x) - Number(y);
      if (diff !== 0) return order === "asc" ? diff : -diff;
    }
    return 0;
  });
}

/**
 * #75 · mergeIntervals
 * Unește intervalele care se suprapun (sau se ating). Rezultatul e sortat după start.
 * Nu modifica originalul.
 *
 * @example mergeIntervals([[8, 10], [1, 3], [2, 6], [10, 12]]) // [[1, 6], [8, 12]]
 * 💡 Hint: toSorted după start, apoi reduce: compari cu ultimul interval din acumulator
 */
export function mergeIntervals(intervals: Interval[]): Interval[] {
  return intervals
    .toSorted((a, b) => a[0] - b[0])
    .reduce<Interval[]>((merged, [start, end]) => {
      const last = merged.at(-1);
      if (last && start <= last[1]) last[1] = Math.max(last[1], end);
      else merged.push([start, end]);
      return merged;
    }, []);
}

/**
 * #76 · groupAnagrams
 * Grupează cuvintele care sunt anagrame. Grupurile apar în ordinea primei apariții,
 * cuvintele în ordinea din input.
 *
 * @example groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
 * // [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
 * 💡 Hint: cheia = cuvântul cu literele sortate: split("") → toSorted → join("")
 */
export function groupAnagrams(words: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const w of words) {
    const key = w.split("").toSorted().join("");
    const group = groups.get(key);
    if (group) group.push(w);
    else groups.set(key, [w]);
  }
  return [...groups.values()];
}

/**
 * #77 · topKFrequent
 * Cele mai frecvente `k` elemente, de la cel mai frecvent. La egalitate → ordinea primei apariții.
 *
 * @example topKFrequent([1, 1, 1, 2, 2, 3], 2) // [1, 2]
 * 💡 Hint: Map de frecvențe → [...map.entries()] → toSorted (e stabil!) → slice → map
 */
export function topKFrequent<T>(arr: T[], k: number): T[] {
  const counts = new Map<T, number>();
  arr.forEach((x) => counts.set(x, (counts.get(x) ?? 0) + 1));
  return [...counts.entries()]
    .toSorted((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([value]) => value);
}

/**
 * #78 · longestConsecutive
 * Lungimea celei mai lungi secvențe de numere consecutive (array NESORTAT, pot fi duplicate).
 * Țintă: O(n), fără sortare.
 *
 * @example longestConsecutive([100, 4, 200, 1, 3, 2]) // 4  (1, 2, 3, 4)
 * 💡 Hint: Set; pornești numărarea doar de la numerele care NU au predecesor (n - 1)
 */
export function longestConsecutive(nums: number[]): number {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (set.has(n - 1)) continue;
    let length = 1;
    while (set.has(n + length)) length++;
    best = Math.max(best, length);
  }
  return best;
}

/**
 * #79 · productExceptSelf
 * result[i] = produsul tuturor elementelor în afară de nums[i]. FĂRĂ împărțire.
 *
 * @example productExceptSelf([1, 2, 3, 4]) // [24, 12, 8, 6]
 * 💡 Hint: produse „prefix” (de la stânga) și „suffix” (de la dreapta), apoi le combini cu map
 */
export function productExceptSelf(nums: number[]): number[] {
  let left = 1;
  const prefix = nums.map((n) => {
    const p = left;
    left *= n;
    return p;
  });
  let right = 1;
  const suffix = nums.toReversed().map((n) => {
    const s = right;
    right *= n;
    return s;
  }).toReversed();
  return prefix.map((p, i) => p * suffix[i]!);
}

/**
 * #80 · maxProfit
 * prices[i] = prețul unei acțiuni în ziua i. Cumperi o dată, vinzi o dată (după ce cumperi).
 * Profitul maxim? Dacă nu se poate câștiga nimic → 0.
 *
 * @example maxProfit([7, 1, 5, 3, 6, 4]) // 5  (cumperi la 1, vinzi la 6)
 * 💡 Hint: o singură trecere cu reduce: ții minte prețul minim de până acum și cel mai bun profit
 */
export function maxProfit(prices: number[]): number {
  return prices.reduce(
    ({ min, best }, p) => ({ min: Math.min(min, p), best: Math.max(best, p - min) }),
    { min: Infinity, best: 0 },
  ).best;
}

/**
 * #81 · maxSubarraySum
 * Suma maximă a unui subarray CONTINUU (nevid). Array gol → 0.
 *
 * @example maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]) // 6  ([4, -1, 2, 1])
 * 💡 Hint: algoritmul lui Kadane. La fiecare pas: continui subarray-ul sau începi unul nou?
 */
export function maxSubarraySum(nums: number[]): number {
  if (nums.length === 0) return 0;
  let current = nums[0]!;
  let best = nums[0]!;
  for (const n of nums.slice(1)) {
    current = Math.max(n, current + n);
    best = Math.max(best, current);
  }
  return best;
}

/**
 * #82 · movingAverage
 * Media pe fiecare fereastră de `k` elemente consecutive. Dacă k > length → [].
 *
 * @example movingAverage([1, 3, 5, 7, 9], 3) // [3, 5, 7]
 * 💡 Hint: varianta 1: Array.from + slice + reduce (O(n·k)).
 *          Bonus: sliding window, O(n): aduni elementul nou, scazi pe cel care iese.
 */
export function movingAverage(nums: number[], k: number): number[] {
  if (k <= 0 || k > nums.length) return [];
  const result: number[] = [];
  let windowSum = nums.slice(0, k).reduce((s, n) => s + n, 0);
  result.push(windowSum / k);
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i]! - nums[i - k]!;
    result.push(windowSum / k);
  }
  return result;
}

/**
 * #83 · threeSum
 * Toate tripletele UNICE [a, b, c] cu a + b + c === 0.
 * Fiecare triplet sortat crescător; lista de triplete sortată crescător.
 *
 * @example threeSum([-1, 0, 1, 2, -1, -4]) // [[-1, -1, 2], [-1, 0, 1]]
 * 💡 Hint: toSorted, apoi pentru fiecare i: two pointers (left, right). Sari peste duplicate.
 */
export function threeSum(nums: number[]): [number, number, number][] {
  const s = nums.toSorted((a, b) => a - b);
  const result: [number, number, number][] = [];
  for (let i = 0; i < s.length - 2; i++) {
    if (i > 0 && s[i] === s[i - 1]) continue;
    let left = i + 1;
    let right = s.length - 1;
    while (left < right) {
      const sum = s[i]! + s[left]! + s[right]!;
      if (sum < 0) left++;
      else if (sum > 0) right--;
      else {
        result.push([s[i]!, s[left]!, s[right]!]);
        while (left < right && s[left] === s[left + 1]) left++;
        while (left < right && s[right] === s[right - 1]) right--;
        left++;
        right--;
      }
    }
  }
  return result;
}

/**
 * #84 · mergeSorted
 * Unește două array-uri DEJA SORTATE într-unul sortat. Țintă: O(n + m).
 * De ce [...a, ...b].sort() nu e răspunsul pe care îl vrea intervievatorul?
 *
 * @example mergeSorted([1, 4, 7], [2, 3, 8, 9]) // [1, 2, 3, 4, 7, 8, 9]
 * 💡 Hint: doi indici; la final adaugi ce a rămas cu slice
 */
export function mergeSorted(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    result.push(a[i]! <= b[j]! ? a[i++]! : b[j++]!);
  }
  return [...result, ...a.slice(i), ...b.slice(j)];
}

/**
 * #85 · rotateMatrix90
 * Rotește o matrice cu 90° în sensul acelor de ceasornic. Nu modifica originalul.
 *
 * @example rotateMatrix90([[1, 2], [3, 4]]) // [[3, 1], [4, 2]]
 * 💡 Hint: e o transpunere + inversarea fiecărui rând (map + toReversed)
 */
export function rotateMatrix90<T>(matrix: T[][]): T[][] {
  if (matrix.length === 0) return [];
  return matrix[0]!.map((_, col) => matrix.map((row) => row[col]!).toReversed());
}

/**
 * #86 · pivotTable
 * Construiește un tabel pivot: rânduri după `rowKey`, coloane după `colKey`,
 * în celule suma lui `value(row)`.
 *
 * @example pivotTable(sales, "region", "month", s => s.amount)
 * // { North: { Jan: 150, Feb: 80 }, South: { Jan: 40 } }
 * 💡 Hint: reduce; acc[row] ??= {}; String(...) pentru chei
 */
export function pivotTable<T>(
  rows: T[],
  rowKey: keyof T,
  colKey: keyof T,
  value: (row: T) => number,
): Record<string, Record<string, number>> {
  return rows.reduce<Record<string, Record<string, number>>>((acc, row) => {
    const r = String(row[rowKey]);
    const c = String(row[colKey]);
    const line = (acc[r] ??= {});
    line[c] = (line[c] ?? 0) + value(row);
    return acc;
  }, {});
}

/**
 * #87 · permutations
 * Toate permutările. Ordinea: pentru fiecare element (în ordinea din input),
 * elementul urmat de permutările celorlalte.
 *
 * @example permutations([1, 2, 3])
 * // [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]
 * @example permutations([]) // [[]]
 * 💡 Hint: recursivitate + flatMap + toSpliced(i, 1) pentru „restul”
 */
export function permutations<T>(arr: T[]): T[][] {
  if (arr.length === 0) return [[]];
  return arr.flatMap((item, i) => permutations(arr.toSpliced(i, 1)).map((rest) => [item, ...rest]));
}

/**
 * #88 · powerSet
 * Toate submulțimile (2^n). Ordinea nu contează pentru teste.
 *
 * @example powerSet([1, 2]) // [[], [1], [2], [1, 2]]
 * 💡 Hint: reduce pornind de la [[]]; la fiecare element dublezi lista: cele vechi + cele vechi cu elementul nou
 */
export function powerSet<T>(arr: T[]): T[][] {
  return arr.reduce<T[][]>((subsets, x) => [...subsets, ...subsets.map((s) => [...s, x])], [[]]);
}

/**
 * #89 · departmentStats
 * Statistici de salariu pe departament: count, min, max, average (rotunjit la 2 zecimale), median.
 * Mediana: valoarea din mijloc a salariilor sortate; la număr par → media celor două din mijloc.
 * Rezultatul sortat după numele departamentului ASC.
 *
 * 💡 Hint: grupezi (reduce/Map), apoi map pe fiecare grup: toSorted, reduce, Math.min(...)
 */
export function departmentStats(employees: Employee[]): DepartmentStats[] {
  const groups = new Map<string, number[]>();
  for (const e of employees) {
    const list = groups.get(e.department) ?? [];
    list.push(e.salary);
    groups.set(e.department, list);
  }
  return [...groups.entries()]
    .map(([department, salaries]) => {
      const sorted = salaries.toSorted((a, b) => a - b);
      const n = sorted.length;
      const mid = Math.floor(n / 2);
      const median = n % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
      const sum = sorted.reduce((s, x) => s + x, 0);
      return {
        department,
        count: n,
        min: sorted[0]!,
        max: sorted[n - 1]!,
        average: Math.round((sum / n) * 100) / 100,
        median,
      };
    })
    .toSorted((a, b) => a.department.localeCompare(b.department));
}

/**
 * #90 · countSubarraysWithSum
 * Câte subarray-uri CONTINUE au suma exact `k`? (numerele pot fi negative)
 * Țintă: O(n).
 *
 * @example countSubarraysWithSum([1, 1, 1], 2)  // 2
 * @example countSubarraysWithSum([1, 2, 3], 3)  // 2  ([1, 2] și [3])
 * 💡 Hint: prefix sums + Map<sumă, de câte ori a apărut>. Dacă prefix - k a mai apărut...
 */
export function countSubarraysWithSum(nums: number[], k: number): number {
  const seen = new Map<number, number>([[0, 1]]);
  let prefix = 0;
  let count = 0;
  for (const n of nums) {
    prefix += n;
    count += seen.get(prefix - k) ?? 0;
    seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
  }
  return count;
}

/**
 * #91 · removeDuplicatesInPlace
 * ATENȚIE: aici TREBUIE să modifici array-ul primit (in place), nu să creezi altul.
 * Elimină duplicatele păstrând prima apariție și returnează noua lungime.
 * Testul verifică că referința e aceeași.
 *
 * @example const a = [1, 2, 1, 3, 2]; removeDuplicatesInPlace(a) // 3, iar a e [1, 2, 3]
 * 💡 Hint: splice (atenție la index după ce ștergi!) sau un „write pointer” + arr.length = k
 */
export function removeDuplicatesInPlace<T>(arr: T[]): number {
  const seen = new Set<T>();
  let write = 0;
  for (const x of arr) {
    if (!seen.has(x)) {
      seen.add(x);
      arr[write++] = x;
    }
  }
  arr.length = write;
  return write;
}

/**
 * #92 · queryTable
 * Simulează un tabel cu filtrare, sortare și paginare (ca în orice dashboard):
 * filter (dacă există) → sort (dacă există, fără mutație) → paginate (page de la 1).
 * Metadatele (totalItems, totalPages) se calculează DUPĂ filtrare.
 *
 * 💡 Hint: același comparator ca la #74 (pentru un singur criteriu) + slice
 */
export function queryTable<T>(rows: T[], query: TableQuery<T>): Page<T> {
  const { filter, sortBy, page, pageSize } = query;
  const filtered = filter ? rows.filter(filter) : rows;
  const sorted = sortBy
    ? filtered.toSorted((a, b) => {
        const x = a[sortBy.key];
        const y = b[sortBy.key];
        const diff =
          typeof x === "string" && typeof y === "string" ? x.localeCompare(y) : Number(x) - Number(y);
        return sortBy.order === "asc" ? diff : -diff;
      })
    : filtered;
  const start = (page - 1) * pageSize;
  return {
    items: sorted.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems: sorted.length,
    totalPages: Math.ceil(sorted.length / pageSize),
  };
}

/**
 * #93 · flattenTree
 * Inversul lui #72: transformă arborele într-o listă plată (pre-order: părinte, apoi copiii),
 * cu `depth` (rădăcinile au depth 0). Util la randarea unui tree ca listă indentată.
 *
 * @example flattenTree([{ id: 1, name: "A", children: [{ id: 2, name: "B", children: [] }] }])
 * // [{ id: 1, name: "A", depth: 0 }, { id: 2, name: "B", depth: 1 }]
 * 💡 Hint: flatMap recursiv: [nodul curent, ...flattenTree(copii, depth + 1)]
 */
export function flattenTree(nodes: TreeNode[], depth = 0): FlatNode[] {
  return nodes.flatMap((n) => [{ id: n.id, name: n.name, depth }, ...flattenTree(n.children, depth + 1)]);
}

/**
 * #94 · rankWithTies
 * Clasament după scor DESC, cu egalități „ca la sport”: 1, 2, 2, 4
 * (cei la egalitate primesc același loc, următorul sare peste).
 * La egalitate de scor se păstrează ordinea din input.
 *
 * @example rankWithTies([{n:"A",s:10},{n:"B",s:30},{n:"C",s:30}], x => x.s)
 * // [{ rank: 1, item: B }, { rank: 1, item: C }, { rank: 3, item: A }]
 * 💡 Hint: toSorted, apoi map cu index: dacă scorul e egal cu precedentul, iei rank-ul precedentului
 */
export function rankWithTies<T>(arr: T[], score: (item: T) => number): Ranked<T>[] {
  const sorted = arr.toSorted((a, b) => score(b) - score(a));
  const result: Ranked<T>[] = [];
  sorted.forEach((item, i) => {
    const prev = result[i - 1];
    const rank = prev && score(prev.item) === score(item) ? prev.rank : i + 1;
    result.push({ rank, item });
  });
  return result;
}

/**
 * #95 · leftJoin
 * Ca LEFT JOIN în SQL: fiecare element din `left` primește proprietatea `joined`
 * cu PRIMUL element din `right` unde left[leftKey] === right[rightKey], sau null.
 * Țintă: O(n + m), nu find în interiorul unui map (O(n·m)).
 *
 * @example leftJoin(users, profiles, "id", "userId")
 * // [{ ...user1, joined: profile1 }, { ...user2, joined: null }]
 */
export function leftJoin<A, B>(
  left: A[],
  right: B[],
  leftKey: keyof A,
  rightKey: keyof B,
): Array<A & { joined: B | null }> {
  const index = new Map<unknown, B>();
  for (const r of right) {
    if (!index.has(r[rightKey])) index.set(r[rightKey], r);
  }
  return left.map((l) => ({ ...l, joined: index.get(l[leftKey]) ?? null }));
}

/**
 * #96 · cartesianProduct
 * Toate combinațiile luând câte un element din fiecare array
 * (ex. variante de produs: mărime × culoare × material).
 *
 * @example cartesianProduct([["S", "M"], ["red", "blue"]])
 * // [["S","red"], ["S","blue"], ["M","red"], ["M","blue"]]
 * @example cartesianProduct([]) // [[]]
 * 💡 Hint: reduce pornind de la [[]] + flatMap + map
 */
export function cartesianProduct<T>(arrays: T[][]): T[][] {
  return arrays.reduce<T[][]>((combos, options) => combos.flatMap((c) => options.map((o) => [...c, o])), [[]]);
}

/**
 * #97 · findMissingRanges
 * Primești un array sortat de numere unice în intervalul [lower, upper].
 * Returnează intervalele lipsă ca string-uri: "x" pentru un singur număr, "x->y" pentru un interval.
 *
 * @example findMissingRanges([0, 1, 3, 50, 75], 0, 99) // ["2", "4->49", "51->74", "76->99"]
 * 💡 Hint: adaugi „santinele” lower-1 și upper+1, apoi compari vecinii
 */
export function findMissingRanges(nums: number[], lower: number, upper: number): string[] {
  const points = [lower - 1, ...nums, upper + 1];
  const result: string[] = [];
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1]! + 1;
    const to = points[i]! - 1;
    if (from === to) result.push(String(from));
    else if (from < to) result.push(`${from}->${to}`);
  }
  return result;
}

/**
 * #98 · histogram
 * Împarte numere întregi nenegative în „bucket”-uri de mărime `size`, de la bucket-ul
 * minimului la bucket-ul maximului, INCLUSIV bucket-urile goale dintre ele.
 * Eticheta: "start-end" (ex. size 10 → "0-9", "10-19").
 *
 * @example histogram([1, 4, 12, 35], 10)
 * // [{ range: "0-9", count: 2 }, { range: "10-19", count: 1 }, { range: "20-29", count: 0 }, { range: "30-39", count: 1 }]
 * 💡 Hint: Math.floor(n / size), Array.from pentru bucket-uri, apoi numeri
 */
export function histogram(nums: number[], size: number): HistogramBucket[] {
  if (nums.length === 0) return [];
  const indexes = nums.map((n) => Math.floor(n / size));
  const first = Math.min(...indexes);
  const last = Math.max(...indexes);
  const counts = new Array<number>(last - first + 1).fill(0);
  indexes.forEach((b) => counts[b - first]!++);
  return counts.map((count, i) => {
    const start = (first + i) * size;
    return { range: `${start}-${start + size - 1}`, count };
  });
}

/**
 * #99 · longestStreak
 * Primești datele (ISO "YYYY-MM-DD") în care un user a fost activ, nesortate, cu posibile duplicate.
 * Care e cel mai lung șir de ZILE CONSECUTIVE? (ca streak-ul din Duolingo/GitHub)
 *
 * @example longestStreak(["2026-03-02", "2026-03-01", "2026-03-03", "2026-03-03", "2026-03-10"]) // 3
 * 💡 Hint: transformă fiecare dată în „numărul zilei” (Date.UTC / 86_400_000), apoi e #78
 */
export function longestStreak(dates: string[]): number {
  const DAY = 86_400_000;
  const days = new Set(dates.map((d) => Math.round(new Date(`${d}T00:00:00Z`).getTime() / DAY)));
  let best = 0;
  for (const d of days) {
    if (days.has(d - 1)) continue;
    let length = 1;
    while (days.has(d + length)) length++;
    best = Math.max(best, length);
  }
  return best;
}

/**
 * #100 · binarySearch
 * Caută `target` într-un array SORTAT crescător. Returnează indexul sau -1.
 * Țintă: O(log n). De ce nu indexOf / findIndex?
 *
 * @example binarySearch([1, 3, 5, 7, 9, 11], 7) // 3
 * 💡 Hint: low, high, mid = Math.floor((low + high) / 2)
 */
export function binarySearch(sorted: number[], target: number): number {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const value = sorted[mid]!;
    if (value === target) return mid;
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
