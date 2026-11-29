import { COIN } from './lib/coin'

const FACTS = [
  {
    title: 'Bananas are berries',
    body: 'Botanically speaking, bananas count as berries. Strawberries, it turns out, do not.',
  },
  {
    title: 'Tiny bit radioactive',
    body: 'Bananas carry potassium-40, so they are very slightly radioactive. Totally harmless, very on brand.',
  },
  {
    title: 'Peel, hold, repeat',
    body: 'The peel is the packaging, the fruit is the reward. Hold the bunch and enjoy the ride.',
  },
]

export function App() {
  return (
    <div className="min-h-screen bg-[#FFE135] text-[#1a1400] flex flex-col">
      <main className="flex-1 mx-auto w-full max-w-5xl px-6 pt-16 pb-12 sm:pt-24">
        <p className="eyebrow !text-[#1a1400]/70">${COIN.symbol} · {COIN.name}</p>
        <h1 className="display mt-4 text-6xl sm:text-8xl font-extrabold leading-[0.92] tracking-[-0.05em]">
          Go bananas<br />for $NANA.
        </h1>
        <p className="mt-6 max-w-xl text-lg sm:text-xl font-medium text-[#1a1400]/80">
          {COIN.description || 'A banana-themed memecoin. Peel, hold, repeat.'}
        </p>

        <section className="mt-14 grid gap-5 sm:grid-cols-3">
          {FACTS.map((f, i) => (
            <article
              key={f.title}
              className="rounded-2xl bg-[#1a1400] text-[#FFE135] p-6 shadow-[0_18px_40px_-20px_rgba(26,20,0,0.6)] -rotate-1 odd:rotate-1"
            >
              <p className="num text-sm font-bold text-[#FFE135]/60">0{i + 1}</p>
              <h2 className="display mt-3 text-2xl font-extrabold leading-tight">{f.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#FFE135]/85">{f.body}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-[#1a1400]/15">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <p className="text-sm font-semibold text-[#1a1400]/70">
            ${COIN.symbol} · Peel, hold, repeat.
          </p>
          <a
            href="https://apefold.fun"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-[#1a1400]/80 hover:text-[#1a1400]"
          >
            <span>Built on</span>
            <img src="/apefold/wordmark.png" alt="apefold" className="h-5 w-auto" />
          </a>
        </div>
      </footer>
    </div>
  )
}
