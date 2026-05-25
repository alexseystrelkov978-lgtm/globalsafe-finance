import Link from "next/link";

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-md px-4 py-8 text-sm text-gs-muted">
      <Link href="/" className="text-gs-gold text-xs underline">
        ← Назад
      </Link>
      <h1 className="text-xl text-gs-gold mt-4">Политика конфиденциальности (черновик)</h1>
      <section className="mt-4 space-y-3">
        <p>
          Мы обрабатываем персональные данные для KYC/AML: ФИО, документы,
          контакты, история транзакций. Хранение — Firebase / Google Cloud (регион
          по настройке проекта).
        </p>
        <p>
          Данные не передаются третьим лицам без законного основания или вашего
          согласия. Запрос на удаление — на compliance@globalsafe.finance.
        </p>
        <p>
          Журнал аудита (auditLog) фиксирует действия staff для внутреннего контроля.
        </p>
      </section>
    </article>
  );
}
