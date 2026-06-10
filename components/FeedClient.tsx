'use client'
import { useState } from 'react'
import { Listing } from '@/types/database'
import { OpportunityCard } from './OpportunityCard'

export default function FeedClient({ listings }: { listings: Listing[] }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState<'all' | 'job' | 'bursary'>('all')

  const filtered = listings.filter(l => {
    const matchesSearch =
      searchTerm === '' ||
      l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.organisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.location?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
    const matchesFilter = activeFilter === 'all' || l.type === activeFilter
    return matchesSearch && matchesFilter
  })

  const mockScores = [87, 72, 64, 58]

  return (
    <div>

      {/* Sticky header */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        background: 'var(--vk-bg)',
        borderBottom: '1px solid var(--vk-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '0 24px',
        height: 56
      }}>
        <p style={{
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: -0.5,
          color: 'var(--vk-text-primary)',
          margin: 0,
          flexShrink: 0
        }}>
          Opportunities
        </p>
        <input
          type="text"
          placeholder="Search opportunities..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            maxWidth: 280,
            height: 32,
            border: '1px solid var(--vk-border)',
            borderRadius: 'var(--vk-radius-ui)',
            background: 'var(--vk-surface)',
            color: 'var(--vk-text-primary)',
            padding: '0 10px',
            fontSize: 14,
            outline: 'none'
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--vk-text-tertiary)' }}
          onBlur={e => { e.target.style.borderColor = 'var(--vk-border)' }}
        />
      </div>

      {/* Filter tabs + count */}
      <div style={{
        padding: '10px 24px',
        borderBottom: '1px solid var(--vk-border)',
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }}>
        {(['all', 'job', 'bursary'] as const).map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={activeFilter === f ? 'vk-btn vk-btn-primary' : 'vk-btn'}
            style={{ fontSize: 12 }}
          >
            {f === 'all' ? 'All' : f === 'job' ? 'Jobs' : 'Bursaries'}
          </button>
        ))}
        <span className="vk-meta" style={{ marginLeft: 4, fontSize: 13 }}>
          {filtered.length} opportunit{filtered.length === 1 ? 'y' : 'ies'} available
        </span>
      </div>

      {/* Listings */}
      <div style={{ padding: '0 24px' }}>
        {filtered.length === 0 ? (
          <p className="vk-meta" style={{ padding: '24px 0' }}>
            No opportunities found.
          </p>
        ) : (
          filtered.map((listing, index) => (
            <OpportunityCard
              key={listing.id}
              listing={listing}
              matchScore={mockScores[index % mockScores.length]}
            />
          ))
        )}
      </div>

    </div>
  )
}
