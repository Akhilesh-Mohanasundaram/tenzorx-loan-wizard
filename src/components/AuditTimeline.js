'use client';

export default function AuditTimeline({ events = [] }) {
  if (events.length === 0) {
    return (
      <div style={{
        padding: 'var(--space-xl)',
        textAlign: 'center',
        background: 'var(--bg-glass)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No audit events recorded yet.</p>
      </div>
    );
  }

  const getEventIcon = (type) => {
    const icons = {
      session_start: '🚀',
      consent_captured: '🛡️',
      face_detected: '👤',
      location_captured: '📍',
      transcript_update: '🎙️',
      data_extracted: '📋',
      risk_assessed: '⚖️',
      offer_generated: '💰',
      offer_accepted: '✅',
      session_end: '🏁',
    };
    return icons[type] || '📌';
  };

  const getEventColor = (type) => {
    if (type.includes('fail') || type.includes('error')) return 'var(--danger)';
    if (type.includes('warn')) return 'var(--warning)';
    if (type.includes('accepted') || type.includes('success')) return 'var(--success)';
    return 'var(--accent)';
  };

  return (
    <div style={{ position: 'relative', paddingLeft: '24px' }}>
      {/* Timeline line */}
      <div style={{
        position: 'absolute',
        left: '9px',
        top: '0',
        bottom: '0',
        width: '2px',
        background: 'var(--border)',
      }} />

      {events.map((event, i) => (
        <div key={i} style={{
          position: 'relative',
          paddingBottom: '20px',
          animation: `fadeInUp 0.4s ease ${i * 0.05}s both`,
        }}>
          {/* Dot */}
          <div style={{
            position: 'absolute',
            left: '-20px',
            top: '4px',
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            background: 'var(--bg-primary)',
            border: `2px solid ${getEventColor(event.type)}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.5rem',
            zIndex: 1,
          }} />

          <div style={{
            padding: '10px 14px',
            background: 'var(--bg-glass)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            marginLeft: '8px',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '4px',
            }}>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                {getEventIcon(event.type)} {event.label || event.type.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </span>
              <span style={{
                fontSize: '0.65rem',
                color: 'var(--text-muted)',
              }}>
                {event.timestamp ? new Date(event.timestamp).toLocaleTimeString() : ''}
              </span>
            </div>
            {event.detail && (
              <p style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                margin: 0,
                lineHeight: 1.5,
              }}>
                {event.detail}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
