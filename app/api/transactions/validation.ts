import { TransactionType } from "@prisma/client";

export interface TransactionPayload {
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}

interface ValidationResult {
  payload?: TransactionPayload;
  error?: string;
}

const MAX_TEXT_LENGTH = 140;
const TRANSACTION_TYPES = new Set<TransactionType>(["income", "expense"]);

const isIsoDateOnly = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

const toTrimmedString = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

export const validateTransactionPayload = (
  input: unknown,
): ValidationResult => {
  if (!input || typeof input !== "object") {
    return { error: "Invalid request payload." };
  }

  const body = input as Record<string, unknown>;

  const description = toTrimmedString(body.description);
  if (!description) {
    return { error: "Description is required." };
  }
  if (description.length > MAX_TEXT_LENGTH) {
    return { error: "Description is too long." };
  }

  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    return { error: "Amount must be a number greater than zero." };
  }

  const typeRaw = body.type;
  if (typeof typeRaw !== "string" || !TRANSACTION_TYPES.has(typeRaw as TransactionType)) {
    return { error: "Type must be either income or expense." };
  }

  const category = toTrimmedString(body.category);
  if (!category) {
    return { error: "Category is required." };
  }
  if (category.length > MAX_TEXT_LENGTH) {
    return { error: "Category is too long." };
  }

  const date = toTrimmedString(body.date);
  if (!isIsoDateOnly(date)) {
    return { error: "Date must be in YYYY-MM-DD format." };
  }

  return {
    payload: {
      description,
      amount,
      type: typeRaw as TransactionType,
      category,
      date,
    },
  };
};
