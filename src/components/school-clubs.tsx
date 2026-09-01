import {
  ACCOUNTS,
  ACCOUNT_NAME,
  CLUBS,
  CLUBS_MAX_PER_PUPIL,
  CLUB_ACCOUNT_IDS,
  formatNaira,
} from "@/lib/fees";

export function SchoolClubs() {
  const clubAccounts = ACCOUNTS.filter((a) => CLUB_ACCOUNT_IDS.includes(a.id));

  return (
    <section className="space-y-5 print-break">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Extracurricular
        </p>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          School clubs
        </h2>
        <p className="mt-1 max-w-xl text-sm text-muted">
          Optional, on top of school fees. Please choose no more than{" "}
          {CLUBS_MAX_PER_PUPIL} clubs per child — payment validates
          participation.
        </p>
      </div>

      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {CLUBS.map((club) => (
          <li
            key={club.id}
            className="flex items-center justify-between gap-3 rounded-lg bg-surface p-4 shadow-[var(--shadow-border)]"
          >
            <span className="text-sm font-medium text-ink-soft">
              {club.label}
            </span>
            <span className="font-mono text-sm font-semibold tabular-nums text-navy">
              {formatNaira(club.amount)}
            </span>
          </li>
        ))}
      </ul>

      <p className="max-w-xl text-sm text-muted">
        Pay club fees to{" "}
        {clubAccounts
          .map((a) => `${ACCOUNT_NAME} · ${a.bank} · ${a.number}`)
          .join(" or ")}
        .
      </p>
    </section>
  );
}
