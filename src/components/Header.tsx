import { Link } from "@tanstack/react-router"
import { PrideGradient } from "#/components/typography"
import ThemeToggle from "./ThemeToggle"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--line) bg-(--header-bg) px-4 backdrop-blur-lg">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:py-4">
        <Link
          aria-label="Pride With Friends home"
          className="mr-auto flex items-center gap-2.5 no-underline sm:mr-0"
          to="/"
        >
          <PrideMark />
          <span className="display-title text-base leading-none font-bold tracking-tight text-(--ink)">
            <PrideGradient>Pride With Friends</PrideGradient>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-1.5 sm:ml-0 sm:gap-2">
          <ThemeToggle />
        </div>

        <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-sm font-semibold sm:order-2 sm:w-auto sm:flex-nowrap sm:pb-0">
          <Link
            activeProps={{ className: "nav-link is-active" }}
            className="nav-link"
            to="/"
          >
            Home
          </Link>
          <Link
            activeProps={{ className: "nav-link is-active" }}
            className="nav-link"
            to="/about"
          >
            About
          </Link>
          <Link
            activeProps={{ className: "nav-link is-active" }}
            className="nav-link"
            to="/schedule"
          >
            Schedule
          </Link>
          <Link
            activeProps={{ className: "nav-link is-active" }}
            className="nav-link"
            to="/leaderboards"
          >
            Leaderboards
          </Link>
          <Link
            activeProps={{ className: "nav-link is-active" }}
            className="nav-link"
            params={{ _splat: "setup" }}
            to="/docs/$"
          >
            Setup
          </Link>
        </div>
      </nav>
    </header>
  )
}

function PrideMark() {
  return (
    <span
      aria-hidden="true"
      className="flex h-7 w-7 flex-col justify-center overflow-hidden rounded-lg ring-1 ring-(--line)"
    >
      <span className="flex h-full w-full flex-col">
        <span className="flex-1 bg-(--pride-red)" />
        <span className="flex-1 bg-(--pride-orange)" />
        <span className="flex-1 bg-(--pride-yellow)" />
        <span className="flex-1 bg-(--pride-green)" />
        <span className="flex-1 bg-(--pride-blue)" />
        <span className="flex-1 bg-(--pride-violet)" />
      </span>
    </span>
  )
}
