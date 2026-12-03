import { describe, it, expect } from "vitest";
import * as ex from "@arrays/hard";
import type { Employee, FlatItem, Order, User } from "../types";

const users: User[] = [
  { id: 1, name: "Ana", email: "ana@mail.ro", age: 25, active: true, role: "editor" },
  { id: 2, name: "Dan", email: "dan@mail.ro", age: 31, active: false, role: "admin" },
  { id: 3, name: "Bogdan", email: "bogdan@mail.ro", age: 25, active: true, role: "editor" },
  { id: 4, name: "Carla", email: "carla@mail.ro", age: 40, active: true, role: "viewer" },
  { id: 5, name: "Emil", email: "emil@mail.ro", age: 22, active: true, role: "admin" },
];

const sortedJson = (xs: unknown[][]) => xs.map((x) => JSON.stringify(x)).sort();

describe("Arrays · Hard", () => {
  it("#71 aggregateOrders", () => {
    const orders: Order[] = [
      { id: 1, customer: "Ana", total: 100, date: "2026-01-10" },
      { id: 2, customer: "Dan", total: 80, date: "2026-02-05" },
      { id: 3, customer: "Ana", total: 50.5, date: "2026-03-01" },
      { id: 4, customer: "Ana", total: 20, date: "2026-02-15" },
      { id: 5, customer: "Bia", total: 80, date: "2026-01-01" },
    ];
    expect(ex.aggregateOrders(orders)).toEqual([
      { customer: "Ana", orders: 3, total: 170.5, average: 56.83, lastOrderDate: "2026-03-01" },
      { customer: "Bia", orders: 1, total: 80, average: 80, lastOrderDate: "2026-01-01" },
      { customer: "Dan", orders: 1, total: 80, average: 80, lastOrderDate: "2026-02-05" },
    ]);
    expect(ex.aggregateOrders([])).toEqual([]);
  });

  it("#72 buildTree", () => {
    const items: FlatItem[] = [
      { id: 2, parentId: 1, name: "Laptopuri" },
      { id: 1, parentId: null, name: "Electronice" },
      { id: 3, parentId: 1, name: "Telefoane" },
      { id: 4, parentId: 2, name: "Gaming" },
      { id: 5, parentId: null, name: "Cărți" },
      { id: 6, parentId: 99, name: "Orfan" },
    ];
    expect(ex.buildTree(items)).toEqual([
      {
        id: 1,
        name: "Electronice",
        children: [
          { id: 2, name: "Laptopuri", children: [{ id: 4, name: "Gaming", children: [] }] },
          { id: 3, name: "Telefoane", children: [] },
        ],
      },
      { id: 5, name: "Cărți", children: [] },
    ]);
  });

  it("#73 diffById", () => {
    const oldList = [
      { id: 1, title: "A", done: false },
      { id: 2, title: "B", done: false },
      { id: 3, title: "C", done: true },
    ];
    const newList = [
      { id: 2, title: "B", done: true },
      { id: 3, title: "C", done: true },
      { id: 4, title: "D", done: false },
    ];
    expect(ex.diffById(oldList, newList)).toEqual({
      added: [{ id: 4, title: "D", done: false }],
      removed: [{ id: 1, title: "A", done: false }],
      updated: [{ id: 2, title: "B", done: true }],
    });
  });

  it("#74 multiSort", () => {
    const snapshot = users.map((u) => u.id);
    const result = ex.multiSort(users, [
      { key: "role", order: "asc" },
      { key: "age", order: "desc" },
    ]);
    expect(result.map((u) => u.name)).toEqual(["Dan", "Emil", "Ana", "Bogdan", "Carla"]);
    expect(ex.multiSort(users, [{ key: "age", order: "asc" }, { key: "name", order: "desc" }]).map((u) => u.name))
      .toEqual(["Emil", "Bogdan", "Ana", "Dan", "Carla"]);
    expect(users.map((u) => u.id)).toEqual(snapshot);
  });

  it("#75 mergeIntervals", () => {
    const input: [number, number][] = [[8, 10], [1, 3], [2, 6], [10, 12]];
    expect(ex.mergeIntervals(input)).toEqual([[1, 6], [8, 12]]);
    expect(input).toEqual([[8, 10], [1, 3], [2, 6], [10, 12]]);
    expect(ex.mergeIntervals([[1, 4], [2, 3]])).toEqual([[1, 4]]);
    expect(ex.mergeIntervals([])).toEqual([]);
  });

  it("#76 groupAnagrams", () => {
    expect(ex.groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])).toEqual([
      ["eat", "tea", "ate"],
      ["tan", "nat"],
      ["bat"],
    ]);
  });

  it("#77 topKFrequent", () => {
    expect(ex.topKFrequent([1, 1, 1, 2, 2, 3], 2)).toEqual([1, 2]);
    expect(ex.topKFrequent(["b", "a", "a", "b", "c"], 2)).toEqual(["b", "a"]);
    expect(ex.topKFrequent([5], 3)).toEqual([5]);
  });

  it("#78 longestConsecutive", () => {
    expect(ex.longestConsecutive([100, 4, 200, 1, 3, 2])).toBe(4);
    expect(ex.longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])).toBe(9);
    expect(ex.longestConsecutive([])).toBe(0);
  });

  it("#79 productExceptSelf", () => {
    expect(ex.productExceptSelf([1, 2, 3, 4])).toEqual([24, 12, 8, 6]);
    expect(ex.productExceptSelf([2, 0, 3])).toEqual([0, 6, 0]);
  });

  it("#80 maxProfit", () => {
    expect(ex.maxProfit([7, 1, 5, 3, 6, 4])).toBe(5);
    expect(ex.maxProfit([7, 6, 4, 3, 1])).toBe(0);
    expect(ex.maxProfit([])).toBe(0);
  });

  it("#81 maxSubarraySum", () => {
    expect(ex.maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
    expect(ex.maxSubarraySum([-3, -1, -2])).toBe(-1);
    expect(ex.maxSubarraySum([])).toBe(0);
  });

  it("#82 movingAverage", () => {
    expect(ex.movingAverage([1, 3, 5, 7, 9], 3)).toEqual([3, 5, 7]);
    expect(ex.movingAverage([2, 4], 1)).toEqual([2, 4]);
    expect(ex.movingAverage([1, 2], 3)).toEqual([]);
  });

  it("#83 threeSum", () => {
    expect(ex.threeSum([-1, 0, 1, 2, -1, -4])).toEqual([[-1, -1, 2], [-1, 0, 1]]);
    expect(ex.threeSum([0, 0, 0, 0])).toEqual([[0, 0, 0]]);
    expect(ex.threeSum([1, 2, 3])).toEqual([]);
  });

  it("#84 mergeSorted", () => {
    expect(ex.mergeSorted([1, 4, 7], [2, 3, 8, 9])).toEqual([1, 2, 3, 4, 7, 8, 9]);
    expect(ex.mergeSorted([], [1])).toEqual([1]);
    expect(ex.mergeSorted([1, 1], [1])).toEqual([1, 1, 1]);
  });

  it("#85 rotateMatrix90", () => {
    const m = [
      [1, 2, 3],
      [4, 5, 6],
    ];
    expect(ex.rotateMatrix90(m)).toEqual([
      [4, 1],
      [5, 2],
      [6, 3],
    ]);
    expect(m).toEqual([
      [1, 2, 3],
      [4, 5, 6],
    ]);
    expect(ex.rotateMatrix90([[1, 2], [3, 4]])).toEqual([[3, 1], [4, 2]]);
  });

  it("#86 pivotTable", () => {
    const sales = [
      { region: "North", month: "Jan", amount: 100 },
      { region: "North", month: "Feb", amount: 80 },
      { region: "South", month: "Jan", amount: 40 },
      { region: "North", month: "Jan", amount: 50 },
    ];
    expect(ex.pivotTable(sales, "region", "month", (s) => s.amount)).toEqual({
      North: { Jan: 150, Feb: 80 },
      South: { Jan: 40 },
    });
  });

  it("#87 permutations", () => {
    expect(ex.permutations([1, 2, 3])).toEqual([
      [1, 2, 3],
      [1, 3, 2],
      [2, 1, 3],
      [2, 3, 1],
      [3, 1, 2],
      [3, 2, 1],
    ]);
    expect(ex.permutations([])).toEqual([[]]);
    expect(ex.permutations(["a", "b", "c", "d"])).toHaveLength(24);
  });

  it("#88 powerSet", () => {
    expect(sortedJson(ex.powerSet([1, 2]))).toEqual(sortedJson([[], [1], [2], [1, 2]]));
    expect(ex.powerSet([1, 2, 3, 4])).toHaveLength(16);
    expect(ex.powerSet([])).toEqual([[]]);
  });

  it("#89 departmentStats", () => {
    const employees: Employee[] = [
      { name: "A", department: "IT", salary: 9000 },
      { name: "B", department: "HR", salary: 5000 },
      { name: "C", department: "IT", salary: 7000 },
      { name: "D", department: "IT", salary: 12000 },
      { name: "E", department: "HR", salary: 6000 },
      { name: "F", department: "IT", salary: 8000 },
    ];
    expect(ex.departmentStats(employees)).toEqual([
      { department: "HR", count: 2, min: 5000, max: 6000, average: 5500, median: 5500 },
      { department: "IT", count: 4, min: 7000, max: 12000, average: 9000, median: 8500 },
    ]);
    expect(
      ex.departmentStats([
        { name: "X", department: "Ops", salary: 1 },
        { name: "Y", department: "Ops", salary: 2 },
        { name: "Z", department: "Ops", salary: 4 },
      ])[0],
    ).toEqual({ department: "Ops", count: 3, min: 1, max: 4, average: 2.33, median: 2 });
  });

  it("#90 countSubarraysWithSum", () => {
    expect(ex.countSubarraysWithSum([1, 1, 1], 2)).toBe(2);
    expect(ex.countSubarraysWithSum([1, 2, 3], 3)).toBe(2);
    expect(ex.countSubarraysWithSum([1, -1, 0], 0)).toBe(3);
  });

  it("#91 removeDuplicatesInPlace (CU mutație)", () => {
    const a = [1, 2, 1, 3, 2];
    const ref = a;
    expect(ex.removeDuplicatesInPlace(a)).toBe(3);
    expect(a).toBe(ref);
    expect(a).toEqual([1, 2, 3]);
    const b: string[] = [];
    expect(ex.removeDuplicatesInPlace(b)).toBe(0);
  });

  it("#92 queryTable", () => {
    const result = ex.queryTable(users, {
      filter: (u) => u.active,
      sortBy: { key: "age", order: "desc" },
      page: 1,
      pageSize: 2,
    });
    expect(result.items.map((u) => u.name)).toEqual(["Carla", "Ana"]);
    expect(result.totalItems).toBe(4);
    expect(result.totalPages).toBe(2);

    const page2 = ex.queryTable(users, { sortBy: { key: "name", order: "asc" }, page: 2, pageSize: 2 });
    expect(page2.items.map((u) => u.name)).toEqual(["Carla", "Dan"]);
    expect(page2.totalItems).toBe(5);

    const noSort = ex.queryTable(users, { page: 1, pageSize: 10 });
    expect(noSort.items.map((u) => u.id)).toEqual([1, 2, 3, 4, 5]);
  });

  it("#93 flattenTree", () => {
    const tree = [
      {
        id: 1,
        name: "A",
        children: [
          { id: 2, name: "B", children: [{ id: 3, name: "C", children: [] }] },
          { id: 4, name: "D", children: [] },
        ],
      },
      { id: 5, name: "E", children: [] },
    ];
    expect(ex.flattenTree(tree)).toEqual([
      { id: 1, name: "A", depth: 0 },
      { id: 2, name: "B", depth: 1 },
      { id: 3, name: "C", depth: 2 },
      { id: 4, name: "D", depth: 1 },
      { id: 5, name: "E", depth: 0 },
    ]);
  });

  it("#94 rankWithTies", () => {
    const players = [
      { n: "A", s: 10 },
      { n: "B", s: 50 },
      { n: "C", s: 30 },
      { n: "D", s: 30 },
    ];
    expect(ex.rankWithTies(players, (p) => p.s).map((r) => [r.rank, r.item.n])).toEqual([
      [1, "B"],
      [2, "C"],
      [2, "D"],
      [4, "A"],
    ]);
  });

  it("#95 leftJoin", () => {
    const people = [
      { id: 1, name: "Ana" },
      { id: 2, name: "Dan" },
    ];
    const profiles = [
      { userId: 1, city: "Cluj" },
      { userId: 1, city: "Iași" },
      { userId: 3, city: "Brașov" },
    ];
    expect(ex.leftJoin(people, profiles, "id", "userId")).toEqual([
      { id: 1, name: "Ana", joined: { userId: 1, city: "Cluj" } },
      { id: 2, name: "Dan", joined: null },
    ]);
  });

  it("#96 cartesianProduct", () => {
    expect(ex.cartesianProduct([["S", "M"], ["red", "blue"]])).toEqual([
      ["S", "red"],
      ["S", "blue"],
      ["M", "red"],
      ["M", "blue"],
    ]);
    expect(ex.cartesianProduct([[1, 2], [3], [4, 5]])).toHaveLength(4);
    expect(ex.cartesianProduct([])).toEqual([[]]);
  });

  it("#97 findMissingRanges", () => {
    expect(ex.findMissingRanges([0, 1, 3, 50, 75], 0, 99)).toEqual(["2", "4->49", "51->74", "76->99"]);
    expect(ex.findMissingRanges([], 1, 1)).toEqual(["1"]);
    expect(ex.findMissingRanges([1, 2, 3], 1, 3)).toEqual([]);
  });

  it("#98 histogram", () => {
    expect(ex.histogram([1, 4, 12, 35], 10)).toEqual([
      { range: "0-9", count: 2 },
      { range: "10-19", count: 1 },
      { range: "20-29", count: 0 },
      { range: "30-39", count: 1 },
    ]);
    expect(ex.histogram([25, 26], 5)).toEqual([{ range: "25-29", count: 2 }]);
    expect(ex.histogram([], 10)).toEqual([]);
  });

  it("#99 longestStreak", () => {
    expect(ex.longestStreak(["2026-03-02", "2026-03-01", "2026-03-03", "2026-03-03", "2026-03-10"])).toBe(3);
    expect(ex.longestStreak(["2026-02-27", "2026-02-28", "2026-03-01", "2026-03-02"])).toBe(4);
    expect(ex.longestStreak(["2025-12-31", "2026-01-01"])).toBe(2);
    expect(ex.longestStreak([])).toBe(0);
  });

  it("#100 binarySearch", () => {
    const arr = [1, 3, 5, 7, 9, 11];
    expect(ex.binarySearch(arr, 7)).toBe(3);
    expect(ex.binarySearch(arr, 1)).toBe(0);
    expect(ex.binarySearch(arr, 11)).toBe(5);
    expect(ex.binarySearch(arr, 4)).toBe(-1);
    expect(ex.binarySearch([], 1)).toBe(-1);
  });
});
