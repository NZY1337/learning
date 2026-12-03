import { describe, it, expect, vi } from "vitest";
import * as ex from "@objects/medium";

describe("Objects · Map · Set · Medium", () => {
  it("#21 mapValues", () => {
    expect(ex.mapValues({ a: 1, b: 2 }, (n) => n * 10)).toEqual({ a: 10, b: 20 });
    expect(ex.mapValues({ x: 1 }, (n, k) => `${k}${n}`)).toEqual({ x: "x1" });
  });

  it("#22 filterObject", () => {
    expect(ex.filterObject({ a: 1, b: 0, c: 3 }, (v) => v > 0)).toEqual({ a: 1, c: 3 });
    expect(ex.filterObject({ _id: 1, name: 2 }, (_, k) => !k.startsWith("_"))).toEqual({ name: 2 });
  });

  it("#23 sortByValueDesc", () => {
    expect(ex.sortByValueDesc({ js: 5, ts: 9, go: 5 })).toEqual([
      ["ts", 9],
      ["go", 5],
      ["js", 5],
    ]);
  });

  it("#24 countWords", () => {
    const counts = ex.countWords("Salut, lume! Salut din nou. Țară, ȚARĂ.");
    expect(counts).toBeInstanceOf(Map);
    expect([...counts]).toEqual([
      ["salut", 2],
      ["lume", 1],
      ["din", 1],
      ["nou", 1],
      ["țară", 2],
    ]);
    expect(ex.countWords("...").size).toBe(0);
  });

  it("#25 groupByToMap", () => {
    const m = ex.groupByToMap([1, 2, 3, 4], (n) => n % 2 === 0);
    expect(m.get(false)).toEqual([1, 3]);
    expect(m.get(true)).toEqual([2, 4]);
    expect([...m.keys()]).toEqual([false, true]);
  });

  it("#26 shallowEqual", () => {
    expect(ex.shallowEqual({ a: 1, b: "x" }, { b: "x", a: 1 })).toBe(true);
    expect(ex.shallowEqual({ a: {} }, { a: {} })).toBe(false);
    expect(ex.shallowEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
    expect(ex.shallowEqual({ a: undefined }, { b: undefined })).toBe(false);
  });

  it("#27 changedFields", () => {
    expect(ex.changedFields({ name: "Ana", age: 20, tmp: 1 }, { name: "Ana", age: 21, city: "Cluj" })).toEqual({
      age: { from: 20, to: 21 },
      tmp: { from: 1, to: undefined },
      city: { from: undefined, to: "Cluj" },
    });
    expect(ex.changedFields({ a: 1 }, { a: 1 })).toEqual({});
  });

  it("#28 flattenObject", () => {
    expect(ex.flattenObject({ a: 1, b: { c: 2, d: { e: 3 } }, f: [1, 2], g: null, h: {} })).toEqual({
      a: 1,
      "b.c": 2,
      "b.d.e": 3,
      f: [1, 2],
      g: null,
    });
  });

  it("#29 parseQueryString", () => {
    expect(ex.parseQueryString("?q=laptop%20gaming&tag=a&tag=b&tag=c")).toEqual({
      q: "laptop gaming",
      tag: ["a", "b", "c"],
    });
    expect(ex.parseQueryString("page=2")).toEqual({ page: "2" });
    expect(ex.parseQueryString("")).toEqual({});
  });

  it("#30 setOperations", () => {
    const { union, intersection, difference } = ex.setOperations(new Set([1, 2, 3]), new Set([2, 3, 4]));
    expect([...union]).toEqual([1, 2, 3, 4]);
    expect([...intersection]).toEqual([2, 3]);
    expect([...difference]).toEqual([1]);
  });

  it("#31 isSubset", () => {
    expect(ex.isSubset(new Set(["read"]), new Set(["read", "write"]))).toBe(true);
    expect(ex.isSubset(new Set(["read", "delete"]), new Set(["read"]))).toBe(false);
    expect(ex.isSubset(new Set(), new Set([1]))).toBe(true);
  });

  it("#32 firstUniqueChar", () => {
    expect(ex.firstUniqueChar("leetcode")).toBe(0);
    expect(ex.firstUniqueChar("loveleetcode")).toBe(2);
    expect(ex.firstUniqueChar("aabb")).toBe(-1);
  });

  it("#33 memoize", () => {
    const spy = vi.fn((n: number) => n * n);
    const fast = ex.memoize(spy);
    expect(fast(4)).toBe(16);
    expect(fast(4)).toBe(16);
    expect(fast(5)).toBe(25);
    expect(spy).toHaveBeenCalledTimes(2);

    const maybe = vi.fn((s: string) => (s === "x" ? undefined : s));
    const m = ex.memoize(maybe);
    m("x");
    m("x");
    expect(maybe).toHaveBeenCalledTimes(1); // și rezultatele `undefined` trebuie ținute minte
  });

  it("#34 getPath", () => {
    const data = { a: { b: [{ c: 5 }], z: 0 } };
    expect(ex.getPath(data, "a.b.0.c")).toBe(5);
    expect(ex.getPath(data, "a.z", 99)).toBe(0);
    expect(ex.getPath({ a: null }, "a.b.c", "N/A")).toBe("N/A");
    expect(ex.getPath(data, "x.y")).toBeUndefined();
  });

  it("#35 normalize", () => {
    expect(
      ex.normalize([
        { id: 2, name: "B" },
        { id: 1, name: "A" },
        { id: 2, name: "B2" },
      ]),
    ).toEqual({
      byId: { 1: { id: 1, name: "A" }, 2: { id: 2, name: "B2" } },
      allIds: [2, 1],
    });
  });

  it("#36 groupKeysByValue", () => {
    expect(ex.groupKeysByValue({ ana: "admin", dan: "user", ioana: "admin" })).toEqual({
      admin: ["ana", "ioana"],
      user: ["dan"],
    });
    expect(ex.groupKeysByValue({ a: 1, b: 1 })).toEqual({ 1: ["a", "b"] });
  });

  it("#37 mergeCounts", () => {
    expect(ex.mergeCounts({ a: 1, b: 2 }, { b: 3, c: 1 })).toEqual({ a: 1, b: 5, c: 1 });
    expect(ex.mergeCounts()).toEqual({});
  });

  it("#38 deepFreeze", () => {
    const cfg = { api: { url: "x", retries: [1, 2] }, debug: false };
    const frozen = ex.deepFreeze(cfg);
    expect(frozen).toBe(cfg);
    expect(Object.isFrozen(cfg)).toBe(true);
    expect(Object.isFrozen(cfg.api)).toBe(true);
    expect(Object.isFrozen(cfg.api.retries)).toBe(true);
    expect(ex.deepFreeze(5)).toBe(5);
  });

  it("#39 topEntries", () => {
    const m = new Map([
      ["a", 1],
      ["b", 5],
      ["c", 3],
      ["d", 5],
    ]);
    expect(ex.topEntries(m, 3)).toEqual([
      ["b", 5],
      ["d", 5],
      ["c", 3],
    ]);
  });

  it("#40 mergeById", () => {
    const current = [
      { id: 1, name: "A", x: 1 },
      { id: 3, name: "C", x: 3 },
    ];
    expect(ex.mergeById(current, [{ id: 3, name: "C2" }, { id: 2, name: "B", x: 2 }])).toEqual([
      { id: 1, name: "A", x: 1 },
      { id: 3, name: "C2", x: 3 },
      { id: 2, name: "B", x: 2 },
    ]);
    expect(current[1]).toEqual({ id: 3, name: "C", x: 3 });
  });
});
