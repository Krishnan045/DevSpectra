/* Services.jsx – Enhanced with modern icons, colored cards, process boxes */
import { useState } from 'react';
import { FAQS, PRICING } from '../data/data.js';
import { useToast } from '../context/ToastContext.jsx';
import '../styles/InnerPage.css';

const APP_CONFIG = { currency: '₹' };

// Modern SVG service icons
const SERVICE_ICON = ({ type, color = '#7c3aed' }) => {
  const icons = {
    web: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    pwa: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
    cloud: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg>,
    ecomm: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6"/></svg>,
    analytics: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    security: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  };
  return icons[type] || icons.web;
};

const ENHANCED_SERVICES = [
  { type:'web', title:'Responsive Web Design', subtitle:'Pixel-perfect across every device', desc:'Mobile-first websites that adapt beautifully across every screen size and device type, driving higher conversions.', tags:['HTML5','CSS3','Figma'], gradient:'linear-gradient(135deg,rgba(124,58,237,0.08),rgba(168,85,247,0.05))', border:'rgba(124,58,237,0.2)', color:'#7c3aed' },
  { type:'pwa', title:'Progressive Web Apps', subtitle:'Native-app experience on the web', desc:'Fast, reliable, installable PWAs that work offline and deliver lightning-fast experiences for all users.', tags:['React','Service Workers','IndexedDB'], gradient:'linear-gradient(135deg,rgba(59,130,246,0.08),rgba(37,99,235,0.05))', border:'rgba(59,130,246,0.2)', color:'#3b82f6' },
  { type:'cloud', title:'Cloud-Native Solutions', subtitle:'Scalable & containerized infrastructure', desc:'Cloud-native applications deployed on modern infrastructure with auto-scaling, high availability and zero-downtime.', tags:['AWS','Docker','Kubernetes'], gradient:'linear-gradient(135deg,rgba(16,185,129,0.08),rgba(5,150,105,0.05))', border:'rgba(16,185,129,0.2)', color:'#10b981' },
  { type:'ecomm', title:'E-Commerce Development', subtitle:'High-converting online stores', desc:'Seamless discovery flows, inventory management, and modern UI that turn visitors into loyal customers.', tags:['Next.js','Analytics','Inventory'], gradient:'linear-gradient(135deg,rgba(245,158,11,0.08),rgba(217,119,6,0.05))', border:'rgba(245,158,11,0.2)', color:'#f59e0b' },
  { type:'analytics', title:'Analytics & SEO', subtitle:'Data-driven growth strategies', desc:'Increase organic traffic and turn insights into measurable business growth with advanced analytics and SEO.', tags:['GA4','SEMrush','Core Web Vitals'], gradient:'linear-gradient(135deg,rgba(236,72,153,0.08),rgba(219,39,119,0.05))', border:'rgba(236,72,153,0.2)', color:'#ec4899' },
  { type:'security', title:'Security & Performance', subtitle:'Enterprise-grade protection', desc:'Security audits, load optimisation, and performance hardening that fortify your application for production.', tags:['SSL','Lighthouse','OWASP'], gradient:'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(79,70,229,0.05))', border:'rgba(99,102,241,0.2)', color:'#6366f1' },
];

const PROCESS_COLORS = [
  { bg:'linear-gradient(135deg,#7c3aed,#9333ea)', num:'rgba(255,255,255,0.15)' },
  { bg:'linear-gradient(135deg,#3b82f6,#2563eb)', num:'rgba(255,255,255,0.15)' },
  { bg:'linear-gradient(135deg,#10b981,#059669)', num:'rgba(255,255,255,0.15)' },
  { bg:'linear-gradient(135deg,#f59e0b,#d97706)', num:'rgba(255,255,255,0.15)' },
];

const PROCESS_ICONS = [
  <svg key="a" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  <svg key="b" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  <svg key="c" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  <svg key="d" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
];

