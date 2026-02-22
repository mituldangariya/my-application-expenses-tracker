import type { Transaction } from "../types/types";

/* ================= USERS ================= */

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
};

const USERS_KEY = "users";

const safeParse = <T>(value: string | null, fallback: T): T => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const getUsers = (): User[] =>
  safeParse<User[]>(localStorage.getItem(USERS_KEY), []);

export const saveUsers = (users: User[]) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const getUserByEmail = (email: string) =>
  getUsers().find((u) => u.email === email);

/* ================= TRANSACTIONS ================= */

const keyById = (id: string) => `transactions_${id}`;
const keyByEmail = (email: string) => `transactions_${email}`;

export const getUserTransactions = (
  idOrEmail: string
): Transaction[] => {
  let data = localStorage.getItem(keyById(idOrEmail));

  if (!data) {
    data = localStorage.getItem(keyByEmail(idOrEmail));
  }

  const parsed = safeParse<Transaction[]>(data, []);

  // clean null / broken entries
  return parsed.filter(
    (t) =>
      t &&
      t.id &&
      t.title &&
      t.date &&
      t.type &&
      t.amount !== undefined
  );
};

export const saveUserTransactions = (
  userId: string,
  email: string,
  transactions: Transaction[]
) => {
  localStorage.setItem(keyById(userId), JSON.stringify(transactions));
  localStorage.setItem(keyByEmail(email), JSON.stringify(transactions));
};

/* ================= CRUD ================= */

export const addUserTransaction = (
  userId: string,
  email: string,
  transaction: Transaction
) => {
  const existing = getUserTransactions(userId);

  const updated = [...existing, transaction];

  saveUserTransactions(userId, email, updated);
  return updated;
};

export const deleteUserTransaction = (
  userId: string,
  email: string,
  id: number
) => {
  const updated = getUserTransactions(userId).filter(
    (t) => t.id !== id
  );

  saveUserTransactions(userId, email, updated);
  return updated;
};

export const updateUserTransaction = (
  userId: string,
  email: string,
  tx: Transaction
) => {
  const updated = getUserTransactions(userId).map((t) =>
    t.id === tx.id ? tx : t
  );

  saveUserTransactions(userId, email, updated);
  return updated;
};