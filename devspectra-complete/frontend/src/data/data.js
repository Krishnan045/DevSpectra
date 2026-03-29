/* data.js – All static site content */

export const SERVICES = [
  { icon:"🌐", title:"Responsive Web Design",   desc:"Pixel-perfect, mobile-first websites that adapt beautifully across every device and screen size.", tags:["HTML5","CSS3","Figma"] },
  { icon:"⚡", title:"Progressive Web Apps",    desc:"Fast, reliable, installable PWAs that work offline and deliver native-app experiences on the web.", tags:["React","Service Workers","IndexedDB"] },
  { icon:"☁️", title:"Cloud-Native Solutions",  desc:"Scalable, containerized applications deployed on modern cloud infrastructure for maximum reliability.", tags:["AWS","Docker","Kubernetes"] },
  { icon:"🛒", title:"E-Commerce Development",  desc:"High-converting online stores with seamless discovery flows, inventory management, and modern UI.", tags:["Next.js","Analytics","Inventory"] },
  { icon:"📊", title:"Analytics & SEO",          desc:"Data-driven strategies to increase organic traffic and turn insights into measurable business growth.", tags:["GA4","SEMrush","Core Web Vitals"] },
  { icon:"🔒", title:"Security & Performance",   desc:"Enterprise-grade security audits, load optimisation, and performance hardening for production apps.", tags:["SSL","Lighthouse","OWASP"] },
];

export const FAQS = [
  { q:"What is your typical project timeline?", a:"Most projects are completed within 4–12 weeks depending on scope. We provide a detailed timeline during the discovery phase." },
  { q:"Do you work with startups and small businesses?", a:"Absolutely. We offer flexible packages tailored to businesses of all sizes, from MVP launches to enterprise platforms." },
  { q:"Can you redesign my existing website?", a:"Yes! We specialise in redesigns that preserve your brand while dramatically improving performance and conversion rates." },
  { q:"What technologies do you work with?", a:"We primarily work with React, Next.js, Node.js, AWS, and Figma — but we adapt to your existing stack when needed." },
  { q:"Do you offer ongoing maintenance?", a:"Yes, we offer monthly retainer packages for ongoing maintenance, updates, and feature development." },
];

export const PROCESS = [
  { title:"Discovery & Strategy",    desc:"We dive deep into your business goals, audience, and competition to craft a winning digital strategy." },
  { title:"Design & Prototyping",    desc:"Our designers create high-fidelity prototypes in Figma for your feedback before a single line of code is written." },
  { title:"Development & Testing",   desc:"Agile sprints with continuous QA ensure every feature is pixel-perfect and performance-optimised." },
  { title:"Launch & Support",        desc:"We handle deployment, monitoring, and provide dedicated post-launch support to ensure long-term success." },
];

export const PRICING = [
  { name:"Starter",    price:999,    per:"/project", featured:false, features:["5-page Website","Responsive Design","Basic SEO Setup","3 Revisions","2 weeks delivery"] },
  { name:"Growth",     price:2499,   per:"/project", featured:true,  features:["Up to 15 Pages","PWA Support","Advanced SEO","Unlimited Revisions","Analytics Dashboard","Priority Support"] },
  { name:"Enterprise", price:"Custom", per:"/month", featured:false, features:["Unlimited Pages","Cloud-Native Build","Full DevOps","Dedicated PM","SLA 99.99%","24/7 Support"] },
];

export const CONTACT_ITEMS = [
  { icon:"📧", label:"Email Us",      val:"hello@devspectra.com" },
  { icon:"📞", label:"Call Us",       val:"+91 7689345291" },
  { icon:"📍", label:"Location",      val:"Chennai, Tamil Nadu" },
  { icon:"⏱️", label:"Response Time", val:"Within 24 hours" },
];

export const NAV_LINKS = ["home","about","services","careers","contact"];

