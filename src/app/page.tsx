
export default function Home() {
  return (
    <main className="p-8 flex flex-col items-center gap-6">
      <h1 className="text-2xl font-bold">نمونه صدور فاکتور PDF فارسی</h1>
      <a
        className="px-4 py-2 rounded-xl bg-brand-500 text-white hover:bg-brand-700"
        href="/invoice/1001"
      >
        مشاهده فاکتور نمونه
      </a>
    </main>
  );
}
