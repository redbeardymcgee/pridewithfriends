import { Link } from "@tanstack/react-router"
import { PrideGradient } from "#/components/typography"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-(--line) px-4 pt-10 pb-14 text-(--ink-soft)">
      <div className="page-wrap flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="m-0 text-sm">
          &copy; {year} <PrideGradient>Pride With Friends</PrideGradient>. All
          rights reserved.
        </div>
        <p>
          <Link to="/organizers">Organizers</Link>
        </p>
        <p className="island-kicker m-0">Built with love, in rainbow</p>
      </div>
    </footer>
  )
}
