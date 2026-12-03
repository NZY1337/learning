import { describe, it, expect } from "vitest";
import * as ex from "@arrays/easy";
import type { User } from "../types";

const users: User[] = [
  { id: 1, name: "Ana", email: "ana@mail.ro", age: 17, active: true, role: "viewer" },
  { id: 2, name: "Dan", email: "dan@mail.ro", age: 31, active: false, role: "admin" },
  { id: 3, name: "Ioana", email: "ioana@mail.ro", age: 25, active: true, role: "editor" },
];

describe("Arrays · Easy", () => {
  it("#01 getNames", () => {
    expect(ex.getNames(users)).toEqual(["Ana", "Dan", "Ioana"]);
    expect(ex.getNames([])).toEqual([]);
  });

  it("#02 doubleAll", () => {
    expect(ex.doubleAll([1, 2, 3])).toEqual([2, 4, 6]);
    expect(ex.doubleAll([])).toEqual([]);
  });

  it("#03 sumArray", () => {
    expect(ex.sumArray([1, 2, 3, 4])).toBe(10);
    expect(ex.sumArray([])).toBe(0);
    expect(ex.sumArray([-5, 5])).toBe(0);
  });

  it("#04 maxOf", () => {
    expect(ex.maxOf([3, 9, 2])).toBe(9);
    expect(ex.maxOf([-3, -9])).toBe(-3);
    expect(ex.maxOf([])).toBeUndefined();
  });

  it("#05 countEven", () => {
    expect(ex.countEven([1, 2, 3, 4, 6])).toBe(3);
    expect(ex.countEven([1, 3])).toBe(0);
    expect(ex.countEven([0, -2])).toBe(2);
  });

  it("#06 onlyPositives", () => {
    expect(ex.onlyPositives([-2, 0, 3, -1, 5])).toEqual([3, 5]);
  });

  it("#07 firstAdult", () => {
    expect(ex.firstAdult(users)?.name).toBe("Dan");
    expect(ex.firstAdult([users[0]!])).toBeUndefined();
  });

  it("#08 hasNegative", () => {
    expect(ex.hasNegative([1, -3, 4])).toBe(true);
    expect(ex.hasNegative([1, 0, 4])).toBe(false);
  });

  it("#09 allStrings", () => {
    expect(ex.allStrings(["a", "b"])).toBe(true);
    expect(ex.allStrings(["a", 1])).toBe(false);
    expect(ex.allStrings([])).toBe(true);
  });

  it("#10 containsValue", () => {
    // valoarea există: la început, la mijloc, la final
    expect(ex.containsValue([1, 2, 3], 1)).toBe(true);
    expect(ex.containsValue([1, 2, 3], 2)).toBe(true);
    expect(ex.containsValue([1, 2, 3], 3)).toBe(true);
    expect(ex.containsValue(["a", "b"], "b")).toBe(true);

    // valoarea NU există (array cu mai multe elemente)
    expect(ex.containsValue([1, 2, 3], 9)).toBe(false);
    expect(ex.containsValue([5, 6], 9)).toBe(false);
    expect(ex.containsValue(["a", "b", "c"], "z")).toBe(false);
    expect(ex.containsValue([0, 1], 2)).toBe(false);

    // 0 și valori falsy
    expect(ex.containsValue([0, 1], 0)).toBe(true);
    expect(ex.containsValue([1, 2], 0)).toBe(false);

    // array gol
    expect(ex.containsValue([], 1)).toBe(false);

    // NaN
    expect(ex.containsValue([1, NaN], NaN)).toBe(true);
    expect(ex.containsValue([NaN], NaN)).toBe(true);
    expect(ex.containsValue([1, 2], NaN)).toBe(false);
    expect(ex.containsValue([NaN, 2], 2)).toBe(true);
    expect(ex.containsValue([NaN, 2], 5)).toBe(false);
  });

  it("#11 indexOfName", () => {
    expect(ex.indexOfName(users, "Ioana")).toBe(2);
    expect(ex.indexOfName(users, "Zoe")).toBe(-1);
  });

  it("#12 lastElement", () => {
    expect(ex.lastElement([1, 2, 3])).toBe(3);
    expect(ex.lastElement([])).toBeUndefined();
  });

  it("#13 firstN", () => {
    expect(ex.firstN([1, 2, 3, 4], 2)).toEqual([1, 2]);
    expect(ex.firstN([1, 2], 5)).toEqual([1, 2]);
    expect(ex.firstN([1, 2], 0)).toEqual([]);
  });

  it("#14 withoutFirstAndLast", () => {
    expect(ex.withoutFirstAndLast([1, 2, 3, 4])).toEqual([2, 3]);
    expect(ex.withoutFirstAndLast([1])).toEqual([]);
    expect(ex.withoutFirstAndLast([])).toEqual([]);
  });

  it("#15 reverseCopy (fără mutație)", () => {
    const input = [1, 2, 3];
    expect(ex.reverseCopy(input)).toEqual([3, 2, 1]);
    expect(input).toEqual([1, 2, 3]);
  });

  it("#16 sortNumbersAsc (fără mutație)", () => {
    const input = [10, 2, 33, 1];
    expect(ex.sortNumbersAsc(input)).toEqual([1, 2, 10, 33]);
    expect(input).toEqual([10, 2, 33, 1]);
  });

  it("#17 sortAlphabetically", () => {
    const input = ["banana", "Apple", "cherry"];
    expect(ex.sortAlphabetically(input)).toEqual(["Apple", "banana", "cherry"]);
    expect(input).toEqual(["banana", "Apple", "cherry"]);
  });

  it("#18 joinWithComma", () => {
    expect(ex.joinWithComma(["a", "b", "c"])).toBe("a, b, c");
    expect(ex.joinWithComma(["solo"])).toBe("solo");
    expect(ex.joinWithComma([])).toBe("");
  });

  it("#19 splitWords", () => {
    expect(ex.splitWords("  salut   lume  frumoasă ")).toEqual(["salut", "lume", "frumoasă"]);
    expect(ex.splitWords("   ")).toEqual([]);
  });

  it("#20 flattenOnce", () => {
    expect(ex.flattenOnce([[1, 2], [3], []])).toEqual([1, 2, 3]);
  });

  it("#21 range", () => {
    expect(ex.range(2, 6)).toEqual([2, 3, 4, 5]);
    expect(ex.range(0, 0)).toEqual([]);
    expect(ex.range(5, 2)).toEqual([]);
  });

  it("#22 repeatValue", () => {
    expect(ex.repeatValue(3, "x")).toEqual(["x", "x", "x"]);
    expect(ex.repeatValue(0, 1)).toEqual([]);
  });

  it("#23 removeFalsy", () => {
    expect(ex.removeFalsy([0, 1, "", "a", null, undefined, false, NaN])).toEqual([1, "a"]);
  });

  it("#24 uniqueValues", () => {
    expect(ex.uniqueValues([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);
    expect(ex.uniqueValues(["a", "a"])).toEqual(["a"]);
  });

  it("#25 squareOdds", () => {
    expect(ex.squareOdds([1, 2, 3, 4, 5])).toEqual([1, 9, 25]);
    expect(ex.squareOdds([-3])).toEqual([9]);
  });

  it("#26 average", () => {
    expect(ex.average([2, 4, 6])).toBe(4);
    expect(ex.average([])).toBe(0);
    expect(ex.average([1, 2])).toBe(1.5);
  });

  it("#27 countOccurrences", () => {
    expect(ex.countOccurrences(["a", "b", "a"], "a")).toBe(2);
    expect(ex.countOccurrences([1, 2], 3)).toBe(0);
  });

  it("#28 concatArrays", () => {
    expect(ex.concatArrays([1, 2], [3])).toEqual([1, 2, 3]);
    expect(ex.concatArrays([], [])).toEqual([]);
  });

  it("#29 insertAt (fără mutație)", () => {
    const input = ["a", "c"];
    expect(ex.insertAt(input, 1, "b")).toEqual(["a", "b", "c"]);
    expect(ex.insertAt(input, 0, "z")).toEqual(["z", "a", "c"]);
    expect(ex.insertAt(input, 2, "d")).toEqual(["a", "c", "d"]);
    expect(input).toEqual(["a", "c"]);
  });

  it("#30 removeAt (fără mutație)", () => {
    const input = ["a", "b", "c"];
    expect(ex.removeAt(input, 1)).toEqual(["a", "c"]);
    expect(input).toEqual(["a", "b", "c"]);
  });

  it("#31 replaceAt (fără mutație)", () => {
    const input = [1, 2, 3];
    expect(ex.replaceAt(input, 1, 20)).toEqual([1, 20, 3]);
    expect(input).toEqual([1, 2, 3]);
  });

  it("#32 capitalizeAll", () => {
    expect(ex.capitalizeAll(["ana", "DAN", "mIhAi"])).toEqual(["Ana", "Dan", "Mihai"]);
    expect(ex.capitalizeAll([""])).toEqual([""]);
  });

  it("#33 lengths", () => {
    expect(ex.lengths(["a", "abc", ""])).toEqual([1, 3, 0]);
  });

  it("#34 minMax", () => {
    expect(ex.minMax([4, -1, 9, 3])).toEqual({ min: -1, max: 9 });
    expect(ex.minMax([7])).toEqual({ min: 7, max: 7 });
    expect(ex.minMax([])).toBeNull();
  });

  it("#35 isSortedAsc", () => {
    expect(ex.isSortedAsc([1, 2, 2, 5])).toBe(true);
    expect(ex.isSortedAsc([1, 3, 2])).toBe(false);
    expect(ex.isSortedAsc([])).toBe(true);
  });
});
