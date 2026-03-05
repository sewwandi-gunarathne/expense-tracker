export const CURRENCY_CODE = "LKR";
export const LOCALE = "en-LK";

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY_CODE,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

