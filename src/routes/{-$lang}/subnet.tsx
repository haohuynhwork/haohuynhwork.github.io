import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { langPrefix, ui, useI18n } from "@/lib/i18n";
import { pageTitle, seo } from "@/lib/seo";

export const Route = createFileRoute("/{-$lang}/subnet")({
  head: ({ params }) => {
    const lang = params.lang === "vi" ? "vi" : "en";
    return seo({
      title: pageTitle(ui[lang].subnet.title, lang),
      description: ui[lang].subnet.intro,
      path: "/subnet",
      lang,
    });
  },
  component: SubnetPage,
});

// Shapes returned by the Rust/WebAssembly module (crates/wasm in the subnet repo).
type Info = {
  cidr: string;
  network: string;
  broadcast: string;
  netmask: string;
  wildcard: string;
  first_host: string;
  last_host: string;
  total: number;
  usable: number;
};
type Plan = {
  prefix: number;
  new_prefix: number;
  borrowed: number;
  host_bits: number;
  subnets: number;
  block_size: number;
  octet: number;
  hop: number;
  new_netmask: string;
};
type Split = { base: Info; plan: Plan; subnets: Info[] };
type Allocation = { name: string; requested: number; subnet: Info };
type Wasm = typeof import("@/wasm/subnet/subnet.js");

type Mode = "count" | "hosts" | "vlsm" | "summarize";
const MODES: Mode[] = ["count", "hosts", "vlsm", "summarize"];

type Result =
  | { kind: "split"; data: Split }
  | { kind: "vlsm"; data: Allocation[]; base: Info }
  | { kind: "summarize"; data: string[] }
  | { kind: "error"; message: string };

const EXAMPLES: { mode: Mode; address: string; mask: string; qty: string }[] = [
  { mode: "vlsm", address: "192.168.1.0", mask: "24", qty: "20 40 10 5" },
  {
    mode: "vlsm",
    address: "131.18.128.0",
    mask: "22",
    qty: "50 400 8 30 200 2",
  },
  {
    mode: "vlsm",
    address: "172.250.0.0",
    mask: "255.255.240.0",
    qty: "250 100 600 20 2 15",
  },
  {
    mode: "vlsm",
    address: "172.16.0.0",
    mask: "16",
    qty: "3000 6000 2000 1000 500 100",
  },
  { mode: "count", address: "10.0.0.0", mask: "24", qty: "4" },
  { mode: "hosts", address: "172.16.32.0", mask: "20", qty: "500" },
  {
    mode: "summarize",
    address: "",
    mask: "",
    qty: "10.0.0.0/24 10.0.1.0/24 10.0.2.0/23",
  },
];

let wasmPromise: Promise<Wasm> | undefined;
const loadWasm = () =>
  (wasmPromise ??= import("@/wasm/subnet/subnet.js").then(async (m) => {
    await m.default();
    return m;
  }));

function run(
  w: Wasm,
  mode: Mode,
  address: string,
  mask: string,
  qty: string,
): Result | null {
  const words = qty
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean);
  if (!words.length || (mode !== "summarize" && !address.trim())) return null;
  const cidr = `${address.trim()}/${mask.trim().replace(/^\//, "") || "32"}`;
  try {
    switch (mode) {
      case "count":
        return {
          kind: "split",
          data: w.splitCount(cidr, toInt(words[0])) as Split,
        };
      case "hosts":
        return {
          kind: "split",
          data: w.splitHosts(cidr, toInt(words[0])) as Split,
        };
      case "vlsm": {
        const hosts = Uint32Array.from(words.map(toInt));
        const names = words.map((_, i) => String(i + 1));
        return {
          kind: "vlsm",
          data: w.vlsm(cidr, names, hosts) as Allocation[],
          base: w.calc(cidr) as Info,
        };
      }
      case "summarize":
        return { kind: "summarize", data: w.summarize(words) as string[] };
    }
  } catch (e) {
    return {
      kind: "error",
      message: e instanceof Error ? e.message : String(e),
    };
  }
}

function toInt(s: string) {
  const n = Number(s);
  if (!Number.isInteger(n) || n < 0 || n > 0xffffffff)
    throw new Error(`not a number: ${s}`);
  return n;
}

const input =
  "h-10 w-full rounded-md border border-input bg-background/60 px-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

