// src/components/ui/Input.jsx
export default function Input({
  label, name, type = 'text', value, onChange,
  placeholder, error, required = false, icon
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      {label && (
        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#374151', letterSpacing: '0.02em' }}>
          {label}{required && <span style={{ color: '#7c3aed', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <span style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.1rem', pointerEvents: 'none' }}>
            {icon}
          </span>
        )}
        <input
          name={name} type={type} value={value} onChange={onChange}
          placeholder={placeholder} required={required}
          style={{
            width: '100%', padding: icon ? '0.8rem 1rem 0.8rem 2.8rem' : '0.8rem 1rem',
            background: 'rgba(255,255,255,0.95)', border: `1.5px solid ${error ? '#ef4444' : 'rgba(124,58,237,0.2)'}`,
            borderRadius: '10px', color: '#1e1340', fontSize: '0.95rem',
            outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s', boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.target.style.borderColor = '#7c3aed'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
          onBlur={(e) => { e.target.style.borderColor = error ? '#ef4444' : 'rgba(124,58,237,0.2)'; e.target.style.boxShadow = 'none'; }}
        />
      </div>
      {error && <span style={{ fontSize: '0.8rem', color: '#f87171' }}>{error}</span>}
    </div>
  );
}