export const SKILLS_DATA = [
  { label:"Frontend Development", pct:95 },
  { label:"Backend & APIs",       pct:88 },
  { label:"Cloud & DevOps",       pct:82 },
  { label:"UI/UX Design",         pct:90 },
];

export const VALUES = [
  { icon:"🎯", title:"Impact-First",     desc:"Every decision is measured by the real-world value it creates for clients and users." },
  { icon:"🔬", title:"Craft & Quality",  desc:"We obsess over details — clean code, pixel-perfect UI, and flawless performance." },
  { icon:"🤝", title:"True Partnership", desc:"We're not vendors; we embed ourselves as strategic partners in your success." },
  { icon:"🚀", title:"Continuous Growth",desc:"We invest heavily in R&D to always bring clients the most cutting-edge solutions." },
];

/* ── Careers ── */
export const TEAM_MEMBERS = [
  { initials:"AK", name:"Arjun Krishnan",   role:"Founder & CEO",        color:"#7c3aed", img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300", bio:"Ex-Google | IIT Madras | 10+ yrs in product engineering. Passionate about building global-scale products.", skills:["Strategy","Product","Cloud","Leadership"], award:"Forbes 30 Under 30" },
  { initials:"PR", name:"Priya Rajendran", role:"CTO & Lead Architect",  color:"#9333ea", img:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300&h=300", bio:"Distributed systems expert | NIT Trichy graduate. Built platforms serving 10M+ users.", skills:["React","Node.js","AWS","System Design"], award:"Top 50 Women in Tech India" },
  { initials:"RS", name:"Rahul Subramanian",role:"Head of Design",       color:"#ec4899", img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=300", bio:"8 years crafting premium user experiences for Fortune 500 companies and ambitious startups.", skills:["UI/UX","Figma","Design Systems","Research"], award:"Awwwards Nominee 2023" },
  { initials:"SR", name:"Sneha Selvam",     role:"AI/ML Lead",            color:"#10b981", img:"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300&h=300", bio:"PhD IISc | 12 research papers published. Expert in NLP, Computer Vision and Generative AI.", skills:["ML","Python","TensorFlow","NLP"], award:"Best Paper ICML 2023" },
  { initials:"KP", name:"Karthik Pandian",  role:"DevOps Engineer",       color:"#f59e0b", img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300&h=300", bio:"AWS Hero 2023. Multi-cloud certified. Holds the company record for zero-downtime deployments.", skills:["AWS","Kubernetes","Terraform","CI/CD"], award:"AWS Hero 2023" },
  { initials:"AI", name:"Ananya Iyer",      role:"Mobile Lead",           color:"#06b6d4", img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300", bio:"1M+ app downloads on Play Store. Google Developer Expert. Flutter and React Native specialist.", skills:["Flutter","React Native","Firebase","iOS"], award:"Google Developer Expert" },
  { initials:"VS", name:"Vikram Seth",      role:"VPE & Engineering Manager", color:"#3b82f6", img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300", bio:"Engineering leader with 12+ yrs experience. Specialist in building high-performing engineering cultures.", skills:["Agile","Leadership","Architecture","Scaling"], award:"Tech Leader of the Year 2022" },
  { initials:"MN", name:"Meera Nair",        role:"QA & Automation Lead",  color:"#10b981", img:"https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=300&h=300", bio:"Ensuring zero-bug releases. Expert in automated testing frameworks and quality engineering processes.", skills:["Selenium","Cypress","QA Automation","Security"], award:"Quality Excellence Award" },
];

export const JOB_OPENINGS = [
  { id:1, title:"Senior React Developer", type:"Full-time", location:"Chennai / Remote", exp:"3-5 yrs", skills:["React","TypeScript","Node.js","GraphQL"],   desc:"Build stunning, high-performance web applications for our global clients." },
  { id:2, title:"Flutter Developer",      type:"Full-time", location:"Chennai / Remote", exp:"2-4 yrs", skills:["Flutter","Dart","Firebase","REST APIs"],     desc:"Create beautiful cross-platform mobile apps that delight millions of users." },
  { id:3, title:"ML Engineer",            type:"Full-time", location:"Chennai",          exp:"3-6 yrs", skills:["Python","TensorFlow","PyTorch","NLP"],       desc:"Work on cutting-edge AI projects for clients across diverse industries." },
  { id:4, title:"DevOps Engineer",        type:"Full-time", location:"Remote",           exp:"2-4 yrs", skills:["AWS","Kubernetes","Terraform","CI/CD"],      desc:"Own our cloud infrastructure and help us scale to millions of users." },
  { id:5, title:"Web Developer",          type:"Full-time", location:"Chennai / Hybrid", exp:"1-3 yrs", skills:["JavaScript","HTML5","CSS3","Tailwind"],     desc:"Join our core engineering team to build pixel-perfect, responsive web interfaces." },
  { id:6, title:"Backend Developer",       type:"Full-time", location:"Remote",           exp:"2-5 yrs", skills:["Node.js","PostgreSQL","Redis","Microservices"], desc:"Develop scalable, high-performance backend systems and APIs." },
];

export const UPCOMING_OPENINGS = [
  { id:101, title:"UI Designer",       type:"Full-time", location:"Remote",     exp:"2-3 yrs", skills:["Figma","Adobe XD","Prototyping"], desc:"Design the next generation of premium digital experiences for our global brand." },
  { id:102, title:"Data Analyst",     type:"Full-time", location:"Chennai",    exp:"1-3 yrs", skills:["SQL","Python","Tableau","BI"],     desc:"Transform raw data into strategic insights that drive growth and performance." },
  { id:103, title:"Project Manager",  type:"Full-time", location:"Hybrid",     exp:"4-6 yrs", skills:["Agile","Jira","Client Management"], desc:"Lead cross-functional teams and ensure the success of high-impact digital products." },
];


export const COMPANY_STATS = [
  { value:250, suffix:"+", label:"Projects Delivered" },
  { value:180, suffix:"+", label:"Happy Clients" },
  { value:22,  suffix:"",  label:"Countries Served" },
  { value:45,  suffix:"+", label:"Team Members" },
  { value:6,   suffix:"+", label:"Years Experience" },
  { value:18,  suffix:"",  label:"Awards Won" },
];

export const PERKS = [
  { icon:"💰", title:"Competitive Pay",   desc:"Market-leading salaries + performance bonuses + equity options" },
  { icon:"🏠", title:"Remote Friendly",   desc:"Work from home or our Chennai office — your choice" },
  { icon:"📚", title:"Learning Budget",   desc:"₹50,000/year for courses, conferences & certifications" },
  { icon:"🏥", title:"Health Insurance",  desc:"Comprehensive cover for you and your entire family" },
  { icon:"🌴", title:"Flexible Leaves",   desc:"24 days PTO + unlimited sick leave policy" },
  { icon:"🚀", title:"Big Impact",        desc:"Flat hierarchy — your work ships directly to global users" },
  { icon:"🎮", title:"Fun Culture",       desc:"Team offsites, hackathons, game nights & celebrations" },
  { icon:"📈", title:"Fast Growth",       desc:"Clear career paths and frequent performance reviews" },
];

export const INQUIRY_PROJECT_TYPES = [
  "Web Application","Mobile App","E-commerce Platform","AI/ML Solution",
  "Cloud Migration","UI/UX Design Only","Security Audit","Other",
];
export const INQUIRY_BUDGETS = [
  "Under ₹50,000","₹50,000 – ₹1,00,000","₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹5,00,000","Above ₹5,00,000","Not sure yet",
];
export const INQUIRY_TIMELINES = [
  "ASAP (within 2 weeks)","1 month","2–3 months","3–6 months","6+ months","Flexible",
];
