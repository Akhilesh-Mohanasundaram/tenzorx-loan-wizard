'use client';

export default function LoanOfferCard({ offer, index = 0, onAccept, onViewDetails }) {
  const tierStyles = {
    premium: {
      gradient: 'linear-gradient(135deg, #f5a623 0%, #d4891a 100%)',
      border: 'rgba(245, 166, 35, 0.4)',
      badge: '👑 Premium',
      badgeBg: 'rgba(245, 166, 35, 0.15)',
    },
    standard: {
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      border: 'rgba(59, 130, 246, 0.4)',
      badge: '⭐ Standard',
      badgeBg: 'rgba(59, 130, 246, 0.15)',
    },
    basic: {
      gradient: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
      border: 'rgba(34, 197, 94, 0.4)',
      badge: '✅ Basic',
      badgeBg: 'rgba(34, 197, 94, 0.15)',
    },
  };

  const style = tierStyles[offer.tier] || tierStyles.basic;

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: `1px solid ${style.border}`,
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      transition: 'all 0.4s ease',
      animation: `fadeInUp 0.6s ease ${index * 0.15}s both`,
      position: 'relative',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = `0 10px 40px ${style.border}`;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
    }}
    >
      {/* Top gradient strip */}
      <div style={{ height: '4px', background: style.gradient }} />

      <div style={{ padding: 'var(--space-xl)' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 'var(--space-lg)',
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              background: style.badgeBg,
              fontSize: '0.75rem',
              fontWeight: 600,
              marginBottom: '8px',
            }}>
              {style.badge}
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {offer.productName}
            </h3>
          </div>
          <div style={{
            textAlign: 'right',
            padding: '6px 14px',
            background: 'var(--bg-glass)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
          }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Interest Rate
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent)' }}>
              {offer.interestRate}%
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>per annum</div>
          </div>
        </div>

        {/* Loan Amount */}
        <div style={{
          padding: 'var(--space-lg)',
          background: 'var(--bg-glass)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          marginBottom: 'var(--space-lg)',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
            Loan Amount
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            ₹{offer.amount.toLocaleString('en-IN')}
          </div>
        </div>

        {/* Key details grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: 'var(--space-lg)',
        }}>
          <div style={{
            padding: '12px',
            background: 'var(--bg-glass)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Monthly EMI</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--success)' }}>
              ₹{offer.recommendedEMI.toLocaleString('en-IN')}
            </div>
          </div>
          <div style={{
            padding: '12px',
            background: 'var(--bg-glass)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Tenure</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {offer.recommendedTenure} months
            </div>
          </div>
          <div style={{
            padding: '12px',
            background: 'var(--bg-glass)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Processing Fee</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              ₹{offer.processingFeeAmount.toLocaleString('en-IN')} ({offer.processingFee}%)
            </div>
          </div>
          <div style={{
            padding: '12px',
            background: 'var(--bg-glass)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Tenure Options</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {offer.tenureOptions.map(t => t.months).join(', ')} mo
            </div>
          </div>
        </div>

        {/* EMI Table */}
        <div style={{ marginBottom: 'var(--space-lg)' }}>
          <div style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '8px',
            fontWeight: 600,
          }}>EMI Schedule</div>
          <div style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
              <thead>
                <tr style={{ background: 'var(--bg-glass)' }}>
                  <th style={{ padding: '8px 12px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600 }}>Tenure</th>
                  <th style={{ padding: '8px 12px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600 }}>EMI</th>
                  <th style={{ padding: '8px 12px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600 }}>Total Interest</th>
                </tr>
              </thead>
              <tbody>
                {offer.tenureOptions.map((t, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--border)' }}>
                    <td style={{ padding: '8px 12px', color: 'var(--text-primary)' }}>{t.months} months</td>
                    <td style={{ padding: '8px 12px', textAlign: 'right', fontWeight: 600, color: 'var(--text-primary)' }}>
                      ₹{t.emi.toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '8px 12px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                      ₹{t.totalInterest.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={() => onAccept && onAccept(offer)}
          >
            Accept Offer ✓
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onViewDetails && onViewDetails(offer)}
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
