'use client';

const STEPS = [
  { id: 'consent', label: 'Consent', icon: '🛡️' },
  { id: 'identity', label: 'Identity', icon: '👤' },
  { id: 'employment', label: 'Employment', icon: '💼' },
  { id: 'loan', label: 'Loan Details', icon: '💰' },
  { id: 'processing', label: 'Processing', icon: '⚙️' },
  { id: 'offer', label: 'Offer', icon: '🎉' },
];

export default function ProgressStepper({ currentStep, completedSteps = [] }) {
  const currentIndex = STEPS.findIndex(s => s.id === currentStep);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0px',
      padding: 'var(--space-md) 0',
      width: '100%',
      overflowX: 'auto',
    }}>
      {STEPS.map((step, index) => {
        const isCompleted = completedSteps.includes(step.id) || index < currentIndex;
        const isCurrent = step.id === currentStep;
        const isFuture = index > currentIndex;

        return (
          <div key={step.id} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              minWidth: '70px',
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                fontWeight: 700,
                background: isCompleted
                  ? 'var(--gradient-success)'
                  : isCurrent
                    ? 'var(--gradient-accent)'
                    : 'var(--bg-glass)',
                color: isCompleted || isCurrent ? '#fff' : 'var(--text-muted)',
                border: `2px solid ${isCompleted ? 'var(--success)' : isCurrent ? 'var(--accent)' : 'var(--border)'}`,
                transition: 'all 0.4s ease',
                transform: isCurrent ? 'scale(1.1)' : 'scale(1)',
                boxShadow: isCurrent ? '0 0 20px rgba(245, 166, 35, 0.3)' : 'none',
              }}>
                {isCompleted ? '✓' : step.icon}
              </div>
              <span style={{
                fontSize: '0.65rem',
                fontWeight: isCurrent ? 700 : 500,
                color: isCurrent ? 'var(--accent)' : isCompleted ? 'var(--success)' : 'var(--text-muted)',
                textAlign: 'center',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}>
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {index < STEPS.length - 1 && (
              <div style={{
                width: '30px',
                height: '2px',
                background: isCompleted ? 'var(--success)' : 'var(--border)',
                margin: '0 2px',
                marginBottom: '20px',
                transition: 'background 0.4s ease',
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export { STEPS };
