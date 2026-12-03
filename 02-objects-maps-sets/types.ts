// Tipuri comune pentru exercițiile din partea 2 (Objects, Map, Set).

export interface Address {
  city?: string;
  street?: string;
}

export interface Profile {
  id: number;
  name: string;
  email: string;
  address?: Address;
}

export interface Config {
  theme: "light" | "dark";
  language: string;
  pageSize: number;
  notifications: boolean;
}

export interface Entity {
  id: number;
  name: string;
}

export interface Normalized<T> {
  byId: Record<number, T>;
  allIds: number[];
}

/** Obiect JSON „simplu”: fără clase, Date, Map etc. */
export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
export type JsonObject = { [key: string]: Json };

export interface LRUCache<K, V> {
  get(key: K): V | undefined;
  set(key: K, value: V): void;
  /** cheile, de la cea mai veche folosită la cea mai recent folosită */
  keys(): K[];
  readonly size: number;
}

export type Listener = (...args: unknown[]) => void;

export interface Emitter {
  on(event: string, listener: Listener): () => void;
  off(event: string, listener: Listener): void;
  emit(event: string, ...args: unknown[]): number;
}

export interface UserEvent {
  userId: number;
  type: string;
  timestamp: number;
}

export interface DeepDiffEntry {
  path: string;
  type: "added" | "removed" | "changed";
}

export interface RateLimiter {
  /** true dacă cererea e permisă (și o înregistrează), false dacă depășește limita */
  tryRequest(userId: string, now: number): boolean;
}

export interface StockOperation {
  sku: string;
  /** pozitiv = intrare, negativ = ieșire */
  delta: number;
}

export interface StockResult {
  stock: Record<string, number>;
  /** operațiile respinse pentru că ar fi dus stocul sub 0 */
  rejected: StockOperation[];
}

export interface RoleDefinition {
  permissions: string[];
  inherits?: string[];
}

export interface History<T> {
  get(): T;
  set(value: T): void;
  undo(): void;
  redo(): void;
  canUndo(): boolean;
  canRedo(): boolean;
}
