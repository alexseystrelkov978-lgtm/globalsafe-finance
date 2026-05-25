"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  FileText,
  Home,
  UserCircle,
  Wallet,
} from "lucide-react";
import { BRAND, NAV_ITEMS } from "@/lib/constants";

const icons = {
  home: Home,
  briefcase: Briefcase,
  payments: Wallet,
  documents: FileText,
  profile: UserCircle,
};

export function AppShell({
  children,
  accountId,
  status,
}: {
  children: React.ReactNode;
  accountId: string;
  status: string;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-gs-bg pb-24">
      <header className="flex items-start justify-between px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gs-gold bg-gs-panel text-xs font-bold text-gs-gold">
            GS
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-gs-gold">
              {BRAND.name}
            </p>
          </div>
        </div>
        <div className="text-right text-[10px] leading-tight text-gs-muted">
          <p>
            ACCOUNT ID:{" "}
            <span className="text-gs-gold">{accountId}</span>
          </p>
          <p>
            STATUS:{" "}
            <span className="uppercase text-gs-gold">{status}</span>
          </p>
        </div>
      </header>
      <main className="flex-1 px-4">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 mx-auto max-w-md border-t border-gs-gold/20 bg-gs-panel/95 backdrop-blur">
        <ul className="flex justify-around py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = icons[item.icon];
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[9px] ${
                    active ? "text-gs-gold" : "text-gs-muted"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                  <span className="text-[8px] opacity-70">({item.sub})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
