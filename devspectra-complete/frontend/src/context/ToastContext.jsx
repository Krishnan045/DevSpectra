import { createContext, useContext, useState, useCallback } from 'react';
const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = 'success', duration = 3500) => {
    const id = Date.now();
    setToasts(p => [...p, { id, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), duration);
  }, []);
  const remove = id => setToasts(p => p.filter(t => t.id !== id));
  return (
    <ToastCtx.Provider value={{ addToast }}>
      {children}
      <div style={{ position:'fixed',bottom:'2rem',right:'2rem',zIndex:9999,display:'flex',flexDirection:'column',gap:'.75rem' }}>
        {toasts.map(t => (
          <div key={t.id} style={{ display:'flex',alignItems:'center',gap:'.75rem',padding:'1rem 1.5rem',background:t.type==='error'?'rgba(220,38,38,0.95)':t.type==='warning'?'rgba(217,119,6,0.95)':'rgba(22,163,74,0.95)',borderRadius:'14px',color:'#fff',fontSize:'.9rem',fontWeight:500,boxShadow:'0 8px 32px rgba(0,0,0,0.2)',maxWidth:'360px',animation:'slideInToast .3s ease' }}>
            <span style={{ fontSize:'1.1rem' }}>{t.type==='error'?'❌':t.type==='warning'?'⚠️':'✅'}</span>
            <span style={{ flex:1,lineHeight:1.4 }}>{t.message}</span>
            <button onClick={() => remove(t.id)} style={{ background:'none',border:'none',color:'rgba(255,255,255,0.8)',cursor:'pointer',fontSize:'1.1rem',lineHeight:1,padding:'0 2px' }}>×</button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);
