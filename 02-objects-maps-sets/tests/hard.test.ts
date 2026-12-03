import { describe, it, expect, vi } from "vitest";
import * as ex from "@objects/hard";
import type { DeepDiffEntry } from "../types";

const byPath = (xs: DeepDiffEntry[]) => xs.toSorted((a, b) => a.path.localeCompare(b.path));

/** verifică o ordine de build: fiecare pachet apare după dependențele lui */
const isValidOrder = (deps: Record<string, string[]>, order: string[]) => {
  const pos = new Map(order.map((p, i) => [p, i]));
  const all = new Set([...Object.keys(deps), ...Object.values(deps).flat()]);
  return (
    order.length === all.size &&
    [...all].every((p) => pos.has(p)) &&
    Object.entries(deps).every(([p, ds]) => ds.every((d) => pos.get(d)! < pos.get(p)!))
  );
};

describe("Objects · Map · Set · Hard", () => {
  it("#41 deepEqual", () => {
    expect(ex.deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toBe(true);
    expect(ex.deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true);
    expect(ex.deepEqual([1, 2], [2, 1])).toBe(false);
    expect(ex.deepEqual({ 0: "a" }, ["a"])).toBe(false);
    expect(ex.deepEqual(NaN, NaN)).toBe(true);
    expect(ex.deepEqual(null, {})).toBe(false);
    expect(ex.deepEqual({ a: undefined }, { b: undefined })).toBe(false);
    expect(ex.deepEqual({ a: { b: { c: 1 } } }, { a: { b: { c: 2 } } })).toBe(false);
  });

  it("#42 deepMerge (fără mutație)", () => {
    const target = { ui: { theme: "light", font: 14 }, tags: [1], name: "x" };
    const source = { ui: { theme: "dark" }, tags: [2], extra: null };
    expect(ex.deepMerge(target, source)).toEqual({
      ui: { theme: "dark", font: 14 },
      tags: [2],
      name: "x",
      extra: null,
    });
    expect(target.ui.theme).toBe("light");
    expect(ex.deepMerge({ a: { b: 1 } }, { a: 5 })).toEqual({ a: 5 });
  });

  it("#43 unflattenObject", () => {
    expect(ex.unflattenObject({ a: 1, "b.c": 2, "b.d.e": 3 })).toEqual({ a: 1, b: { c: 2, d: { e: 3 } } });
    expect(ex.unflattenObject({})).toEqual({});
  });

  it("#44 setIn (imutabil + structural sharing)", () => {
    const state = { a: { b: 1, keep: { x: 1 } }, c: { d: 2 } };
    const next = ex.setIn(state, ["a", "b"], 5);
    expect(next).toEqual({ a: { b: 5, keep: { x: 1 } }, c: { d: 2 } });
    expect(state.a.b).toBe(1);
    expect(next).not.toBe(state);
    expect(next.a).not.toBe(state.a);
    expect(next.c).toBe(state.c);
    expect(next.a.keep).toBe(state.a.keep);
    expect(ex.setIn({} as Record<string, unknown>, ["x", "y", "z"], true)).toEqual({ x: { y: { z: true } } });
  });

  it("#45 createLRUCache", () => {
    const cache = ex.createLRUCache<string, number>(2);
    cache.set("a", 1);
    cache.set("b", 2);
    expect(cache.get("a")).toBe(1);
    cache.set("c", 3); // „b” e cel mai vechi folosit → iese
    expect(cache.get("b")).toBeUndefined();
    expect(cache.keys()).toEqual(["a", "c"]);
    cache.set("a", 10); // update → devine cel mai recent
    expect(cache.keys()).toEqual(["c", "a"]);
    expect(cache.size).toBe(2);
    expect(cache.get("a")).toBe(10);
  });

  it("#46 wordPattern", () => {
    expect(ex.wordPattern("abba", "dog cat cat dog")).toBe(true);
    expect(ex.wordPattern("abba", "dog cat cat fish")).toBe(false);
    expect(ex.wordPattern("abba", "dog dog dog dog")).toBe(false);
    expect(ex.wordPattern("aaa", "dog dog")).toBe(false);
  });

  it("#47 longestUniqueSubstring", () => {
    expect(ex.longestUniqueSubstring("abcabcbb")).toBe(3);
    expect(ex.longestUniqueSubstring("bbbbb")).toBe(1);
    expect(ex.longestUniqueSubstring("pwwkew")).toBe(3);
    expect(ex.longestUniqueSubstring("abba")).toBe(2);
    expect(ex.longestUniqueSubstring("")).toBe(0);
  });

  it("#48 shortestPath", () => {
    const edges: [string, string][] = [
      ["A", "B"],
      ["B", "C"],
      ["A", "D"],
      ["D", "C"],
      ["C", "E"],
      ["X", "Y"],
    ];
    expect(ex.shortestPath(edges, "A", "C")).toEqual(["A", "B", "C"]);
    expect(ex.shortestPath(edges, "E", "A")).toEqual(["E", "C", "B", "A"]);
    expect(ex.shortestPath(edges, "A", "Y")).toBeNull();
    expect(ex.shortestPath(edges, "A", "A")).toEqual(["A"]);
  });

  it("#49 buildOrder", () => {
    const deps = { app: ["ui", "api"], ui: ["utils"], api: ["utils", "db"] };
    const order = ex.buildOrder(deps);
    expect(order).not.toBeNull();
    expect(isValidOrder(deps, order!)).toBe(true);
    expect(ex.buildOrder({ a: ["b"], b: ["c"], c: ["a"] })).toBeNull();
    expect(ex.buildOrder({})).toEqual([]);
  });

  it("#50 createEmitter", () => {
    const em = ex.createEmitter();
    const a = vi.fn();
    const b = vi.fn();
    const unsubscribeA = em.on("save", a);
    em.on("save", a); // duplicat, trebuie ignorat
    em.on("save", b);
    expect(em.emit("save", 1, 2)).toBe(2);
    expect(a).toHaveBeenCalledTimes(1);
    expect(a).toHaveBeenCalledWith(1, 2);

    unsubscribeA();
    expect(em.emit("save")).toBe(1);
    em.off("save", b);
    expect(em.emit("save")).toBe(0);
    expect(em.emit("nimic")).toBe(0);

    // un listener care se dezabonează singur în timpul emit
    const calls: string[] = [];
    const once = () => {
      calls.push("once");
      em.off("tick", once);
    };
    em.on("tick", once);
    em.on("tick", () => calls.push("always"));
    em.emit("tick");
    em.emit("tick");
    expect(calls).toEqual(["once", "always", "always"]);
  });

  it("#51 latestEventPerUser", () => {
    const events = [
      { userId: 1, type: "login", timestamp: 100 },
      { userId: 2, type: "login", timestamp: 150 },
      { userId: 1, type: "click", timestamp: 300 },
      { userId: 1, type: "old", timestamp: 50 },
      { userId: 3, type: "login", timestamp: 200 },
    ];
    expect(ex.latestEventPerUser(events).map((e) => [e.userId, e.type])).toEqual([
      [1, "click"],
      [3, "login"],
      [2, "login"],
    ]);
  });

  it("#52 deepDiff", () => {
    const a = { a: 1, b: { c: 2, k: 1 }, d: 1, list: [1, 2], obj: { x: 1 } };
    const b = { a: 1, b: { c: 3, k: 1 }, e: 1, list: [1, 2], obj: 5 };
    expect(byPath(ex.deepDiff(a, b))).toEqual([
      { path: "b.c", type: "changed" },
      { path: "d", type: "removed" },
      { path: "e", type: "added" },
      { path: "obj", type: "changed" },
    ]);
    expect(ex.deepDiff({ l: [1, { z: 1 }] }, { l: [1, { z: 2 }] })).toEqual([{ path: "l", type: "changed" }]);
    expect(ex.deepDiff({ n: { m: { o: 1 } } }, { n: { m: {} } })).toEqual([{ path: "n.m.o", type: "removed" }]);
  });

  it("#53 createRateLimiter", () => {
    const rl = ex.createRateLimiter(2, 1000);
    expect(rl.tryRequest("ana", 0)).toBe(true);
    expect(rl.tryRequest("ana", 500)).toBe(true);
    expect(rl.tryRequest("ana", 900)).toBe(false);
    expect(rl.tryRequest("dan", 900)).toBe(true);
    expect(rl.tryRequest("ana", 1000)).toBe(true);
    expect(rl.tryRequest("ana", 1400)).toBe(false);
    expect(rl.tryRequest("ana", 1500)).toBe(true);
  });

  it("#54 suggestFriends", () => {
    const graph = {
      ana: ["dan", "ioana"],
      dan: ["ana", "mihai"],
      ioana: ["ana", "mihai", "vlad"],
      mihai: ["dan", "ioana"],
      vlad: ["ioana"],
    };
    expect(ex.suggestFriends(graph, "ana")).toEqual(["mihai", "vlad"]);
    expect(ex.suggestFriends(graph, "vlad")).toEqual(["ana", "mihai"]);
    expect(ex.suggestFriends(graph, "necunoscut")).toEqual([]);
  });

  it("#55 applyStockOperations (fără mutație)", () => {
    const stock = { A: 5 };
    expect(
      ex.applyStockOperations(stock, [
        { sku: "A", delta: -3 },
        { sku: "A", delta: -3 },
        { sku: "B", delta: 2 },
        { sku: "C", delta: -1 },
      ]),
    ).toEqual({
      stock: { A: 2, B: 2 },
      rejected: [
        { sku: "A", delta: -3 },
        { sku: "C", delta: -1 },
      ],
    });
    expect(stock).toEqual({ A: 5 });
  });

  it("#56 resolvePermissions", () => {
    const roles = {
      viewer: { permissions: ["read"] },
      editor: { permissions: ["write"], inherits: ["viewer"] },
      admin: { permissions: ["delete", "manage"], inherits: ["editor"] },
      loopA: { permissions: ["a"], inherits: ["loopB"] },
      loopB: { permissions: ["b"], inherits: ["loopA", "viewer"] },
    };
    expect([...ex.resolvePermissions(roles, "admin")].sort()).toEqual(["delete", "manage", "read", "write"]);
    expect([...ex.resolvePermissions(roles, "loopA")].sort()).toEqual(["a", "b", "read"]);
    expect(ex.resolvePermissions(roles, "ghost").size).toBe(0);
  });

  it("#57 nestedGroupBy", () => {
    const sales = [
      { year: 2025, region: "North", amount: 1 },
      { year: 2025, region: "South", amount: 2 },
      { year: 2026, region: "North", amount: 3 },
      { year: 2025, region: "North", amount: 4 },
    ];
    const g = ex.nestedGroupBy(sales, (s) => s.year, (s) => s.region);
    expect(Object.keys(g)).toEqual(["2025", "2026"]);
    expect(g["2025"]?.["North"]?.map((s) => s.amount)).toEqual([1, 4]);
    expect(g["2026"]).toEqual({ North: [{ year: 2026, region: "North", amount: 3 }] });
  });

  it("#58 stableStringify", () => {
    expect(ex.stableStringify({ b: 1, a: [3, { d: 1, c: 2 }] })).toBe('{"a":[3,{"c":2,"d":1}],"b":1}');
    expect(ex.stableStringify({ y: { b: "x", a: null }, x: true })).toBe(
      ex.stableStringify({ x: true, y: { a: null, b: "x" } }),
    );
    expect(ex.stableStringify("text")).toBe('"text"');
    expect(ex.stableStringify([])).toBe("[]");
  });

  it("#59 createObjectCache", () => {
    const expensive = vi.fn((u: { first: string; last: string }) => `${u.first} ${u.last}`);
    const fullName = ex.createObjectCache(expensive);
    const ana = { first: "Ana", last: "Pop" };
    expect(fullName(ana)).toBe("Ana Pop");
    expect(fullName(ana)).toBe("Ana Pop");
    expect(fullName({ first: "Ana", last: "Pop" })).toBe("Ana Pop"); // alt obiect → alt calcul
    expect(expensive).toHaveBeenCalledTimes(2);
  });

  it("#60 createHistory", () => {
    const h = ex.createHistory("a");
    expect(h.canUndo()).toBe(false);
    h.set("b");
    h.set("c");
    expect(h.get()).toBe("c");
    h.undo();
    h.undo();
    expect(h.get()).toBe("a");
    h.undo(); // nu face nimic
    expect(h.get()).toBe("a");
    h.redo();
    expect(h.get()).toBe("b");
    expect(h.canRedo()).toBe(true);
    h.set("x"); // redo-ul se pierde
    expect(h.canRedo()).toBe(false);
    h.redo();
    expect(h.get()).toBe("x");
    h.undo();
    expect(h.get()).toBe("b");
  });
});
