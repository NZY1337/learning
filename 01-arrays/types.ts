// Tipuri comune folosite în exercițiile de Arrays.
// Le importă și exercises/, și solutions/, și tests/.

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  active: boolean;
  role: "admin" | "editor" | "viewer";
}

export interface CartItem {
  name: string;
  price: number;
  qty: number;
  /** reducere ca fracție: 0.1 = 10%. Opțională. */
  discount?: number;
}

export interface Transaction {
  id: number;
  category: string;
  amount: number;
}

export interface Order {
  id: number;
  customer: string;
  total: number;
  /** dată ISO, ex. "2026-03-15" */
  date: string;
}

export interface CustomerSummary {
  customer: string;
  orders: number;
  total: number;
  average: number;
  lastOrderDate: string;
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

/** Un array care poate conține elemente sau alte array-uri, la orice adâncime. */
export type NestedArray<T> = Array<T | NestedArray<T>>;

export interface FlatItem {
  id: number;
  parentId: number | null;
  name: string;
}

export interface TreeNode {
  id: number;
  name: string;
  children: TreeNode[];
}

export interface SortCriterion<T> {
  key: keyof T;
  order: "asc" | "desc";
}

export interface ArrayDiff<T> {
  added: T[];
  removed: T[];
  updated: T[];
}

export type Interval = [start: number, end: number];

export interface Employee {
  name: string;
  department: string;
  salary: number;
}

export interface DepartmentStats {
  department: string;
  count: number;
  min: number;
  max: number;
  average: number;
  median: number;
}

export interface FlatNode {
  id: number;
  name: string;
  depth: number;
}

export interface TableQuery<T> {
  /** returnează true pentru rândurile păstrate; lipsă = păstrează tot */
  filter?: (row: T) => boolean;
  sortBy?: SortCriterion<T>;
  page: number;
  pageSize: number;
}

export interface Ranked<T> {
  rank: number;
  item: T;
}

export interface HistogramBucket {
  /** ex. "0-9" */
  range: string;
  count: number;
}
