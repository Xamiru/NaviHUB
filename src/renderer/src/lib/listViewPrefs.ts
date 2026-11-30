// How a curated list is shown — one choice shared by every list, remembered
// across sessions (the listSortPrefs localStorage idiom). Until the user picks,
// ranked lists open in the editorial Detailed view and unranked ones in Grid.

export type ListView = 'detailed' | 'grid' | 'compact'

export const LIST_VIEWS: { value: ListView; label: string }[] = [
  { value: 'detailed', label: 'Detailed' },
  { value: 'grid', label: 'Grid' },
  { value: 'compact', label: 'Compact' }
]

const KEY = 'lists.view'

function isView(v: unknown): v is ListView {
  return v === 'detailed' || v === 'grid' || v === 'compact'
}

export function loadListView(ranked: boolean): ListView {
  try {
    const saved = localStorage.getItem(KEY)
    if (isView(saved)) return saved
  } catch {
    // storage unavailable — fall through to the default
  }
  return ranked ? 'detailed' : 'grid'
}

export function saveListView(view: ListView): void {
  try {
    localStorage.setItem(KEY, view)
  } catch {
    // a lost preference only costs the default next time
  }
}
