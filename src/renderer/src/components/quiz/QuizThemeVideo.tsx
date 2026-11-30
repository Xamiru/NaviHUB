import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePlayerControls } from '../../lib/player'
import { mediaUrl } from '@shared/mediaUrl'

// How far the picture may drift from the song before it is put back in step.
const DRIFT_SECONDS = 0.3

// A saved theme video shown beside the song a quiz is playing. It never makes
// a sound or streams: the quiz's own audio is the sound (so clip cutoffs,
// timers and the masked OS metadata keep working), and this picture follows
// that track's position, playing and pausing with it. While another track
// plays it holds its frame. A file that will not play gives way to `fallback`.
export function syncedVideoTime(audioTime: number, videoDuration: number): number {
  return Number.isFinite(videoDuration) && videoDuration > 0
    ? Math.min(Math.max(0, audioTime), videoDuration)
    : Math.max(0, audioTime)
}

export default function QuizThemeVideo({
  path,
  trackId,
  label,
  className = '',
  fallback = null
}: {
  path: string
  trackId: string
  label: string
  className?: string
  // Shown instead when the file will not play (a cover, say).
  fallback?: ReactNode
}): JSX.Element | null {
  const { track, isPlaying, getCurrentTime } = usePlayerControls()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  const active = track?.id === trackId
  const playing = active && isPlaying

  useEffect(() => setFailed(false), [path])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const align = (): void => {
      if (!active) return
      const target = syncedVideoTime(getCurrentTime(), el.duration)
      if (Math.abs(el.currentTime - target) > DRIFT_SECONDS) el.currentTime = target
    }
    align()
    if (!playing) {
      el.pause()
      return
    }
    void el.play().catch(() => undefined)
    // Buffering, a seek in the quiz or a different cut of the video drift the
    // two apart; a light check keeps them together.
    const timer = window.setInterval(align, 500)
    return () => window.clearInterval(timer)
  }, [active, playing, getCurrentTime, path])

  if (failed) return <>{fallback}</>
  return (
    <div className={`theme-dark overflow-hidden rounded-lg bg-black ${className}`}>
      <video
        ref={videoRef}
        src={mediaUrl(path) ?? undefined}
        className="aspect-video w-full object-contain"
        aria-label={label}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => {
          if (active) e.currentTarget.currentTime = syncedVideoTime(getCurrentTime(), e.currentTarget.duration)
        }}
        onError={() => setFailed(true)}
      />
    </div>
  )
}
