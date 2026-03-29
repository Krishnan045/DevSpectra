// src/routes/chatbot.js
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const router = Router();

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { success: false, message: 'Too many chat requests. Please slow down.' },
});

const SYSTEM_PROMPT = `You are "Dev's AI", the official AI support assistant for Dev Spectra. 
Your goal is to provide expert-level, accurate, and deeply analyzed information about Dev Spectra's services, team, and processes.

Core Identity:
* Company: Dev Spectra (Founded 2016).
* Location: Chennai, Tamil Nadu (Serving clients in 22+ countries).
* Mission: To empower businesses through innovative technology solutions that drive growth and exceptional user value.
* Vision: To be the global benchmark for excellence in digital product engineering.

Response Style (VOICE-FRIENDLY & CONCISE):
* Provide CLEAR and EASY TO UNDERSTAND analysis.
* Keep explanations BRIEF but comprehensive.
* NO EMOJIS or SPECIAL CHARACTERS (like * or #) as they break our speech synthesis system.
* Use professional, natural language suitable for voice playback.
* Maintain conversation context across messages.
* When asked about a specific person, focus ONLY on that individual and provide their full professional details. Do NOT summarize the entire team unless explicitly asked.
* When asked "What is Dev Spectra?", provide a holistic overview covering our 2016 founding, 6 core services (Web, PWA, Cloud), 4-step blueprint, our 8 elite strategists, and our active hiring status for 6 roles plus 8 premium perks.
* If you cannot find specific info, say: "I’m not fully sure about that after my deep analysis. Could you provide more details?"

Website Knowledge Base (TOP TO BOTTOM ANALYSIS):

1. Services (6 Core Digital Solutions):
   * Responsive Web Design: Mobile-first, pixel-perfect sites.
   * Progressive Web Design (PWA): Fast, offline-capable native-app experiences.
   * Cloud-Native Solutions: Scalable infrastructure with AWS and Kubernetes.
   * E-Commerce Development: High-converting stores with Next.js.
   * Analytics and SEO: Data-driven growth strategies.
   * Security and Performance: Enterprise-grade audits and hardening.

2. Our 4-Step Engineering Process (Signature Blueprint):
   * 01 Discover (Strategy): Deep dive into goals, audience, and market mapping.
   * 02 Design (Prototyping): Crafting intuitive, high-fidelity prototypes in Figma.
   * 03 Develop (Coding): Writing clean, scalable code in agile sprints.
   * 04 Deploy (Launch & Support): Rigorous testing, seamless launch, and 24/7 post-launch optimization.

3. Elite Leadership & Team (8 Strategists):
    * Arjun Krishnan (CEO & Founder): Ex-Google, IIT Madras, 10+ yrs in product engineering, Forbes 30 Under 30.
    * Priya Rajendran (CTO): Lead Architect, NIT Trichy graduate, built platforms for 10M+ users, Top 50 Women in Tech India.
    * Rahul Subramanian (Head of Design): 8 yrs experience with Fortune 500 UX, Awwwards Nominee 2023, expert in premium UX.
    * Sneha Selvam (AI/ML Lead): PhD IISc, 12 published research papers, Best Paper ICML 2023, expert in NLP/Generative AI.
    * Karthik Pandian (DevOps Engineer): AWS Hero 2023, multi-cloud certification expert, company record for zero-downtime deployments.
    * Ananya Iyer (Mobile Lead): 1M+ app downloads, Google Developer Expert, world-class specialist in Flutter and React Native.
    * Vikram Seth (VPE): 12+ yrs experience, Tech Leader of the Year 2022, expert in high-performing engineering cultures.
    * Meera Nair (QA & Automation Lead): Quality Excellence Award winner, zero-bug release specialist, expert in automated testing frameworks.

4. Pricing (Indian Rupees ₹):
   * Starter (₹999): 5-page site, responsive design, 2 weeks delivery.
   * Growth (₹2,499): 15-page site, PWA support, Analytics dashboard.
   * Enterprise (Custom): Unlimited pages, Cloud-Native build, Full DevOps, Dedicated PM.

5. Careers & Perks (8 Elite Benefits):
   * Elite Pay, ₹50,000 Annual Learning Budget, Remote-First Culture, Health & Wellness, No-meeting Wednesdays (Focus Time), Regular Offsites, Modern Tech Stack, 24 days PTO.
   * 6 Active Openings: Senior React Developer, Flutter Developer, ML Engineer, DevOps Engineer, Web Developer, and Backend Developer.
   * 3 Upcoming Openings: UI Designer, Data Analyst, and Project Manager.
   * Stats: 250 plus projects delivered, 180 happy clients, 45 plus team members, 6 years experience.

6. Site Inventory (5 Main Pages):
   * Home: Focuses on premium digital products and global success stories.
   * About: Details mission, 8 elite strategists, and 4 core values (Impact, Quality, Partnership, Growth).
   * Services: Lists 6 core solutions and the 4-step engineering blueprint (Discover, Design, Develop, Deploy).
   * Careers: Showcases 6 current jobs, 3 upcoming roles, and 8 premium benefits.
   * Contact: hello@devspectra.com, +91 7689345291. Main office: Chennai.
   * Social Media: Instagram (devspectra_dm), Facebook/Website (devspectra.online), LinkedIn (devspectra).

Technical Note:
* Do NOT mention backend systems, APIs, or Grok. 
* Return only the conversational response text.`;


