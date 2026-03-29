/* Contact.jsx – Enhanced with modern icons, backend API integration, success popup */
import { useState } from 'react';
import { CONTACT_ITEMS, SERVICES, INQUIRY_PROJECT_TYPES, INQUIRY_BUDGETS, INQUIRY_TIMELINES } from '../data/data.js';
import { useToast } from '../context/ToastContext.jsx';
import '../styles/InnerPage.css';
import axios from 'axios';

const EMPTY = { name:'', email:'', phone:'', company:'', projectType:'', budget:'', timeline:'', requirements:'' };

function validateInquiry(f) {
  const e = {};
  if (!f.name.trim()) e.name='Full name is required';
  if (!f.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email='Valid email required';
  if (!f.phone.trim()) e.phone='Phone number is required';
  if (!f.company.trim()) e.company='Company name is required';
  if (!f.projectType) e.projectType='Please select a project type';
  if (!f.requirements.trim() || f.requirements.trim().length<20) e.requirements='Please describe your project (min 20 chars)';
  return e;
}

const inp = (err) => ({ width:'100%', padding:'.75rem 1rem', background:'rgba(255,255,255,.96)', border:`1.5px solid ${err?'#ef4444':'rgba(124,58,237,0.2)'}`, borderRadius:'10px', color:'#1e1340', fontFamily:'DM Sans,sans-serif', fontSize:'.9rem', outline:'none', resize:'vertical', boxSizing:'border-box', transition:'border-color .2s, box-shadow .2s' });
const lbl = { fontSize:'.82rem', fontWeight:600, color:'#374151', display:'block', marginBottom:'.4rem' };
const err = { fontSize:'.78rem', color:'#ef4444', marginTop:'.25rem', display:'block' };
const focusOn  = e => { e.target.style.borderColor='#7c3aed'; e.target.style.boxShadow='0 0 0 3px rgba(124,58,237,0.12)'; };
const focusOff = (e,hasErr) => { e.target.style.borderColor=hasErr?'#ef4444':'rgba(124,58,237,0.2)'; e.target.style.boxShadow='none'; };

// Modern SVG icons for contact info
const CONTACT_ICON_SVG = ({ type }) => {
  const icons = {
    email: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    phone: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .93h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91A16 16 0 0015.1 17.92l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>,
    location: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    time: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  };
  const typeMap = { 'Email Us':'email', 'Call Us':'phone', 'Location':'location', 'Response Time':'time' };
  return icons[typeMap[type]] || icons.email;
};

// Success Popup
function SuccessModal({ title, msg, onClose }) {
  return (
    <div style={{ position:'fixed', inset:0, zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.5)', backdropFilter:'blur(4px)' }}>
      <div style={{ background:'#fff', borderRadius:'24px', padding:'3rem 2.5rem', maxWidth:420, width:'90%', textAlign:'center', boxShadow:'0 24px 64px rgba(0,0,0,0.2)', animation:'slideInUp .3s ease' }}>
        <div style={{ width:72, height:72, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', boxShadow:'0 8px 24px rgba(34,197,94,0.3)' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h3 style={{ fontSize:'1.5rem', fontWeight:800, color:'#1e1340', marginBottom:'.6rem' }}>{title}</h3>
        <p style={{ color:'#6b7280', lineHeight:1.7, marginBottom:'2rem' }}>{msg}</p>
        <button onClick={onClose} style={{ padding:'.75rem 2.5rem', borderRadius:'10px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, cursor:'pointer', fontFamily:'inherit', fontSize:'1rem', boxShadow:'0 4px 14px rgba(124,58,237,0.28)' }}>
          Done ✓
        </button>
      </div>
      <style>{`@keyframes slideInUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }`}</style>
    </div>
  );
}

export default function Contact() {
  const { addToast } = useToast();
  const [tab, setTab] = useState('inquiry');
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(null);
  const [msg, setMsg] = useState({ name:'', email:'', service:'', message:'' });
  const [mErr, setMErr] = useState({});

  const set = k => e => { setForm(p=>({...p,[k]:e.target.value})); if(errors[k]) setErrors(p=>({...p,[k]:''})); };
  const setM = e => { setMsg(p=>({...p,[e.target.name]:e.target.value})); if(mErr[e.target.name]) setMErr(p=>({...p,[e.target.name]:''})); };

  const submitInquiry = async (ev) => {
    ev.preventDefault();
    const errs = validateInquiry(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const res = await axios.post('/api/contact/inquiry', {
        name: form.name, email: form.email, phone: form.phone,
        company: form.company, project_type: form.projectType,
        budget: form.budget, timeline: form.timeline, requirements: form.requirements,
      });
      if (res.data.success) {
        setSuccessModal({ title:'Inquiry Sent! 🎉', msg:"Thank you! We'll respond within 24 hours with a detailed proposal tailored to your project." });
        setForm(EMPTY); setErrors({});
      } else addToast(res.data.message||'Submission failed.','error');
    } catch(e) {
      addToast(e.response?.data?.message||'Server error. Please try again.','error');
    }
    setLoading(false);
  };

  const submitMessage = async () => {
    const e = {};
    if (!msg.name.trim()) e.name='Name required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email)) e.email='Valid email required';
    if (!msg.message.trim()) e.message='Message required';
    if (Object.keys(e).length) { setMErr(e); return; }
    setLoading(true);
    try {
      const res = await axios.post('/api/contact/message', msg);
      if (res.data.success) {
        setSuccessModal({ title:'Message Received! ✅', msg:"We've received your message and will get back to you shortly." });
        setMsg({ name:'', email:'', service:'', message:'' }); setMErr({});
      } else addToast(res.data.message||'Submission failed.','error');
    } catch(e) {
      addToast(e.response?.data?.message||'Server error. Please try again.','error');
    }
    setLoading(false);
  };

  return (
    <div className="inner-page page-enter" style={{ paddingTop:'5rem' }}>
      {successModal && <SuccessModal {...successModal} onClose={()=>setSuccessModal(null)} />}

      {/* Hero */}
      <section style={{ padding:'5rem 5% 2rem', textAlign:'center', position:'relative' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 40% at 50% 0%,rgba(124,58,237,0.1) 0%,transparent 70%)', pointerEvents:'none' }} />
        <div style={{ display:'inline-flex', alignItems:'center', gap:'.5rem', background:'rgba(124,58,237,0.1)', border:'1px solid rgba(124,58,237,0.3)', borderRadius:'100px', padding:'.4rem 1rem', fontSize:'.8rem', color:'#c084fc', marginBottom:'1.5rem', fontWeight:600 }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background:'#a855f7', display:'inline-block' }} /> Get In Touch
        </div>
        <h1 style={{ fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:800, lineHeight:1.2, marginBottom:'1rem' }}>
          Let's Build Something
          <span style={{ display:'block', background:'linear-gradient(135deg,#7c3aed,#ec4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Great Together</span>
        </h1>
        <p style={{ color:'#6b7280', maxWidth:'500px', margin:'0 auto 2rem', lineHeight:1.7 }}>Fill out the form and our team will get back to you within 24 hours.</p>
        <div style={{ display:'flex', gap:'.5rem', justifyContent:'center', flexWrap:'wrap' }}>
          {[['inquiry','📋 Project Inquiry'],['message','💬 Quick Message']].map(([t,l]) => (
            <button key={t} onClick={()=>setTab(t)} style={{ padding:'.6rem 1.4rem', borderRadius:'100px', border:`1.5px solid ${tab===t?'#7c3aed':'rgba(124,58,237,0.2)'}`, background:tab===t?'linear-gradient(135deg,#7c3aed,#a855f7)':'transparent', color:tab===t?'#fff':'#7c3aed', fontWeight:600, fontSize:'.85rem', cursor:'pointer', transition:'all .2s', fontFamily:'inherit' }}>{l}</button>
          ))}
        </div>
      </section>

      {/* Main Grid */}
      <section style={{ padding:'1rem 5% 6rem' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'3rem', alignItems:'start' }}>

          {/* Info */}
          <div>
            <h3 style={{ fontSize:'1.3rem', fontWeight:700, marginBottom:'1.75rem', color:'#1e1340' }}>Contact Information</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:'1rem', marginBottom:'2rem' }}>
              {CONTACT_ITEMS.map(c => (
                <div key={c.label} style={{ display:'flex', alignItems:'center', gap:'1rem', background:'rgba(255,255,255,0.9)', border:'1px solid rgba(124,58,237,0.12)', borderRadius:'14px', padding:'1.1rem 1.4rem', boxShadow:'0 2px 12px rgba(124,58,237,0.06)' }}>
                  <span style={{ width:'2.4rem', height:'2.4rem', display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(124,58,237,0.12)', borderRadius:'10px', flexShrink:0, color:'#7c3aed' }}>
                    <CONTACT_ICON_SVG type={c.label} />
                  </span>
                  <div>
                    <div style={{ fontSize:'.72rem', color:'#6b7280', fontWeight:600, textTransform:'uppercase', letterSpacing:'.05em' }}>{c.label}</div>
                    <div style={{ color:'#1e1340', fontWeight:500, fontSize:'.9rem' }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background:'linear-gradient(135deg,rgba(124,58,237,0.1),rgba(236,72,153,0.06))', border:'1px solid rgba(124,58,237,0.18)', borderRadius:'16px', padding:'1.5rem' }}>
              <h4 style={{ marginBottom:'.5rem', color:'#1e1340', fontSize:'1rem', display:'flex', alignItems:'center', gap:'.5rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                Fast Response Guarantee
              </h4>
              <p style={{ color:'#6b7280', fontSize:'.88rem', lineHeight:1.7 }}>We respond within <strong>24 hours</strong> on business days. For urgent projects, call us directly.</p>
            </div>
          </div>

          {/* Form */}
          <div style={{ background:'rgba(255,255,255,0.92)', border:'1px solid rgba(124,58,237,0.12)', borderRadius:'24px', padding:'2.5rem', boxShadow:'0 8px 30px rgba(124,58,237,0.08)' }}>

            {/* PROJECT INQUIRY */}
            {tab==='inquiry' && (
              <form onSubmit={submitInquiry} noValidate style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
                <div style={{ marginBottom:'.5rem' }}>
                  <h3 style={{ fontSize:'1.25rem', color:'#1e1340', marginBottom:'.35rem', display:'flex', alignItems:'center', gap:'.6rem' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    Project Inquiry
                  </h3>
                  <p style={{ fontSize:'.84rem', color:'#6b7280' }}>Tell us about your project for a free tailored proposal.</p>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div><label style={lbl}>Full Name <span style={{color:'#7c3aed'}}>*</span></label><input value={form.name} onChange={set('name')} placeholder="John Doe" style={inp(errors.name)} onFocus={focusOn} onBlur={e=>focusOff(e,errors.name)}/>{errors.name&&<span style={err}>{errors.name}</span>}</div>
                  <div><label style={lbl}>Email <span style={{color:'#7c3aed'}}>*</span></label><input type="email" value={form.email} onChange={set('email')} placeholder="john@company.com" style={inp(errors.email)} onFocus={focusOn} onBlur={e=>focusOff(e,errors.email)}/>{errors.email&&<span style={err}>{errors.email}</span>}</div>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div><label style={lbl}>Phone <span style={{color:'#7c3aed'}}>*</span></label><input type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" style={inp(errors.phone)} onFocus={focusOn} onBlur={e=>focusOff(e,errors.phone)}/>{errors.phone&&<span style={err}>{errors.phone}</span>}</div>
                  <div><label style={lbl}>Company <span style={{color:'#7c3aed'}}>*</span></label><input value={form.company} onChange={set('company')} placeholder="Your Company" style={inp(errors.company)} onFocus={focusOn} onBlur={e=>focusOff(e,errors.company)}/>{errors.company&&<span style={err}>{errors.company}</span>}</div>
                </div>
                <div><label style={lbl}>Project Type <span style={{color:'#7c3aed'}}>*</span></label>
                  <select value={form.projectType} onChange={set('projectType')} style={inp(errors.projectType)} onFocus={focusOn} onBlur={e=>focusOff(e,errors.projectType)}>
                    <option value="">Select project type…</option>
                    {INQUIRY_PROJECT_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>{errors.projectType&&<span style={err}>{errors.projectType}</span>}
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div><label style={lbl}>Budget</label><select value={form.budget} onChange={set('budget')} style={inp(false)} onFocus={focusOn} onBlur={e=>focusOff(e,false)}><option value="">Select budget…</option>{INQUIRY_BUDGETS.map(b=><option key={b}>{b}</option>)}</select></div>
                  <div><label style={lbl}>Timeline</label><select value={form.timeline} onChange={set('timeline')} style={inp(false)} onFocus={focusOn} onBlur={e=>focusOff(e,false)}><option value="">Select timeline…</option>{(INQUIRY_TIMELINES||['ASAP','1 Month','1-3 Months','3-6 Months','Flexible']).map(t=><option key={t}>{t}</option>)}</select></div>
                </div>
                <div><label style={lbl}>Project Requirements <span style={{color:'#7c3aed'}}>*</span></label>
                  <textarea rows={4} value={form.requirements} onChange={set('requirements')} placeholder="Describe your project, goals, and any specific features you need…" style={inp(errors.requirements)} onFocus={focusOn} onBlur={e=>focusOff(e,errors.requirements)}/>
                  {errors.requirements&&<span style={err}>{errors.requirements}</span>}
                </div>
                <button type="submit" disabled={loading} style={{ padding:'1rem', borderRadius:'12px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, fontSize:'1rem', cursor:loading?'not-allowed':'pointer', opacity:loading?.75:1, boxShadow:'0 4px 16px rgba(124,58,237,0.28)', fontFamily:'inherit' }}>
                  {loading ? 'Submitting…' : 'Submit Project Inquiry →'}
                </button>
              </form>
            )}

            {/* QUICK MESSAGE */}
            {tab==='message' && (
              <div style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
                <div style={{ marginBottom:'.5rem' }}>
                  <h3 style={{ fontSize:'1.25rem', color:'#1e1340', marginBottom:'.35rem', display:'flex', alignItems:'center', gap:'.6rem' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                    Quick Message
                  </h3>
                  <p style={{ fontSize:'.84rem', color:'#6b7280' }}>We'll get back to you as soon as possible.</p>
                </div>
                <div><label style={lbl}>Name *</label><input name="name" value={msg.name} onChange={setM} placeholder="Your name" style={inp(mErr.name)} onFocus={focusOn} onBlur={e=>focusOff(e,mErr.name)}/>{mErr.name&&<span style={err}>{mErr.name}</span>}</div>
                <div><label style={lbl}>Email *</label><input name="email" type="email" value={msg.email} onChange={setM} placeholder="you@example.com" style={inp(mErr.email)} onFocus={focusOn} onBlur={e=>focusOff(e,mErr.email)}/>{mErr.email&&<span style={err}>{mErr.email}</span>}</div>
                <div><label style={lbl}>Service Interest</label>
                  <select name="service" value={msg.service} onChange={setM} style={inp(false)} onFocus={focusOn} onBlur={e=>focusOff(e,false)}>
                    <option value="">Select a service…</option>
                    {SERVICES.map(s=><option key={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>Message *</label><textarea name="message" rows={5} value={msg.message} onChange={setM} placeholder="Your message…" style={inp(mErr.message)} onFocus={focusOn} onBlur={e=>focusOff(e,mErr.message)}/>{mErr.message&&<span style={err}>{mErr.message}</span>}</div>
                <button onClick={submitMessage} disabled={loading} style={{ padding:'1rem', borderRadius:'12px', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', border:'none', fontWeight:700, fontSize:'1rem', cursor:loading?'not-allowed':'pointer', opacity:loading?.75:1, boxShadow:'0 4px 16px rgba(124,58,237,0.28)', fontFamily:'inherit' }}>
                  {loading ? 'Sending…' : 'Send Message →'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
