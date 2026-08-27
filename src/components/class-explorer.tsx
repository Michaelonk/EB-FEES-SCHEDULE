import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useFamily } from "@/components/family-context";
import { Button } from "@/components/ui/button";
import {
  COHORT_META,
  classGrandTotal,
  classesFor,
  feeAmount,
  feeRowsFor,
  formatNaira,
  remapClass,
  schoolFeesTotal,
  type ClassFees,
  type ClassId,
  type Cohort,
} from "@/lib/fees";
import { cn } from "@/lib/utils";

export function ClassExplorer() {
  const { cohort, addPupil } = useFamily();
  const classes = classesFor(cohort);
  const [selected, setSelected] = useState<ClassId>("primary-5-6");

  useEffect(() => {
    setSelected((id) => remapClass(cohort, id));
  }, [cohort]);

  const cls = classes.find((c) => c.id === selected) ?? classes[0]!;
  const rows = feeRowsFor(cohort);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {COHORT_META[cohort].label}
          </p>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Choose a class
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">{COHORT_META[cohort].blurb}</p>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Classes">
        {classes.map((c) => {
          const active = c.id === cls.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(c.id)}
              className={cn(
                "h-11 shrink-0 rounded-md px-3.5 text-sm font-medium transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-out)]",
                active
                  ? "bg-navy text-navy-fg shadow-[var(--shadow-border)]"
                  : "bg-surface text-ink-soft shadow-[var(--shadow-border)] hover:text-ink hover:shadow-[var(--shadow-border-hover)]",
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <article className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-3xl font-semibold tracking-tight text-ink">
                {cls.label}
              </h3>
              {cls.combined ? (
                <span className="rounded-sm bg-bg-warm px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-navy">
                  Combined
                </span>
              ) : null}
              <span className="rounded-sm bg-bg-warm px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-muted">
                {COHORT_META[cohort].label}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">
              School fees {formatNaira(schoolFeesTotal(cls))} · PTA levy{" "}
              {formatNaira(cls.pta)} paid separately
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Term total
            </p>
            <p className="font-display text-3xl font-semibold tabular-nums tracking-tight text-navy">
              {formatNaira(classGrandTotal(cls))}
            </p>
          </div>
        </div>

        <ul className="mt-6 divide-y divide-line border-y border-line">
          {rows.map((row) => {
            const amount = feeAmount(cls, row.key);
            return (
              <li
                key={row.key}
                className="flex items-center justify-between gap-4 py-3"
              >
                <span
                  className={cn(
                    "text-sm",
                    amount === 0 ? "text-faint" : "text-ink-soft",
                  )}
                >
                  {row.label}
                  {row.note ? (
                    <span className="ml-2 text-xs text-faint">{row.note}</span>
                  ) : null}
                  {row.key === "pta" ? (
                    <span className="ml-2 text-xs text-faint">FCMB only</span>
                  ) : null}
                </span>
                <span
                  className={cn(
                    "font-mono text-sm tabular-nums",
                    amount === 0 && "text-faint",
                  )}
                >
                  {amount === 0 ? "—" : formatNaira(amount)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Add this class to a family bill to apply sibling discounts.
          </p>
          <Button
            className="no-print w-full sm:w-auto"
            onClick={() => addPupil(cls.id, cohort)}
          >
            <Plus className="size-4" />
            Add to family bill
          </Button>
        </div>
      </article>

      <ClassTotals
        classes={classes}
        selected={cls.id}
        onSelect={setSelected}
      />
      <FeesTable
        cohort={cohort}
        classes={classes}
        rows={rows}
        selected={cls.id}
        onSelect={setSelected}
      />
    </section>
  );
}

function ClassTotals({
  classes,
  selected,
  onSelect,
}: {
  classes: ClassFees[];
  selected: ClassId;
  onSelect: (id: ClassId) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 md:hidden">
      {classes.map((c) => {
        const active = c.id === selected;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            className={cn(
              "rounded-md px-3 py-3 text-left shadow-[var(--shadow-border)] transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-out)]",
              active ? "bg-navy text-navy-fg" : "bg-surface text-ink",
            )}
          >
            <span className="block text-sm font-medium">{c.label}</span>
            <span
              className={cn(
                "mt-1 block font-mono text-sm tabular-nums",
                active ? "text-navy-fg" : "text-navy",
              )}
            >
              {formatNaira(classGrandTotal(c))}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function FeesTable({
  cohort,
  classes,
  rows,
  selected,
  onSelect,
}: {
  cohort: Cohort;
  classes: ClassFees[];
  rows: ReturnType<typeof feeRowsFor>;
  selected: ClassId;
  onSelect: (id: ClassId) => void;
}) {
  return (
    <div className="hidden overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-border)] md:block">
      <div className="border-b border-line px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-ink">
          Full schedule
        </h3>
        <p className="text-sm text-muted">{COHORT_META[cohort].tableNote}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[48rem] border-collapse text-sm">
          <thead>
            <tr className="bg-navy text-navy-fg">
              <th className="sticky left-0 bg-navy px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                Item
              </th>
              {classes.map((c) => (
                <th
                  key={c.id}
                  className={cn(
                    "px-3 py-3 text-right text-xs font-semibold uppercase tracking-wider",
                    c.id === selected && "bg-navy-deep",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(c.id)}
                    className="w-full text-right"
                  >
                    {c.label}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-t border-line">
                <th className="sticky left-0 bg-surface px-4 py-2.5 text-left font-medium text-ink-soft">
                  {row.label}
                  {row.note ? (
                    <span className="mt-0.5 block text-[0.7rem] font-normal text-faint">
                      {row.note}
                    </span>
                  ) : null}
                </th>
                {classes.map((c) => {
                  const amount = feeAmount(c, row.key);
                  return (
                    <td
                      key={c.id}
                      className={cn(
                        "px-3 py-2.5 text-right font-mono tabular-nums",
                        c.id === selected ? "bg-bg-warm text-ink" : "text-ink",
                        amount === 0 && "text-faint",
                      )}
                    >
                      {amount === 0 ? "—" : formatNaira(amount)}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="border-t border-line-strong bg-bg-warm">
              <th className="sticky left-0 bg-bg-warm px-4 py-3 text-left font-semibold text-ink">
                Term total
              </th>
              {classes.map((c) => (
                <td
                  key={c.id}
                  className={cn(
                    "px-3 py-3 text-right font-mono text-sm font-semibold tabular-nums text-navy",
                    c.id === selected && "bg-bg-warm",
                  )}
                >
                  {formatNaira(classGrandTotal(c))}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
