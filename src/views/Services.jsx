import React, { useState } from 'react';

function Services() {
  const [isRequested, setIsRequested] = useState(false);

  const providers = [
    { id: 1, name: 'EcoPest Solutions', rating: '4.9', distance: '1.2 miles', available: true },
    { id: 2, name: 'Citywide Exterminators', rating: '4.7', distance: '2.5 miles', available: true },
    { id: 3, name: 'QuickBug Relief', rating: '4.8', distance: '3.1 miles', available: false }
  ];

  return (
    <div className="view-container slide-in">
      <h2>Pest Control Services</h2>
      <p className="text-muted">Connect directly with verified professionals to handle infestations immediately.</p>
      
      <div style={{ 
        background: 'var(--color-primary-light)', 
        padding: 'var(--spacing-4)', 
        borderRadius: 'var(--radius-lg)', 
        border: '1px solid var(--color-primary)',
        textAlign: 'center',
        marginBottom: 'var(--spacing-2)'
      }}>
        <h3 className="text-primary" style={{ marginBottom: 'var(--spacing-2)' }}>Emergency Dispatch</h3>
        <p style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-3)' }}>
          Has the community map hit critical mass, or do you have a severe outbreak? Request an immediate inspection.
        </p>
        <button 
          className="btn btn-primary btn-large" 
          onClick={() => setIsRequested(true)}
          disabled={isRequested}
        >
          {isRequested ? '🚨 Dispatching Provider...' : 'SOS: Request Inspection Now'}
        </button>
      </div>

      <h3 className="section-title">Local Verified Providers</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
        {providers.map(provider => (
          <div key={provider.id} style={{
            padding: 'var(--spacing-3)',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
             <div>
               <h4 style={{ marginBottom: '2px' }}>{provider.name}</h4>
               <div style={{ fontSize: '0.75rem' }} className="text-muted">
                 ⭐ {provider.rating} • 📍 {provider.distance}
               </div>
             </div>
             <button 
               className="btn"
               style={{ 
                 backgroundColor: provider.available ? 'var(--color-secondary)' : 'var(--color-border)', 
                 color: provider.available ? 'white' : 'var(--color-text-light)',
                 padding: 'var(--spacing-2) var(--spacing-3)'
               }}
               disabled={!provider.available}
             >
               {provider.available ? 'Contact' : 'Busy'}
             </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
