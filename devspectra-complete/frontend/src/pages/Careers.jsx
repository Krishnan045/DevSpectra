/* Careers.jsx – Enhanced: image slider, colored perks, Apply Now with resume upload, backend emails */
import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { TEAM_MEMBERS, JOB_OPENINGS, UPCOMING_OPENINGS, COMPANY_STATS, PERKS } from '../data/data.js';
import { useToast } from '../context/ToastContext.jsx';
import '../styles/InnerPage.css';
import axios from 'axios';

// Image imports
import careers1 from '../images/careers1.png';
import careers2 from '../images/careers2.png';
import careers3 from '../images/careers3.png';
import careersBg from '../images/careers-bg.png';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

function Counter({ value, suffix, label }) {
  const [ref, vis] = useInView();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!vis) return;
    let n = 0; const step = value / 60;
    const t = setInterval(() => { n += step; if (n >= value) { setCount(value); clearInterval(t); } else setCount(Math.floor(n)); }, 16);
    return () => clearInterval(t);
  }, [vis, value]);
  return (
    <div ref={ref} style={{ textAlign:'center', padding:'1.5rem 1rem', borderRight:'1px solid rgba(124,58,237,0.1)', opacity:vis?1:0, transform:vis?'none':'translateY(16px)', transition:'opacity .5s, transform .5s' }}>
      <div style={{ fontFamily:'Syne,sans-serif', fontSize:'2rem', fontWeight:800, background:'linear-gradient(135deg,#1e1340,#7c3aed)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', lineHeight:1, marginBottom:4 }}>{count}{suffix}</div>
      <div style={{ fontSize:'.72rem', color:'rgba(30,19,64,.45)', textTransform:'uppercase', letterSpacing:'.5px' }}>{label}</div>
    </div>
  );
}

