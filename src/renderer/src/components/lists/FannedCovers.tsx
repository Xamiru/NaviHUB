import CoverImage from '../CoverImage'

// Up to five covers fanned left to right, the first on top — a list's face is
// its opening entries. An empty list shows one dashed slot. Shared by the
// lists index cards ('card') and the list page header ('hero').
const SIZES = {
  card: { box: 'h-[170px]', cover: 'h-[170px] w-[114px]', step: 46 },
  hero: { box: 'h-[150px]', cover: 'h-[150px] w-[100px]', step: 34 }
} as const

export default function FannedCovers({
  images,
  size = 'card'
}: {
  images: (string | null)[]
  size?: keyof typeof SIZES
}) {
  const s = SIZES[size]
  const shown = images.slice(0, 5)
  if (shown.length === 0) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border border-dashed border-base-600 text-xs text-gray-500 ${s.cover}`}
      >
        Empty
      </div>
    )
  }
  return (
    <div className={`relative ${s.box}`}>
      {shown.map((path, i) => (
        <div key={i} className="absolute top-0" style={{ left: i * s.step, zIndex: shown.length - i }}>
          <CoverImage
            path={path}
            alt=""
            thumbWidth={240}
            rounded="rounded-lg"
            className={`${s.cover} shadow-xl ring-1 ring-black/40`}
          />
        </div>
      ))}
    </div>
  )
}

// The fan's rendered width, so a header can reserve its space.
export function fannedWidth(count: number, size: keyof typeof SIZES = 'card'): number {
  const n = Math.min(5, Math.max(1, count))
  return (size === 'card' ? 114 : 100) + SIZES[size].step * (n - 1)
}