function FaqList() {
  const [open, setOpen] = useState(null);
  return (
    <div className="faq-list">
      {FAQS.map((f,i) => (
        <div className={`faq-item${open===i?' open':''}`} key={i}>
          <button className="faq-q" onClick={()=>setOpen(open===i?null:i)}>
            {f.q}<span className="faq-arrow">▼</span>
          </button>
          <div className="faq-a">{f.a}</div>
        </div>
      ))}
    </div>
  );
}

export default function Services({ navigate }) {
  const { addToast } = useToast();

  const handleGetStarted = (plan) => {
    if (typeof plan.price !== 'number') addToast('Contact us for Enterprise pricing!','info');
    navigate('contact');
  };

  const handleContactUs = () => navigate('contact');

  return (
    <div className="inner-page page-enter" style={{ paddingTop:'5rem' }}>

      {/* Hero */}
      <section style={{ padding:'5rem 5% 3rem', textAlign:'center', position:'relative' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 40% at 50% 0%,rgba(124,58,237,0.1) 0%,transparent 70%)', pointerEvents:'none' }} />
        <div style={{ display:'inline-flex', alignItems:'center', gap:'.5rem', background:'rgba(124,58,237,0.08)', border:'1px solid rgba(124,58,237,0.2)', borderRadius:'100px', padding:'.4rem 1rem', fontSize:'.8rem', color:'#7c3aed', marginBottom:'1.5rem', fontWeight:600 }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background:'#a855f7', display:'inline-block' }} />
          Our Services
        </div>
        <h1 style={{ fontSize:'clamp(2.2rem,5vw,4rem)', fontWeight:800, lineHeight:1.2, marginBottom:'1rem' }}>
          Everything You Need<br/>
          <span style={{ background:'linear-gradient(135deg,#7c3aed,#ec4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>to Dominate Online</span>
        </h1>
        <p style={{ color:'#6b7280', maxWidth:'550px', margin:'0 auto', lineHeight:1.7 }}>
          From concept to deployment — end-to-end digital solutions engineered for speed, scale, and conversion.
        </p>
      </section>

      {/* Enhanced Service Cards */}
      <section style={{ padding:'2rem 5% 4rem' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:'1.5rem' }}>
          {ENHANCED_SERVICES.map(s => (
            <div key={s.title} style={{ background: s.gradient, border:`1.5px solid ${s.border}`, borderRadius:'24px', padding:'2rem', display:'flex', flexDirection:'column', transition:'transform .3s, box-shadow .3s', cursor:'default' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow=`0 16px 40px ${s.border}`; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
              <div style={{ width:58, height:58, background:`${s.color}20`, borderRadius:'16px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1.2rem' }}>
                <SERVICE_ICON type={s.type} color={s.color} />
              </div>
              <h3 style={{ marginBottom:'.3rem', fontSize:'1.1rem', fontWeight:700, color:'#1e1340' }}>{s.title}</h3>
              <p style={{ fontSize:'.8rem', fontWeight:600, color: s.color, marginBottom:'.8rem' }}>{s.subtitle}</p>
              <p style={{ color:'#6b7280', fontSize:'.9rem', lineHeight:1.7, flex:1 }}>{s.desc}</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'.4rem', marginTop:'1.2rem' }}>
                {s.tags.map(t => (
                  <span key={t} style={{ background:`${s.color}15`, border:`1px solid ${s.border}`, borderRadius:'100px', padding:'.2rem .7rem', fontSize:'.75rem', color: s.color, fontWeight:600 }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding:'4rem 5%', background:'rgba(124,58,237,0.04)' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto', textAlign:'center' }}>
          <div className="section-tag">Pricing</div>
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p style={{ color:'#6b7280', maxWidth:'500px', margin:'0 auto 3rem', lineHeight:1.7 }}>All prices in Indian Rupees. No hidden fees. No surprises.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'1.5rem' }}>
            {PRICING.map(plan => (
              <div key={plan.name} style={{ background: plan.featured ? 'linear-gradient(135deg,rgba(124,58,237,0.12),rgba(168,85,247,0.08))' : 'linear-gradient(135deg,#f0ebff,#ece6ff)', border:`2px solid ${plan.featured?'#7c3aed':'rgba(124,58,237,0.15)'}`, borderRadius:'20px', padding:'2.5rem 2rem', position:'relative', display:'flex', flexDirection:'column', gap:'.5rem', boxShadow:'0 4px 20px rgba(124,58,237,0.07)' }}>
                {plan.featured && <div style={{ position:'absolute', top:'-1px', left:'50%', transform:'translateX(-50%)', background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', padding:'.25rem 1rem', borderRadius:'0 0 10px 10px', fontSize:'.75rem', fontWeight:700 }}>MOST POPULAR</div>}
                <h3 style={{ fontSize:'1.3rem', fontWeight:700, color:'#1e1340' }}>{plan.name}</h3>
                <div style={{ fontSize:'2.8rem', fontWeight:900, color: plan.featured?'#7c3aed':'#1e1340', lineHeight:1 }}>
                  {typeof plan.price==='number' ? `${APP_CONFIG.currency}${plan.price.toLocaleString('en-IN')}` : plan.price}
                  <span style={{ fontSize:'.9rem', color:'#94a3b8', fontWeight:400 }}>{plan.per}</span>
                </div>
                <ul style={{ listStyle:'none', padding:0, margin:'1.5rem 0', display:'flex', flexDirection:'column', gap:'.75rem', flex:1 }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display:'flex', alignItems:'center', gap:'.6rem', fontSize:'.9rem', color:'#4b5563' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#22c55e"/><path d="M8 12l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> {f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => typeof plan.price==='number' ? navigate('contact') : handleContactUs()} style={{ width:'100%', padding:'.9rem', borderRadius:'12px', border: plan.featured?'none':'1.5px solid rgba(124,58,237,0.3)', background: plan.featured?'linear-gradient(135deg,#7c3aed,#a855f7)':'rgba(255,255,255,0.9)', color: plan.featured?'#fff':'#7c3aed', fontWeight:700, cursor:'pointer', fontSize:'.95rem', transition:'all .2s', fontFamily:'inherit' }}>
                  {typeof plan.price==='number' ? 'Get Started →' : 'Contact Us →'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process – enhanced colored boxes */}
      <section style={{ padding:'6rem 5%' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:'4rem' }}>
            <div className="section-tag">Our Process</div>
            <h2 className="section-title">How We Bring Your Vision to Life</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:'2rem' }}>
            {[
              { step:'01', title:'Discover', desc:'We dive deep into your goals, audience, and market to map out the perfect strategy.' },
              { step:'02', title:'Design', desc:'Crafting intuitive, high-fidelity prototypes that define the user experience.' },
              { step:'03', title:'Develop', desc:'Writing clean, scalable code using the latest technologies and frameworks.' },
              { step:'04', title:'Deploy', desc:'Vigorous testing followed by a seamless launch and ongoing optimisation.' }
            ].map((p, i) => {
              const pc = PROCESS_COLORS[i];
              return (
                <div key={p.step} style={{ padding:'2.2rem', background: pc.bg, borderRadius:'24px', position:'relative', overflow:'hidden', color:'#fff', boxShadow:`0 8px 32px ${pc.bg.includes('7c3aed')?'rgba(124,58,237,0.25)':pc.bg.includes('3b82f6')?'rgba(59,130,246,0.25)':pc.bg.includes('10b981')?'rgba(16,185,129,0.25)':'rgba(245,158,11,0.25)'}` }}>
                  <div style={{ fontSize:'4.5rem', fontWeight:900, color: pc.num, position:'absolute', top:'.5rem', right:'1.2rem', lineHeight:1 }}>{p.step}</div>
                  <div style={{ marginBottom:'1.2rem' }}>{PROCESS_ICONS[i]}</div>
                  <h4 style={{ fontSize:'1.25rem', fontWeight:800, marginBottom:'.75rem', color:'#fff' }}>{p.title}</h4>
                  <p style={{ color:'rgba(255,255,255,0.85)', fontSize:'.9rem', lineHeight:1.6 }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding:'5rem 5%' }}>
        <div style={{ maxWidth:'800px', margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:'3rem' }}>
            <div className="section-tag">FAQ</div>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <FaqList />
        </div>
      </section>
    </div>
  );
}