function FadeCard({ children, delay = 0, style = {} }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} style={{ opacity:vis?1:0, transform:vis?'none':'translateY(20px)', transition:`opacity .5s ${delay}ms, transform .5s ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

// Hero image slider data
const SLIDER_IMAGES = [
  { src: careers1, alt: 'Innovation' },
  { src: careers2, alt: 'Working Environment' },
  { src: careers3, alt: 'Collaboration' },
];

function HeroImageSlider() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(SLIDER_IMAGES.length - 1);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setPrev(current);
        setCurrent(c => (c + 1) % SLIDER_IMAGES.length);
        setFading(false);
      }, 800);
    }, 5000);
    return () => clearInterval(t);
  }, [current]);

  return (
    <div className="careers-hero-circle-container" style={{ position:'relative' }}>
      <div className="careers-hero-circle">
        {/* Persistent Previous Image for Cross-fade */}
        <img
          src={SLIDER_IMAGES[prev].src}
          alt="Previous"
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', borderRadius:'50%', zIndex:1 }}
        />
        {/* Active Fading Image */}
        <img
          src={SLIDER_IMAGES[current].src}
          alt={SLIDER_IMAGES[current].alt}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', borderRadius:'50%', opacity: fading ? 0 : 1, transition:'opacity .8s ease-in-out', zIndex:2 }}
        />
        <div className="circle-glow-layer" />
      </div>
      
      {/* Decorative smaller circles */}
      <div className="decor-circle circle-1" />
      <div className="decor-circle circle-2" />
      <div className="decor-circle circle-3" />

      <div style={{ position:'absolute', bottom:-30, left:'50%', transform:'translateX(-50%)', display:'flex', gap:6, zIndex:10 }}>
        {SLIDER_IMAGES.map((_, i) => (
          <div key={i} onClick={() => { setPrev(current); setCurrent(i); }} style={{ width: i===current?20:8, height:8, borderRadius:'100px', background: i===current?'#7c3aed':'rgba(124,58,237,0.3)', cursor:'pointer', transition:'all .3s' }} />
        ))}
      </div>
    </div>
  );
}

// Success Modal
function SuccessModal({ title, msg, onClose }) {
  return createPortal(
    <div style={{ position:'fixed', inset:0, zIndex:10000, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.55)', backdropFilter:'blur(5px)' }}>
      <div style={{ background:'#fff', borderRadius:'24px', padding:'3rem 2.5rem', maxWidth:420, width:'90%', textAlign:'center', boxShadow:'0 24px 64px rgba(0,0,0,0.2)' }}>
        <div style={{ width:72, height:72, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', boxShadow:'0 8px 24px rgba(34,197,94,0.3)' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h3 style={{ fontSize:'1.5rem', fontWeight:800, color:'#1e1340', marginBottom:'.6rem' }}>{title}</h3>
        <p style={{ color:'#6b7280', lineHeight:1.7, marginBottom:'2rem' }}>{msg}</p>
        <button onClick={onClose} style={{ padding:'.75rem 2.5rem', borderRadius:'10px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, cursor:'pointer', fontFamily:'inherit', fontSize:'1rem' }}>
          Done ✓
        </button>
      </div>
    </div>, document.body
  );
}

// Apply Modal (Job Application)
function ApplyModal({ job, onClose }) {
  const [form, setForm] = useState({ first:'', last:'', email:'', phone:'', experience:'0', education:'', portfolio:'', reason:'' });
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { addToast } = useToast();

  useEffect(() => { document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }, []);

  const iS = (err) => ({ width:'100%', padding:'.75rem .9rem', borderRadius:'8px', border:`1.5px solid ${err?'#ef4444':'rgba(124,58,237,0.2)'}`, outline:'none', background:'#fff', fontSize:'.9rem', boxSizing:'border-box', fontFamily:'DM Sans,sans-serif', transition:'border-color .2s' });
  const lS = { fontSize:'.85rem', fontWeight:600, color:'#374151', display:'block', marginBottom:'.4rem' };

  const validate = () => {
    const e = {};
    if (!form.first.trim()) e.first = 'Required';
    if (!form.last.trim()) e.last = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!resume) e.resume = 'Resume is required (PDF/DOC, max 10MB)';
    else if (resume.size > 10 * 1024 * 1024) e.resume = 'File too large. Maximum 10MB.';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('job_title', job.title);
      fd.append('first_name', form.first);
      fd.append('last_name', form.last);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('experience', form.experience);
      fd.append('education', form.education);
      fd.append('portfolio', form.portfolio);
      fd.append('reason', form.reason);
      fd.append('resume', resume);
      const res = await axios.post('/api/careers/apply', fd, { headers:{ 'Content-Type':'multipart/form-data' } });
      if (res.data.success) setSuccess(true);
      else addToast(res.data.message || 'Submission failed.', 'error');
    } catch(err) {
      addToast(err.response?.data?.message || 'Server error. Please try again.', 'error');
    }
    setLoading(false);
  };

  if (success) return createPortal(
    <div style={{ position:'fixed', inset:0, zIndex:10000, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.55)', backdropFilter:'blur(5px)' }}>
      <div style={{ background:'#fff', borderRadius:'24px', padding:'3rem 2.5rem', maxWidth:420, width:'90%', textAlign:'center', boxShadow:'0 24px 64px rgba(0,0,0,0.2)' }}>
        <div style={{ width:72, height:72, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', boxShadow:'0 8px 24px rgba(34,197,94,0.3)' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h3 style={{ fontSize:'1.5rem', fontWeight:800, color:'#1e1340', marginBottom:'.6rem' }}>Application Submitted! 🎉</h3>
        <p style={{ color:'#6b7280', lineHeight:1.7, marginBottom:'2rem' }}>Your application for <strong>{job.title}</strong> has been received, {form.first}. Our HR team will review and respond within 5–7 business days.</p>
        <button onClick={onClose} style={{ padding:'.75rem 2.5rem', borderRadius:'10px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, cursor:'pointer', fontFamily:'inherit', fontSize:'1rem' }}>Done ✓</button>
      </div>
    </div>, document.body
  );

  return createPortal(
    <div style={{ position:'fixed', inset:0, zIndex:9999, display:'flex', justifyContent:'center', alignItems:'flex-start', padding:'2.5rem 1rem', overflowY:'auto', background:'rgba(0,0,0,0.6)', backdropFilter:'blur(4px)' }}>
      <div style={{ position:'absolute', inset:0, zIndex:-1 }} onClick={onClose} />
      <div style={{ position:'relative', zIndex:1, width:'min(650px,95%)', background:'#fff', borderRadius:'20px', padding:'3rem', boxShadow:'0 20px 60px rgba(0,0,0,0.3)', marginBottom:'3rem' }}>
        <button onClick={onClose} style={{ position:'absolute', top:'1.2rem', right:'1.2rem', background:'rgba(124,58,237,0.07)', border:'none', width:32, height:32, borderRadius:'8px', fontSize:'1rem', cursor:'pointer', color:'#7c3aed' }}>✕</button>
        <div style={{ marginBottom:'1.5rem', borderBottom:'1px solid #f3f4f6', paddingBottom:'1.2rem' }}>
          <h2 style={{ fontSize:'1.6rem', fontWeight:700, color:'#1e1340' }}>Apply for {job.title}</h2>
          <p style={{ color:'#6b7280', fontSize:'.85rem', marginTop:4 }}>Fill out the form below. All fields marked * are required.</p>
        </div>
        <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'1.2rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1rem' }}>
            <div><label style={lS}>First Name *</label><input required value={form.first} onChange={e=>setForm({...form,first:e.target.value})} style={iS(errors.first)}/>{errors.first&&<span style={{color:'#ef4444',fontSize:'.75rem'}}>{errors.first}</span>}</div>
            <div><label style={lS}>Last Name *</label><input required value={form.last} onChange={e=>setForm({...form,last:e.target.value})} style={iS(errors.last)}/>{errors.last&&<span style={{color:'#ef4444',fontSize:'.75rem'}}>{errors.last}</span>}</div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1rem' }}>
            <div><label style={lS}>Email *</label><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" style={iS(errors.email)}/>{errors.email&&<span style={{color:'#ef4444',fontSize:'.75rem'}}>{errors.email}</span>}</div>
            <div><label style={lS}>Phone *</label><input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91 98765 43210" style={iS(errors.phone)}/>{errors.phone&&<span style={{color:'#ef4444',fontSize:'.75rem'}}>{errors.phone}</span>}</div>
          </div>
          <div>
            <label style={lS}>Experience *</label>
            <select required value={form.experience} onChange={e=>setForm({...form,experience:e.target.value})} style={iS(false)}>
              <option value="0">0 years (Fresher)</option>
              <option value="1+">1+ years</option>
              <option value="3+">3+ years</option>
              <option value="5+">5+ years</option>
            </select>
          </div>
          <div><label style={lS}>Education / Current Role</label><textarea rows={2} value={form.education} onChange={e=>setForm({...form,education:e.target.value})} placeholder="Mention your degree, college or current workplace…" style={{...iS(false),resize:'none'}}/></div>
          <div><label style={lS}>Portfolio / LinkedIn</label><input value={form.portfolio} onChange={e=>setForm({...form,portfolio:e.target.value})} placeholder="https://..." style={iS(false)}/></div>
          <div><label style={lS}>Why join Dev Spectra?</label><textarea rows={3} value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} placeholder="Tell us your motivation and what excites you about this role…" style={{...iS(false),resize:'none'}}/></div>
          <div>
            <label style={lS}>Resume * (PDF/DOC, max 10MB)</label>
            <div style={{ border:`2px dashed ${errors.resume?'#ef4444':'rgba(124,58,237,0.3)'}`, borderRadius:'10px', padding:'1.5rem', textAlign:'center', background:'rgba(124,58,237,0.02)', cursor:'pointer' }}
              onClick={()=>document.getElementById('resume-upload').click()}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.5" style={{margin:'0 auto .7rem', display:'block'}}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <p style={{ color:'#7c3aed', fontWeight:600, fontSize:'.9rem', margin:0 }}>{resume ? resume.name : 'Click to upload resume'}</p>
              <p style={{ color:'#9ca3af', fontSize:'.78rem', marginTop:4 }}>PDF, DOC, DOCX — max 10MB</p>
              <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" style={{ display:'none' }} onChange={e=>{ setResume(e.target.files[0]); setErrors(p=>({...p,resume:''})); }}/>
            </div>
            {errors.resume && <span style={{color:'#ef4444',fontSize:'.78rem'}}>{errors.resume}</span>}
          </div>
          <div style={{ display:'flex', gap:'1rem', marginTop:'.5rem' }}>
            <button type="button" onClick={()=>{ setForm({first:'',last:'',email:'',phone:'',experience:'0',education:'',portfolio:'',reason:''}); setResume(null); setErrors({}); }} style={{ flex:1, padding:'.9rem', borderRadius:'8px', background:'#f3f4f6', color:'#1e1340', border:'none', fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>Clear</button>
            <button type="submit" disabled={loading} style={{ flex:2, padding:'.9rem', borderRadius:'8px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, fontSize:'1rem', cursor:loading?'not-allowed':'pointer', opacity:loading?.75:1, fontFamily:'inherit', boxShadow:'0 4px 14px rgba(124,58,237,0.28)' }}>
              {loading ? 'Submitting…' : 'Submit Application →'}
            </button>
          </div>
        </form>
      </div>
    </div>, document.body
  );
}

// General Application Modal
function GeneralApplyModal({ onClose }) {
  const [form, setForm] = useState({ name:'', email:'', phone:'', role_description:'', experience:'0', linkedin_portfolio:'' });
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { addToast } = useToast();

  useEffect(() => { document.body.style.overflow='hidden'; return ()=>{ document.body.style.overflow=''; }; }, []);

  const iS = (err) => ({ width:'100%', padding:'.75rem .9rem', borderRadius:'8px', border:`1.5px solid ${err?'#ef4444':'rgba(124,58,237,0.2)'}`, outline:'none', background:'#fff', fontSize:'.9rem', boxSizing:'border-box', fontFamily:'DM Sans,sans-serif' });
  const lS = { fontSize:'.85rem', fontWeight:600, color:'#374151', display:'block', marginBottom:'.4rem' };

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required';
    if (!form.role_description.trim()) errs.role = 'Please describe the role you are interested in';
    if (!resume) errs.resume = 'Resume is required';
    else if (resume.size > 10 * 1024 * 1024) errs.resume = 'File too large. Max 10MB.';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => fd.append(k,v));
      fd.append('resume', resume);
      const res = await axios.post('/api/careers/general-apply', fd, { headers:{'Content-Type':'multipart/form-data'} });
      if (res.data.success) setSuccess(true);
      else addToast(res.data.message || 'Submission failed.', 'error');
    } catch(err) {
      addToast(err.response?.data?.message || 'Server error.', 'error');
    }
    setLoading(false);
  };

  if (success) return (
    <SuccessModal title="Application Received! 🎊" msg={`Thank you, ${form.name}! We'll keep your profile on file and reach out if there's a great match.`} onClose={onClose} />
  );

  return createPortal(
    <div style={{ position:'fixed', inset:0, zIndex:9999, display:'flex', justifyContent:'center', alignItems:'flex-start', padding:'2.5rem 1rem', overflowY:'auto', background:'rgba(0,0,0,0.6)', backdropFilter:'blur(4px)' }}>
      <div style={{ position:'absolute', inset:0 }} onClick={onClose}/>
      <div style={{ position:'relative', zIndex:1, width:'min(600px,95%)', background:'#fff', borderRadius:'20px', padding:'3rem', boxShadow:'0 20px 60px rgba(0,0,0,0.3)', marginBottom:'3rem' }}>
        <button onClick={onClose} style={{ position:'absolute', top:'1.2rem', right:'1.2rem', background:'rgba(124,58,237,0.07)', border:'none', width:32, height:32, borderRadius:'8px', cursor:'pointer', color:'#7c3aed' }}>✕</button>
        <h2 style={{ fontSize:'1.6rem', fontWeight:700, color:'#1e1340', marginBottom:'.5rem' }}>Open Application ✨</h2>
        <p style={{ color:'#6b7280', fontSize:'.85rem', marginBottom:'1.5rem' }}>Don't see your role listed? Tell us about yourself and we'll keep you in mind.</p>
        <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
          <div><label style={lS}>Full Name *</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={iS(errors.name)}/>{errors.name&&<span style={{color:'#ef4444',fontSize:'.75rem'}}>{errors.name}</span>}</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
            <div><label style={lS}>Email *</label><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={iS(errors.email)}/>{errors.email&&<span style={{color:'#ef4444',fontSize:'.75rem'}}>{errors.email}</span>}</div>
            <div><label style={lS}>Phone</label><input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} style={iS(false)}/></div>
          </div>
          <div><label style={lS}>Role / What you're looking for *</label><textarea required rows={3} value={form.role_description} onChange={e=>setForm({...form,role_description:e.target.value})} placeholder="Describe the type of role or project you'd love to work on…" style={{...iS(errors.role),resize:'none'}}/>{errors.role&&<span style={{color:'#ef4444',fontSize:'.75rem'}}>{errors.role}</span>}</div>
          <div>
            <label style={lS}>Experience</label>
            <select value={form.experience} onChange={e=>setForm({...form,experience:e.target.value})} style={iS(false)}>
              <option value="0">0 years (Fresher)</option>
              <option value="1+">1+ years</option>
              <option value="3+">3+ years</option>
              <option value="5+">5+ years</option>
            </select>
          </div>
          <div><label style={lS}>LinkedIn / Portfolio URL</label><input value={form.linkedin_portfolio} onChange={e=>setForm({...form,linkedin_portfolio:e.target.value})} placeholder="https://linkedin.com/in/yourprofile" style={iS(false)}/></div>
          <div>
            <label style={lS}>Resume * (PDF/DOC, max 10MB)</label>
            <div style={{ border:`2px dashed ${errors.resume?'#ef4444':'rgba(124,58,237,0.3)'}`, borderRadius:'10px', padding:'1.2rem', textAlign:'center', background:'rgba(124,58,237,0.02)', cursor:'pointer' }} onClick={()=>document.getElementById('gen-resume').click()}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.5" style={{margin:'0 auto .5rem',display:'block'}}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <p style={{ color:'#7c3aed', fontWeight:600, fontSize:'.88rem', margin:0 }}>{resume ? resume.name : 'Click to upload resume'}</p>
              <p style={{ color:'#9ca3af', fontSize:'.75rem', marginTop:4 }}>PDF, DOC, DOCX — max 10MB</p>
              <input id="gen-resume" type="file" accept=".pdf,.doc,.docx" style={{display:'none'}} onChange={e=>{ setResume(e.target.files[0]); setErrors(p=>({...p,resume:''})); }}/>
            </div>
            {errors.resume&&<span style={{color:'#ef4444',fontSize:'.78rem'}}>{errors.resume}</span>}
          </div>
          <button type="submit" disabled={loading} style={{ padding:'.9rem', borderRadius:'10px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, fontSize:'1rem', cursor:loading?'not-allowed':'pointer', opacity:loading?.75:1, fontFamily:'inherit', boxShadow:'0 4px 14px rgba(124,58,237,0.28)' }}>
            {loading ? 'Submitting…' : 'Submit Open Application →'}
          </button>
        </form>
      </div>
    </div>, document.body
  );
}

function JobCard({ job, i, onApply }) {
  return (
    <FadeCard delay={i*80} style={{ background:'rgba(255,255,255,0.92)', border:'1px solid rgba(124,58,237,0.12)', borderRadius:'20px', padding:'2rem', display:'flex', flexDirection:'column', gap:'1rem', boxShadow:'0 2px 16px rgba(124,58,237,.07)', transition:'transform .3s, box-shadow .3s' }}
      onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 10px 36px rgba(124,58,237,.13)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 16px rgba(124,58,237,.07)'; }}>
      <div>
        <h3 style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:'.7rem', color:'#1e1340' }}>{job.title}</h3>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'.5rem' }}>
          {[[job.type,'rgba(124,58,237,0.08)','rgba(124,58,237,0.2)','#7c3aed'],[`📍 ${job.location}`,null,null,null],[`⏱️ ${job.exp}`,null,null,null]].map(([txt,bg,brd,col],idx)=>(
            <span key={idx} style={{ display:'inline-flex', alignItems:'center', padding:'.22rem .75rem', background:bg||'rgba(255,255,255,.85)', border:`1px solid ${brd||'rgba(124,58,237,0.12)'}`, borderRadius:'50px', fontSize:'.73rem', color:col||'#6b7280', fontWeight:col?600:400 }}>{txt}</span>
          ))}
        </div>
      </div>
      <p style={{ fontSize:'.86rem', color:'#6b7280', lineHeight:1.65 }}>{job.desc}</p>
      <div style={{ display:'flex', flexWrap:'wrap', gap:'.4rem' }}>
        {job.skills.map(s=><span key={s} style={{ fontSize:'.72rem', padding:'.22rem .65rem', borderRadius:'999px', border:'1px solid rgba(124,58,237,0.15)', color:'#7c3aed' }}>{s}</span>)}
      </div>
      <button onClick={()=>onApply(job)} style={{ alignSelf:'flex-start', padding:'.65rem 1.5rem', borderRadius:'10px', border:'none', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', fontWeight:700, fontSize:'.88rem', cursor:'pointer', fontFamily:'inherit', boxShadow:'0 4px 12px rgba(124,58,237,0.25)' }}>Apply Now →</button>
    </FadeCard>
  );
}

// Enhanced fixed job cards - emptied to avoid duplication with data.js
const EXTRA_JOBS = [];

// Perk color themes
const PERK_COLORS = [
  { bg:'linear-gradient(135deg,rgba(124,58,237,0.1),rgba(168,85,247,0.06))', border:'rgba(124,58,237,0.2)', iconBg:'rgba(124,58,237,0.15)', c:'#7c3aed' },
  { bg:'linear-gradient(135deg,rgba(16,185,129,0.08),rgba(5,150,105,0.05))', border:'rgba(16,185,129,0.2)', iconBg:'rgba(16,185,129,0.15)', c:'#10b981' },
  { bg:'linear-gradient(135deg,rgba(59,130,246,0.08),rgba(37,99,235,0.05))', border:'rgba(59,130,246,0.2)', iconBg:'rgba(59,130,246,0.15)', c:'#3b82f6' },
  { bg:'linear-gradient(135deg,rgba(245,158,11,0.08),rgba(217,119,6,0.05))', border:'rgba(245,158,11,0.2)', iconBg:'rgba(245,158,11,0.15)', c:'#f59e0b' },
  { bg:'linear-gradient(135deg,rgba(236,72,153,0.08),rgba(219,39,119,0.05))', border:'rgba(236,72,153,0.2)', iconBg:'rgba(236,72,153,0.15)', c:'#ec4899' },
  { bg:'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(79,70,229,0.05))', border:'rgba(99,102,241,0.2)', iconBg:'rgba(99,102,241,0.15)', c:'#6366f1' },
  { bg:'linear-gradient(135deg,rgba(20,184,166,0.08),rgba(13,148,136,0.05))', border:'rgba(20,184,166,0.2)', iconBg:'rgba(20,184,166,0.15)', c:'#14b8a6' },
  { bg:'linear-gradient(135deg,rgba(249,115,22,0.08),rgba(234,88,12,0.05))', border:'rgba(249,115,22,0.2)', iconBg:'rgba(249,115,22,0.15)', c:'#f97316' },
];

const PERK_ICONS = [
  <svg key="p1" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  <svg key="p2" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  <svg key="p3" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>,
  <svg key="p4" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  <svg key="p5" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  <svg key="p6" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  <svg key="p7" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>,
  <svg key="p8" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
];

// How We Work color themes
const WORK_COLORS = [
  { bg:'linear-gradient(135deg,#7c3aed,#9333ea)', icon:'⚡' },
  { bg:'linear-gradient(135deg,#10b981,#059669)', icon:'✅' },
  { bg:'linear-gradient(135deg,#3b82f6,#2563eb)', icon:'🔍' },
  { bg:'linear-gradient(135deg,#f59e0b,#d97706)', icon:'📚' },
];

export default function Careers({ navigate }) {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showGeneral, setShowGeneral] = useState(false);
  const [heroRef, heroVis] = useInView(0.1);
  const { addToast } = useToast();
  const allJobs = [...JOB_OPENINGS, ...EXTRA_JOBS];

  return (
    <div className="inner-page page-enter" style={{ paddingTop:'5rem' }}>
      {selectedJob && <ApplyModal job={selectedJob} onClose={()=>setSelectedJob(null)} />}
      {showGeneral && <GeneralApplyModal onClose={()=>setShowGeneral(false)} />}

      {/* Hero */}
      <section ref={heroRef} style={{ position:'relative', overflow:'hidden', minHeight:'600px', display:'flex', alignItems:'center', padding:'6rem 5% 4rem' }}>
        {/* Background Image Layer */}
        <div style={{ position:'absolute', inset:0, backgroundImage:`url(${careersBg})`, backgroundSize:'cover', backgroundPosition:'center', opacity:0.18, pointerEvents:'none' }} />
        
        {/* Modern Gradient Overlays */}
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 55% 65% at 15% 50%,rgba(124,58,237,0.12) 0%,transparent 60%),radial-gradient(ellipse 35% 45% at 88% 15%,rgba(236,72,153,0.08) 0%,transparent 60%)', pointerEvents:'none' }} />
        <div style={{ maxWidth:'1200px', margin:'0 auto', width:'100%', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:'3rem', alignItems:'center', position:'relative', zIndex:1 }}>
          <div style={{ opacity:heroVis?1:0, transform:heroVis?'none':'translateY(28px)', transition:'opacity .7s,transform .7s' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'.5rem', background:'rgba(124,58,237,0.08)', border:'1px solid rgba(124,58,237,0.2)', borderRadius:'100px', padding:'.4rem 1rem', fontSize:'.8rem', color:'#7c3aed', marginBottom:'1.5rem', fontWeight:600 }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:'#a855f7', display:'inline-block' }} /> Join Our Team
            </div>
            <h1 style={{ fontSize:'clamp(2.5rem,5vw,4rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-.03em', margin:'1rem 0 1.5rem' }}>
              Build the Future<br/>
              <span style={{ background:'linear-gradient(135deg,#7c3aed,#ec4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>With Us</span>
            </h1>
            <p style={{ color:'#6b7280', fontSize:'1.05rem', lineHeight:1.75, marginBottom:'2rem', maxWidth:540 }}>
              Join a world-class team of engineers, designers, and strategists working on challenging problems for clients across the globe.
            </p>
            <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
              <button className="btn-filled" onClick={()=>document.getElementById('openings')?.scrollIntoView({behavior:'smooth'})}>View Openings →</button>
              <button className="btn-primary" onClick={()=>document.getElementById('team')?.scrollIntoView({behavior:'smooth'})}><span>Meet the Team</span></button>
            </div>
          </div>
          <div className="hero-visual-area" style={{ position:'relative', display:'flex', justifyContent:'center', opacity:heroVis?1:0, transition:'opacity 1s' }}>
            <HeroImageSlider />
          </div>
        </div>
        <style>{`
          @keyframes softFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
          @keyframes slowRotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
          @keyframes orbit1 { from{transform:rotate(0deg) translateX(240px) rotate(0deg)} to{transform:rotate(360deg) translateX(240px) rotate(-360deg)} }
          @keyframes orbit2 { from{transform:rotate(120deg) translateX(210px) rotate(-120deg)} to{transform:rotate(480deg) translateX(210px) rotate(-480deg)} }
          @keyframes orbit3 { from{transform:rotate(240deg) translateX(180px) rotate(-240deg)} to{transform:rotate(600deg) translateX(180px) rotate(-600deg)} }
          
          .hero-visual-area { height:520px; width:100%; display:flex; align-items:center; justify-content:center; }
          .careers-hero-circle-container { width:min(420px,85vw); height:min(420px,85vw); position:relative; display:flex; align-items:center; justify-content:center; }
          .careers-hero-circle { width:100%; height:100%; border-radius:50%; padding:10px; background:linear-gradient(135deg,#7c3aed,#ec4899); position:relative; animation:softFloat 4s ease-in-out infinite; box-shadow:0 40px 100px rgba(124,58,237,0.2); z-index:2; overflow:hidden; }
          .careers-hero-circle::before { content:''; position:absolute; inset:-4px; border-radius:50%; background:linear-gradient(135deg,#7c3aed,#ec4899,#7c3aed); z-index:-1; animation:slowRotate 10s linear infinite; opacity:0.8; }
          .circle-glow-layer { position:absolute; inset:-30px; border-radius:50%; background:radial-gradient(circle,rgba(124,58,237,0.15) 0%,transparent 70%); z-index:-2; filter:blur(30px); }
          
          .decor-circle { position:absolute; border-radius:50%; opacity:0.6; pointer-events:none; }
          .circle-1 { width:80px; height:80px; background:linear-gradient(135deg,#7c3aed,#a855f7); animation:orbit1 15s linear infinite; z-index:1; filter:blur(2px); }
          .circle-2 { width:60px; height:60px; background:linear-gradient(135deg,#ec4899,#f472b6); animation:orbit2 12s linear infinite; z-index:1; filter:blur(1px); }
          .circle-3 { width:40px; height:40px; background:linear-gradient(135deg,#3b82f6,#60a5fa); animation:orbit3 20s linear infinite; z-index:1; }
        `}</style>
      </section>

      {/* Stats */}
      <section style={{ padding:'3rem 5%', background:'rgba(124,58,237,0.03)', borderTop:'1px solid rgba(124,58,237,0.08)', borderBottom:'1px solid rgba(124,58,237,0.08)' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', maxWidth:1100, margin:'0 auto' }}>
          {COMPANY_STATS.map(s=><Counter key={s.label} {...s} />)}
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ padding:'5rem 5%' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto' }}>
          <div className="section-tag">Our People</div>
          <h2 className="section-title">Meet the Team</h2>
          <p className="section-sub">45+ passionate professionals united by a love for technology and excellence.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'1.5rem', marginTop:'2.5rem' }}>
            {TEAM_MEMBERS.map((m,i) => (
              <FadeCard key={m.name} delay={i*80} style={{ background:'linear-gradient(135deg,#f0ebff,#ece6ff)', border:'1px solid rgba(124,58,237,0.15)', borderRadius:'20px', padding:'2rem 1.5rem', textAlign:'center', boxShadow:'0 2px 12px rgba(124,58,237,.06)' }}>
                <div style={{ width:68, height:68, borderRadius:'50%', background:m.color, margin:'0 auto 1rem', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', fontWeight:800, color:'#fff', boxShadow:`0 8px 20px ${m.color}60` }}>
                  {m.initials}
                </div>
                <h4 style={{ fontSize:'1rem', fontWeight:700, color:'#1e1340' }}>{m.name}</h4>
                <div style={{ fontSize:'.78rem', color:'#C084FC', margin:'.3rem 0' }}>{m.role}</div>
                <p style={{ fontSize:'.78rem', color:'#6b7280', lineHeight:1.55, marginBottom:'.75rem' }}>{m.bio}</p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'.35rem', justifyContent:'center', marginBottom:'.6rem' }}>
                  {m.skills.map(s=><span key={s} style={{ fontSize:'.68rem', padding:'.2rem .6rem', borderRadius:'999px', border:'1px solid rgba(124,58,237,0.15)', color:'#7c3aed' }}>{s}</span>)}
                </div>
                {m.award && <div style={{ fontSize:'.72rem', background:'rgba(245,158,11,0.1)', border:'1px solid rgba(245,158,11,0.22)', borderRadius:'50px', padding:'.22rem .75rem', color:'#b45309', display:'inline-block' }}>🏆 {m.award}</div>}
              </FadeCard>
            ))}
          </div>
        </div>
      </section>

      {/* Perks – colored */}
      <section style={{ padding:'5rem 5%', background:'rgba(124,58,237,0.03)' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto' }}>
          <div className="section-tag">Benefits</div>
          <h2 className="section-title">Why You'll Love It Here</h2>
          <p className="section-sub">We invest in our people because they're our greatest asset.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1.25rem', marginTop:'2.5rem' }} className="perks-grid">
            {PERKS.map((p,i) => {
              const pc = PERK_COLORS[i % PERK_COLORS.length];
              return (
                <FadeCard key={p.title} delay={i*60} style={{ background: pc.bg, border:`1px solid ${pc.border}`, borderRadius:'16px', padding:'1.5rem', textAlign:'center', boxShadow:'0 2px 12px rgba(124,58,237,.06)' }}>
                  <div style={{ width:52, height:52, borderRadius:'14px', background: pc.iconBg, display:'flex', alignItems:'center', justifyContent:'center', color: pc.c, margin:'0 auto .75rem' }}>
                    {PERK_ICONS[i] || <span style={{fontSize:'1.6rem'}}>{p.icon}</span>}
                  </div>
                  <h4 style={{ fontSize:'.9rem', fontWeight:700, marginBottom:'.4rem', color:'#1e1340' }}>{p.title}</h4>
                  <p style={{ fontSize:'.78rem', color:'#6b7280', lineHeight:1.6 }}>{p.desc}</p>
                </FadeCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section id="openings" style={{ padding:'5rem 5%' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto' }}>
          <div className="section-tag">Open Roles</div>
          <h2 className="section-title">Current Openings</h2>
          <p className="section-sub">We're hiring! Join us and work on exciting projects that matter.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'1.5rem', marginTop:'2.5rem' }} className="jobs-grid">
            {allJobs.map((job,i) => <JobCard key={job.id} job={job} i={i} onApply={setSelectedJob} />)}
          </div>

          {/* Upcoming Openings */}
          <div style={{ marginTop:'6rem' }}>
            <div className="section-tag" style={{ background:'rgba(16,185,129,0.08)', color:'#10b981', border:'1px solid rgba(16,185,129,0.2)' }}>Coming Soon</div>
            <h2 className="section-title">Upcoming Opportunities</h2>
            <p className="section-sub">We're expanding fast! These roles will be opening in the next few weeks. Get a head start by sending an inquiry.</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(340px, 1fr))', gap:'1.5rem', marginTop:'2.5rem' }}>
              {UPCOMING_OPENINGS.map((job, i) => (
                <FadeCard key={job.id} delay={i*100} style={{ background:'rgba(255,255,255,0.6)', border:'1px solid rgba(16,185,129,0.15)', borderRadius:'20px', padding:'2rem', position:'relative', overflow:'hidden' }}>
                  <div style={{ position:'absolute', top:12, right:12, background:'#10b981', color:'#fff', padding:'.2rem .8rem', borderRadius:'50px', fontSize:'.65rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px' }}>Upcoming</div>
                  <h3 style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:'.7rem', color:'#1e1340' }}>{job.title}</h3>
                  <div style={{ display:'flex', gap:'.5rem', marginBottom:'1rem' }}>
                    <span style={{ fontSize:'.73rem', padding:'.2rem .75rem', background:'rgba(16,185,129,0.08)', borderRadius:'50px', color:'#10b981' }}>{job.type}</span>
                    <span style={{ fontSize:'.73rem', padding:'.2rem .75rem', border:'1px solid #f3f4f6', borderRadius:'50px', color:'#6b7280' }}>📍 {job.location}</span>
                  </div>
                  <p style={{ fontSize:'.86rem', color:'#6b7280', lineHeight:1.65, marginBottom:'1.2rem' }}>{job.desc}</p>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'.4rem', marginBottom:'1.5rem' }}>
                    {job.skills.map(s=><span key={s} style={{ fontSize:'.72rem', padding:'.22rem .65rem', borderRadius:'999px', border:'1px solid rgba(16,185,129,0.15)', color:'#10b981' }}>{s}</span>)}
                  </div>
                  <button onClick={() => setShowGeneral(true)} style={{ width:'100%', padding:'.75rem', borderRadius:'10px', border:'1.5px solid #10b981', background:'transparent', color:'#10b981', fontWeight:700, fontSize:'.88rem', cursor:'pointer', transition:'all .2s' }} onMouseEnter={e=>{e.target.style.background='#10b981'; e.target.style.color='#fff';}} onMouseLeave={e=>{e.target.style.background='transparent'; e.target.style.color='#10b981';}}>Inquire Early →</button>
                </FadeCard>
              ))}
            </div>
          </div>

          {/* Don't see your role */}

          <div style={{ display:'flex', justifyContent:'center', marginTop:'3rem' }}>
            <div style={{ background:'linear-gradient(135deg,rgba(124,58,237,0.07),rgba(236,72,153,0.04))', border:'1px solid rgba(124,58,237,0.2)', borderRadius:'24px', padding:'2.5rem', textAlign:'center', maxWidth:480 }}>
              <div style={{ width:60, height:60, background:'linear-gradient(135deg,#7c3aed,#a855f7)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <h3 style={{ color:'#1e1340', marginBottom:'.6rem', fontSize:'1.2rem', fontWeight:700 }}>Don't see your role?</h3>
              <p style={{ color:'#6b7280', fontSize:'.88rem', lineHeight:1.7, marginBottom:'1.25rem' }}>We're always looking for exceptional talent. Send us your portfolio and tell us how you'd contribute to Dev Spectra.</p>
              <button onClick={()=>setShowGeneral(true)} style={{ display:'inline-flex', alignItems:'center', gap:'.5rem', padding:'.75rem 1.75rem', borderRadius:'100px', border:'none', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', fontWeight:700, fontSize:'.88rem', cursor:'pointer', fontFamily:'inherit', boxShadow:'0 4px 14px rgba(124,58,237,0.28)' }}>Send Open Application →</button>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work – colored boxes */}
      <section style={{ padding:'5rem 5%', background:'rgba(124,58,237,0.03)' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto' }}>
          <div className="section-tag">Performance Culture</div>
          <h2 className="section-title">How We Work</h2>
          <p className="section-sub">Excellence, accountability, and continuous growth define us.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1.5rem', marginTop:'2.5rem' }} className="culture-grid">
            {[
              { title:'Agile & Autonomous', desc:'Small squads with full feature ownership. No micromanagement, just results.' },
              { title:'Code Quality First', desc:'Peer reviews, automated testing, and a zero-tech-debt policy.' },
              { title:'Radical Transparency', desc:'Company metrics, decisions, and strategy shared openly with the team.' },
              { title:'Continuous Learning', desc:'Weekly tech talks, monthly hackathons, and sponsored certifications.' },
            ].map((item,i) => {
              const wc = WORK_COLORS[i];
              return (
                <FadeCard key={item.title} delay={i*100} style={{ background: wc.bg, borderRadius:'18px', padding:'2rem', color:'#fff', boxShadow:'0 8px 28px rgba(124,58,237,0.15)' }}>
                  <div style={{ fontSize:'1.8rem', marginBottom:'.75rem' }}>{wc.icon}</div>
                  <h3 style={{ fontSize:'1rem', fontWeight:700, marginBottom:'.5rem', color:'#fff' }}>{item.title}</h3>
                  <p style={{ fontSize:'.84rem', color:'rgba(255,255,255,0.85)', lineHeight:1.65 }}>{item.desc}</p>
                </FadeCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA – "Get in Touch" button removed as per spec */}
      <section style={{ padding:'5rem 5%' }}>
        <div className="cta-banner">
          <h2>Ready to make your mark?</h2>
          <p>Apply today and join a team that's building the future of technology.</p>
          <div className="cta-btns">
            <button className="btn-filled" onClick={()=>document.getElementById('openings')?.scrollIntoView({behavior:'smooth'})}>View All Openings →</button>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:1024px){ .perks-grid{grid-template-columns:repeat(2,1fr) !important;} .culture-grid{grid-template-columns:repeat(2,1fr) !important;} }
        @media(max-width:768px){ .jobs-grid{grid-template-columns:1fr !important;} }
        @media(max-width:580px){ .perks-grid{grid-template-columns:1fr 1fr !important;} .culture-grid{grid-template-columns:1fr !important;} }
      `}</style>
    </div>
  );
}
