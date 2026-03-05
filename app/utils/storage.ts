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

const readTransactions = (): Transaction[] => {
  if (typeof window === "undefined") return [];

  const saved = localStorage.getItem(TRANSACTIONS_KEY);
  if (!saved) return [];

  try {
    return JSON.parse(saved) as Transaction[];
  } catch {
    return [];
  }
};

export const loadTransactions = (): Transaction[] => {
  return readTransactions();
};

export const saveTransactions = (transactions: Transaction[]): void => {
  if (typeof window === "undefined") return;

  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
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
  useSyncExternalStore(subscribeTransactions, readTransactions, () => []);
