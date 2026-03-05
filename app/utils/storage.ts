// utils/storage.ts

import { useSyncExternalStore } from "react";

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
}

const TRANSACTIONS_KEY = "transactions";
const TRANSACTIONS_EVENT = "transactions-changed";
const EMPTY_TRANSACTIONS: Transaction[] = [];

let cachedRaw = "";
let cachedTransactions: Transaction[] = EMPTY_TRANSACTIONS;

const readTransactions = (): Transaction[] => {
  if (typeof window === "undefined") return EMPTY_TRANSACTIONS;

  const saved = localStorage.getItem(TRANSACTIONS_KEY);
  if (!saved) {
    cachedRaw = "";
    cachedTransactions = EMPTY_TRANSACTIONS;
    return cachedTransactions;
  }

  if (saved === cachedRaw) {
    return cachedTransactions;
  }

  try {
    cachedRaw = saved;
    cachedTransactions = JSON.parse(saved) as Transaction[];
    return cachedTransactions;
  } catch {
    cachedRaw = "";
    cachedTransactions = EMPTY_TRANSACTIONS;
    return cachedTransactions;
  }
};

export const loadTransactions = (): Transaction[] => {
  return readTransactions();
};

export const saveTransactions = (transactions: Transaction[]): void => {
  if (typeof window === "undefined") return;

  const nextRaw = JSON.stringify(transactions);
  localStorage.setItem(TRANSACTIONS_KEY, nextRaw);
  cachedRaw = nextRaw;
  cachedTransactions = transactions;
  window.dispatchEvent(new Event(TRANSACTIONS_EVENT));
};

const subscribeTransactions = (onStoreChange: () => void) => {
  if (typeof window === "undefined") {
    return () => {};
  }

  const onChange = () => onStoreChange();

  window.addEventListener("storage", onChange);
  window.addEventListener(TRANSACTIONS_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(TRANSACTIONS_EVENT, onChange);
  };
};

export const useTransactions = (): Transaction[] =>
  useSyncExternalStore(
    subscribeTransactions,
    readTransactions,
    () => EMPTY_TRANSACTIONS,
  );
