import puppeteer from "puppeteer";
import { getInvoice } from "@/lib/data";

export const runtime = "nodejs";

function absoluteUrl(req: Request, path: string) {
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}${path}`;
}

export async function GET(
  req: Request,
  ctx: { params: Promise<{ id: string }> }   // 👈 note Promise here
) {
  const { id } = await ctx.params;            // 👈 await it
  const invoice = getInvoice(id);
  if (!invoice) return new Response("Not found", { status: 404 });

  const url = absoluteUrl(req, `/invoice/${id}/print`);

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--font-render-hinting=medium"],
  });

  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.evaluate(async () => { /* @ts-ignore */ await (document as any).fonts?.ready; });

    // Use print media so print CSS applies (hides .no-print)
    await page.emulateMediaType("print");

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "12mm", bottom: "12mm", left: "12mm", right: "12mm" },
      preferCSSPageSize: true,
    });

    const filename = `invoice-${id}.pdf`;
    const headers = new Headers();
    headers.set("Content-Type", "application/pdf");
    headers.set(
      "Content-Disposition",
      `inline; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`
    );

    return new Response(pdf, { headers });    // ✅ typesafe
  } finally {
    await browser.close();
  }
}