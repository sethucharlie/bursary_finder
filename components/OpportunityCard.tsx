import { Listing } from '@/types/database'
import { getMatchColour, isClosingSoon, formatDeadline, formatType } from '@/lib/utils'

interface OpportunityCardProps {
  listing: Listing
  matchScore?: number | null
  onApply?: (listing: Listing) => void
  onSave?: (listing: Listing) => void
}

const pillStyle: React.CSSProperties = {
  fontSize: '11px',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  background: 'var(--vk-surface-alt)',
  color: 'var(--vk-text-tertiary)',
  borderRadius: '2px',
  padding: '3px 7px',
  whiteSpace: 'nowrap',
}

export function OpportunityCard({ listing, matchScore, onApply, onSave }: OpportunityCardProps) {
  const matchDisplay = matchScore !== null && matchScore !== undefined ? `${matchScore}%` : '—'
  const matchColor = getMatchColour(matchScore ?? null)
  const closingSoon = isClosingSoon(listing.closing_date)
  const deadlineText = formatDeadline(listing.closing_date)
  const applyClass = matchScore && matchScore > 85 ? 'vk-btn vk-btn-primary' : 'vk-btn'

  return (
    <>
      {/* ── Desktop row layout ──────────────────────────────── */}
      <div
        className="hidden md:flex"
        style={{
          width: '100%',
          alignItems: 'flex-start',
          padding: '14px 24px',
          borderBottom: '1px solid var(--vk-border)',
          background: 'transparent',
          gap: '16px',
          transition: 'background 0.15s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--vk-surface-alt)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
      >
        {/* Left column */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="vk-card-title" style={{ fontSize: 16 }}>{listing.title}</p>
          <p className="vk-meta" style={{ marginTop: '2px', fontSize: 14 }}>
            {listing.organisation}{listing.location ? ` · ${listing.location}` : ''}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px', alignItems: 'center' }}>
            <span style={pillStyle}>{formatType(listing.type)}</span>
            {listing.field_of_study && <span style={pillStyle}>{listing.field_of_study}</span>}
            {deadlineText && (
              <span style={{
                fontSize: '12px',
                color: closingSoon ? 'var(--vk-red)' : 'var(--vk-text-tertiary)',
              }}>
                {deadlineText}
              </span>
            )}
          </div>
        </div>

        {/* Right column */}
        <div style={{ flexShrink: 0, marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
          <span className="vk-match" style={{ color: matchColor, fontSize: 15 }}>{matchDisplay}</span>
          <div style={{ display: 'flex', flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <button className="vk-btn" style={{ fontSize: 11 }} onClick={() => onSave?.(listing)}>Save</button>
            <button className={applyClass} style={{ fontSize: 11 }} onClick={() => onApply?.(listing)}>Apply</button>
          </div>
        </div>
      </div>

      {/* ── Mobile card layout ──────────────────────────────── */}
      <div
        className="flex md:hidden"
        style={{
          background: 'var(--vk-surface)',
          border: '1px solid var(--vk-border)',
          borderRadius: '8px',
          padding: '14px 16px',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* Row 1 — title + match score */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <p className="vk-card-title" style={{ flex: 1, marginRight: '8px', fontSize: 16 }}>{listing.title}</p>
          <span className="vk-match" style={{ color: matchColor, flexShrink: 0, fontSize: 15 }}>{matchDisplay}</span>
        </div>

        {/* Row 2 — org + location */}
        <p className="vk-meta" style={{ fontSize: 14 }}>
          {listing.organisation}{listing.location ? ` · ${listing.location}` : ''}
        </p>

        {/* Row 3 — pills + deadline */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          <span style={pillStyle}>{formatType(listing.type)}</span>
          {listing.field_of_study && <span style={pillStyle}>{listing.field_of_study}</span>}
          {deadlineText && (
            <span style={{
              fontSize: '12px',
              color: closingSoon ? 'var(--vk-red)' : 'var(--vk-text-tertiary)',
            }}>
              {deadlineText}
            </span>
          )}
        </div>

        {/* Row 4 — action buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="vk-btn" style={{ fontSize: 11 }} onClick={() => onSave?.(listing)}>Save</button>
            <button className={applyClass} style={{ fontSize: 11 }} onClick={() => onApply?.(listing)}>Apply</button>
          </div>
        </div>
      </div>
    </>
  )
}
