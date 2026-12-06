import { useCallback, useEffect, useState } from 'react'

// Document fullscreen for the manga and book readers. The whole page
// goes fullscreen, never one element, so the reader's own bars, panels and
// dialogs stay visible. App.tsx leaves fullscreen when the route leaves the
// readers/player, so it never outlives the page that asked for it.
export function useFullscreen(): { fullscreen: boolean; toggleFullscreen: () => void } {
  const [fullscreen, setFullscreen] = useState(() => !!document.fullscreenElement)
  useEffect(() => {
    const sync = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])
  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined)
    else void document.documentElement.requestFullscreen().catch(() => undefined)
  }, [])
  return { fullscreen, toggleFullscreen }
}
