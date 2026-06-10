export function getMatchColour(score: number | null): string {
  if (score === null) return 'var(--vk-text-tertiary)'
  if (score > 85) return 'var(--vk-green)'
  if (score >= 70) return 'var(--vk-text-secondary)'
  return 'var(--vk-text-tertiary)'
}

export function isClosingSoon(dateStr: string | null): boolean {
  if (!dateStr) return false
  const closing = new Date(dateStr)
  const now = new Date()
  const diff = (closing.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  return diff <= 7 && diff >= 0
}

export function formatDeadline(dateStr: string | null): string {
  if (!dateStr) return ''
  const closing = new Date(dateStr)
  const now = new Date()
  const diff = Math.ceil(
    (closing.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  )
  if (diff <= 0) return 'Closing today'
  if (diff === 1) return '1 day left'
  return `${diff} days left`
}

export function formatType(type: string): string {
  return type.charAt(0).toUpperCase() + type.slice(1)
}
