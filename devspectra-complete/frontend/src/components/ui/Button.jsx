// src/components/ui/Button.jsx
export default function Button({
  children, onClick, variant = 'primary', disabled = false,
  loading = false, fullWidth = false, size = 'md', type = 'button', style = {}
}) {
  const sizes = { sm: '0.5rem 1rem', md: '0.75rem 1.75rem', lg: '1rem 2.5rem' };
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: '0.5rem', padding: sizes[size], borderRadius: '10px', fontWeight: 600,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.6 : 1, border: 'none',
    transition: 'all 0.2s ease', fontSize: size === 'sm' ? '0.85rem' : '0.95rem',
    width: fullWidth ? '100%' : 'auto', ...style,
  };
  const variants = {
    primary: { background: 'linear-gradient(135deg,#7c3aed,#a855f7)', color: '#fff' },
    outline: { background: 'transparent', border: '1.5px solid rgba(168,85,247,0.5)', color: '#c084fc' },
    ghost: { background: 'rgba(255,255,255,0.05)', color: '#e2e8f0' },
    danger: { background: 'linear-gradient(135deg,#dc2626,#ef4444)', color: '#fff' },
    success: { background: 'linear-gradient(135deg,#16a34a,#22c55e)', color: '#fff' },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading} style={{ ...base, ...variants[variant] }}>
      {loading ? <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} /> : null}
      {children}
    </button>
  );
}
