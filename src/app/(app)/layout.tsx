import { AppShell } from "@/components/layout/AppShell";
import { demoStore } from "@/lib/demo-store";

export default function MobileAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = demoStore.getUser();
  return (
    <AppShell accountId={user.accountId} status={user.status}>
      {children}
    </AppShell>
  );
}
