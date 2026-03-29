/* About.jsx – Enhanced with smooth float animation on images, modern icons */
import { SKILLS_DATA, VALUES } from '../data/data.js';
import '../styles/InnerPage.css';
import aboutImg from '../images/about_innovation.png';

const FLOAT_STYLE = `
@keyframes floatUpDown {
  0%,100% { transform: translateY(0px); }
  50%      { transform: translateY(-18px); }
}
@keyframes floatUpDownAlt {
  0%,100% { transform: translateY(0px) rotate(-1deg); }
  50%      { transform: translateY(-12px) rotate(1deg); }
}
.about-float-img { animation: floatUpDown 5s ease-in-out infinite; }
.about-float-alt  { animation: floatUpDownAlt 6.5s ease-in-out infinite; }
`;

const VALUE_COLORS = [
  { bg:'linear-gradient(135deg,rgba(124,58,237,0.1),rgba(168,85,247,0.06))', border:'rgba(124,58,237,0.2)', iconBg:'rgba(124,58,237,0.15)', iconColor:'#7c3aed' },
  { bg:'linear-gradient(135deg,rgba(16,185,129,0.08),rgba(5,150,105,0.05))', border:'rgba(16,185,129,0.2)', iconBg:'rgba(16,185,129,0.15)', iconColor:'#10b981' },
  { bg:'linear-gradient(135deg,rgba(59,130,246,0.08),rgba(37,99,235,0.05))', border:'rgba(59,130,246,0.2)', iconBg:'rgba(59,130,246,0.15)', iconColor:'#3b82f6' },
  { bg:'linear-gradient(135deg,rgba(245,158,11,0.08),rgba(217,119,6,0.05))', border:'rgba(245,158,11,0.2)', iconBg:'rgba(245,158,11,0.15)', iconColor:'#f59e0b' },
];

