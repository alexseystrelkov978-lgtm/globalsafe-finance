import Link from "next/link";
import { demoStore } from "@/lib/demo-store";

export default function ProfilePage() {
  const user = demoStore.getUser();

  return (
    <div className="py-4 space-y-4">
      <h1 className="text-lg font-semibold text-gs-gold">Профиль / KYC</h1>
      <div className="gs-card p-4 text-sm">
        <p>{user.fullName}</p>
        <p className="text-gs-muted text-xs">{user.email}</p>
        <p className="mt-2">
          Статус: <span className="text-gs-gold uppercase">{user.status}</span>
        </p>
        <p className="text-gs-gold mt-1">AML: {user.amlProgress}%</p>
      </div>
      <ul className="space-y-2">
        {user.amlSteps.map((step) => (
          <li
            key={step.id}
            className="gs-card flex justify-between p-3 text-xs"
          >
            <span>{step.label}</span>
            <span className={step.done ? "text-gs-success" : "text-gs-muted"}>
              {step.done ? "✓" : "Ожидает"}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-[10px] text-gs-muted">
        Расширенная AML — только по вашему согласию, 15 000 ₸ (
        <Link href="/legal/fees" className="text-gs-gold underline">
          тариф
        </Link>
        ).
      </p>
      <Link
        href="/admin"
        className="block text-center text-[10px] text-gs-muted underline"
      >
        Панель операций (staff)
      </Link>
    </div>
  );
}
