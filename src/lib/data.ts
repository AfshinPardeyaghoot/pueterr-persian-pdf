export type InvoiceItem = {
  id: string;
  title: string;
  qty: number;
  unitPrice: number;
};


export type Invoice = {
  id: string;
  number: string;
  issueDate: string; // ISO string
  seller: {
    name: string;
    economicCode?: string;
    address?: string;
  };
  buyer: {
    name: string;
    nationalId?: string;
    address?: string;
  };
  items: InvoiceItem[];
  taxRate: number; // e.g., 0.09 for 9%
  notes?: string;
};


export function getInvoice(id: string): Invoice | null {
// Replace with DB lookup. Demo only:
  if (id !== "1001") return null;
  return {
    id,
    number: "INV-1404-001",
    issueDate: new Date().toISOString(),
    seller: {
      name: "شرکت نبض هوشمند سلامت",
      economicCode: "140334880011",
      address: "تهران، خیابان لطفی، پلاک ۱۹، ‌واحد ۳",
    },
    buyer: {
      name: "فروشگاه پارس",
      nationalId: "0087654321",
      address: "اصفهان، خیابان نقش جهان، کوچه ۴",
    },
    items: [
      { id: "i1", title: "نوار قلب پرتابل", qty: 2, unitPrice: 850000 },
      { id: "i2", title: "گوشی پزشکی هوشمند", qty: 1, unitPrice: 2250000 },
      { id: "i3", title: "ترازوی شیائومی", qty: 3, unitPrice: 120000 },
    ],
    taxRate: 0.09,
    notes: "از خرید شما متشکریم.",
  };
}