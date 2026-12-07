import '../App.css';

interface Highlight {
  label?: string;
  text: string;
}

interface Role {
  company: string;
  title: string;
  period: string;
  summary: string;
  highlights: Highlight[];
  stack: string[];
}

const roles: Role[] = [
  {
    company: 'Interstate',
    title: 'Full Stack Engineer',
    period: 'Aug 2026 – Present',
    summary:
      "Built the real-time token-data platform behind Interstate's multi-chain crypto trading terminal: on-chain indexers, Go APIs and WebSockets, and the Next.js trading UI.",
    highlights: [
      {
        text: 'Merged about 340 pull requests across 7 production services, covering Solana and five EVM chains (BNB Chain, Base, Ethereum, Robinhood Chain, Avalanche).',
      },
      {
        label: 'Token analytics',
        text: 'liquidity from the deepest pool across Uniswap V2/V3/V4 and Solana AMMs; full holder counts beyond the RPC scan limits; who funded each holder and dev wallet; LP burned/locked detection; volume with wash trading filtered out.',
      },
      {
        label: 'Price charts',
        text: 'reworked how Solana candles are priced for routed trades, aggregator trades and bonding curves, with filtering for price spikes and a repair tool that fixes stored candles in TimescaleDB.',
      },
      {
        label: 'Real-time',
        text: 'live "viewing now" counts on token pages, WebSocket hub hardening, and a faster first frame for token pages.',
      },
      {
        label: 'Search',
        text: 'ranked results by live trading volume, flagged copycat and spam tokens, and put exact name/ticker matches first.',
      },
      {
        label: 'Wallets & portfolio',
        text: 'PnL, win rate, positions, funding source and streaks; KOL and X (Twitter) trackers; a batch wallet-stats API on ClickHouse.',
      },
      {
        label: 'Reliability',
        text: 'during a data-provider outage, moved the RPC workloads to backup providers with the option to switch back; built repeatable accuracy checks against a market-leading competitor to measure and improve data quality.',
      },
    ],
    stack: [
      'Go',
      'TypeScript',
      'React / Next.js',
      'PostgreSQL',
      'TimescaleDB',
      'ClickHouse',
      'Redis',
      'WebSockets',
      'Solana',
      'EVM',
    ],
  },
];

const Experience = () => {
  return (
    <div>
      <div className="mb-8 text-center sm:mb-10">
        <p className="eyebrow text-aero-600 dark:text-aero-400 text-[11px] font-semibold sm:text-xs">
          Experience
        </p>
        <h2 className="headline mt-3 text-[clamp(1.6rem,5.5vw,2.25rem)] font-semibold">
          Where I've worked
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {roles.map((role) => (
          <article
            key={role.company}
            className="glass aero-sheen shadow-glass dark:shadow-glass-dark rounded-3xl px-6 py-7 sm:px-10 sm:py-9"
          >
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="flex flex-col gap-1.5">
                <span className="text-aero-600 dark:text-aero-400 text-[11px] font-semibold uppercase tracking-wider">
                  {role.title}
                </span>
                <h3 className="headline text-lg font-semibold sm:text-xl">
                  {role.company}
                </h3>
              </div>
              <span className="text-secondary text-sm font-medium">
                {role.period}
              </span>
            </div>

            <p className="text-secondary mt-4 leading-relaxed">{role.summary}</p>

            <ul className="text-secondary mt-4 flex list-disc flex-col gap-2 pl-5 leading-relaxed">
              {role.highlights.map((h, i) => (
                <li key={i}>
                  {h.label && (
                    <span className="font-semibold">{h.label}: </span>
                  )}
                  {h.text}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {role.stack.map((s) => (
                <span
                  key={s}
                  className="glass-strong rounded-full px-3 py-1 text-xs font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Experience;