function SubnetPage() {
  const { t, lang } = useI18n();
  const s = t.subnet;
  const [wasm, setWasm] = useState<Wasm | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("vlsm");
  const [address, setAddress] = useState(EXAMPLES[0].address);
  const [mask, setMask] = useState(EXAMPLES[0].mask);
  const [qty, setQty] = useState(EXAMPLES[0].qty);

  useEffect(() => {
    loadWasm().then(setWasm, (e) => setLoadError(String(e)));
  }, []);

  // Recalculate as you type; it's cheap.
  const result = useMemo(
    () => (wasm ? run(wasm, mode, address, mask, qty) : null),
    [wasm, mode, address, mask, qty],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="mb-2 font-serif text-4xl sm:text-6xl">{s.title}</h1>
      <p className="mb-10 max-w-2xl text-muted-foreground">{s.intro}</p>

      <div className="glass rounded-lg p-4 sm:p-6">
        <div
          role="tablist"
          className="mb-5 inline-flex flex-wrap gap-1 rounded-md bg-muted/60 p-1"
        >
          {MODES.map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${mode === m ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {s.modes[m]}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_2fr]">
          {mode !== "summarize" && (
            <>
              <Field label={s.address}>
                <input
                  className={input}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="192.168.1.0"
                  spellCheck={false}
                />
              </Field>
              <Field label={s.mask}>
                <input
                  className={input}
                  value={mask}
                  onChange={(e) => setMask(e.target.value)}
                  placeholder={s.maskHint}
                  spellCheck={false}
                />
              </Field>
            </>
          )}
          <Field
            label={s.qty[mode]}
            className={mode === "summarize" ? "sm:col-span-3" : undefined}
          >
            <input
              className={input}
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              spellCheck={false}
              inputMode={
                mode === "count" || mode === "hosts" ? "numeric" : "text"
              }
            />
          </Field>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {s.examples}
          </span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.qty + ex.address}
              onClick={() => {
                setMode(ex.mode);
                setAddress(ex.address);
                setMask(ex.mask);
                setQty(ex.qty);
              }}
              className="rounded border border-border bg-background/50 px-2 py-1 font-mono text-xs hover:border-secondary hover:text-secondary"
            >
              {ex.mode === "summarize"
                ? s.modes.summarize
                : `${ex.address}/${ex.mask} · ${ex.qty}`}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8" aria-live="polite">
        {loadError ? (
          <p className="text-destructive">{loadError}</p>
        ) : !wasm ? (
          <p className="text-muted-foreground">{s.loading}</p>
        ) : (
          result && <Results result={result} />
        )}
      </div>

      <Button variant="outline" className="mt-12" asChild>
        <a href={`${langPrefix(lang)}/projects/subnet`}>
          {s.source} <ArrowUpRight />
        </a>
      </Button>
    </div>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`grid gap-1.5 text-sm ${className ?? ""}`}>
      <span className="text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Results({ result }: { result: Result }) {
  const { t } = useI18n();
  const s = t.subnet;
  switch (result.kind) {
    case "error":
      return (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 font-medium text-destructive">
          {result.message}
        </p>
      );
    case "summarize":
      return (
        <div className="glass rounded-lg p-4 sm:p-6">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {s.merged}
          </h2>
          <ul className="grid gap-1 font-mono">
            {result.data.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      );
    case "split": {
      const { base, plan, subnets } = result.data;
      return (
        <>
          <Working
            base={base}
            items={[
              [s.p, plan.prefix],
              [s.m, plan.borrowed],
              [s.n, plan.host_bits],
              [s.subnets, `2^${plan.borrowed} = ${plan.subnets}`],
              [s.block, plan.block_size],
              [s.hop, `${plan.hop} (${s.octet} ${plan.octet})`],
              [s.netmask, `${plan.new_netmask} /${plan.new_prefix}`],
            ]}
          />
          <SubnetGrid
            rows={subnets.map((info, i) => ({
              label: `${s.name} ${i + 1}`,
              info,
            }))}
          />
        </>
      );
    }
    case "vlsm":
      return (
        <>
          <Working
            base={result.base}
            items={[
              [s.usable, result.base.usable],
              [s.subnets, result.data.length],
            ]}
          />
          <SubnetGrid
            rows={result.data.map((a) => ({
              label: `${s.name} ${a.name}`,
              need: a.requested,
              info: a.subnet,
            }))}
          />
        </>
      );
  }
}

function Working({
  base,
  items,
}: {
  base: Info;
  items: [string, string | number][];
}) {
  const { t } = useI18n();
  return (
    <div className="glass mb-6 rounded-lg p-4 sm:p-6">
      <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {t.subnet.working}
      </h2>
      <p className="mb-4 font-mono text-lg">
        {base.cidr}{" "}
        <span className="text-muted-foreground">· {base.netmask}</span>
      </p>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
        {items.map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs text-muted-foreground">{k}</dt>
            <dd className="font-mono tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function SubnetGrid({
  rows,
}: {
  rows: { label: string; need?: number; info: Info }[];
}) {
  const { t } = useI18n();
  const s = t.subnet;
  const LIMIT = 256; // a /8 split into /30s would be millions of cards
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rows.slice(0, LIMIT).map(({ label, need, info }) => (
        <div key={info.cidr + label} className="glass rounded-lg p-4">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <span className="font-medium">{label}</span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {need !== undefined && (
                <>
                  {s.need} {need} ·{" "}
                </>
              )}
              {s.usable} {info.usable}
            </span>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            {(
              [
                [s.net, info.cidr],
                [s.first, info.first_host],
                [s.last, info.last_host],
                [s.broadcast, info.broadcast],
                [s.netmask, info.netmask],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-mono tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      {rows.length > LIMIT && (
        <p className="text-sm text-muted-foreground sm:col-span-full">
          +{rows.length - LIMIT}…
        </p>
      )}
    </div>
  );
}
