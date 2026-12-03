import { describe, it, expect } from "vitest";
import * as ex from "@objects/easy";
import type { Profile } from "../types";

describe("Objects · Map · Set · Easy", () => {
  it("#01 sumValues", () => {
    expect(ex.sumValues({ a: 1, b: 2, c: 3 })).toBe(6);
    expect(ex.sumValues({})).toBe(0);
  });

  it("#02 keysWithValue", () => {
    expect(ex.keysWithValue({ a: 1, b: 2, c: 1 }, 1)).toEqual(["a", "c"]);
    expect(ex.keysWithValue({ a: 1 }, 5)).toEqual([]);
  });

  it("#03 toQueryString", () => {
    expect(ex.toQueryString({ q: "laptop gaming", page: 2 })).toBe("q=laptop%20gaming&page=2");
    expect(ex.toQueryString({ a: true, "b&c": "x=y" })).toBe("a=true&b%26c=x%3Dy");
    expect(ex.toQueryString({})).toBe("");
  });

  it("#04 fromPairs", () => {
    expect(ex.fromPairs([["a", 1], ["b", 2]])).toEqual({ a: 1, b: 2 });
    expect(ex.fromPairs([["a", 1], ["a", 2]])).toEqual({ a: 2 });
  });

  it("#05 hasOwnKey", () => {
    expect(ex.hasOwnKey({ a: undefined }, "a")).toBe(true);
    expect(ex.hasOwnKey({}, "toString")).toBe(false);
    expect(ex.hasOwnKey({ b: 1 }, "a")).toBe(false);
  });

  it("#06 pick", () => {
    const user = { id: 1, name: "Ana", email: "a@x.ro" };
    expect(ex.pick(user, ["id", "name"])).toEqual({ id: 1, name: "Ana" });
    expect(ex.pick(user, [])).toEqual({});
  });

  it("#07 omit", () => {
    const input = { id: 1, name: "Ana", password: "x" };
    expect(ex.omit(input, ["password"])).toEqual({ id: 1, name: "Ana" });
    expect(input).toEqual({ id: 1, name: "Ana", password: "x" });
  });

  it("#08 removePassword", () => {
    const input = { id: 1, name: "Ana", password: "x" };
    expect(ex.removePassword(input)).toEqual({ id: 1, name: "Ana" });
    expect(input.password).toBe("x");
  });

  it("#09 withDefaults", () => {
    expect(ex.withDefaults({ theme: "dark" })).toEqual({
      theme: "dark",
      language: "ro",
      pageSize: 20,
      notifications: true,
    });
    expect(ex.withDefaults({ pageSize: undefined, notifications: false })).toEqual({
      theme: "light",
      language: "ro",
      pageSize: 20,
      notifications: false,
    });
  });

  it("#10 renameKey", () => {
    const input = { first_name: "Ana", age: 20 };
    expect(ex.renameKey(input, "first_name", "firstName")).toEqual({ firstName: "Ana", age: 20 });
    expect(input).toEqual({ first_name: "Ana", age: 20 });
    const copy = ex.renameKey(input, "missing", "x");
    expect(copy).toEqual(input);
    expect(copy).not.toBe(input);
  });

  it("#11 invert", () => {
    expect(ex.invert({ ro: "Romania", fr: "France" })).toEqual({ Romania: "ro", France: "fr" });
  });

  it("#12 isEmptyObject", () => {
    expect(ex.isEmptyObject({})).toBe(true);
    expect(ex.isEmptyObject({ a: undefined })).toBe(false);
  });

  it("#13 getCity", () => {
    expect(ex.getCity({ id: 1, name: "Ana", email: "", address: { city: "Cluj" } })).toBe("Cluj");
    expect(ex.getCity({ id: 1, name: "Ana", email: "", address: {} })).toBe("Necunoscut");
    expect(ex.getCity({ id: 1, name: "Ana", email: "" })).toBe("Necunoscut");
    expect(ex.getCity({ id: 1, name: "Ana", email: "", address: { city: "" } })).toBe("");
  });

  it("#14 updateCity (fără mutație)", () => {
    const user: Profile = { id: 1, name: "Ana", email: "a@x.ro", address: { city: "Cluj", street: "Unirii" } };
    const updated = ex.updateCity(user, "Iași");
    expect(updated).toEqual({ id: 1, name: "Ana", email: "a@x.ro", address: { city: "Iași", street: "Unirii" } });
    expect(user.address?.city).toBe("Cluj");
    expect(updated).not.toBe(user);
    expect(updated.address).not.toBe(user.address);
    expect(ex.updateCity({ id: 2, name: "Dan", email: "" }, "Arad").address).toEqual({ city: "Arad" });
  });

  it("#15 countDistinct", () => {
    expect(ex.countDistinct([1, 2, 2, 3, 3, 3])).toBe(3);
    expect(ex.countDistinct([])).toBe(0);
  });

  it("#16 hasAll", () => {
    expect(ex.hasAll(new Set(["read", "write"]), ["read"])).toBe(true);
    expect(ex.hasAll(new Set(["read"]), ["read", "delete"])).toBe(false);
    expect(ex.hasAll(new Set<string>(), [])).toBe(true);
  });

  it("#17 objectToMap", () => {
    const m = ex.objectToMap({ a: 1, b: 2 });
    expect(m).toBeInstanceOf(Map);
    expect(m.get("b")).toBe(2);
    expect(m.size).toBe(2);
  });

  it("#18 mapToObject", () => {
    expect(ex.mapToObject(new Map([["a", 1], ["b", 2]]))).toEqual({ a: 1, b: 2 });
  });

  it("#19 toggleInSet (fără mutație)", () => {
    const s = new Set([1, 2]);
    expect([...ex.toggleInSet(s, 2)]).toEqual([1]);
    expect([...ex.toggleInSet(s, 3)]).toEqual([1, 2, 3]);
    expect([...s]).toEqual([1, 2]);
  });

  it("#20 mergeSettings", () => {
    expect(ex.mergeSettings({ a: 1 }, { b: 2 }, { a: 3 })).toEqual({ a: 3, b: 2 });
    const first = { a: 1 };
    ex.mergeSettings(first, { a: 2 });
    expect(first).toEqual({ a: 1 });
  });
});
