const Globalstyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

    html, body {
      max-width: 100vw;
      overflow-x: hidden;
      scroll-behavior: smooth;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    body {
      padding-bottom: env(safe-area-inset-bottom);
    }

    .btn-primary {
      display:inline-flex;align-items:center;gap:.5rem;
      padding:.85rem 2.2rem;border-radius:999px;
      border:1.5px solid rgba(124,58,237,.35);
      color:#1e1340;background:transparent;
      font-size:1rem;font-weight:500;cursor:pointer;
      transition:background .25s,border-color .25s,transform .2s,box-shadow .25s;
      position:relative;overflow:hidden;
    }
    .btn-primary::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,#7C3AED,#EC4899);opacity:0;transition:opacity .3s;}
    .btn-primary:hover::before{opacity:1;}
    .btn-primary:hover{border-color:transparent;box-shadow:0 8px 30px rgba(124,58,237,.25);transform:translateY(-2px);}
    .btn-primary span{position:relative;color:#1e1340;}
    .btn-primary:hover span{color:#fff;}

    .btn-filled {
      display:inline-flex;align-items:center;gap:.5rem;
      padding:.85rem 2.2rem;border-radius:999px;border:none;
      background:linear-gradient(135deg,#7C3AED,#9333EA);
      color:#fff;font-size:1rem;font-weight:600;cursor:pointer;
      transition:transform .2s,box-shadow .25s;
      box-shadow:0 4px 20px rgba(124,58,237,.25);
    }
    .btn-filled:hover{transform:translateY(-2px);box-shadow:0 8px 35px rgba(124,58,237,.35);}

    section{padding:6rem 5%;position:relative;padding-bottom:calc(6rem + env(safe-area-inset-bottom));}
    .section-tag{display:inline-flex;align-items:center;gap:.5rem;font-size:.8rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#C084FC;margin-bottom:1rem;}
    .section-tag::before{content:'';width:20px;height:2px;background:#C084FC;}
    .section-title{font-size:clamp(1.8rem,5vw,3rem);font-weight:800;line-height:1.15;letter-spacing:-.025em;margin-bottom:1rem;}
    .section-sub{color:rgba(30,19,64,.55);font-size:1.05rem;line-height:1.7;max-width:520px;}

    .service-card{
      background:linear-gradient(135deg,#f0ebff,#ece6ff);border:1px solid rgba(124,58,237,0.15);
      border-radius:20px;padding:2rem;
      transition:transform .3s,box-shadow .3s,background .3s;
      position:relative;overflow:hidden;box-shadow:0 2px 16px rgba(124,58,237,.06);
    }
    .service-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#7C3AED,#EC4899);transform:scaleX(0);transform-origin:left;transition:transform .4s;}
    .service-card:hover::before{transform:scaleX(1);}
    .service-card:hover{transform:translateY(-6px);box-shadow:0 12px 40px rgba(124,58,237,.12);background:rgba(255,255,255,1);}
    .service-card h3{font-size:1.2rem;font-weight:700;margin-bottom:.6rem;color:#1e1340;}
    .service-card p{color:#6b7280;font-size:.9rem;line-height:1.6;}
    .tag{font-size:.72rem;padding:.25rem .7rem;border-radius:999px;border:1px solid rgba(124,58,237,0.15);color:#7c3aed;}

    .services-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem;margin-top:3.5rem;}
    .testi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem;margin-top:3rem;}
    .pricing-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem;margin-top:3rem;}
    .team-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1.5rem;margin-top:3rem;}
    .values-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem;max-width:900px;}

    .testi-card{background:linear-gradient(135deg,#f0ebff,#ece6ff);border:1px solid rgba(124,58,237,0.15);border-radius:20px;padding:1.75rem;transition:transform .3s;box-shadow:0 2px 12px rgba(124,58,237,.06);}
    .testi-card:hover{transform:translateY(-4px);}
    .testi-stars{color:#FBBF24;font-size:.9rem;margin-bottom:.8rem;}
    .testi-card p{color:#6b7280;font-size:.88rem;line-height:1.7;font-style:italic;}
    .testi-author{display:flex;align-items:center;gap:.75rem;margin-top:1.25rem;}
    .testi-avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#7C3AED,#EC4899);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.85rem;color:#fff;}
    .testi-name{font-weight:700;font-size:.88rem;}
    .testi-company{font-size:.75rem;color:rgba(30,19,64,.55);}

    .pricing-card{background:linear-gradient(135deg,#f0ebff,#ece6ff);border:1px solid rgba(124,58,237,0.15);border-radius:24px;padding:2.5rem 2rem;position:relative;overflow:hidden;transition:transform .3s,box-shadow .3s;box-shadow:0 2px 12px rgba(124,58,237,.06);}
    .pricing-card.featured{background:linear-gradient(135deg,rgba(124,58,237,.2),rgba(147,51,234,.1));border-color:#7c3aed;box-shadow:0 0 40px rgba(124,58,237,.2);}
    .pricing-card:hover{transform:translateY(-6px);}
    .featured-badge{position:absolute;top:1.5rem;right:1.5rem;background:linear-gradient(135deg,#7C3AED,#EC4899);color:#fff;font-size:.72rem;font-weight:700;letter-spacing:.08em;padding:.3rem .8rem;border-radius:999px;}
    .pricing-card h3{font-size:1.1rem;font-weight:700;margin-bottom:.5rem;}
    .pricing-price{font-family:'Syne',sans-serif;font-size:3rem;font-weight:800;line-height:1;margin:1rem 0 .25rem;}
    .pricing-price sup{font-size:1.5rem;vertical-align:super;}
    .pricing-per{color:rgba(30,19,64,.55);font-size:.85rem;margin-bottom:1.5rem;}
    .pricing-features{list-style:none;display:flex;flex-direction:column;gap:.7rem;margin-bottom:2rem;}
    .pricing-features li{font-size:.88rem;color:#4b5563;display:flex;align-items:center;gap:.5rem;}
    .pricing-features li::before{content:'✓';color:#A3E635;font-weight:700;}

    .faq-list{max-width:720px;margin:3rem auto 0;display:flex;flex-direction:column;gap:1rem;}
    .faq-item{background:linear-gradient(135deg,#f0ebff,#ece6ff);border:1px solid rgba(124,58,237,0.15);border-radius:14px;overflow:hidden;transition:border-color .3s;box-shadow:0 2px 8px rgba(124,58,237,.04);}
    .faq-item.open{border-color:#7c3aed;}
    .faq-q{width:100%;background:none;border:none;color:#1e1340;font-family:'DM Sans',sans-serif;font-size:.95rem;font-weight:600;text-align:left;padding:1.25rem 1.5rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:1rem;}
    .faq-arrow{transition:transform .3s;font-size:.75rem;flex-shrink:0;}
    .faq-item.open .faq-arrow{transform:rotate(180deg);}
    .faq-a{max-height:0;overflow:hidden;transition:max-height .4s cubic-bezier(.77,0,.18,1),padding .3s;color:#6b7280;font-size:.88rem;line-height:1.7;padding:0 1.5rem;}
    .faq-item.open .faq-a{max-height:300px;padding:0 1.5rem 1.25rem;}

    .cta-banner{
      margin:0 5%;border-radius:28px;
      background:linear-gradient(135deg,#ede6ff 0%,#e4d9ff 40%,#dccfff 100%);
      border:1px solid rgba(124,58,237,0.15);padding:5rem 4rem;text-align:center;
      position:relative;overflow:hidden;box-shadow:0 8px 40px rgba(124,58,237,.1);
    }
    .cta-banner::before{content:'';position:absolute;width:500px;height:500px;border-radius:50%;background:rgba(124,58,237,.06);top:-150px;right:-100px;pointer-events:none;}
    .cta-banner h2{font-size:clamp(2rem,4vw,3rem);font-weight:800;margin-bottom:1rem;color:#1e1340;}
    .cta-banner p{color:#4b5563;max-width:500px;margin:0 auto 2.5rem;line-height:1.7;}
    .cta-btns{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;}

    .team-card{background:linear-gradient(135deg,#f0ebff,#ece6ff);border:1px solid rgba(124,58,237,0.15);border-radius:20px;padding:2rem 1.5rem;text-align:center;transition:transform .3s,box-shadow .3s;box-shadow:0 2px 12px rgba(124,58,237,.06);}
    .team-card:hover{transform:translateY(-6px);box-shadow:0 12px 40px rgba(124,58,237,.12);}
    .team-avatar{width:72px;height:72px;border-radius:50%;margin:0 auto 1rem;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:800;color:#fff;}
    .team-card h4{font-size:1rem;font-weight:700;}
    .team-card .role{font-size:.8rem;color:#C084FC;margin:.25rem 0;}
    .team-card p{font-size:.8rem;color:#6b7280;margin-top:.5rem;line-height:1.55;}

    .value-item{background:linear-gradient(135deg,#f0ebff,#ece6ff);border:1px solid rgba(124,58,237,0.15);border-radius:14px;padding:1.1rem;box-shadow:0 2px 12px rgba(124,58,237,.06);transition:transform .3s,box-shadow .3s;}
    .value-item:hover{transform:translateY(-4px);box-shadow:0 8px 28px rgba(124,58,237,.12);}
    .value-item .vi-icon{font-size:1.4rem;margin-bottom:.5rem;}
    .value-item h4{font-size:.95rem;font-weight:700;margin-bottom:.3rem;color:#1e1340;}
    .value-item p{font-size:.8rem;color:#4b5563;}

    .contact-grid{display:grid;grid-template-columns:1fr 1.3fr;gap:4rem;margin-top:3rem;align-items:start;}

    .skill-bar-item label{display:flex;justify-content:space-between;font-size:.85rem;margin-bottom:.4rem;color:#4b5563;}
    .skill-bar-track{height:6px;background:rgba(124,58,237,.08);border-radius:3px;overflow:hidden;}
    .skill-bar-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,#7C3AED,#EC4899);transition:width 1.2s cubic-bezier(.77,0,.18,1);}

    .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center;margin-top:3rem;}
    .about-visual{position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(135deg,#3B0764,#7C3AED);min-height:420px;display:flex;align-items:center;justify-content:center;}
    .about-floats{position:absolute;inset:0;pointer-events:none;}
    .float-card{position:absolute;background:rgba(255,255,255,.95);backdrop-filter:blur(12px);border:1px solid rgba(124,58,237,0.2);border-radius:14px;padding:.85rem 1.2rem;font-size:.82rem;font-weight:600;color:#4b5563;box-shadow:0 4px 20px rgba(124,58,237,.12);}
    .float-card.top-left{top:12%;left:8%;}
    .float-card.bottom-right{bottom:12%;right:8%;}
    .float-card .fc-num{font-size:1.5rem;font-weight:800;color:#7c3aed;margin-bottom:2px;}

    footer{padding:4rem 5% 2rem;border-top:1px solid rgba(124,58,237,0.1);background:#faf8ff;}
    .footer-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:3rem;margin-bottom:3rem;}
    .footer-brand p{color:#6b7280;font-size:.88rem;line-height:1.7;margin:.75rem 0 1.25rem;}
    .footer-socials{display:flex;gap:.75rem;}
    .fsocial{width:36px;height:36px;border-radius:10px;border:1px solid rgba(124,58,237,0.15);display:flex;align-items:center;justify-content:center;font-size:.8rem;color:#6b7280;text-decoration:none;cursor:pointer;transition:all .3s ease;}
    .fsocial:hover{transform:translateY(-3px);box-shadow:0 8px 15px rgba(0,0,0,0.1);color:#fff;}
    
    .fsocial.instagram{background:radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%);border-color:transparent;color:#fff;}
    .fsocial.facebook{background:#1877F2;border-color:#1877F2;color:#fff;}
    .fsocial.linkedin{background:#0A66C2;border-color:#0A66C2;color:#fff;}
    
    .fsocial.instagram:hover{opacity:0.9;}
    .fsocial.facebook:hover{background:#145dbf;}
    .fsocial.linkedin:hover{background:#084d94;}
    .footer-col h5{font-family:'Syne',sans-serif;font-size:.85rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:1rem;}
    .footer-col ul{list-style:none;display:flex;flex-direction:column;gap:.6rem;}
    .footer-col ul li a{color:#6b7280;font-size:.88rem;text-decoration:none;cursor:pointer;transition:color .2s;}
    .footer-col ul li a:hover{color:#7c3aed;}
    .footer-bottom{border-top:1px solid rgba(124,58,237,0.1);padding-top:1.5rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;}
    .footer-bottom p{color:#6b7280;font-size:.82rem;}

    @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
    @keyframes floatOrb{0%,100%{transform:translate(0,0)}33%{transform:translate(30px,-30px)}66%{transform:translate(-20px,20px)}}
    @keyframes morphBlob{0%,100%{border-radius:60% 40% 55% 45%/45% 55% 40% 60%;transform:rotate(0)}25%{border-radius:40% 60% 45% 55%/55% 45% 60% 40%;transform:rotate(5deg)}50%{border-radius:55% 45% 60% 40%/40% 60% 45% 55%;transform:rotate(-3deg)}75%{border-radius:45% 55% 40% 60%/60% 40% 55% 45%;transform:rotate(4deg)}}
    @keyframes slideInToast{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:none}}
    @keyframes spin{to{transform:rotate(360deg)}}

    .page-enter{animation:fadeUp .45s ease both;}
    .orb{position:fixed;border-radius:50%;pointer-events:none;filter:blur(100px);opacity:.08;z-index:-1;}
    .orb1{width:400px;height:400px;background:#7C3AED;top:10%;left:-100px;animation:floatOrb 12s ease-in-out infinite;}
    .orb2{width:350px;height:350px;background:#EC4899;bottom:10%;right:-80px;animation:floatOrb 15s ease-in-out infinite reverse;}
    .orb3{width:250px;height:250px;background:#6366F1;top:50%;left:40%;animation:floatOrb 10s ease-in-out infinite 3s;}

    /* ── Responsive ── */
    @media(max-width:1024px){
      .footer-grid{grid-template-columns:1fr 1fr;gap:2.5rem;}
      .about-grid{grid-template-columns:1fr;gap:2.5rem;}
      .contact-grid{grid-template-columns:1fr;}
      .hero{flex-direction:column;padding:6rem 5% 3rem;min-height:auto;gap:2rem;text-align:center;}
      .hero-content{max-width:100%;}
      .hero-content p{margin:0 auto 2rem;}
      .hero-ctas{justify-content:center;}
      .hero-right{max-width:100%;width:100%;}
      .cta-banner{margin:0;border-radius:0;padding:4rem 5%;}
    }
    @media(max-width:768px){
      section{padding:4rem 5%;}
      .services-grid{grid-template-columns:repeat(2,1fr);}
      .pricing-grid{grid-template-columns:1fr;max-width:380px;margin-left:auto;margin-right:auto;}
      .testi-grid{grid-template-columns:1fr;}
      .values-grid{grid-template-columns:1fr 1fr;}
      .team-grid{grid-template-columns:repeat(2,1fr);}
    }
    @media(max-width:580px){
      section{padding:3rem 4%;}
      .footer-grid{grid-template-columns:1fr;gap:1.5rem;}
      .footer-bottom{flex-direction:column;text-align:center;gap:.5rem;}
      .cta-banner{padding:3rem 4%;}
      .cta-banner h2{font-size:clamp(1.6rem,5vw,2.2rem);}
      .cta-btns{flex-direction:column;align-items:center;}
      .services-grid{grid-template-columns:1fr;}
      .team-grid{grid-template-columns:1fr 1fr;}
      .values-grid{grid-template-columns:1fr;}
      .hero h1{font-size:clamp(2rem,7vw,3rem);}
      .hero p{font-size:.95rem;}
      .hero-ctas{flex-direction:column;align-items:center;gap:.75rem;}
      .btn-primary,.btn-filled{padding:.75rem 1.5rem;font-size:.9rem;}
    }
    @media(max-width:380px){
      .hero h1{font-size:1.85rem;}
      .section-title{font-size:1.7rem;}
      .about-visual{min-height:280px;}
    }
    
    /* ── iOS/Mobile Specific Optimizations ── */
    input, select, textarea { font-size: 16px !important; }
    button, a { -webkit-tap-highlight-color: transparent; }
  `}</style>
);
export default Globalstyles;