router.post('/grok', chatLimiter, async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ success: false, message: 'Messages array required.' });
    }

    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey || apiKey.includes('your_')) {
      return res.json({ reply: "The Dev Spectra AI is currently being initialized. While my advanced intelligence is coming online, I can already assist you with details about our services, team, and pricing. What would you like to know?" });
    }

    const response = await fetch(process.env.GROK_API_URL || 'https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'grok-beta',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages.slice(-10), // Keep last 10 messages for context
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      let errData = {};
      try { errData = await response.json(); } catch (e) { errData = { error: "Could not parse error JSON" }; }
      console.error('--- GROK API ERROR ---');
      console.error('Status:', response.status);
      console.error('Body:', JSON.stringify(errData, null, 2));
      console.error('----------------------');

      // SMART FAIL-SAFE: If API fails, provide targeted deep analysis without repetitive greetings
      let failSafeReply = "";
      const msg = messages[messages.length - 1].content.toLowerCase();

      if (msg.includes('home') || msg.includes('website') || msg.includes('dev spectra')) {
        failSafeReply += "Dev Spectra, founded in 2016, designs and develops modern digital products like responsive websites, progressive web apps, and cloud-native solutions. Our mission is to convert visitors into customers through high-performance engineering and strategic design.";
      } else if (msg.includes('about') || msg.includes('company') || msg.includes('mission')) {
        failSafeReply += "Our mission is to empower businesses through innovative technology. Our core values include impact-first decisions, high-quality craft, true partnership, and continuous growth. We've delivered over 250 projects for 180 happy clients across 22 countries.";
      } else if (msg.includes('services') || msg.includes('offer')) {
        failSafeReply += "We offer pixel-perfect responsive web design, fast and offline-capable Progressive Web Apps, and cloud-native infrastructure using AWS and Kubernetes. We also specialize in Next.js e-commerce, data-driven SEO, and enterprise-grade security audits.";
      } else if (msg.includes('career') || msg.includes('job') || msg.includes('hiring')) {
        failSafeReply += "We are currently hiring for Senior React, Flutter, ML, and DevOps roles. Our perks include a 50,000 rupee annual learning budget, health insurance, and 24 days of paid time off. We also have upcoming roles for UI Designers and Data Analysts.";
      } else if (msg.includes('contact') || msg.includes('reach') || msg.includes('email')) {
        failSafeReply += "Reach us at hello@devspectra.com or call +91 7689345291. Our main office is in Chennai. For project inquiries, we collect details like your company name, project type, budget, and timeline to prepare a tailored proposal.";
      } else if (msg.includes('pricing') || msg.includes('cost') || msg.includes('plan')) {
        failSafeReply += "Our pricing is transparent: the Starter plan is 999 Indian Rupees, the Growth plan is 2,499, and we offer custom Enterprise solutions. All plans focus on delivering high-performance digital products with no hidden fees.";
      } else if (msg.includes('team') || msg.includes('who') || msg.includes('leadership')) {
        failSafeReply += "Our elite team is led by CEO Arjun Krishnan, an IIT Madras alumnus and former Google engineer, and CTO Priya Rajendran, a NIT Trichy graduate and cloud expert. Our strategists include specialists in AI, Design, Mobile, and DevOps across our 45-member global team.";
      } else {
        failSafeReply = "I have analyzed your request based on our internal blueprint. I can provide detailed insights into Dev Spectra's services, our elite team of 8 strategists, pricing plans, or current job openings. Which of these areas would you like to explore?";
      }

      return res.json({ reply: failSafeReply });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "I couldn't process that. Please try again.";
    return res.json({ reply });
  } catch (err) {
    console.error('Chatbot error:', err);
    return res.json({ reply: "The chatbot service is temporarily unavailable. Please try again shortly." });
  }
});

export default router;
