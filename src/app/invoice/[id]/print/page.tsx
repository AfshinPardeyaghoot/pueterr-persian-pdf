import {notFound} from "next/navigation";
import Invoice from "@/components/Invoice";
import {getInvoice} from "@/lib/data";


export const revalidate = 0; // always fresh for PDF
export const dynamic = "force-dynamic"; // ensure no static HTML caching for fresh data


export default function InvoicePrintPage({params}: { params: { id: string } }) {
  const invoice = getInvoice(params.id);
  if (!invoice) return notFound();
  return (
    <html lang="fa" dir="rtl">
    <body className="bg-white">
    <main className="p-0">
      {/* Reuse same component; buttons are hidden by print CSS */}
      <Invoice invoice={invoice}/>
    </main>
    </body>
    </html>
  );
}