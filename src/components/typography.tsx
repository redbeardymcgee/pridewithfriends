import { cn } from "#/lib/utils"

interface TextProps {
  children: React.ReactNode
  className?: string
}

export function TutorialText({ children, className }: TextProps) {
  return (
    <strong className={cn("rounded px-1 text-(--pride-blue)", className)}>
      {children}
    </strong>
  )
}

export function ExampleText({ children, className }: TextProps) {
  return (
    <em className={cn("rounded px-1 text-(--pride-orange)", className)}>
      {children}
    </em>
  )
}

export function WarningText({ children, className }: TextProps) {
  return (
    <strong className={cn("rounded px-1 text-(--destructive)", className)}>
      {children}
    </strong>
  )
}

export function PrideGradient({ children, className }: TextProps) {
  return (
    <span className={cn("pride-gradient-text", className)}>{children}</span>
  )
}

export function ContactHandle({ children, className }: TextProps) {
  return (
    <span
      className={cn(
        "rounded-full bg-primary/12 px-2 py-1 text-xs font-semibold text-primary ring-1 ring-primary/20",
        className,
      )}
    >
      {children}
    </span>
  )
}

export function ProseText({ children, className }: TextProps) {
  return (
    <p
      className={cn(
        "m-0 max-w-3xl text-base leading-relaxed text-(--ink-soft)",
        className,
      )}
    >
      {children}
    </p>
  )
}
