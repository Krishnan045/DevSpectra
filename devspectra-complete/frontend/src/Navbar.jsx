/* Navbar.jsx – Enhanced with OTP registration via backend */
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './components/Navbar.css';
import { useToast } from './context/ToastContext.jsx';
import axios from 'axios';

const LINKS = ['home','about','services','careers','contact'];
const STATES = ["Andaman and Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"];

function SuccessPopup({ name, onNext }) {
  return (
    <div style={{ textAlign:'center', padding:'1rem 0' }}>
      <div style={{ width:72, height:72, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', boxShadow:'0 8px 24px rgba(34,197,94,0.35)' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <h2 style={{ fontSize:'1.6rem', fontWeight:800, color:'#1e1340', marginBottom:'.5rem' }}>Registered Successfully! 🎉</h2>
      <p style={{ color:'#6b7280', lineHeight:1.7, marginBottom:'1.5rem' }}>
        Welcome, <strong>{name}</strong>! Your account has been created.<br/>
        An OTP has been sent to your email — valid for <strong>5 minutes</strong>.
      </p>
      <button onClick={onNext} style={{ padding:'.8rem 2.5rem', borderRadius:'10px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, fontSize:'1rem', cursor:'pointer', boxShadow:'0 4px 14px rgba(124,58,237,0.3)' }}>
        Enter OTP →
      </button>
    </div>
  );
}

function OTPStep({ email, name, onClose, setUser, addToast }) {
  const [digits, setDigits] = useState(['','','','','','']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendCd, setResendCd] = useState(60);
  const inputRefs = [];

  useEffect(() => {
    const t = setInterval(() => setResendCd(c => c > 0 ? c-1 : 0), 1000);
    return () => clearInterval(t);
  }, []);

  const handleDigit = (i, val) => {
    const v = val.replace(/\D/g,'').slice(-1);
    const next = [...digits]; next[i] = v;
    setDigits(next); setError('');
    if (v && i < 5) inputRefs[i+1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key==='Backspace' && !digits[i] && i>0) inputRefs[i-1]?.focus();
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text').replace(/\D/g,'').slice(0,6);
    if (paste.length===6) { setDigits(paste.split('')); inputRefs[5]?.focus(); }
  };

  const verify = async () => {
    const otp = digits.join('');
    if (otp.length < 6) { setError('Please enter all 6 digits.'); return; }
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/verify-otp', { email, otp });
      if (res.data.success) {
        addToast('Email verified! Welcome to <span className="brand-text">Dev Spectra</span> 🎉', 'success');
        setUser({ name, email });
        onClose();
      } else { setError(res.data.message || 'Invalid OTP.'); }
    } catch(e) { setError(e.response?.data?.message || 'Invalid or expired OTP.'); }
    setLoading(false);
  };

  const resend = async () => {
    if (resendCd>0) return;
    try {
      await axios.post('/api/auth/resend-otp', { email });
      setResendCd(60); setDigits(['','','','','','']);
      addToast('New OTP sent!', 'info');
    } catch(e) { addToast('Could not resend. Try again.', 'error'); }
  };

  return (
    <div style={{ textAlign:'center' }}>
      <div style={{ width:64, height:64, background:'linear-gradient(135deg,#7c3aed,#a855f7)', borderRadius:'16px', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem' }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z"/></svg>
      </div>
      <h2 style={{ fontSize:'1.5rem', fontWeight:800, color:'#1e1340', marginBottom:'.5rem' }}>Verify Your Email</h2>
      <p style={{ color:'#6b7280', fontSize:'.9rem', lineHeight:1.7, marginBottom:'2rem' }}>
        OTP sent to <strong style={{color:'#7c3aed'}}>{email}</strong>
      </p>
      <div style={{ display:'flex', gap:'.6rem', justifyContent:'center', marginBottom:'1.5rem' }} onPaste={handlePaste}>
        {digits.map((d,i) => (
          <input key={i} ref={el=>inputRefs[i]=el} type="text" inputMode="numeric" maxLength={1} value={d}
            onChange={e=>handleDigit(i,e.target.value)} onKeyDown={e=>handleKeyDown(i,e)}
            style={{ width:48, height:56, textAlign:'center', fontSize:'1.5rem', fontWeight:800, fontFamily:'monospace', color:'#1e1340',
              border: error ? '2px dashed #ef4444' : d ? '2px solid #7c3aed' : '2px dashed #d1d5db',
              borderRadius:'10px', outline:'none', background: d ? 'rgba(124,58,237,0.06)':'#fff', transition:'all .15s' }} />
        ))}
      </div>
      {error && <p style={{ color:'#ef4444', fontSize:'.83rem', marginBottom:'1rem' }}>{error}</p>}
      <button onClick={verify} disabled={loading} style={{ width:'100%', padding:'.9rem', borderRadius:'10px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, fontSize:'1rem', cursor:loading?'not-allowed':'pointer', opacity:loading?.7:1, marginBottom:'1rem', boxShadow:'0 4px 14px rgba(124,58,237,0.28)' }}>
        {loading ? 'Verifying…' : 'Verify OTP ✓'}
      </button>
      <p style={{ color:'#9ca3af', fontSize:'.82rem' }}>
        Didn't receive it?{' '}
        <button onClick={resend} disabled={resendCd>0} style={{ background:'none', border:'none', color: resendCd>0?'#9ca3af':'#7c3aed', fontWeight:700, cursor: resendCd>0?'default':'pointer', padding:0, fontSize:'.82rem' }}>
          {resendCd>0 ? `Resend in ${resendCd}s` : 'Resend OTP'}
        </button>
      </p>
    </div>
  );
}

function AuthModal({ mode, onClose, setUser }) {
  const [step, setStep] = useState('form');
  const [isLogin, setIsLogin] = useState(mode==='login');
  const [form, setForm] = useState({ email:'', pass:'', repass:'', name:'', phone:'', gender:'Male', state:'', agree:false });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [registeredData, setRegisteredData] = useState(null);
  const { addToast } = useToast();

  useEffect(() => { document.body.style.overflow='hidden'; return ()=>{ document.body.style.overflow=''; }; }, []);

  const iS = (err) => ({ width:'100%', padding:'.7rem .9rem', borderRadius:'8px', border:`1.5px solid ${err?'#ef4444':'rgba(124,58,237,0.25)'}`, outline:'none', background:'#fff', fontSize:'.9rem', marginBottom:'.3rem', transition:'border-color .2s', boxSizing:'border-box', fontFamily:'DM Sans, sans-serif' });
  const lS = { fontSize:'.82rem', fontWeight:600, color:'#374151', display:'block', marginBottom:'.35rem' };

  const validate = () => {
    const e = {};
    if (!isLogin && !form.name.trim()) e.name='Full name required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email='Valid email required';
    if (!form.pass) e.pass='Password required';
    if (!isLogin && form.pass!==form.repass) e.repass='Passwords do not match';
    if (!isLogin && !form.agree) e.agree='Please accept terms';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (isLogin) {
      setLoading(true);
      try {
        const res = await axios.post('/api/auth/login', { email: form.email.trim(), password: form.pass });
        if (res.data.success) {
          setUser(res.data.user);
          addToast(`Welcome back, ${res.data.user.name.split(' ')[0]}! 👋`, 'success');
          onClose();
        }
      } catch (err) {
        addToast(err.response?.data?.message || 'Login failed. Please check your credentials.', 'error');
      }
      setLoading(false);
      return;
    }
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', { 
        full_name: form.name.trim(), 
        email: form.email.trim(), 
        password: form.pass,
        phone: form.phone.trim(), 
        gender: form.gender, 
        state: form.state 
      });
      if (res.data.success) {
        setRegisteredData({ name: form.name.trim(), email: form.email.trim() });
        setStep('success'); // Show the success popup which then leads to OTP step
        addToast('Registration successful! Please check your email for the OTP.', 'success');
      }
      else addToast(res.data.message||'Registration failed.','error');
    } catch(err) { addToast(err.response?.data?.message||'Server error. Please try again.','error'); }
    setLoading(false);
  };

  return createPortal(
    <div style={{ position:'fixed', inset:0, zIndex:9999, display:'flex', justifyContent:'center', alignItems:'flex-start', padding:'2.5rem 1rem', overflowY:'auto', background:'rgba(0,0,0,0.6)', backdropFilter:'blur(6px)' }}>
      <div style={{ position:'absolute', inset:0 }} onClick={onClose} />
      <div style={{ position:'relative', zIndex:1, width:'min(480px, 95%)', background:'#fff', borderRadius:'20px', padding:'2.5rem', boxShadow:'0 24px 64px rgba(0,0,0,0.3)', marginBottom:'3rem' }}>
        <button onClick={onClose} style={{ position:'absolute', top:'1.2rem', right:'1.2rem', background:'rgba(124,58,237,0.07)', border:'none', width:32, height:32, borderRadius:'8px', cursor:'pointer', color:'#7c3aed', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem' }}>✕</button>

        {step==='success' && registeredData && <SuccessPopup name={registeredData.name} onNext={()=>setStep('otp')} />}
        {step==='otp' && registeredData && <OTPStep email={registeredData.email} name={registeredData.name} onClose={onClose} setUser={setUser} addToast={addToast} />}

        {step==='form' && (
          <>
            <div style={{ textAlign:'center', marginBottom:'2rem' }}>
              <div style={{ width:60, height:60, background:'rgba(124,58,237,0.05)', borderRadius:'16px', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto .9rem', border:'1.5px solid rgba(124,58,237,0.1)' }}>
                <img src="/logo_icon.png" alt="DevSpectra Logo" style={{ width:40, height:40, objectFit:'contain' }} />
              </div>
              <h2 style={{ fontSize:'1.7rem', fontWeight:800, background:'linear-gradient(135deg,#7c3aed,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', marginBottom:0 }}>{isLogin?'Welcome Back':'Create Account'}</h2>
              <p style={{ color:'#9ca3af', fontSize:'.85rem', marginTop:4 }}>{isLogin?'Sign in to <span className="brand-text">Dev Spectra</span>':'Join the <span className="brand-text">Dev Spectra</span> community'}</p>
            </div>
            <form onSubmit={submit}>
              {!isLogin && (<><label style={lS}>Full Name *</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Karthik Pandian" style={iS(errors.name)} />{errors.name&&<span style={{color:'#ef4444',fontSize:'.75rem',display:'block',marginBottom:'.5rem'}}>{errors.name}</span>}</>)}
              <label style={lS}>{isLogin?'Email / Phone':'Email Address'} *</label>
              <input required type={isLogin?'text':'email'} value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" style={iS(errors.email)} />
              {errors.email&&<span style={{color:'#ef4444',fontSize:'.75rem',display:'block',marginBottom:'.5rem'}}>{errors.email}</span>}
              {!isLogin&&(<><label style={lS}>Phone Number</label><input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91 98765 43210" style={iS(false)} /><label style={lS}>Gender</label><div style={{display:'flex',gap:'1.5rem',marginBottom:'1rem',fontSize:'.88rem',color:'#4b5563'}}>{['Male','Female','Others'].map(g=>(<label key={g} style={{display:'flex',alignItems:'center',gap:'.4rem',cursor:'pointer'}}><input type="radio" name="gender" value={g} checked={form.gender===g} onChange={e=>setForm({...form,gender:e.target.value})} style={{accentColor:'#7c3aed'}}/>{g}</label>))}</div></>)}
              <div style={{ display:'grid', gridTemplateColumns:isLogin?'1fr':'1fr 1fr', gap:isLogin?0:'1rem' }}>
                <div><label style={lS}>Password *</label><input required type="password" value={form.pass} onChange={e=>setForm({...form,pass:e.target.value})} placeholder="••••••••" style={iS(errors.pass)} />{errors.pass&&<span style={{color:'#ef4444',fontSize:'.75rem',display:'block',marginBottom:'.5rem'}}>{errors.pass}</span>}</div>
                {!isLogin&&<div><label style={lS}>Retype Password *</label><input required type="password" value={form.repass} onChange={e=>setForm({...form,repass:e.target.value})} placeholder="••••••••" style={iS(errors.repass)} />{errors.repass&&<span style={{color:'#ef4444',fontSize:'.75rem',display:'block',marginBottom:'.5rem'}}>{errors.repass}</span>}</div>}
              </div>
              {!isLogin&&(<><label style={lS}>Select State (India) *</label><select required value={form.state} onChange={e=>setForm({...form,state:e.target.value})} style={{...iS(false),marginBottom:'1rem',cursor:'pointer'}}><option value="">Select State…</option>{STATES.map(s=><option key={s}>{s}</option>)}</select><label style={{display:'flex',alignItems:'center',gap:'.6rem',cursor:'pointer',fontSize:'.85rem',color:'#374151',marginBottom:'1.2rem'}}><input type="checkbox" checked={form.agree} onChange={e=>setForm({...form,agree:e.target.checked})} style={{accentColor:'#7c3aed',width:15,height:15}}/>I agree with the <span style={{color:'#7c3aed',fontWeight:600}}>Terms and Conditions</span></label>{errors.agree&&<span style={{color:'#ef4444',fontSize:'.75rem',display:'block',marginBottom:'.5rem'}}>{errors.agree}</span>}</>)}
              <button type="submit" disabled={loading} style={{ width:'100%', padding:'.9rem', borderRadius:'10px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, fontSize:'1rem', cursor:loading?'not-allowed':'pointer', opacity:loading?.75:1, boxShadow:'0 4px 14px rgba(124,58,237,0.28)', marginBottom:'1.2rem' }}>
                {loading?(isLogin?'Signing in…':'Registering…'):(isLogin?'Sign In':'Create Account & Start')}
              </button>
            </form>
            <p style={{ textAlign:'center', fontSize:'.88rem', color:'#6b7280' }}>
              {isLogin?"Don't have an account?":"Already have an account?"}{' '}
              <button onClick={()=>{setIsLogin(!isLogin);setErrors({});}} style={{ background:'none', border:'none', color:'#7c3aed', fontWeight:700, cursor:'pointer', padding:0 }}>{isLogin?'Register Now':'Login Here'}</button>
            </p>
          </>
        )}
      </div>
    </div>, document.body
  );
}

export default function Navbar({ page, navigate, user, setUser }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY>20);
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => { document.body.style.overflow=open?'hidden':''; return ()=>{ document.body.style.overflow=''; }; }, [open]);

  const go = p => { navigate(p); setOpen(false); };
  const initials = user?.name ? user.name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) : 'U';

  return (
    <>
      <nav className={`navbar${scrolled?' scrolled':''}`}>
        <div className="nav-logo" onClick={() => go('home')}>
          <span className="logo-icon">
            <img src="/favicon.png" alt="DevSpectra" style={{ width:'70%', height:'70%', objectFit:'contain' }} />
          </span>
          <span className="brand-text">Dev Spectra</span>
        </div>
        <ul className="nav-links">
          {LINKS.map(l => (<li key={l}><a className={page===l?'active':''} onClick={()=>go(l)}>{l.charAt(0).toUpperCase()+l.slice(1)}{page===l&&<span className="nav-indicator"/>}</a></li>))}
        </ul>
        <div className="nav-actions">
          <div className="nav-auth-btns">
            {user ? (
              <div style={{ display:'flex', alignItems:'center', gap:'.8rem', position:'relative' }}>
                <div onClick={()=>setProfileOpen(!profileOpen)} style={{ width:38, height:38, borderRadius:'12px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.9rem', fontWeight:800, cursor:'pointer', boxShadow:'0 4px 12px rgba(124,58,237,0.2)' }}>{initials}</div>
                <span style={{ fontSize:'.9rem', color:'#1e1340', fontWeight:600, cursor:'pointer' }} onClick={()=>setProfileOpen(!profileOpen)}>Hi, {user.name.split(' ')[0]}</span>
                {profileOpen && (
                  <div style={{ position:'absolute', top:'120%', right:0, background:'#fff', borderRadius:'12px', padding:'1rem', boxShadow:'0 10px 30px rgba(0,0,0,0.1)', border:'1px solid #eee', width:200, zIndex:100 }}>
                    <div style={{ marginBottom:'.8rem', textAlign:'center' }}>
                      <div style={{ color:'#1e1340', fontWeight:700, fontSize:'.9rem' }}>{user.name}</div>
                      <div style={{ color:'#9ca3af', fontSize:'.75rem' }}>{user.email}</div>
                    </div>
                    <button className="nav-login-btn" style={{ width:'100%', padding:'.5rem' }} onClick={()=>{ setUser(null); setProfileOpen(false); addToast('Logged out.','info'); }}>Logout Account</button>
                  </div>
                )}
              </div>
            ) : (
              <><button className="nav-login-btn" onClick={()=>setAuthMode('login')}>Login</button><button className="nav-cta" onClick={()=>setAuthMode('register')}>Register</button></>
            )}
          </div>
        </div>
        <button className={`hamburger${open?' open':''}`} onClick={()=>setOpen(!open)} aria-label="Menu"><span/><span/><span/></button>
      </nav>
      {authMode && <AuthModal mode={authMode} onClose={()=>setAuthMode(null)} setUser={setUser} />}
      <div className={`mobile-overlay${open?' open':''}`} onClick={()=>setOpen(false)}/>
      <div className={`mobile-nav${open?' open':''}`}>
        <div className="mobile-nav-header">
          <div className="nav-logo" onClick={()=>go('home')}>
            <span className="logo-icon">
              <img src="/logo_icon.png" alt="DevSpectra Logo" className="logo-img" />
            </span>
            <span className="brand-text"><span className="brand-text">Dev Spectra</span></span>
          </div>
          <button className="mobile-close" onClick={()=>setOpen(false)}>✕</button>
        </div>
        <ul className="mobile-links">{LINKS.map(l=>(<li key={l}><a className={page===l?'active':''} onClick={()=>go(l)}>{l.charAt(0).toUpperCase()+l.slice(1)}</a></li>))}</ul>
        <div className="mobile-auth">
          {user?(<div style={{textAlign:'center'}}><div style={{marginBottom:'1rem',color:'#1e1340',fontWeight:700}}>{user.name}</div><button className="nav-cta mobile-cta" onClick={()=>{setUser(null);setOpen(false);}}>Logout</button></div>):(<><button className="nav-login-btn mobile-cta" onClick={()=>{setAuthMode('login');setOpen(false);}}>Login</button><button className="nav-cta mobile-cta" onClick={()=>{setAuthMode('register');setOpen(false);}}>Register</button></>)}
        </div>
      </div>
    </>
  );
}
