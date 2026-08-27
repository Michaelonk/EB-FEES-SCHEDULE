import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { ACCOUNT_NAME, ACCOUNTS, type BankAccount } from "@/lib/fees";
import { cn } from "@/lib/utils";

export function PaymentAccounts() {
  return (
    <section className="space-y-5 print-break">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Payment
        </p>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          School accounts
        </h2>
        <p className="mt-1 max-w-xl text-sm text-muted">
          Pay school fees to any of the three banks below. PTA levy must go to
          the FCMB account only.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {ACCOUNTS.map((account, i) => (
          <AccountCard key={account.id} account={account} index={i + 1} />
        ))}
      </div>
    </section>
  );
}

function AccountCard({
  account,
  index,
}: {
  account: BankAccount;
  index: number;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const text = `${ACCOUNT_NAME}\n${account.bank}\n${account.number}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const isPta = account.purpose === "pta";

  return (
    <article
      className={cn(
        "rounded-lg p-5 shadow-[var(--shadow-border)]",
        isPta ? "bg-navy text-navy-fg" : "bg-surface text-ink",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.16em]",
              isPta ? "text-navy-fg/70" : "text-muted",
            )}
          >
            {index}. {isPta ? "PTA levy" : "Pay to"}
          </p>
          <p className="mt-2 font-display text-lg font-semibold tracking-tight">
            {ACCOUNT_NAME}
          </p>
          <p className={cn("text-sm", isPta ? "text-navy-fg/80" : "text-ink-soft")}>
            {account.bank}
          </p>
        </div>
        <button
          type="button"
          onClick={copy}
          className={cn(
            "no-print inline-flex size-11 items-center justify-center rounded-sm transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.96]",
            isPta
              ? "bg-navy-deep text-navy-fg hover:bg-navy-deep/80"
              : "bg-bg-warm text-navy hover:bg-line",
          )}
          aria-label={`Copy ${account.bank} account`}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      </div>
      <p className="mt-4 font-mono text-xl font-medium tabular-nums tracking-wide">
        {account.number}
      </p>
    </article>
  );
}
