import { Printer } from "lucide-react";
import { Crest } from "@/components/crest";
import { useFamily } from "@/components/family-context";
import { Button } from "@/components/ui/button";
import { COHORT_META, MOTTO, SCHOOL, SESSION, type Cohort } from "@/lib/fees";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { cohort, setCohort } = useFamily();

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <Crest className="shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">
              {SCHOOL}
            </p>
            <h1 className="font-display text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
              Fees Schedule
            </h1>
            <p className="mt-0.5 text-sm text-muted">
              {SESSION}
              <span className="hidden sm:inline"> · {MOTTO}</span>
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="no-print shrink-0"
          onClick={() => window.print()}
        >
          <Printer className="size-4" />
          <span className="hidden sm:inline">Print</span>
        </Button>
      </div>
      <div className="border-t border-line bg-bg">
        <div
          className="mx-auto flex max-w-6xl gap-1 px-4 py-2 sm:px-6"
          role="tablist"
          aria-label="Pupil type"
        >
          {(["old", "new"] as Cohort[]).map((id) => {
            const active = cohort === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCohort(id)}
                className={cn(
                  "h-11 flex-1 rounded-md px-3 text-sm font-semibold transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-out)] sm:flex-none sm:px-5",
                  active
                    ? "bg-navy text-navy-fg shadow-[var(--shadow-border)]"
                    : "text-ink-soft hover:bg-bg-warm hover:text-ink",
                )}
              >
                {COHORT_META[id].label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
