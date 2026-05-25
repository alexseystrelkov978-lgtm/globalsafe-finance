import Link from "next/link";

export default function AdminHomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-amber-400">Рабочий стол операций</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card
          title="Заявки на вывод"
          desc="Одобрение / отклонение с указанием причины. Статусы фиксированы."
          href="/admin/withdrawals"
        />
        <Card
          title="KYC / AML"
          desc="Проверка документов, ручное повышение amlProgress."
          href="/admin/kyc"
        />
        <Card
          title="Поддержка"
          desc="Ответы от support / compliance (без роли «фейкового юриста»)."
          href="/admin/support"
        />
        <Card
          title="Журнал аудита"
          desc="Все действия staff и системы."
          href="/admin/audit"
        />
      </div>
    </div>
  );
}

function Card({
  title,
  desc,
  href,
}: {
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-slate-700 bg-slate-900 p-5 hover:border-amber-500/50"
    >
      <h2 className="font-medium text-amber-300">{title}</h2>
      <p className="mt-2 text-sm text-slate-400">{desc}</p>
    </Link>
  );
}
