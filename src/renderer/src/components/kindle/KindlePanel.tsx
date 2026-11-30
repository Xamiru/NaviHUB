import { useId, type ReactNode } from 'react'

// A titled section of the Kindle page in the app's section-heading style
// (the same look as `Section`), named for screen readers by its heading.
export default function KindlePanel({
  title,
  aside,
  className = '',
  children
}: {
  title: string
  aside?: ReactNode
  className?: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section aria-labelledby={id} className={className}>
      <div className="section-heading mb-3 flex items-center gap-3">
        <h2
          id={id}
          className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-ink-secondary"
        >
          {title}
        </h2>
        <span className="h-px flex-1 bg-line-subtle" aria-hidden="true" />
        {aside && <span className="shrink-0 text-xs text-ink-muted">{aside}</span>}
      </div>
      {children}
    </section>
  )
}
