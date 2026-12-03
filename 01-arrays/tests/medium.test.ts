import { describe, it, expect } from "vitest";
import * as ex from "@arrays/medium";
import type { Transaction, User } from "../types";

const users: User[] = [
  { id: 1, name: "Ana", email: "ana@mail.ro", age: 25, active: true, role: "editor" },
  { id: 2, name: "Dan", email: "dan@firma.ro", age: 31, active: false, role: "admin" },
  { id: 3, name: "Bogdan", email: "bogdan@mail.ro", age: 25, active: true, role: "editor" },
  { id: 4, name: "Carla", email: "ana.carla@firma.ro", age: 40, active: true, role: "viewer" },
];

describe("Arrays · Medium", () => {
  it("#36 sumOfEvenSquares", () => {
    expect(ex.sumOfEvenSquares([1, 2, 3, 4])).toBe(20);
    expect(ex.sumOfEvenSquares([])).toBe(0);
  });

  it("#37 frequency", () => {
    expect(ex.frequency(["a", "b", "a"])).toEqual({ a: 2, b: 1 });
    expect(ex.frequency([])).toEqual({});
  });

  it("#38 groupBy", () => {
    expect(ex.groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even"))).toEqual({
      odd: [1, 3],
      even: [2, 4],
    });
    const byAge = ex.groupBy(users, (u) => u.age);
    expect(byAge[25]?.map((u) => u.name)).toEqual(["Ana", "Bogdan"]);
    expect(Object.keys(byAge)).toHaveLength(3);
  });

  it("#39 chunk", () => {
    expect(ex.chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(ex.chunk([1, 2], 5)).toEqual([[1, 2]]);
    expect(ex.chunk([], 3)).toEqual([]);
  });

  it("#40 zip", () => {
    expect(ex.zip([1, 2, 3], ["a", "b"])).toEqual([[1, "a"], [2, "b"]]);
    expect(ex.zip([], [1])).toEqual([]);
  });

  it("#41 unzip", () => {
    expect(ex.unzip([[1, "a"], [2, "b"]])).toEqual([[1, 2], ["a", "b"]]);
    expect(ex.unzip([])).toEqual([[], []]);
  });

  it("#42 difference", () => {
    expect(ex.difference([1, 2, 3, 4], [2, 4])).toEqual([1, 3]);
    expect(ex.difference([1, 1, 2], [])).toEqual([1, 1, 2]);
  });

  it("#43 intersection", () => {
    expect(ex.intersection([1, 2, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    expect(ex.intersection([1], [2])).toEqual([]);
  });

  it("#44 union", () => {
    expect(ex.union([1, 2], [2, 3])).toEqual([1, 2, 3]);
    expect(ex.union([1, 1], [])).toEqual([1]);
  });

  it("#45 uniqueBy", () => {
    const list = [
      { id: 1, email: "a@x.ro" },
      { id: 2, email: "b@x.ro" },
      { id: 3, email: "a@x.ro" },
    ];
    expect(ex.uniqueBy(list, (x) => x.email).map((x) => x.id)).toEqual([1, 2]);
  });

  it("#46 partition", () => {
    expect(ex.partition([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([[2, 4], [1, 3]]);
    expect(ex.partition([], () => true)).toEqual([[], []]);
  });

  it("#47 countBy", () => {
    expect(ex.countBy(users, (u) => u.role)).toEqual({ editor: 2, admin: 1, viewer: 1 });
  });

  it("#48 sortUsers (age desc, apoi name asc, fără mutație)", () => {
    const snapshot = users.map((u) => u.id);
    expect(ex.sortUsers(users).map((u) => u.name)).toEqual(["Carla", "Dan", "Ana", "Bogdan"]);
    expect(users.map((u) => u.id)).toEqual(snapshot);
  });

  it("#49 topN", () => {
    const input = [5, 1, 9, 3, 7];
    expect(ex.topN(input, 3)).toEqual([9, 7, 5]);
    expect(ex.topN(input, 10)).toEqual([9, 7, 5, 3, 1]);
    expect(input).toEqual([5, 1, 9, 3, 7]);
  });

  it("#50 secondLargest", () => {
    expect(ex.secondLargest([5, 9, 9, 3])).toBe(5);
    expect(ex.secondLargest([4, 4])).toBeUndefined();
    expect(ex.secondLargest([-1, -5])).toBe(-5);
    expect(ex.secondLargest([])).toBeUndefined();
  });

  it("#51 rotateRight", () => {
    expect(ex.rotateRight([1, 2, 3, 4, 5], 2)).toEqual([4, 5, 1, 2, 3]);
    expect(ex.rotateRight([1, 2, 3, 4, 5], 7)).toEqual([4, 5, 1, 2, 3]);
    expect(ex.rotateRight([1, 2, 3, 4, 5], -1)).toEqual([2, 3, 4, 5, 1]);
    expect(ex.rotateRight([], 3)).toEqual([]);
  });

  it("#52 transpose", () => {
    expect(ex.transpose([[1, 2, 3], [4, 5, 6]])).toEqual([[1, 4], [2, 5], [3, 6]]);
    expect(ex.transpose([])).toEqual([]);
  });

  it("#53 flattenDeep", () => {
    expect(ex.flattenDeep([1, [2, [3, [4]]], 5])).toEqual([1, 2, 3, 4, 5]);
    expect(ex.flattenDeep([[[]]])).toEqual([]);
  });

  it("#54 mostFrequent", () => {
    expect(ex.mostFrequent(["a", "b", "b", "a", "c"])).toBe("a");
    expect(ex.mostFrequent([1, 2, 2])).toBe(2);
    expect(ex.mostFrequent([])).toBeUndefined();
  });

  it("#55 indexById", () => {
    const idx = ex.indexById(users);
    expect(idx[3]?.name).toBe("Bogdan");
    expect(Object.keys(idx)).toEqual(["1", "2", "3", "4"]);
  });

  it("#56 pluck", () => {
    expect(ex.pluck(users, "email")).toEqual([
      "ana@mail.ro",
      "dan@firma.ro",
      "bogdan@mail.ro",
      "ana.carla@firma.ro",
    ]);
    expect(ex.pluck(users, "age")).toEqual([25, 31, 25, 40]);
  });

  it("#57 runningSum", () => {
    expect(ex.runningSum([1, 2, 3, 4])).toEqual([1, 3, 6, 10]);
    expect(ex.runningSum([])).toEqual([]);
  });

  it("#58 twoSum", () => {
    expect(ex.twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
    expect(ex.twoSum([3, 2, 4], 6)).toEqual([1, 2]);
    expect(ex.twoSum([3, 3], 6)).toEqual([0, 1]);
    expect(ex.twoSum([1, 2], 10)).toBeNull();
  });

  it("#59 moveZerosToEnd", () => {
    const input = [0, 1, 0, 3, 12];
    expect(ex.moveZerosToEnd(input)).toEqual([1, 3, 12, 0, 0]);
    expect(input).toEqual([0, 1, 0, 3, 12]);
  });

  it("#60 findDuplicates", () => {
    expect(ex.findDuplicates([1, 2, 3, 2, 1, 2])).toEqual([2, 1]);
    expect(ex.findDuplicates([1, 2, 3])).toEqual([]);
  });

  it("#61 missingNumber", () => {
    expect(ex.missingNumber([3, 0, 1])).toBe(2);
    expect(ex.missingNumber([0, 1])).toBe(2);
    expect(ex.missingNumber([1])).toBe(0);
  });

  it("#62 arraysEqual", () => {
    expect(ex.arraysEqual([1, 2], [1, 2])).toBe(true);
    expect(ex.arraysEqual([1, 2], [2, 1])).toBe(false);
    expect(ex.arraysEqual([1], [1, 1])).toBe(false);
    expect(ex.arraysEqual([{}], [{}])).toBe(false);
  });

  it("#63 sumByCategory", () => {
    const tx: Transaction[] = [
      { id: 1, category: "food", amount: 10 },
      { id: 2, category: "rent", amount: 500 },
      { id: 3, category: "food", amount: 5 },
    ];
    expect(ex.sumByCategory(tx)).toEqual({ food: 15, rent: 500 });
  });

  it("#64 cartTotal", () => {
    expect(
      ex.cartTotal([
        { name: "A", price: 10, qty: 2 },
        { name: "B", price: 100, qty: 1, discount: 0.1 },
      ]),
    ).toBe(110);
    expect(ex.cartTotal([{ name: "C", price: 0.1, qty: 3 }])).toBe(0.3);
    expect(ex.cartTotal([])).toBe(0);
  });

  it("#65 paginate", () => {
    expect(ex.paginate([1, 2, 3, 4, 5], 2, 2)).toEqual({
      items: [3, 4],
      page: 2,
      pageSize: 2,
      totalItems: 5,
      totalPages: 3,
    });
    expect(ex.paginate([1, 2, 3, 4, 5], 3, 2).items).toEqual([5]);
    expect(ex.paginate([1, 2, 3], 9, 2).items).toEqual([]);
    expect(ex.paginate([], 1, 10).totalPages).toBe(0);
  });

  it("#66 searchUsers", () => {
    expect(ex.searchUsers(users, "ANA").map((u) => u.name)).toEqual(["Ana", "Carla"]);
    expect(ex.searchUsers(users, "firma").map((u) => u.name)).toEqual(["Carla"]);
    expect(ex.searchUsers(users, "  ").map((u) => u.name)).toEqual(["Ana", "Bogdan", "Carla"]);
  });

  it("#67 consecutiveGroups", () => {
    expect(ex.consecutiveGroups([1, 2, 3, 5, 6, 9])).toEqual([[1, 2, 3], [5, 6], [9]]);
    expect(ex.consecutiveGroups([])).toEqual([]);
  });

  it("#68 everyNth", () => {
    expect(ex.everyNth([1, 2, 3, 4, 5, 6, 7], 3)).toEqual([3, 6]);
    expect(ex.everyNth([1, 2], 1)).toEqual([1, 2]);
  });

  it("#69 interleave", () => {
    expect(ex.interleave([1, 3, 5, 7], [2, 4])).toEqual([1, 2, 3, 4, 5, 7]);
    expect(ex.interleave([], [1, 2])).toEqual([1, 2]);
  });

  it("#70 runLengthEncode", () => {
    expect(ex.runLengthEncode(["a", "a", "b", "c", "c", "c", "a"])).toEqual([
      ["a", 2],
      ["b", 1],
      ["c", 3],
      ["a", 1],
    ]);
    expect(ex.runLengthEncode([])).toEqual([]);
  });
});
