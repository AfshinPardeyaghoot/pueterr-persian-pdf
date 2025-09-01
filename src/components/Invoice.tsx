"use client";
import Image from "next/image";
import {toPersianCurrency, toPersianDate, toPersianNumber} from "@/lib/format";
import type {Invoice} from "@/lib/data";


export default function Invoice({invoice}: { invoice: Invoice }) {
  const subTotal = invoice.items.reduce((s, it) => s + it.qty * it.unitPrice, 0);
  const taxAmount = Math.round(subTotal * invoice.taxRate);
  const total = subTotal + taxAmount;


  return (
    <div className="print-bg mx-auto max-w-3xl bg-white shadow-sm ring-1 ring-gray-200 rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4 mb-4">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="لوگو" width={48} height={48} className="rounded"/>
          <div>
            <div className="text-xl font-bold">{invoice.seller.name}</div>
            {invoice.seller.economicCode && (
              <div className="text-sm text-gray-500">کد اقتصادی: {toPersianNumber(invoice.seller.economicCode)}</div>
            )}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">شماره فاکتور</div>
          <div className="font-bold">{invoice.number}</div>
          <div className="text-sm mt-1">تاریخ: {toPersianDate(invoice.issueDate)}</div>
        </div>
      </div>


      {/* Parties */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl border p-4">
          <div className="font-semibold mb-2">فروشنده</div>
          <div>{invoice.seller.name}</div>
          {invoice.seller.address && <div className="text-sm text-gray-600 mt-1">{invoice.seller.address}</div>}
        </div>
        <div className="rounded-xl border p-4">
          <div className="font-semibold mb-2">خریدار</div>
          <div>{invoice.buyer.name}</div>
          {invoice.buyer.nationalId && (
            <div className="text-sm text-gray-600 mt-1">کد ملی: {toPersianNumber(invoice.buyer.nationalId)}</div>
          )}
          {invoice.buyer.address && <div className="text-sm text-gray-600 mt-1">{invoice.buyer.address}</div>}
        </div>
      </div>


      {/* Items */}
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
          <tr className="text-gray-600">
            <th className="py-2 px-3 text-right">ردیف</th>
            <th className="py-2 px-3 text-right">شرح</th>
            <th className="py-2 px-3 text-right">تعداد</th>
            <th className="py-2 px-3 text-right">مبلغ واحد (ریال)</th>
            <th className="py-2 px-3 text-right">مبلغ کل (ریال)</th>
          </tr>
          </thead>
          <tbody>
          {invoice.items.map((it, idx) => (
            <tr key={it.id} className="border-b last:border-0">
              <td className="py-2 px-3">{toPersianNumber(idx + 1)}</td>
              <td className="py-2 px-3">{it.title}</td>
              <td className="py-2 px-3">{toPersianNumber(it.qty)}</td>
              <td className="py-2 px-3">{toPersianCurrency(it.unitPrice)}</td>
              <td className="py-2 px-3">{toPersianCurrency(it.qty * it.unitPrice)}</td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex flex-col items-end gap-1">
        <div className="flex items-center gap-6">
          <div className="text-gray-600">جمع جزء:</div>
          <div className="font-semibold">{toPersianCurrency(subTotal)}</div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-gray-600">مالیات ({toPersianNumber(Math.round(invoice.taxRate * 100))}٪):</div>
          <div className="font-semibold">{toPersianCurrency(taxAmount)}</div>
        </div>
        <div className="flex items-center gap-6 text-lg mt-1">
          <div className="text-gray-700">قابل پرداخت:</div>
          <div className="font-extrabold">{toPersianCurrency(total)}</div>
        </div>
      </div>


      {invoice.notes && (
        <div className="mt-6 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
          {invoice.notes}
        </div>
      )}


      {/* Actions (hidden in print) */}
      <div className="no-print mt-8 flex items-center gap-3">
        <a
          className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
          href={`/api/invoice/${invoice.id}/pdf`}
          target="_blank"
          rel="noopener"
        >
          دانلود PDF
        </a>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center justify-center px-3 py-2 rounded-xl border"
        >
          چاپ
        </button>
      </div>
    </div>
  );

}