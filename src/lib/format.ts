export const toPersianNumber = (n: number | string) =>
  new Intl.NumberFormat("fa-IR").format(typeof n === "string" ? Number(n) : n);


export const toPersianCurrency = (n: number) =>
  new Intl.NumberFormat("fa-IR", { style: "currency", currency: "IRR" }).format(n);


export const toPersianDate = (date: Date | string | number) =>
  new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(typeof date === "string" || typeof date === "number" ? new Date(date) : date);