// Modern SVG icons for values
const VALUE_ICONS = {
  'Impact-First': (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
    </svg>
  ),
  'Craft & Quality': (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41"/><path d="M4.93 4.93l1.41 1.41"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M20 12h2"/><path d="M2 12h2"/><path d="M19.07 19.07l-1.41-1.41"/><path d="M4.93 19.07l1.41-1.41"/>
    </svg>
  ),
  'True Partnership': (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
  'Continuous Growth': (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
};

export default function About() {
  return (
    <div className="inner-page page-enter" style={{ paddingTop:'7rem' }}>
      <style>{FLOAT_STYLE}</style>

      {/* ── Who We Are ── */}
      <section style={{ padding:'4rem 5% 6rem' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(400px,1fr))', gap:'4rem', alignItems:'center' }}>

          {/* Floating image */}
          <div style={{ position:'relative', display:'flex', justifyContent:'center', alignItems:'center' }}>
            <div className="about-float-img" style={{ position:'relative', borderRadius:'32px', overflow:'hidden', boxShadow:'0 25px 50px -12px rgba(124,58,237,0.25)', width:'100%' }}>
              <img src={aboutImg} alt="Innovation at Dev Spectra" style={{ width:'100%', height:'auto', display:'block' }} />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(124,58,237,0.3) 0%,transparent 100%)', pointerEvents:'none' }} />
              <div style={{ position:'absolute', bottom:'2rem', right:'2rem', background:'#fff', padding:'1.2rem 2rem', borderRadius:'16px', boxShadow:'0 20px 25px -5px rgba(0,0,0,0.1)', textAlign:'center' }}>
                <div style={{ fontSize:'1.8rem', fontWeight:900, color:'#7c3aed' }}>120+</div>
                <div style={{ fontSize:'.8rem', color:'#6b7280', fontWeight:600 }}>Projects Delivered</div>
              </div>
            </div>
            {/* Floating accent orbs */}
            <div className="about-float-alt" style={{ position:'absolute', top:-20, left:-20, width:80, height:80, background:'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(168,85,247,0.1))', borderRadius:'50%', zIndex:-1 }} />
            <div className="about-float-img" style={{ position:'absolute', bottom:-16, right:-16, width:56, height:56, background:'linear-gradient(135deg,rgba(236,72,153,0.15),rgba(168,85,247,0.1))', borderRadius:'50%', zIndex:-1, animationDelay:'1.5s' }} />
          </div>

          {/* Content */}
          <div className="about-content">
            <div className="section-tag">About Company</div>
            <h1 style={{ fontSize:'clamp(2rem,4.5vw,3rem)', fontWeight:800, lineHeight:1.2, marginBottom:'1.2rem', color:'#1e1340' }}>
              We Build Digital Products <br/>
              <span style={{ background:'linear-gradient(135deg,#7c3aed,#ec4899)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>That Actually Work</span>
            </h1>
            <p style={{ color:'#6b7280', lineHeight:1.8, marginBottom:'1.2rem', fontSize:'1rem' }}>
              Founded in 2016, Dev Spectra has helped over 120 companies bring their digital visions to life. We combine strategic thinking with technical excellence to deliver products that drive real business results.
            </p>
            <p style={{ color:'#6b7280', lineHeight:1.8, marginBottom:'2.5rem' }}>
              Our remote-first team spans 8 countries, bringing diverse perspectives and world-class expertise to every engagement.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:'1.2rem' }}>
              {SKILLS_DATA.map(s => (
                <div key={s.label}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.5rem', fontSize:'.9rem', fontWeight:600, color:'#1e1340' }}>
                    <span>{s.label}</span><span>{s.pct}%</span>
                  </div>
                  <div style={{ height:'8px', background:'rgba(124,58,237,0.1)', borderRadius:'100px', overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${s.pct}%`, background:'linear-gradient(90deg,#7c3aed,#ec4899)', borderRadius:'100px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Crafting the Digital Future ── */}
      <section style={{ padding:'4rem 5%', textAlign:'center' }}>
        <div style={{ maxWidth:'850px', margin:'0 auto' }}>
          <h2 style={{ fontSize:'2rem', fontWeight:800, color:'#1e1340', marginBottom:'1.5rem' }}>Crafting the Digital Future</h2>
          <p style={{ color:'#6b7280', fontSize:'1.1rem', lineHeight:1.8, marginBottom:'1.5rem' }}>
            Since 2016, Dev Spectra has been at the forefront of digital transformation. We don't just write code; we engineer experiences that solve complex business challenges and delight users worldwide.
          </p>
          <p style={{ color:'#6b7280', lineHeight:1.8 }}>
            Our strategy-first approach ensures that every great product starts with a deep understanding of the user journey combined with top-tier technical craft.
          </p>
        </div>
      </section>

      {/* ── Mission & Vision with floating icons ── */}
      <section style={{ padding:'6rem 5%', background:'rgba(124,58,237,0.03)' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'3rem' }}>
          {[
            { title:'Our Mission', icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>, text:'To empower businesses through innovative technology solutions that drive growth, efficiency, and exceptional user value in an ever-evolving digital landscape.', clsName:'about-float-img', animDelay:'0s' },
            { title:'Our Vision', icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>, text:'To be the global benchmark for excellence in digital product engineering, recognized for our commitment to quality, innovation, and long-term client success.', clsName:'about-float-alt', animDelay:'1s' },
          ].map(({ title, icon, text, clsName, animDelay }) => (
            <div key={title} style={{ padding:'3rem', background:'#fff', borderRadius:'32px', border:'1px solid rgba(124,58,237,0.1)', boxShadow:'0 10px 30px rgba(0,0,0,0.02)' }}>
              <div className={clsName} style={{ width:'4rem', height:'4rem', background:'rgba(124,58,237,0.1)', borderRadius:'16px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'2rem', animationDelay: animDelay }}>
                {icon}
              </div>
              <h3 style={{ fontSize:'1.5rem', fontWeight:800, marginBottom:'1rem' }}>{title}</h3>
              <p style={{ color:'#6b7280', lineHeight:1.8 }}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Our Values with colored cards & modern icons ── */}
      <section style={{ padding:'8rem 5%' }}>
        <div style={{ textAlign:'center', marginBottom:'4rem' }}>
          <div className="section-tag">Core Values</div>
          <h2 className="section-title">What Drives Our Success</h2>
        </div>
        <div className="values-grid" style={{ maxWidth:'1200px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:'2rem' }}>
          {VALUES.map((v, i) => {
            const c = VALUE_COLORS[i % VALUE_COLORS.length];
            return (
              <div key={v.title} className="value-item" style={{ padding:'2rem', textAlign:'center', borderRadius:'24px', background: c.bg, border:`1px solid ${c.border}`, boxShadow:'0 4px 20px rgba(0,0,0,0.04)' }}>
                <div className="vi-icon" style={{ width:60, height:60, borderRadius:'16px', background: c.iconBg, display:'flex', alignItems:'center', justifyContent:'center', color: c.iconColor, margin:'0 auto 1rem' }}>
                  {VALUE_ICONS[v.title] || <span style={{fontSize:'1.8rem'}}>{v.icon}</span>}
                </div>
                <h4 style={{ fontSize:'1.2rem', fontWeight:700, marginBottom:'.75rem', color:'#1e1340' }}>{v.title}</h4>
                <p style={{ color:'#6b7280', fontSize:'.9rem', lineHeight:1.6 }}>{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
