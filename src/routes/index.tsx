import { createFileRoute } from "@tanstack/react-router";
import { ClassExplorer } from "@/components/class-explorer";
import { Crest } from "@/components/crest";
import { FamilyBill } from "@/components/family-bill";
import { FamilyProvider } from "@/components/family-context";
import { PaymentAccounts } from "@/components/payment-accounts";
import { SchoolClubs } from "@/components/school-clubs";
import { SiteHeader } from "@/components/site-header";
import { MOTTO } from "@/lib/fees";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <FamilyProvider>
      <div className="min-h-dvh bg-bg text-ink">
        <SiteHeader />
        <main className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-8 sm:px-6 sm:py-12">
          <ClassExplorer />
          <FamilyBill />
          <PaymentAccounts />
          <SchoolClubs />
        </main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-4">
              <Crest className="h-16 sm:h-[4.5rem]" />
              <div>
                <p className="font-display text-lg italic text-ink-soft">
                  Thank you for choosing Eaglebreed School
                </p>
                <p className="text-sm text-muted">{MOTTO}</p>
              </div>
            </div>
            <p className="max-w-md text-sm text-muted">
              First term 2026/2027. Switch between old and new pupils at the
              top. Primary 5–6 is a combined band on both schedules. PTA levy
              is paid only to FCMB 6165032019.
            </p>
          </div>
        </footer>
      </div>
    </FamilyProvider>
  );
}
