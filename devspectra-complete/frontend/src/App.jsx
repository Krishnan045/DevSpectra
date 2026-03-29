/* App.jsx – Enhanced: cursor-triggered hero image animation, registration system */
import { useState, useEffect, useRef } from 'react';
import Globalstyles from './styles/Globalstyles.jsx';
import Navbar from './Navbar.jsx';
import HeroSlider from './components/HeroSlider.jsx';
import VoiceChatbot from './components/VoiceChatbot.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Services from './pages/Services.jsx';
import Careers from './pages/Careers.jsx';
import { useToast } from './context/ToastContext.jsx';
import './components/Hero.css';

/* ── Cursor-triggered hero image animation ── */
function HeroVisual() {
  const wrapRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, scale: 1 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * 12, y: -dx * 12, scale: 1.04 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, scale: 1 });
    setHovered(false);
  };

  return (
    <div className="hero-right">
      <div
        ref={wrapRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.scale})`,
          transition: hovered ? 'transform .1s ease-out' : 'transform .6s ease',
          cursor: 'pointer',
          willChange: 'transform',
        }}
      >
        <HeroSlider />
      </div>
    </div>
  );
}

function HomePage({ navigate }) {
  const features = [
    { title: 'Innovation', desc: 'Latest tech stacks and AI-driven processes.', icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    )},
    { title: 'Speed', desc: 'High performance and seamless scalability.', icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
    )},
    { title: 'Reliability', desc: '24/7 support ensuring constant uptime.', icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    )},
  ];

  const FEAT_COLORS = [
    { bg:'linear-gradient(135deg,rgba(124,58,237,0.07),rgba(168,85,247,0.04))', border:'rgba(124,58,237,0.15)' },
    { bg:'linear-gradient(135deg,rgba(59,130,246,0.07),rgba(37,99,235,0.04))', border:'rgba(59,130,246,0.15)' },
    { bg:'linear-gradient(135deg,rgba(16,185,129,0.07),rgba(5,150,105,0.04))', border:'rgba(16,185,129,0.15)' },
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for new projects
          </div>
          <h1 style={{ color:'#1e1340', fontSize:'clamp(3.5rem,8.5vw,6rem)', fontWeight:900, letterSpacing:'-0.02em', marginBottom:'1.2rem' }}>
            Dev Spectra
          </h1>
          <p style={{ maxWidth:'480px', color:'#6b7280', fontSize:'1.05rem', lineHeight:1.7, marginBottom:'2.5rem' }}>
            We design and develop modern digital products: responsive websites, progressive web apps (PWA), and cloud-native solutions that convert visitors into customers.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={()=>navigate('contact')}><span>Get Started Now</span></button>
            <button className="btn-filled" onClick={()=>navigate('services')}><span>Our Services →</span></button>
          </div>
        </div>
        <HeroVisual />
      </section>

      {/* Why Choose Us */}
      <section style={{ padding:'6rem 5% 4rem' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'3rem' }}>
          {features.map((f, i) => (
            <div key={f.title} style={{ padding:'2rem', background: FEAT_COLORS[i].bg, border:`1px solid ${FEAT_COLORS[i].border}`, borderRadius:'24px', textAlign:'center', transition:'transform .3s, box-shadow .3s' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow=`0 12px 32px ${FEAT_COLORS[i].border}`; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}>
              <div style={{ display:'flex', justifyContent:'center', marginBottom:'1rem' }}>{f.icon}</div>
              <h3 style={{ fontSize:'1.2rem', fontWeight:800, marginBottom:'.75rem', color:'#1e1340' }}>{f.title}</h3>
              <p style={{ color:'#6b7280', fontSize:'.9rem', lineHeight:1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding:'4rem 5% 8rem' }}>
        <div className="cta-banner" style={{ borderRadius:'32px' }}>
          <h2>Ready to Build Something Extraordinary?</h2>
          <p>Let's turn your vision into a high-performing digital product that stands out from the crowd.</p>
          <div className="cta-btns">
            <button className="btn-filled" onClick={()=>navigate('contact')}>Start Your Project</button>
            <button className="btn-primary" onClick={()=>navigate('about')}><span>Learn About Us</span></button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Footer({ navigate }) {
  const cols = [
    { title:'Company',   links:[{l:'Home',p:'home'},{l:'About',p:'about'},{l:'Services',p:'services'},{l:'Careers',p:'careers'},{l:'Contact',p:'contact'}] },
    { title:'Services',  links:[{l:'Web Design',p:'services'},{l:'E-Commerce',p:'services'},{l:'Cloud Solutions',p:'services'},{l:'AI & ML',p:'services'}] },
    { title:'Resources', links:[{l:'Blog',p:'about'},{l:'Case Studies',p:'services'},{l:'Careers',p:'careers'}] },
  ];
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="nav-logo" style={{ fontSize:'1.2rem', cursor:'pointer' }} onClick={()=>navigate('home')}>
            <span className="logo-icon">
              <img src="/favicon.png" alt="DevSpectra" style={{ width:'70%', height:'70%', objectFit:'contain' }} />
            </span> Dev Spectra
          </div>
          <p>We design and develop modern digital products that convert visitors into customers. Let's build something great together.</p>
          <div className="footer-socials">
            <a href="https://www.instagram.com/devspectra_dm/" target="_blank" rel="noopener noreferrer" className="fsocial instagram" title="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://www.devspectra.online/" target="_blank" rel="noopener noreferrer" className="fsocial facebook" title="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://www.linkedin.com/company/devspectra/" target="_blank" rel="noopener noreferrer" className="fsocial linkedin" title="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>
        {cols.map(col => (
          <div className="footer-col" key={col.title}>
            <h5>{col.title}</h5>
            <ul>{col.links.map(lk => <li key={lk.l}><a onClick={()=>navigate(lk.p)}>{lk.l}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>© 2026 Dev Spectra. All rights reserved.</p>
        <p>Privacy Policy · Terms of Service · Cookie Policy</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState(() => {
    const h = window.location.hash.replace('#','');
    return ['home','about','services','careers','contact'].includes(h) ? h : 'home';
  });

  useEffect(() => {
    const fn = () => {
      const h = window.location.hash.replace('#','');
      if (['home','about','services','careers','contact'].includes(h)) {
        setPage(h);
        window.scrollTo({ top:0, behavior:'smooth' });
      }
    };
    window.addEventListener('hashchange', fn);
    return () => window.removeEventListener('hashchange', fn);
  }, []);

  const navigate = p => {
    window.location.hash = p;
    window.scrollTo({ top:0, behavior:'smooth' });
  };

  return (
    <>
      <Globalstyles />
      <style>{`
        @keyframes spin { to { transform:rotate(360deg); } }
        @keyframes slideInToast { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:none} }
      `}</style>
      <div className="orb orb1"/><div className="orb orb2"/><div className="orb orb3"/>

      <Navbar page={page} navigate={navigate} user={user} setUser={setUser} />

      {page==='home'     && <HomePage navigate={navigate}/>}
      {page==='about'    && <About    navigate={navigate}/>}
      {page==='services' && <Services navigate={navigate}/>}
      {page==='careers'  && <Careers  navigate={navigate}/>}
      {page==='contact'  && <Contact  navigate={navigate}/>}

      <Footer navigate={navigate}/>
      <VoiceChatbot/>
    </>
  );
}
