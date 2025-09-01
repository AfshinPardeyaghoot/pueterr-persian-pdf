import {notFound} from "next/navigation";
import Invoice from "@/components/Invoice";
import {getInvoice} from "@/lib/data";


export default function InvoicePage({params}: { params: { id: string } }) {
  const invoice = getInvoice(params.id);
  if (!invoice) return notFound();
  return (
    <main className="p-6">
      <Invoice invoice={invoice}/>
    </main>
  );
}