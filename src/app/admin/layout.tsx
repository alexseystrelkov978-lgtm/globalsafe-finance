import Link from "next/link";

const links = [
  { href: "/admin", label: "Обзор" },
  { href: "/admin/withdrawals", label: "Выводы" },
  { href: "/admin/kyc", label: "KYC" },
  { href: "/admin/support", label: "Чат" },
  { href: "/admin/audit", label: "Аудит" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4">
        <p className="text-amber-400 font-semibold">GlobalSafe — Operations</p>
        <p className="text-xs text-slate-400">
          Только модерация, комплаенс и поддержка. Без поддельных документов.
        </p>
        <nav className="mt-3 flex flex-wrap gap-4 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-amber-400">
              {l.label}
            </Link>
          ))}
          <Link href="/" className="text-slate-500">
            ← Клиент
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}
