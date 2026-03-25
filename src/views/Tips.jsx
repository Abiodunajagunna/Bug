import React from 'react';

function Tips() {
  const tips = [
    { id: 1, title: 'Check Hotel Beds', desc: 'Always inspect the mattress seams and headboard before unpacking.', icon: '🛏️' },
    { id: 2, title: 'Wash on High Heat', desc: 'Wash your travel clothes in hot water and dry on high heat to kill bugs.', icon: '🧺' },
    { id: 3, title: 'Reduce Clutter', desc: 'Keep your living space tidy to reduce hiding spots for bed bugs.', icon: '🧹' }
  ];

  return (
    <div className="view-container slide-in">
      <h2>Prevention & Hygiene</h2>
      <p className="text-muted">Tips to keep your home safe from infestations.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
        {tips.map(tip => (
          <div key={tip.id} style={{
            padding: 'var(--spacing-4)',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            gap: 'var(--spacing-3)'
          }}>
            <div style={{ fontSize: '2rem' }}>{tip.icon}</div>
            <div>
              <h4 style={{ marginBottom: 'var(--spacing-1)' }}>{tip.title}</h4>
              <p className="text-muted" style={{ marginBottom: 0 }}>{tip.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tips;
