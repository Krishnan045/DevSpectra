/* VoiceChatbot.jsx – Total Awareness Expert Edition */
import { useState, useEffect, useRef, useCallback } from 'react';
import { SERVICES, PRICING, TEAM_MEMBERS, JOB_OPENINGS } from '../data/data.js';
import voiceAvatar from '../images/voice_assistant_avatar.png';
import './VoiceChatbot.css';

const KB = [
  {
    id: 'what-is-devspectra', kw: ['dev spectra', 'what is', 'about you', 'company details'],
    ans: () => `Dev Spectra is a premium digital product agency founded in 2016. We offer 6 end-to-end services, from responsive web design to cloud-native solutions, delivered via our signature 4-step engineering blueprint. We are currently hiring for 6 active roles and have 3 upcoming openings, supported by 8 elite perks including a 50,000 rupee learning budget. Our mission is to scale businesses across 22 countries with high-performance technology.`
  },
  {
    id: 'services-all', kw: ['services', 'what you provide', 'offerings', 'what do you do'],
    ans: () => `We provide 6 core services: Responsive Web Design, Progressive Web Design, Cloud-Native Solutions, E-Commerce Development, Analytics and SEO, and Security and Performance hardened for scale.`
  },
  {
    id: 'process-details', kw: ['process', 'how you work', 'blueprint', 'steps', 'methodology'],
    ans: () => `Our process is a signature 4-step engineering blueprint. First is Discover, where we map goals and audience. Second is Design, crafting high-fidelity prototypes in Figma. Third is Develop, writing clean, scalable code. Fourth is Deploy, consisting of rigorous testing and seamless launch.`
  },
  {
    id: 'pricing-starter', kw: ['starter plan', 'basic plan', 'cheap plan'],
    ans: () => `Our Starter plan is 999 Indian Rupees. It includes a 5-page responsive website, basic SEO setup, and 3 revisions, with a 2-week delivery timeline.`
  },
  {
    id: 'pricing-growth', kw: ['growth plan', 'popular plan', 'standard plan'],
    ans: () => `The Growth plan is 2,499 Indian Rupees. It features up to 15 pages, PWA support, advanced SEO, an analytics dashboard, and priority support with unlimited revisions.`
  },
  {
    id: 'pricing-enterprise', kw: ['enterprise plan', 'custom solution', 'large scale'],
    ans: () => `Our Enterprise solutions are custom-priced. They offer unlimited pages, cloud-native builds, full DevOps support, a dedicated project manager, and 24/7 priority assistance.`
  },
  {
    id: 'services-web', kw: ['web design', 'responsive', 'websites'],
    ans: () => `We build pixel-perfect, mobile-first websites using React and Figma that adapt beautifully across every device to drive higher conversions.`
  },
  {
    id: 'services-pwa', kw: ['pwa', 'progressive', 'native app', 'offline'],
    ans: () => `Our Progressive Web Apps deliver a native-app experience on the web. They are fast, reliable, and work offline using Service Workers and IndexedDB.`
  },
  {
    id: 'services-cloud', kw: ['cloud', 'aws', 'docker', 'kubernetes', 'infrastructure'],
    ans: () => `We provide cloud-native solutions using AWS, Docker, and Kubernetes for scalable, containerized applications with high availability and auto-scaling.`
  },
  {
    id: 'services-ecomm', kw: ['e-commerce', 'online store', 'shopping'],
    ans: () => `We develop high-converting e-commerce platforms with Next.js, featuring seamless discovery flows, inventory management, and modern user interfaces.`
  },
  {
    id: 'services-seo', kw: ['seo', 'analytics', 'ga4', 'traffic'],
    ans: () => `Our data-driven SEO and analytics strategies use GA4 and Core Web Vitals to increase organic traffic and turn insights into measurable growth.`
  },
  {
    id: 'services-security', kw: ['security', 'audit', 'performance', 'ssl'],
    ans: () => `We perform enterprise-grade security audits, load optimization, and performance hardening using OWASP standards and Lighthouse audits.`
  },
  {
    id: 'ceo-profile', kw: ['ceo', 'arjun krishnan', 'arjun krishna', 'arjun krishan', 'arjun', 'arjin', 'arjan', 'founder', 'who is arjun', 'qualification of arjun', 'background of arjun'],
    ans: () => `Arjun Krishnan is our CEO and Founder. An IIT Madras alumnus and former Google engineer with over 10 years of experience in product engineering, he specializes in building global-scale digital products. Recognized in Forbes 30 Under 30, Arjun brings deep technical expertise and strategic leadership to Dev Spectra, having previously led engineering teams at top-tier tech giants.`
  },
  {
    id: 'cto-profile', kw: ['cto', 'priya rajendran', 'priya rajendira', 'priya rajendrin', 'priya', 'architect', 'who is priya', 'qualification of priya', 'priya background'],
    ans: () => `Priya Rajendran is our CTO and Lead Architect. A NIT Trichy graduate and Top 50 Women in Tech India awardee, she is a world-renowned expert in distributed systems and systems architecture. Priya has successfully architected and scaled platforms serving over 10 million users, ensuring maximum reliability and high-performance infrastructure.`
  },
  {
    id: 'design-lead', kw: ['rahul subramanian', 'rahul subramanyam', 'rahul', 'design head', 'ux lead', 'who is rahul', 'qualification of rahul'],
    ans: () => `Rahul Subramanian is our Head of Design. With over 8 years of experience crafting premium user experiences for Fortune 500 companies and visionary startups, he ensures every project meets the highest standards of digital craft. Recognized as an Awwwards Nominee in 2023, Rahul excels in high-fidelity prototyping and strategic UI/UX research.`
  },
  {
    id: 'ai-lead', kw: ['sneha selvam', 'snehs selvam', 'sneha', 'snehs', 'sneha selvan', 'ai lead', 'ml lead', 'who is sneha', 'qualification of sneha'],
    ans: () => `Sneha Selvam is our AI and ML Lead. She holds a prestigious PhD from the Indian Institute of Science and has published 12 groundbreaking research papers in Natural Language Processing, Computer Vision, and Generative Intelligence. An expert in Large Language Models and predictive analytics, Sneha won the Best Paper award at ICML 2023 and leads our most complex algorithmic development projects.`
  },
  {
    id: 'devops-lead', kw: ['karthik pandian', 'karthik pandiyan', 'karthik', 'devops', 'aws hero', 'who is karthik', 'qualification of karthik'],
    ans: () => `Karthik Pandian is our DevOps Engineer and is recognized as an AWS Hero 2023. Multi-cloud certified and a specialist in zero-downtime deployment strategies, he holds the company record for the most seamless infrastructure transitions. Karthik specializes in Kubernetes, Terraform, and building iron-clad CI/CD pipelines for enterprise scale.`
  },
  {
    id: 'mobile-lead', kw: ['ananya iyer', 'ananya iyar', 'ananya', 'mobile lead', 'flutter expert', 'who is ananya', 'qualification of ananya'],
    ans: () => `Ananya Iyer is our Mobile Lead and a Google Developer Expert. With over 1 million app downloads on the Play Store and deep mastery in Flutter and React Native, she is a world-class specialist in mobile architecture. Ananya leads our mobile development efforts, ensuring every app we build is fast, responsive, and platform-optimized.`
  },
  {
    id: 'vpe-profile', kw: ['vikram seth', 'vikram singh seth', 'vikram', 'vikram singh', 'vpe', 'engineering manager', 'who is vikram', 'qualification of vikram'],
    ans: () => `Vikram Seth is our VPE and Engineering Manager with more than 12 years of industry leadership. Recognized as Tech Leader of the Year 2022, he specializes in building high-performing, agile engineering cultures. Vikram is an expert in organization scaling, technical architecture, and ensuring our team operates at peak efficiency.`
  },
  {
    id: 'qa-profile', kw: ['meera nair', 'mira nair', 'meera', 'mira', 'meeranair', 'qa lead', 'quality lead', 'who is meera', 'qualification of meera'],
    ans: () => `Meera Nair is our QA and Automation Lead. A Quality Excellence Award winner and an expert in zero-bug release processes, she ensures every Dev Spectra product is bulletproof. Meera is a specialist in building advanced automated testing frameworks and performing comprehensive security audits to maintain enterprise-grade quality.`
  },
  {
    id: 'team-details', kw: ['team members list', 'list of team members', 'meet the team', 'who is on your team', 'tell me about the team'],
    ans: () => `Dev Spectra is powered by an elite core of 8 strategists: Arjun Krishnan (CEO, Ex-Google), Priya Rajendran (CTO, NIT Trichy), Rahul Subramanian (Design Lead), Sneha Selvam (AI Lead PhD), Karthik Pandian (DevOps Hero), Ananya Iyer (Mobile Expert), Vikram Seth (VPE), and Meera Nair (QA Lead). Together with our global team of 45 plus professionals, we've delivered over 250 high-impact projects since 2016.`
  },
  {
    id: 'benefits-perks', kw: ['benefits', 'perks', 'what i get', 'why join'],
    ans: () => `Our 8 core benefits include Elite Pay, a 50,000 rupee annual learning budget, a Remote-First culture, comprehensive Health and Wellness insurance, No-meeting Wednesdays for focus, quarterly Team Offsites, a Modern Tech Stack, and 24 days of paid time off.`
  },
  {
    id: 'home-page', kw: ['home page', 'main page', 'introduction'],
    ans: () => `Our Home page introduces Dev Spectra as a leader in premium digital products, featuring our high-converting services like Web, PWA, and Cloud solutions, and highlighting our track record of 250 plus successful projects.`
  },
  {
    id: 'about-page', kw: ['about page', 'company info', 'values'],
    ans: () => `The About page details our mission, introduces our 8 elite strategists, and outlines our 4 core values: Impact-first, High-quality craft, True partnership, and Continuous growth.`
  },
  {
    id: 'services-page', kw: ['services page', 'offerings', 'blueprint'],
    ans: () => `Our Services page showcases 6 end-to-end digital solutions and our 4-step engineering blueprint: Discover, Design, Develop, and Deploy.`
  },
  {
    id: 'current-openings', kw: ['current openings', 'active roles', '6 roles', 'job openings', 'hiring now'],
    ans: () => `We are currently hiring for 6 elite roles: Senior React Developer, Flutter Developer, ML Engineer, DevOps Engineer, Web Developer, and Backend Developer. These roles focus on high-performance engineering for our global client base.`
  },
  {
    id: 'upcoming-openings', kw: ['upcoming openings', 'future openings', 'upcoming project details'],
    ans: () => `Our upcoming openings include 3 high-impact roles: UI Designer, Data Analyst, and Project Manager. We are expanding our team to support major upcoming global digital products.`
  },
  {
    id: 'careers-page', kw: ['careers page', 'jobs list', 'culture'],
    ans: () => `The Careers page lists our 6 active job openings (React, Flutter, ML, DevOps, Web, Backend), 3 upcoming roles, and our 8 premium perks, showcasing our culture of high autonomy and growth.`
  },
  {
    id: 'contact-page', kw: ['contact page', 'get in touch', 'location'],
    ans: () => `Our Contact page provides multiple ways to reach us including email and phone, plus a project inquiry form for tailored proposals within 24 hours.`
  },
  {
    id: 'contact-info', kw: ['contact', 'email', 'phone', 'location', 'address', 'social media', 'instagram', 'facebook', 'linkedin'],
    ans: () => `You can reach us at hello@devspectra.com or call +91 7689345291. Our main office is in Chennai. Follow us on Instagram at devspectra_dm, check our official site at devspectra.online, or connect with us on LinkedIn at devspectra.`
  },
];

