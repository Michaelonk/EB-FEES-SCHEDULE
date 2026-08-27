import { Plus, Trash2 } from "lucide-react";
import { useFamily } from "@/components/family-context";
import { Button } from "@/components/ui/button";
import {
  classesFor,
  formatNaira,
  type ClassId,
  type Cohort,
} from "@/lib/fees";
import { cn } from "@/lib/utils";

export function FamilyBill() {
  const { cohort, pupils, invoice, addPupil, updatePupil, removePupil, clear } =
    useFamily();

  return (
    <section id="family-bill" className="space-y-5 print-break">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Family bill
          </p>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Build a term invoice
          </h2>
        </div>
        {pupils.length > 0 ? (
          <Button variant="ghost" size="sm" className="no-print" onClick={clear}>
            Clear all
          </Button>
        ) : null}
      </div>

      <div className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)] sm:p-7">
        <p className="text-sm leading-relaxed text-muted">
          Mix returning and new pupils on one bill. Families with 3 pupils
          receive 10% off tuition for the last child; more than 3 pupils receive
          15%. The last child is the youngest class on this bill. Development
          levy is payable once, for new pupils only.
        </p>

        <div className="mt-5 space-y-3">
          {invoice.pupils.map((bill, index) => (
            <article
              key={bill.pupil.id}
              className="rounded-lg bg-bg p-4 shadow-[var(--shadow-border)]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <span className="hidden size-8 shrink-0 items-center justify-center rounded-sm bg-navy font-mono text-xs font-medium text-navy-fg sm:flex">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <label className="sr-only" htmlFor={`name-${bill.pupil.id}`}>
                  Pupil name
                </label>
                <input
                  id={`name-${bill.pupil.id}`}
                  value={bill.pupil.name}
                  onChange={(e) =>
                    updatePupil(bill.pupil.id, { name: e.target.value })
                  }
                  placeholder={`Pupil ${index + 1}`}
                  className="h-11 min-w-0 flex-1 rounded-sm border border-line bg-surface px-3 text-sm text-ink placeholder:text-faint"
                />
                <label className="sr-only" htmlFor={`cohort-${bill.pupil.id}`}>
                  Pupil type
                </label>
                <select
                  id={`cohort-${bill.pupil.id}`}
                  value={bill.pupil.cohort}
                  onChange={(e) =>
                    updatePupil(bill.pupil.id, {
                      cohort: e.target.value as Cohort,
                    })
                  }
                  className="h-11 rounded-sm border border-line bg-surface px-3 text-sm text-ink sm:w-36"
                >
                  <option value="old">Old pupil</option>
                  <option value="new">New pupil</option>
                </select>
                <label className="sr-only" htmlFor={`class-${bill.pupil.id}`}>
                  Class
                </label>
                <select
                  id={`class-${bill.pupil.id}`}
                  value={bill.pupil.classId}
                  onChange={(e) =>
                    updatePupil(bill.pupil.id, {
                      classId: e.target.value as ClassId,
                    })
                  }
                  className="h-11 rounded-sm border border-line bg-surface px-3 text-sm text-ink sm:w-44"
                >
                  {classesFor(bill.pupil.cohort).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="icon"
                  className="no-print text-muted hover:text-danger"
                  aria-label={`Remove pupil ${index + 1}`}
                  onClick={() => removePupil(bill.pupil.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>

              <ul className="mt-3 space-y-1.5">
                {bill.lines.map((line) => (
                  <li
                    key={line.key}
                    className="flex items-center justify-between text-sm"
                  >
                    <span
                      className={cn(
                        line.key === "discount" ? "text-success" : "text-muted",
                      )}
                    >
                      {line.label}
                      {line.key === "pta" ? " · FCMB" : ""}
                    </span>
                    <span
                      className={cn(
                        "font-mono tabular-nums",
                        line.key === "discount" ? "text-success" : "text-ink",
                      )}
                    >
                      {formatNaira(line.amount)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                <span className="text-sm font-medium text-ink-soft">
                  {bill.pupil.name.trim() || `Pupil ${index + 1}`}
                  {bill.isLastChild && bill.discount > 0 ? (
                    <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-success">
                      Last child
                    </span>
                  ) : null}
                </span>
                <span className="font-mono text-sm font-semibold tabular-nums text-navy">
                  {formatNaira(bill.total)}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="no-print mt-4">
          <Button
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={() => addPupil("playgroup", cohort)}
          >
            <Plus className="size-4" />
            Add another pupil
          </Button>
        </div>

        {pupils.length === 0 ? (
          <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
            No pupils yet. Pick a class above or add one here to see the term
            total and any sibling discount.
          </p>
        ) : (
          <dl className="mt-6 space-y-2 border-t border-line pt-5">
            <div className="flex justify-between text-sm">
              <dt className="text-muted">School fees</dt>
              <dd className="font-mono tabular-nums text-ink">
                {formatNaira(invoice.schoolFees + invoice.discount)}
              </dd>
            </div>
            {invoice.discount > 0 ? (
              <div className="flex justify-between text-sm">
                <dt className="text-success">
                  Sibling discount ({Math.round(invoice.discountRate * 100)}%)
                </dt>
                <dd className="font-mono tabular-nums text-success">
                  −{formatNaira(invoice.discount)}
                </dd>
              </div>
            ) : (
              <div className="flex justify-between text-sm">
                <dt className="text-muted">Sibling discount</dt>
                <dd className="text-faint">
                  {pupils.length < 3 ? "Applies from 3 pupils" : "None"}
                </dd>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <dt className="text-muted">PTA levy (pay to FCMB)</dt>
              <dd className="font-mono tabular-nums text-ink">
                {formatNaira(invoice.pta)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3">
              <dt className="font-display text-lg font-semibold text-ink">
                Amount due
              </dt>
              <dd className="font-display text-2xl font-semibold tabular-nums text-navy">
                {formatNaira(invoice.grandTotal)}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </section>
  );
}
