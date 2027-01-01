import { createFileRoute, Link } from "@tanstack/react-router"
import {
  ContactHandle,
  ExampleText,
  PrideGradient,
  ProseText,
  TutorialText,
  WarningText,
} from "#/components/typography"

export const Route = createFileRoute("/typography")({
  component: TypographyPreview,
})

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="island-shell rounded-2xl p-6 sm:p-8">
      <p className="island-kicker mb-4">{title}</p>
      {children}
    </section>
  )
}

function Row({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-2 border-b border-(--line) py-4 last:border-b-0 sm:grid-cols-[12rem_1fr]">
      <span className="text-xs font-semibold tracking-wide text-(--ink-mute) uppercase">
        {label}
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function TypographyPreview() {
  return (
    <main className="page-wrap px-4 py-12">
      <header className="mb-8">
        <p className="island-kicker mb-2">Style reference</p>
        <h1 className="display-title text-4xl font-bold tracking-tight text-(--ink) sm:text-5xl">
          <PrideGradient>Typography</PrideGradient>
        </h1>
        <p className="mt-3 max-w-2xl text-base text-(--ink-soft)">
          A live sample of headings, text colors, inline components, links, and
          prose-ui MDX styles across both themes.
        </p>
      </header>

      <div className="space-y-6">
        <Section title="Display & headings">
          <div className="space-y-4">
            <p className="display-title text-5xl font-bold tracking-tight text-(--ink)">
              Fraunces Display 48
            </p>
            <p className="display-title text-3xl font-bold tracking-tight text-(--ink)">
              Fraunces Display 30
            </p>
            <h2 className="text-3xl font-bold text-(--ink)">Heading 2</h2>
            <h3 className="text-2xl font-bold text-(--ink)">Heading 3</h3>
            <h4 className="text-xl font-semibold text-(--ink)">Heading 4</h4>
            <p className="text-lg font-medium text-(--ink)">Large lead text</p>
            <p className="text-base text-(--ink)">Body text at 16px</p>
            <p className="text-sm text-(--ink)">Small text at 14px</p>
            <p className="text-xs text-(--ink)">Extra small text at 12px</p>
          </div>
        </Section>

        <Section title="Text color tokens">
          <div className="space-y-3">
            <Row label="--ink">
              <p className="text-base text-(--ink)">
                Primary text for headings, labels, and emphasis.
              </p>
            </Row>
            <Row label="--ink-soft">
              <p className="text-base text-(--ink-soft)">
                Secondary text for body copy and descriptions.
              </p>
            </Row>
            <Row label="--ink-mute">
              <p className="text-base text-(--ink-mute)">
                Muted text for captions, metadata, and hints.
              </p>
            </Row>
            <Row label="--plum">
              <p className="text-base text-(--plum)">
                Accent color for kickers and links.
              </p>
            </Row>
            <Row label="--plum-deep">
              <p className="text-base text-(--plum-deep)">
                Link color for body prose.
              </p>
            </Row>
          </div>
        </Section>

        <Section title="Pride accents">
          <div className="space-y-4">
            <p className="display-title text-4xl font-bold">
              <PrideGradient>Pride With Friends</PrideGradient>
            </p>
            <p className="text-base text-(--ink-soft)">
              A celebration of <PrideGradient>Pride</PrideGradient> with all our
              friends, and <PrideGradient>Pride</PrideGradient> is our riot.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-semibold">
              <span className="text-(--pride-red)">--pride-red</span>
              <span className="text-(--pride-orange)">--pride-orange</span>
              <span className="text-(--pride-yellow)">--pride-yellow</span>
              <span className="text-(--pride-green)">--pride-green</span>
              <span className="text-(--pride-blue)">--pride-blue</span>
              <span className="text-(--pride-violet)">--pride-violet</span>
            </div>
          </div>
        </Section>

        <Section title="Inline components">
          <div className="space-y-4 text-base text-(--ink-soft)">
            <Row label="TutorialText">
              <p>
                Click <TutorialText>Save &amp; publish</TutorialText> to launch
                your campaign.
              </p>
            </Row>
            <Row label="ExampleText">
              <p>
                Commands look like <ExampleText>!donate</ExampleText> or{" "}
                <ExampleText>!mermaids</ExampleText>.
              </p>
            </Row>
            <Row label="WarningText">
              <p>
                <WarningText>Do not</WarningText> spend your gold before the run
                ends.
              </p>
            </Row>
            <Row label="ContactHandle">
              <p>
                Message <ContactHandle>asukii</ContactHandle>,{" "}
                <ContactHandle>kaosmark2</ContactHandle>, or{" "}
                <ContactHandle>redbeardymcgee</ContactHandle> on Discord.
              </p>
            </Row>
            <Row label="ProseText">
              <ProseText>
                A paragraph using the ProseText component with relaxed leading
                and secondary ink.
              </ProseText>
            </Row>
          </div>
        </Section>

        <Section title="Links & buttons">
          <div className="space-y-4 text-base">
            <Row label="Inline link">
              <Link to="/about">About This Event</Link>
            </Row>
            <Row label="Tinted button">
              <Link
                className="rounded-full border border-[color-mix(in_oklab,var(--pride-violet)_30%,transparent)] bg-[color-mix(in_oklab,var(--pride-violet)_14%,transparent)] px-5 py-2.5 text-sm font-semibold text-(--plum-deep) no-underline transition hover:-translate-y-0.5 hover:bg-[color-mix(in_oklab,var(--pride-violet)_var(--tint-hover),transparent)]"
                to="/about"
              >
                About This Event
              </Link>
            </Row>
            <Row label="Outline button">
              <Link
                className="rounded-full border border-(--line-strong) bg-(--chip-bg) px-5 py-2.5 text-sm font-semibold text-(--ink) no-underline transition hover:-translate-y-0.5 hover:border-(--pride-violet)"
                params={{ _splat: "setup" }}
                to="/docs/$"
              >
                Streamer Setup
              </Link>
            </Row>
            <Row label="Nav link">
              <Link
                activeProps={{ className: "nav-link is-active" }}
                className="nav-link"
                to="/"
              >
                Home
              </Link>
            </Row>
          </div>
        </Section>

        <Section title="prose-ui MDX styles">
          <article className="prose-ui">
            <h1>Prose UI heading 1</h1>
            <h2>Prose UI heading 2</h2>
            <h3>Prose UI heading 3</h3>
            <p>
              This paragraph is rendered inside <code>.prose-ui</code> with{" "}
              <PrideGradient>PrideGradient</PrideGradient>, a{" "}
              <a href="#inline">sample link</a>, <strong>bold text</strong>, and{" "}
              <em>italic text</em> to show how MDX content will look.
            </p>
            <blockquote>
              Pride is our riot. We remind everyone that no matter how lost they
              feel we will be loud for them.
            </blockquote>
            <pre>
              <code>{`const event = "Pride With Friends"\nconsole.log(event)`}</code>
            </pre>
          </article>
        </Section>
      </div>
    </main>
  )
}