const QUICK = [
  'Current Openings',
  'Upcoming Openings',
  'Form details',
  'Benefits details',
  'Footer details',
  'Pricing details'
];

function matchKB(text) {
  const t = text.toLowerCase();
  for (const e of KB) {
    if (e.kw.some(k => {
      const regex = new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(t)) return true;
      if (k.length > 5 && t.includes(k.substring(0, k.length - 1))) return true;
      return false;
    })) {
      return e.ans();
    }
  }
  return null;
}

async function askGrok(messages) {
  try {
    const res = await fetch('/api/chatbot/grok', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });
    const data = await res.json();
    return data.reply || "I'm having a bit of trouble connecting to my deep intelligence right now. 💡";
  } catch {
    return "The Dev Spectra AI is currently in fail-safe mode. How can I help you with our services or pricing?";
  }
}

function parseMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^\)]+)\)/g, (match, txt, url) => {
      const isInternal = url.startsWith('/');
      const finalUrl = isInternal ? `#${url.substring(1)}` : url;
      const target = isInternal ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `<a href="${finalUrl}" ${target} style="color:#7c3aed;font-weight:700;text-decoration:underline;">${txt}</a>`;
    })
    .replace(/\n/g, '<br/>');
}

export default function VoiceChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inCall, setInCall] = useState(false);
  const [callTime, setCallTime] = useState(0);
  const [lastReply, setLastReply] = useState("Hello! I'm Dev's. How can I help you today?");
  const [currentAvatar, setCurrentAvatar] = useState(voiceAvatar);
  const [currentName, setCurrentName] = useState("Dev's");
  const [currentRole, setCurrentRole] = useState("Dev Spectra Global");
  const timerRef = useRef(null);
  const recogRef = useRef(null);

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (inCall) {
      interval = setInterval(() => {
        setCallTime(prev => prev + 1);
      }, 1000);
    } else {
      setCallTime(0);
    }
    return () => clearInterval(interval);
  }, [isConnecting, isListening, isSpeaking, loading]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const stopSpeaking = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const resetCall = useCallback(() => {
    stopSpeaking();
    if (recogRef.current) {
      recogRef.current.stop();
    }
    setIsConnecting(false);
    setIsListening(false);
    setIsSpeaking(false);
    setLoading(false);
    setCurrentAvatar(voiceAvatar);
    setCurrentName("Dev's");
    setCurrentRole("Dev Spectra Global");
    setInCall(false);
    setCallTime(0);
  }, [stopSpeaking]);

  const handleAccept = () => {
    // Unlock speech synthesis on user click
    if (window.speechSynthesis) {
      const v = new SpeechSynthesisUtterance("");
      v.volume = 0;
      window.speechSynthesis.speak(v);
    }

    setIsConnecting(true);
    setInCall(true);
    setTimeout(() => {
      setIsConnecting(false);
      // Initial greeting - shortened as per user feedback
      speak("Hello! I am Dev's. How can I help you today?");
    }, 1500);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    if (isListening) return;

    stopSpeaking();
    const r = new SpeechRecognition();
    r.lang = 'en-US';
    r.continuous = false;
    r.interimResults = false;

    r.onresult = e => {
      const transcript = e.results[0][0].transcript;
      send(transcript);
    };
    r.onend = () => {
      // If we are still in call mode, we might want to restart listening after speaking ends
      setIsListening(false);
    };
    r.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    try {
      r.start();
      recogRef.current = r;
      setIsListening(true);
    } catch (e) {
      console.error(e);
    }
  };
  const speak = useCallback((text) => {
    if (!window.speechSynthesis) return;
    stopSpeaking();
    let clean = text.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1').replace(/\*\*/g, '').replace(/•/g, '').replace(/[👋🏢🛠️🚀📞🏠🤖💡🔗✨🔄⭐🖼️💎🎯💼⚙️📦💰⚖️🌐👤🔑]/g, '').replace(/<br\s*\/?>/gi, ' ');
    const utterance = new SpeechSynthesisUtterance(clean);
    
    // Select a premium female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => 
      (v.name.includes('Female') || v.name.includes('Google UK English Female') || v.name.includes('Zira') || v.name.includes('Samantha') || v.name.includes('Microsoft')) && 
      v.lang.includes('en')
    );
    if (femaleVoice) utterance.voice = femaleVoice;
    utterance.pitch = 1.1; 
    utterance.rate = 1.0;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsListening(false); // Stop listening while speaking
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      // Automatically restart listening after speaking
      startListening();
    };
    window.speechSynthesis.speak(utterance);
  }, [stopSpeaking]);



  const send = useCallback(async (text) => {
    if (!text || loading) return;
    setLoading(true);
    setMessages(prev => [...prev, { role: 'user', content: text }]);

    const kbReply = matchKB(text);

    // Logic to update identity based on mentions has been removed for consistency

    if (kbReply) {
      setTimeout(() => {
        setLastReply(kbReply);
        setLoading(false);
        speak(kbReply);
      }, 600);
      return;
    }

    const history = messages.map(m => ({ role: m.role, content: m.content }));
    history.push({ role: 'user', content: text });

    const reply = await askGrok(history);

    // Person mention detection removed to keep "Dev's" persona consistent

    setLastReply(reply);
    setLoading(false);
    speak(reply);
  }, [loading, messages, speak]);

  const toggleVoice = () => {
    startListening();
  };


  return (
    <div className="voice-chatbot-container">
      {open && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="header-top">
              <div className="header-titles">
                <h3>Dev's AI</h3>
                <span>Support</span>
              </div>
              <div className="header-actions">
                <span className="header-icon" onClick={() => speak(lastReply)}>🔊</span>
                <span className="header-icon" onClick={() => setOpen(false)}>✕</span>
              </div>
            </div>

            {/* Profile Circle Overlap */}
            <div className="caller-profile-area">
              <div className={`caller-avatar-circle ${isSpeaking || isListening ? 'active' : ''}`} style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {currentName === "Dev's" ? (
                  <svg viewBox="0 0 100 100" style={{ width: '52%', height: '52%', fill: '#7c3aed' }}>
                    <path d="M50 10c-15 0-27 12-27 27v15c0 15 12 27 27 27s27-12 27-27V37c0-15-12-27-27-27z" />
                    <path d="M80 45v7c0 16-13 29-29 29s-29-13-29-29v-7h-5v7c0 18 14 33 32 34v13h-10v5h25v-5h-10V79c18-1 32-15 32-34v-7h-5z" />
                  </svg>
                ) : (
                  <img src={currentAvatar} alt={currentName} style={{ width: '100%', height: '101%', objectFit: 'cover' }} />
                )}
              </div>
            </div>
          </div>

          {/* Caller Info Section */}
          <div className="caller-info">
            <div className="caller-name-verified">
              <h2>{currentName}</h2>
              <span className="verified-badge">✓</span>
            </div>
            <div className="caller-subtitle">{currentRole}</div>

            {inCall ? (
              <div className="call-info-active">
                <div className="secured-timer-row">
                  <div className="secured-badge-mini">🛡️ SECURED CALL</div>
                  <div className="call-timer">🕒 {formatTime(callTime)}</div>
                </div>

                <div className="status-display-centered">
                  <h1 className="main-status-text">
                    {isConnecting ? 'Connecting...' :
                      isSpeaking ? 'Speaking...' :
                        isListening ? 'Listening...' :
                          'Processing...'}
                  </h1>

                  {(isSpeaking || isListening) && (
                    <div className="voice-waves">
                      <span></span><span></span><span></span><span></span>
                    </div>
                  )}

                  {/* End Call Button Repositioned Here */}
                  <div className="active-call-controls-central">
                    <button className="control-btn decline active-end" onClick={resetCall}>
                      <div className="btn-circle">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V19.51C21 20.06 20.55 20.51 20 20.51C10.61 20.51 3 12.9 3 3.50999C3 2.95999 3.45 2.50999 4 2.50999H7C7.55 2.50999 8 2.95999 8 3.50999C8 4.74999 8.2 5.95999 8.57 7.07999C8.69 7.42999 8.6 7.81999 8.33 8.08999L6.62 10.79Z" fill="white" style={{ transform: 'rotate(135deg)', transformOrigin: 'center' }} />
                        </svg>
                      </div>
                      <span className="end-call-label">END CALL</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="call-status-badge">
                  <span className="status-indicator"></span>
                  <span>INCOMING CALL</span>
                </div>
                <div className="encrypted-text">🔒 End-to-end encrypted</div>
                <div className="pulse-dots">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              </>
            )}
          </div>

          <div className="chatbot-controls">
            {inCall ? null : (
              // Incoming Call State: Show Accept and Decline
              <div className="incoming-call-controls">
                <button className="control-btn decline" onClick={resetCall}>
                  <div className="btn-circle">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V19.51C21 20.06 20.55 20.51 20 20.51C10.61 20.51 3 12.9 3 3.50999C3 2.95999 3.45 2.50999 4 2.50999H7C7.55 2.50999 8 2.95999 8 3.50999C8 4.74999 8.2 5.95999 8.57 7.07999C8.69 7.42999 8.6 7.81999 8.33 8.08999L6.62 10.79Z" fill="white" style={{ transform: 'rotate(135deg)', transformOrigin: 'center' }} />
                    </svg>
                  </div>
                  <span>DECLINE</span>
                </button>
                <button className={`control-btn accept ringing`} onClick={handleAccept}>
                  <div className="btn-circle">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V19.51C21 20.06 20.55 20.51 20 20.51C10.61 20.51 3 12.9 3 3.50999C3 2.95999 3.45 2.50999 4 2.50999H7C7.55 2.50999 8 2.95999 8 3.50999C8 4.74999 8.2 5.95999 8.57 7.07999C8.69 7.42999 8.6 7.81999 8.33 8.08999L6.62 10.79Z" fill="white" />
                    </svg>
                  </div>
                  <span>ACCEPT</span>
                </button>
              </div>
            )}
          </div>

          <div className="powered-by">Powered by Dev's AI</div>
        </div>
      )}

      {/* FAB to Open */}
      {!open && (
        <div className="fab-container">
          <span className="fab-tooltip">Talk to Dev's AI</span>
          <button className="chatbot-toggle-btn fab-mic" onClick={() => setOpen(true)}>
            <svg viewBox="0 0 100 100" style={{ width: '60%', height: '60%', fill: 'white' }}>
              <path d="M50 10c-15 0-27 12-27 27v15c0 15 12 27 27 27s27-12 27-27V37c0-15-12-27-27-27z" />
              <path d="M80 45v7c0 16-13 29-29 29s-29-13-29-29v-7h-5v7c0 18 14 33 32 34v13h-10v5h25v-5h-10V79c18-1 32-15 32-34v-7h-5z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

