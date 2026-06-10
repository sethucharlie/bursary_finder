import Link from 'next/link'

export default function RightPanel() {
  return (
    <div style={{
      width: 320,
      height: '100vh',
      overflowY: 'auto',
      background: 'var(--vk-surface)',
      borderLeft: '1px solid var(--vk-border)',
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* Section 1 — Profile */}
      <div style={{ padding: '18px 18px', borderBottom: '1px solid var(--vk-border)' }}>

        {/* Avatar + name + field */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            background: 'var(--vk-green)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: 17, fontWeight: 500, color: '#ffffff' }}>SC</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <p style={{ fontSize: 20, fontWeight: 500, color: 'var(--vk-text-primary)', margin: 0 }}>Sethu</p>
            <p style={{ fontSize: 13, color: 'var(--vk-text-secondary)', margin: 0 }}>BCom Information Systems</p>
          </div>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 5,
          marginBottom: 10,
        }}>
          <div style={{ background: 'var(--vk-surface-alt)', borderRadius: 4, padding: '6px 8px' }}>
            <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--vk-green)' }}>3</div>
            <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--vk-text-tertiary)', marginTop: 1 }}>Saved</div>
          </div>
          <div style={{ background: 'var(--vk-surface-alt)', borderRadius: 4, padding: '6px 8px' }}>
            <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--vk-text-primary)' }}>0</div>
            <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--vk-text-tertiary)', marginTop: 1 }}>Applied</div>
          </div>
        </div>

        {/* View Profile button */}
        <Link href="/profile" style={{ textDecoration: 'none', display: 'block' }}>
          <div style={{
            width: '100%',
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            padding: 5,
            border: '1px solid var(--vk-green)',
            background: 'transparent',
            color: 'var(--vk-green)',
            borderRadius: 2,
            cursor: 'pointer',
            textAlign: 'center',
          }}>
            View Profile
          </div>
        </Link>
      </div>

      {/* Section 2 — Closing soon */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--vk-border)' }}>
        <div style={{
          fontSize: 9,
          textTransform: 'uppercase',
          letterSpacing: '0.8px',
          color: 'var(--vk-text-tertiary)',
          marginBottom: 8,
        }}>
          Closing soon
        </div>

        <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--vk-text-primary)', margin: '0 0 1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          Software Engineer Intern
        </p>
        <p style={{ fontSize: 13, color: 'var(--vk-red)', margin: '0 0 8px' }}>2 days left</p>

        <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--vk-text-primary)', margin: '0 0 1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          Nedbank Bursary 2026
        </p>
        <p style={{ fontSize: 13, color: 'var(--vk-text-tertiary)', margin: 0 }}>11 days left</p>
      </div>

      {/* Section 3 — Your matches */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--vk-border)' }}>
        <div style={{
          fontSize: 9,
          textTransform: 'uppercase',
          letterSpacing: '0.8px',
          color: 'var(--vk-text-tertiary)',
          marginBottom: 8,
        }}>
          Your matches
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
          <span style={{ fontSize: 13, color: 'var(--vk-text-secondary)' }}>Strong (85%+)</span>
          <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--vk-green)' }}>1</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
          <span style={{ fontSize: 13, color: 'var(--vk-text-secondary)' }}>Good (70–85%)</span>
          <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--vk-text-secondary)' }}>1</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
          <span style={{ fontSize: 13, color: 'var(--vk-text-secondary)' }}>Fair (below 70%)</span>
          <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--vk-text-tertiary)' }}>2</span>
        </div>
      </div>

    </div>
  )
}
