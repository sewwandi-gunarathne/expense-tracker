import { useCallback, useEffect, useState } from "react";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}

export type TransactionInput = Omit<Transaction, "id">;

const TRANSACTIONS_EVENT = "transactions-changed";
const TRANSACTIONS_API = "/api/transactions";
const LEGACY_STORAGE_KEY = "transactions";
const LEGACY_MIGRATION_KEY = "transactions-migrated-to-api-v1";
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

let migrationPromise: Promise<void> | null = null;

const emitTransactionsChanged = () => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(TRANSACTIONS_EVENT));
};

const parseErrorMessage = async (response: Response): Promise<string> => {
  try {
    const payload = (await response.json()) as { error?: string };
    if (payload.error) return payload.error;
  } catch {
    // Ignore JSON parse errors and fall back to status-based message.
  }
  return `Request failed with status ${response.status}`;
};

const requestJson = async <T>(
  path: string,
  init: RequestInit = {},
): Promise<T> => {
  const response = await fetch(path, {
    cache: "no-store",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
};

const fetchTransactions = async (): Promise<Transaction[]> => {
  return requestJson<Transaction[]>(TRANSACTIONS_API, { method: "GET" });
};

const createTransactionRequest = async (
  transaction: TransactionInput,
): Promise<Transaction> => {
  return requestJson<Transaction>(TRANSACTIONS_API, {
    method: "POST",
    body: JSON.stringify(transaction),
  });
};

const updateTransactionRequest = async (
  id: string,
  transaction: TransactionInput,
): Promise<Transaction> => {
  return requestJson<Transaction>(
    `${TRANSACTIONS_API}/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(transaction),
    },
  );
};

const deleteTransactionRequest = async (id: string): Promise<void> => {
  return requestJson<void>(`${TRANSACTIONS_API}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
};

const normalizeLegacyTransaction = (value: unknown): TransactionInput | null => {
  if (!value || typeof value !== "object") return null;

  const transaction = value as Record<string, unknown>;

  const description =
    typeof transaction.description === "string"
      ? transaction.description.trim()
      : "";
  if (!description) return null;

  const amount = Number(transaction.amount);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const type =
    transaction.type === "income" || transaction.type === "expense"
      ? transaction.type
      : null;
  if (!type) return null;

  const category =
    typeof transaction.category === "string" ? transaction.category.trim() : "";
  if (!category) return null;

  const dateRaw = typeof transaction.date === "string" ? transaction.date : "";
  const date = DATE_PATTERN.test(dateRaw)
    ? dateRaw
    : new Date().toISOString().split("T")[0];

  return {
    description,
    amount,
    type,
    category,
    date,
  };
};

const migrateLegacyTransactions = async (): Promise<void> => {
  if (typeof window === "undefined") return;

  if (window.localStorage.getItem(LEGACY_MIGRATION_KEY) === "1") {
    return;
  }

  if (migrationPromise) {
    return migrationPromise;
  }

  migrationPromise = (async () => {
    const raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(LEGACY_MIGRATION_KEY, "1");
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      window.localStorage.setItem(LEGACY_MIGRATION_KEY, "1");
      return;
    }

    const legacyTransactions = Array.isArray(parsed)
      ? parsed
          .map((entry) => normalizeLegacyTransaction(entry))
          .filter((entry): entry is TransactionInput => entry !== null)
      : [];

    if (legacyTransactions.length === 0) {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      window.localStorage.setItem(LEGACY_MIGRATION_KEY, "1");
      return;
    }

    const serverTransactions = await fetchTransactions();
    if (serverTransactions.length === 0) {
      for (const transaction of legacyTransactions) {
        await createTransactionRequest(transaction);
      }
      emitTransactionsChanged();
    }

    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    window.localStorage.setItem(LEGACY_MIGRATION_KEY, "1");
  })().finally(() => {
    migrationPromise = null;
  });

  return migrationPromise;
};

export const loadTransactions = async (): Promise<Transaction[]> => {
  await migrateLegacyTransactions();
  return fetchTransactions();
};

export const createTransaction = async (
  transaction: TransactionInput,
): Promise<Transaction> => {
  const created = await createTransactionRequest(transaction);
  emitTransactionsChanged();
  return created;
};

export const updateTransaction = async (
  id: string,
  transaction: TransactionInput,
): Promise<Transaction> => {
  const updated = await updateTransactionRequest(id, transaction);
  emitTransactionsChanged();
  return updated;
};

export const deleteTransaction = async (id: string): Promise<void> => {
  await deleteTransactionRequest(id);
  emitTransactionsChanged();
};

export const saveTransactions = async (
  transactions: Transaction[],
): Promise<void> => {
  const current = await loadTransactions();
  const currentById = new Map(
    current.map((transaction) => [transaction.id, transaction]),
  );
  const nextIds = new Set(transactions.map((transaction) => transaction.id));

  const deletes = current
    .filter((transaction) => !nextIds.has(transaction.id))
    .map((transaction) => deleteTransactionRequest(transaction.id));

  const upserts = transactions.map((transaction) => {
    const payload: TransactionInput = {
      description: transaction.description,
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: transaction.date,
    };

    if (currentById.has(transaction.id)) {
      return updateTransactionRequest(transaction.id, payload);
    }

    return createTransactionRequest(payload);
  });

  await Promise.all([...deletes, ...upserts]);
  emitTransactionsChanged();
};

export const useTransactions = (): Transaction[] => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const refreshTransactions = useCallback(async () => {
    try {
      const data = await loadTransactions();
      setTransactions(data);
    } catch (error) {
      console.error("Failed to load transactions:", error);
      setTransactions([]);
    }
  }, []);

  useEffect(() => {
    void refreshTransactions();
  }, [refreshTransactions]);

  useEffect(() => {
    if (typeof window === "undefined") return () => {};

    const handleChange = () => {
      void refreshTransactions();
    };

    window.addEventListener(TRANSACTIONS_EVENT, handleChange);
    window.addEventListener("focus", handleChange);

    return () => {
      window.removeEventListener(TRANSACTIONS_EVENT, handleChange);
      window.removeEventListener("focus", handleChange);
    };
  }, [refreshTransactions]);

  return transactions;
};
