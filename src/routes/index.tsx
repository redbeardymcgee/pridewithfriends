import { createFileRoute, Link } from "@tanstack/react-router"
import { PrideGradient } from "#/components/typography"

export const Route = createFileRoute("/")({ component: App })

const cards = [
  {
    desc: "Meet the amazing gamers participating in Pride With Friends.",
    link: <Link to="/streamers">Streamers</Link>,
  },
  {
    desc: "Find your favorite events during Pride With Friends.",
    link: <Link to="/schedule">Schedule</Link>,
  },
  {
    desc: "Donate to Mermaids!",
    link: <a href="https://tilt.fyi/QQVX9qSLnw">Support</a>,
  },
]

function App() {
  return (
    <main className="page-wrap px-4 pt-14 pb-8">
      <section className="island-shell rise-in relative overflow-hidden rounded-4xl px-6 py-10 sm:px-10 sm:py-14">
        <div className="pride-gradient-bg pointer-events-none absolute inset-x-0 top-0 h-1" />
        <div className="pointer-events-none absolute -top-24 -left-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,var(--hero-a),transparent_66%)]" />
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,var(--hero-b),transparent_66%)]" />
        <p className="island-kicker mb-3">
          Slay the Spire with friends and pros
        </p>
        <h1 className="display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-(--ink) sm:text-6xl">
          <PrideGradient>Pride With Friends</PrideGradient>
        </h1>
        <p className="mb-8 max-w-2xl text-base text-(--ink-soft) sm:text-lg">
          A fun way to support our friends and neighbors in the queer community,
          judgment-free and inclusive.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            className="rounded-full border border-[color-mix(in_oklab,var(--pride-violet)_30%,transparent)] bg-[color-mix(in_oklab,var(--pride-violet)_14%,transparent)] px-5 py-2.5 text-sm font-semibold text-(--plum-deep) no-underline transition hover:-translate-y-0.5 hover:bg-[color-mix(in_oklab,var(--pride-violet)_var(--tint-hover),transparent)]"
            to="/about"
          >
            About This Event
          </Link>
          <Link
            className="rounded-full border border-(--line-strong) bg-(--chip-bg) px-5 py-2.5 text-sm font-semibold text-(--ink) no-underline transition hover:-translate-y-0.5 hover:border-(--pride-violet)"
            params={{ _splat: "setup" }}
            to="/docs/$"
          >
            Streamer Setup
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ desc, link }, index) => (
          <article
            className="island-shell feature-card rise-in rounded-2xl p-5"
            key={desc}
            style={{ animationDelay: `${index * 90 + 80}ms` }}
          >
            <h2 className="mb-2 text-base font-semibold text-(--ink)">
              {link}
            </h2>
            <p className="m-0 text-sm text-(--ink-soft)">{desc}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
