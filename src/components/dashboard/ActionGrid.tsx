import Link from "next/link";
import { ArrowUpFromLine, FilePen, Headphones, PlusCircle } from "lucide-react";

const actions = [
  {
    href: "/payments?action=withdraw",
    label: "INITIATE WITHDRAWAL",
    icon: ArrowUpFromLine,
  },
  {
    href: "/payments?action=deposit",
    label: "RECHARGE ASSETS",
    icon: PlusCircle,
  },
  {
    href: "/documents?action=report",
    label: "GENERATE REPORT",
    icon: FilePen,
  },
  {
    href: "/support",
    label: "CONSULT ADVISOR",
    icon: Headphones,
  },
];

export function ActionGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="gs-btn-gold flex min-h-[72px] flex-col items-center justify-center gap-2 rounded-xl px-2 py-3 text-center text-[10px] font-medium tracking-wide"
        >
          <Icon className="h-6 w-6" />
          {label}
        </Link>
      ))}
    </div>
  );
}
