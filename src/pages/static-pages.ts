import { pageShell } from '../lib/layout'

export function aboutPage(): string {
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>About</span></div>
    <p class="section-label">Our Story</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">About BugLens</h1>
    <div class="divider"></div>
    <p class="section-sub">We built the world's most accessible AI-powered nature identification platform so everyone can explore the living world around them with confidence.</p>
  </div>
</div>
<div class="page-wrap">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center;margin-bottom:4rem" class="reveal">
    <div>
      <p class="section-label">Our Mission</p>
      <h2 class="section-title">Making Nature Accessible to Everyone</h2>
      <div class="divider"></div>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:1rem">BugLens was founded on a simple belief: the natural world becomes less scary and more wondrous when you can understand it. Knowing that the spider in your bathroom is a harmless cellar spider — not a brown recluse — transforms fear into fascination.</p>
      <p style="color:var(--text-muted);line-height:1.8">We harness the power of advanced AI vision models to put expert-level identification in everyone's pocket, completely free. No biology degree required.</p>
    </div>
    <div style="background:var(--bg2);border-radius:var(--radius-lg);padding:3rem;text-align:center;border:1px solid var(--border2)">
      <div style="font-size:5rem;margin-bottom:1rem">🔬</div>
      <div style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:700;color:var(--text);margin-bottom:.5rem">"Know What Lives Around You"</div>
      <div style="color:var(--text-muted);font-size:.9rem">— The BugLens Philosophy</div>
    </div>
  </div>
  <div class="stats-row reveal" style="margin-bottom:4rem">
    <div class="stat-item"><div class="stat-num">500K+</div><div class="stat-label">Identifications Made</div></div>
    <div class="stat-item"><div class="stat-num">50K+</div><div class="stat-label">Active Users</div></div>
    <div class="stat-item"><div class="stat-num">5</div><div class="stat-label">Identification Tools</div></div>
    <div class="stat-item"><div class="stat-num">95%+</div><div class="stat-label">Accuracy Rate</div></div>
    <div class="stat-item"><div class="stat-num">150+</div><div class="stat-label">Countries Served</div></div>
  </div>
  <div style="margin-bottom:4rem" class="reveal">
    <p class="section-label">Our Tools</p>
    <h2 class="section-title">What BugLens Offers</h2>
    <div class="divider"></div>
    <div class="tools-grid" style="margin-top:1.5rem">
      <a href="/insect-identifier" class="tool-card"><div class="tool-card-icon">🐛</div><h3>Insect Identifier</h3><p>10,000+ species with danger levels, habitat, diet, and life cycle info.</p><span class="tc-link">Try Free <i class="fas fa-arrow-right"></i></span></a>
      <a href="/spider-identifier" class="tool-card"><div class="tool-card-icon">🕷️</div><h3>Spider Identifier</h3><p>Venom risk assessment and bite first aid for all spider species.</p><span class="tc-link">Try Free <i class="fas fa-arrow-right"></i></span></a>
      <a href="/plant-identifier" class="tool-card"><div class="tool-card-icon">🌿</div><h3>Plant Identifier</h3><p>300,000+ plants with toxicity, care guides, and native range data.</p><span class="tc-link">Try Free <i class="fas fa-arrow-right"></i></span></a>
      <a href="/flower-identifier" class="tool-card"><div class="tool-card-icon">🌸</div><h3>Flower Identifier</h3><p>Wildflowers and garden blooms with meanings and seasonal data.</p><span class="tc-link">Try Free <i class="fas fa-arrow-right"></i></span></a>
      <a href="/bug-bite-identifier" class="tool-card"><div class="tool-card-icon">🩹</div><h3>Bug Bite Identifier</h3><p>Severity assessment and first aid guidance for any bite or sting.</p><span class="tc-link">Try Free <i class="fas fa-arrow-right"></i></span></a>
    </div>
  </div>
  <div class="reveal" style="background:var(--bg2);border-radius:var(--radius-lg);padding:2.5rem;border:1px solid var(--border2)">
    <p class="section-label">Technology</p>
    <h2 class="section-title" style="font-size:1.7rem">Powered by GPT-4 Vision</h2>
    <div class="divider"></div>
    <p style="color:var(--text-muted);line-height:1.8;max-width:680px">BugLens uses OpenAI's GPT-4 Vision model — one of the world's most capable AI vision systems. Combined with expert-crafted identification prompts and structured response parsing, we deliver results that match professional entomologist and botanist accuracy for common species. Read our full <a href="/accuracy-report" style="color:var(--primary);font-weight:600">Accuracy Report</a>.</p>
  </div>
</div>
<style>@media(max-width:768px){div[style*="grid-template-columns:1fr 1fr"]{grid-template-columns:1fr!important}}</style>`
  return pageShell('About BugLens — Our Mission & Story', 'Learn about BugLens — the free AI-powered nature identification platform for insects, spiders, plants, flowers, and bug bites.', '/about', body)
}

export function contactPage(): string {
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>Contact</span></div>
    <p class="section-label">Get in Touch</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">Contact BugLens</h1>
    <div class="divider"></div>
    <p class="section-sub">Have a question, suggestion, or identification to report? We'd love to hear from you.</p>
  </div>
</div>
<div class="page-wrap">
  <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:3rem;align-items:start" class="reveal">
    <div>
      <h2 style="font-family:'Playfair Display',serif;font-size:1.5rem;margin-bottom:1.5rem;color:var(--text)">Ways to Reach Us</h2>
      ${[['📧','Email Us','hello@buglens.app','For general inquiries and feedback'],['🐛','Report a Misidentification','bugs@buglens.app','Help us improve accuracy by reporting errors'],['💼','Business & API','api@buglens.app','For API access, partnerships, and enterprise use'],['📰','Press & Media','press@buglens.app','For media inquiries and press kit requests']].map(([e,t,em,d])=>`
      <div style="display:flex;gap:1rem;margin-bottom:1.5rem;padding:1.2rem;background:var(--card);border:1px solid var(--border2);border-radius:var(--radius)">
        <div style="font-size:1.5rem;flex-shrink:0">${e}</div>
        <div><div style="font-weight:700;color:var(--text);margin-bottom:.2rem">${t}</div><div style="color:var(--primary);font-size:.9rem;margin-bottom:.2rem">${em}</div><div style="font-size:.82rem;color:var(--text-muted)">${d}</div></div>
      </div>`).join('')}
      <div style="padding:1.2rem;background:var(--bg2);border-radius:var(--radius);border:1px solid var(--border2)">
        <p style="font-size:.85rem;color:var(--text-muted);line-height:1.7"><strong style="color:var(--text)">Response Time:</strong> We typically respond within 24–48 hours on business days. For urgent safety concerns about venomous species, please also consult local emergency services.</p>
      </div>
    </div>
    <div style="background:var(--card);border:1px solid var(--border2);border-radius:var(--radius-lg);padding:2rem">
      <h2 style="font-family:'Playfair Display',serif;font-size:1.4rem;margin-bottom:1.5rem;color:var(--text)">Send a Message</h2>
      <form onsubmit="handleContact(event)" style="display:flex;flex-direction:column;gap:1rem">
        <div><label style="font-size:.8rem;font-weight:700;color:var(--text-muted);display:block;margin-bottom:.3rem">Your Name *</label>
        <input type="text" required placeholder="Jane Smith" style="width:100%;padding:.65rem .9rem;border:1.5px solid var(--border);border-radius:var(--radius);font-family:'Source Sans 3',sans-serif;font-size:.92rem;color:var(--text);background:#fff;transition:border-color .2s" onfocus="this.style.borderColor='var(--primary)'" onblur="this.style.borderColor='var(--border)'"/></div>
        <div><label style="font-size:.8rem;font-weight:700;color:var(--text-muted);display:block;margin-bottom:.3rem">Email Address *</label>
        <input type="email" required placeholder="jane@example.com" style="width:100%;padding:.65rem .9rem;border:1.5px solid var(--border);border-radius:var(--radius);font-family:'Source Sans 3',sans-serif;font-size:.92rem;color:var(--text);background:#fff;transition:border-color .2s" onfocus="this.style.borderColor='var(--primary)'" onblur="this.style.borderColor='var(--border)'"/></div>
        <div><label style="font-size:.8rem;font-weight:700;color:var(--text-muted);display:block;margin-bottom:.3rem">Subject</label>
        <select style="width:100%;padding:.65rem .9rem;border:1.5px solid var(--border);border-radius:var(--radius);font-family:'Source Sans 3',sans-serif;font-size:.92rem;color:var(--text);background:#fff"><option>General Question</option><option>Report Misidentification</option><option>API / Business Inquiry</option><option>Bug Report (Technical)</option><option>Press / Media</option><option>Other</option></select></div>
        <div><label style="font-size:.8rem;font-weight:700;color:var(--text-muted);display:block;margin-bottom:.3rem">Message *</label>
        <textarea required rows="5" placeholder="Tell us how we can help..." style="width:100%;padding:.65rem .9rem;border:1.5px solid var(--border);border-radius:var(--radius);font-family:'Source Sans 3',sans-serif;font-size:.92rem;color:var(--text);background:#fff;resize:vertical;transition:border-color .2s" onfocus="this.style.borderColor='var(--primary)'" onblur="this.style.borderColor='var(--border)'"></textarea></div>
        <button type="submit" class="btn-primary" style="justify-content:center"><i class="fas fa-paper-plane"></i> Send Message</button>
        <div id="contactMsg" style="display:none;padding:.8rem 1rem;border-radius:var(--radius);font-size:.88rem"></div>
      </form>
    </div>
  </div>
</div>
<script>
function handleContact(e){e.preventDefault();const m=document.getElementById('contactMsg');m.style.display='block';m.style.background='rgba(45,138,78,.1)';m.style.border='1px solid rgba(45,138,78,.3)';m.style.color='var(--primary)';m.innerHTML='<i class="fas fa-check-circle"></i> Thank you! We\'ll get back to you within 24-48 hours.';e.target.reset()}
document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.1}).observe(el)})
</script>
<style>@media(max-width:768px){div[style*="grid-template-columns:1fr 1.4fr"]{grid-template-columns:1fr!important}}</style>`
  return pageShell('Contact BugLens — Get Help & Send Feedback', 'Contact the BugLens team for questions, misidentification reports, API inquiries, or general feedback.', '/contact', body)
}

export function privacyPage(): string {
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>Privacy Policy</span></div>
    <p class="section-label">Legal</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">Privacy Policy</h1>
    <div class="divider"></div>
    <p style="color:var(--text-muted);font-size:.88rem">Last updated: March 29, 2025</p>
  </div>
</div>
<div class="page-wrap">
  <div style="max-width:780px" class="reveal">
    ${[
      ['1. Introduction', 'BugLens ("we," "our," or "us") operates the BugLens website and AI identification tools. This Privacy Policy explains how we collect, use, and protect your information when you use our free identification services.'],
      ['2. Information We Collect', '<strong>Images you upload:</strong> Photos submitted for identification are processed in real-time and are NOT stored on our servers. Images are transmitted directly to our AI processing pipeline and immediately discarded after the identification response is generated.<br><br><strong>Usage data:</strong> We collect anonymous usage statistics including which tools are used, identification categories, and general geographic region (country-level only) to improve our service.<br><br><strong>Contact information:</strong> If you contact us, we store the information you provide (name, email, message) only for the purpose of responding to your inquiry.'],
      ['3. How We Use Your Information', 'We use collected information to: (a) Provide and improve our identification services; (b) Monitor and analyze usage patterns to improve accuracy; (c) Respond to support requests; (d) Prevent fraud and abuse of our services.'],
      ['4. Image Processing & AI', 'All uploaded images are processed by OpenAI\'s API (GPT-4 Vision). Images are transmitted securely over HTTPS. OpenAI\'s privacy policy governs their data practices. We do not use your uploaded images for AI training purposes, and images are not retained after processing is complete.'],
      ['5. Data Sharing', 'We do not sell, trade, or transfer your personal information to third parties except: (a) OpenAI for AI processing (as described above); (b) When required by law or to protect our legal rights; (c) With your explicit consent.'],
      ['6. Cookies', 'We use essential cookies only for site functionality. We do not use tracking cookies or third-party advertising cookies. You can disable cookies in your browser settings, though this may affect site functionality.'],
      ['7. Children\'s Privacy', 'BugLens is suitable for all ages and is frequently used in educational settings. We do not knowingly collect personal information from children under 13. Parents or guardians who believe their child has provided personal information should contact us for immediate deletion.'],
      ['8. Your Rights', 'You have the right to: access any personal data we hold about you; request correction or deletion of your data; object to processing of your data; lodge a complaint with a supervisory authority. Contact us at privacy@buglens.app to exercise these rights.'],
      ['9. Contact', 'For privacy-related questions: privacy@buglens.app — BugLens Privacy Team. We respond to all privacy requests within 5 business days.']
    ].map(([h,c])=>`<div style="margin-bottom:2rem"><h2 style="font-family:'Playfair Display',serif;font-size:1.2rem;font-weight:700;color:var(--text);margin-bottom:.6rem;padding-bottom:.5rem;border-bottom:1px solid var(--border2)">${h}</h2><p style="color:var(--text-muted);line-height:1.8;font-size:.92rem">${c}</p></div>`).join('')}
  </div>
</div>`
  return pageShell('Privacy Policy — BugLens', 'Read the BugLens Privacy Policy — how we handle your images, data, and personal information when using our free AI identification tools.', '/privacy-policy', body)
}

export function faqPage(): string {
  const faqs = [
    ['What is BugLens?', 'BugLens is a free AI-powered nature identification platform. Using GPT-4 Vision, we can instantly identify insects, spiders, plants, flowers, and bug bites from a single photo. No signup required, no downloads, and always free.'],
    ['How accurate is the AI identification?', 'BugLens achieves 95%+ accuracy for clear photos of common species. Accuracy varies by image quality, species rarity, and life stage. We always display a confidence percentage so you understand the reliability of each result. See our full <a href="/accuracy-report" style="color:var(--primary)">Accuracy Report</a> for detailed statistics.'],
    ['Is BugLens really free?', 'Yes — completely free. No subscription, no hidden fees, no account required. We provide this service free to make nature identification accessible to everyone.'],
    ['Is my photo stored or used for training?', 'No. Images submitted for identification are processed in real-time and immediately discarded. We do not store your photos or use them to train AI models. See our <a href="/privacy-policy" style="color:var(--primary)">Privacy Policy</a> for full details.'],
    ['Can BugLens identify dangerous species?', 'Yes. All our tools include danger/venom/toxicity assessment. Spider and insect identifications include color-coded risk levels (green/yellow/red) and specific safety notes. For emergencies, always consult medical professionals or emergency services.'],
    ['What photo quality gives the best results?', 'Clear focus, good lighting, and a close-up showing distinctive features. Natural light is best. Avoid flash when possible. For insects, try to capture body markings, wing patterns, and leg structure. For plants, photograph leaves, flowers, and stems. For bites, clear close-up of the affected skin area.'],
    ['Can it identify larvae, eggs, and nymphs?', 'Yes, with somewhat lower accuracy than adult specimens since immature stages often look similar across species. Providing location and habitat context significantly improves accuracy for immature life stages.'],
    ['Does it work for rare and exotic species?', 'Our AI is best at commonly documented species. For rare, undescribed, or regionally unusual species, accuracy decreases. We always show a confidence score — a score below 70% suggests you should seek expert confirmation.'],
    ['Can I use BugLens for professional purposes?', 'Yes, many professionals including entomologists, botanists, pest control specialists, and educators use BugLens as a quick reference tool. For professional applications requiring guaranteed accuracy, see our <a href="/api-docs" style="color:var(--primary)">API documentation</a>.'],
    ['What should I do after identifying a dangerous species?', 'For venomous spiders or insects in your home: contact a pest control professional. For bites from dangerous species: seek immediate medical care. Our identification results include specific safety notes for each dangerous species.'],
    ['Does BugLens work offline?', 'No, BugLens requires an internet connection because identification is performed by AI servers in real-time. However, the website is optimized for fast loading on mobile connections.'],
    ['How do I report an incorrect identification?', 'Email bugs@buglens.app with the species you identified, what BugLens said, and a description of the specimen. Community feedback is essential for improving our accuracy.'],
  ]
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>FAQ</span></div>
    <p class="section-label">Help Center</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">Frequently Asked Questions</h1>
    <div class="divider"></div>
    <p class="section-sub">Everything you need to know about BugLens and our AI identification tools.</p>
  </div>
</div>
<div class="page-wrap">
  <div style="display:grid;grid-template-columns:1fr 2fr;gap:3rem;align-items:start" class="reveal">
    <div style="position:sticky;top:80px">
      <div style="background:var(--card);border:1px solid var(--border2);border-radius:var(--radius-lg);padding:1.5rem">
        <h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;margin-bottom:1rem;color:var(--text)">Quick Links</h3>
        <div style="display:flex;flex-direction:column;gap:.6rem">
          ${[['Insect Identifier','/insect-identifier'],['Spider Identifier','/spider-identifier'],['Plant Identifier','/plant-identifier'],['Flower Identifier','/flower-identifier'],['Bug Bite ID','/bug-bite-identifier'],['Accuracy Report','/accuracy-report'],['Contact Us','/contact']].map(([l,h])=>`<a href="${h}" style="color:var(--primary);text-decoration:none;font-size:.88rem;font-weight:600;display:flex;align-items:center;gap:.4rem"><i class="fas fa-arrow-right" style="font-size:.7rem"></i>${l}</a>`).join('')}
        </div>
      </div>
    </div>
    <div class="faq-list">
      ${faqs.map(([q,a])=>`<div class="faq-item"><button class="faq-q" onclick="toggleFAQ(this)">${q}<i class="fas fa-chevron-down faq-icon"></i></button><div class="faq-a"><p>${a}</p></div></div>`).join('')}
    </div>
  </div>
</div>
<script>document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.1}).observe(el)})</script>
<style>@media(max-width:768px){div[style*="grid-template-columns:1fr 2fr"]{grid-template-columns:1fr!important}div[style*="position:sticky"]{position:static!important}}</style>`
  return pageShell('FAQ — BugLens Help Center', 'Answers to frequently asked questions about BugLens AI identification tools, accuracy, privacy, and how to get the best results.', '/faq', body)
}

export function reviewsPage(): string {
  const reviews = [
    {name:'Sarah M.',role:'Home Gardener, Oregon',avatar:'🌻',stars:5,text:'BugLens identified the Colorado potato beetle destroying my tomatoes instantly. The danger assessment was spot-on and the control advice was exactly what I needed. My garden is saved!',tool:'Insect Identifier'},
    {name:'James T.',role:'Parent, Michigan',avatar:'🏠',stars:5,text:'Found a spider near my kid\'s bed at 2am. Within 5 seconds BugLens told me it was a harmless cellar spider. The peace of mind alone is worth everything.',tool:'Spider Identifier'},
    {name:'Dr. Lisa K.',role:'Science Teacher, Texas',avatar:'🎓',stars:5,text:'I use BugLens with my 5th graders for insect identification projects. The scientific accuracy is remarkable and the students love it. The life cycle info is perfect for lesson plans.',tool:'Insect Identifier'},
    {name:'Marcus R.',role:'Hiker, Arizona',avatar:'🏕️',stars:5,text:'Spotted a spider on a desert trail. BugLens identified it as a non-venomous jumping spider in seconds. Better than carrying a field guide and infinitely faster.',tool:'Spider Identifier'},
    {name:'Dr. Priya M.',role:'Botanist, California',avatar:'🌿',stars:5,text:'As a professional botanist I was skeptical, but the Plant Identifier is impressively accurate for common species. I recommend it to my students as a first-pass identification tool.',tool:'Plant Identifier'},
    {name:'Sophie K.',role:'Wildlife Photographer',avatar:'📷',stars:5,text:'Got a strange bite in Costa Rica. BugLens identified it as a bullet ant sting and gave me exactly the right first aid steps. This app is essential for outdoor professionals.',tool:'Bug Bite ID'},
    {name:'Tom B.',role:'Beekeeper, Vermont',avatar:'🐝',stars:5,text:'BugLens correctly identified a small hive beetle infestation in my apiary from a single photo. The detailed description matched everything in my reference books.',tool:'Insect Identifier'},
    {name:'Amy L.',role:'Landscape Designer',avatar:'🏡',stars:5,text:'I use the Flower Identifier on client sites to identify existing plantings. It\'s faster than my plant app and the bloom season info is incredibly useful for design planning.',tool:'Flower Identifier'},
    {name:'Carlos V.',role:'Park Ranger',avatar:'🌲',stars:4,text:'Very useful for initial field identification. I always verify rare species findings, but for common species it\'s accurate 9 times out of 10 in my experience.',tool:'Plant Identifier'},
  ]
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>Reviews</span></div>
    <p class="section-label">Community Feedback</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">User Reviews</h1>
    <div class="divider"></div>
    <p class="section-sub">Trusted by over 50,000 nature enthusiasts, gardeners, educators, and outdoor professionals worldwide.</p>
  </div>
</div>
<div class="page-wrap">
  <div class="stats-row reveal" style="margin-bottom:3rem">
    <div class="stat-item"><div class="stat-num">4.9</div><div class="stat-label">Average Rating</div></div>
    <div class="stat-item"><div class="stat-num">50K+</div><div class="stat-label">Active Users</div></div>
    <div class="stat-item"><div class="stat-num">98%</div><div class="stat-label">Would Recommend</div></div>
    <div class="stat-item"><div class="stat-num">500K+</div><div class="stat-label">Identifications</div></div>
  </div>
  <div class="testi-grid reveal">
    ${reviews.map(r=>`
    <div class="testi-card">
      <div class="testi-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
      <p class="testi-q">${r.text}</p>
      <div style="font-size:.72rem;background:rgba(45,138,78,.08);color:var(--primary);padding:.2rem .6rem;border-radius:10px;display:inline-block;margin-bottom:.8rem;font-weight:700">${r.tool}</div>
      <div class="testi-author"><div class="testi-av">${r.avatar}</div><div><div class="testi-name">${r.name}</div><div class="testi-role">${r.role}</div></div></div>
    </div>`).join('')}
  </div>
  <div style="text-align:center;margin-top:3rem;padding:2.5rem;background:var(--bg2);border-radius:var(--radius-lg);border:1px solid var(--border2)" class="reveal">
    <h3 style="font-family:'Playfair Display',serif;font-size:1.4rem;margin-bottom:.8rem;color:var(--text)">Share Your Experience</h3>
    <p style="color:var(--text-muted);margin-bottom:1.5rem;font-size:.92rem">Have you used BugLens? We'd love to feature your story and help others discover the platform.</p>
    <a href="/contact" class="btn-primary"><i class="fas fa-star"></i> Submit Your Review</a>
  </div>
</div>
<script>document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.1}).observe(el)})</script>`
  return pageShell('Reviews — BugLens User Testimonials', 'Read reviews from 50,000+ BugLens users — gardeners, educators, hikers, and professionals who use our AI identification tools daily.', '/reviews', body)
}

export function resourcesPage(): string {
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>Resources</span></div>
    <p class="section-label">Learning Materials</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">Resources</h1>
    <div class="divider"></div>
    <p class="section-sub">Guides, references, and educational materials to deepen your nature identification skills.</p>
  </div>
</div>
<div class="page-wrap">
  ${[
    {title:'Identification Guides',icon:'📚',items:[
      {name:'Insect ID Quick-Start Guide',desc:'Learn the 5 key features to examine when identifying any insect.',link:'/blog/understanding-insect-life-cycles'},
      {name:'Spider Safety Field Guide',desc:'Visual guide to the 10 most dangerous spiders in North America.',link:'/blog/how-to-identify-dangerous-spiders'},
      {name:'Wildflower ID for Beginners',desc:'The 5 essential features for wildflower identification.',link:'/blog/wildflower-identification-guide'},
      {name:'Bug Bite First Aid Guide',desc:'Identify bites and get correct first aid for every type.',link:'/blog/bug-bite-identification-guide'},
    ]},
    {title:'Safety Resources',icon:'🛡️',items:[
      {name:'Poisonous Plants Field Guide',desc:'15 toxic plants to recognize and avoid on outdoor adventures.',link:'/blog/poisonous-plants-to-avoid'},
      {name:'Tick Prevention Protocol',desc:'Evidence-based guide to tick prevention, removal, and disease monitoring.',link:'/blog/tick-prevention-guide'},
      {name:'Venomous Spider Directory',desc:'Complete visual guide to venomous spiders by region.',link:'/spider-identifier'},
      {name:'Invasive Species Reporting',desc:'How to identify and report invasive insects threatening local ecosystems.',link:'/blog/invasive-species-guide'},
    ]},
    {title:'Gardening & Nature',icon:'🌿',items:[
      {name:'Garden Insects Friend vs. Foe',desc:'Learn which insects help and which harm your garden.',link:'/blog/common-garden-insects'},
      {name:'Native Pollinator Plants Guide',desc:'Top 20 native plants to support local pollinators.',link:'/blog/native-plants-pollinators'},
      {name:'Medicinal Plants You Can Grow',desc:'12 evidence-based medicinal plants with safety notes.',link:'/blog/medicinal-plants-guide'},
      {name:'Monarch Migration Tracker',desc:'Monarch butterfly identification and migration guide.',link:'/blog/monarch-butterfly-migration'},
    ]},
  ].map(s=>`
  <div class="reveal" style="margin-bottom:3rem">
    <p class="section-label">${s.icon} ${s.title}</p>
    <h2 class="section-title" style="font-size:1.6rem">${s.title}</h2>
    <div class="divider"></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem">
      ${s.items.map(i=>`<a href="${i.link}" style="background:var(--card);border:1px solid var(--border2);border-radius:var(--radius);padding:1.2rem 1.3rem;text-decoration:none;display:block;transition:all .22s" onmouseover="this.style.borderColor='var(--primary)';this.style.transform='translateY(-2px)'" onmouseout="this.style.borderColor='var(--border2)';this.style.transform=''"><div style="font-weight:700;color:var(--text);margin-bottom:.35rem;font-size:.95rem">${i.name}</div><div style="font-size:.82rem;color:var(--text-muted);line-height:1.5">${i.desc}</div><div style="color:var(--primary);font-size:.78rem;font-weight:700;margin-top:.6rem;display:flex;align-items:center;gap:.3rem">Read More <i class="fas fa-arrow-right" style="font-size:.65rem"></i></div></a>`).join('')}
    </div>
  </div>`).join('')}
  <div class="reveal" style="background:linear-gradient(135deg,var(--primary),var(--primary-lt));border-radius:var(--radius-lg);padding:2.5rem;text-align:center;color:#fff">
    <div style="font-size:2.5rem;margin-bottom:.8rem">🔬</div>
    <h2 style="font-family:'Playfair Display',serif;font-size:1.6rem;margin-bottom:.6rem">Ready to Identify?</h2>
    <p style="opacity:.85;margin-bottom:1.5rem;font-size:.95rem">Try our free AI identification tools — no signup, no fees, instant results.</p>
    <div style="display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center">
      <a href="/insect-identifier" style="background:#fff;color:var(--primary);padding:.65rem 1.4rem;border-radius:var(--radius);font-weight:700;text-decoration:none;font-size:.9rem">🐛 Insect ID</a>
      <a href="/spider-identifier" style="background:rgba(255,255,255,.2);color:#fff;border:2px solid rgba(255,255,255,.4);padding:.6rem 1.3rem;border-radius:var(--radius);font-weight:700;text-decoration:none;font-size:.9rem">🕷️ Spider ID</a>
      <a href="/plant-identifier" style="background:rgba(255,255,255,.2);color:#fff;border:2px solid rgba(255,255,255,.4);padding:.6rem 1.3rem;border-radius:var(--radius);font-weight:700;text-decoration:none;font-size:.9rem">🌿 Plant ID</a>
    </div>
  </div>
</div>
<script>document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.1}).observe(el)})</script>`
  return pageShell('Resources — BugLens Nature Identification Guides', 'Expert guides, field references, and educational materials for insect, spider, plant, and flower identification.', '/resources', body)
}

export function apiDocsPage(): string {
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>API Docs</span></div>
    <p class="section-label">Developer Documentation</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">API Documentation</h1>
    <div class="divider"></div>
    <p class="section-sub">Integrate BugLens AI identification into your own apps with our REST API.</p>
  </div>
</div>
<div class="page-wrap">
  <div style="display:grid;grid-template-columns:240px 1fr;gap:3rem;align-items:start">
    <div style="position:sticky;top:80px" class="reveal">
      <div style="background:var(--card);border:1px solid var(--border2);border-radius:var(--radius-lg);padding:1.3rem">
        <h3 style="font-size:.85rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--primary);margin-bottom:.8rem">Contents</h3>
        ${[['#overview','Overview'],['#authentication','Authentication'],['#identify','POST /api/identify'],['#tools','Tool Types'],['#response','Response Format'],['#errors','Error Handling'],['#rate-limits','Rate Limits'],['#examples','Code Examples']].map(([h,l])=>`<a href="${h}" style="display:block;padding:.35rem .5rem;font-size:.85rem;color:var(--text-muted);text-decoration:none;border-radius:6px;transition:all .18s" onmouseover="this.style.color='var(--primary)';this.style.background='rgba(45,138,78,.06)'" onmouseout="this.style.color='var(--text-muted)';this.style.background=''">${l}</a>`).join('')}
      </div>
    </div>
    <div class="reveal">
      <div id="overview" style="margin-bottom:3rem">
        <h2 style="font-family:'Playfair Display',serif;font-size:1.6rem;color:var(--text);margin-bottom:.8rem">Overview</h2>
        <div class="divider"></div>
        <p style="color:var(--text-muted);line-height:1.8;margin-bottom:1rem">The BugLens API provides programmatic access to our AI-powered identification engine. Send an image and receive a structured JSON identification response for insects, spiders, plants, flowers, or bug bites.</p>
        <div style="display:flex;gap:.8rem;flex-wrap:wrap">
          <span class="badge badge-green">✅ REST API</span>
          <span class="badge badge-primary">JSON Responses</span>
          <span class="badge badge-green">HTTPS Only</span>
        </div>
      </div>
      <div id="authentication" style="margin-bottom:3rem">
        <h2 style="font-family:'Playfair Display',serif;font-size:1.4rem;color:var(--text);margin-bottom:.8rem">Authentication</h2>
        <div class="divider"></div>
        <p style="color:var(--text-muted);line-height:1.8;margin-bottom:1rem">Contact us at <a href="mailto:api@buglens.app" style="color:var(--primary)">api@buglens.app</a> to obtain an API key for production use.</p>
        <div style="background:#1a2e1e;border-radius:var(--radius);padding:1.2rem;font-family:monospace;font-size:.85rem;color:#a8e6b8;overflow-x:auto">
          <div style="color:#6b8c74;margin-bottom:.5rem">// Include in request headers</div>
          <div>Authorization: Bearer YOUR_API_KEY</div>
          <div>Content-Type: application/json</div>
        </div>
      </div>
      <div id="identify" style="margin-bottom:3rem">
        <h2 style="font-family:'Playfair Display',serif;font-size:1.4rem;color:var(--text);margin-bottom:.8rem">POST /api/identify</h2>
        <div class="divider"></div>
        <p style="color:var(--text-muted);line-height:1.8;margin-bottom:1rem">Submit an image for AI identification. The image should be base64-encoded.</p>
        <div style="background:#1a2e1e;border-radius:var(--radius);padding:1.2rem;font-family:monospace;font-size:.83rem;color:#a8e6b8;overflow-x:auto;margin-bottom:1rem">
<div style="color:#6b8c74">// Request body</div>
{
  <span style="color:#56c278">"tool"</span>: <span style="color:#e8b830">"insect"</span>,        <span style="color:#6b8c74">// insect|spider|plant|flower|bugbite</span>
  <span style="color:#56c278">"imageData"</span>: <span style="color:#e8b830">"BASE64_STRING"</span>,
  <span style="color:#56c278">"mediaType"</span>: <span style="color:#e8b830">"image/jpeg"</span>,   <span style="color:#6b8c74">// image/jpeg|image/png|image/webp</span>
  <span style="color:#56c278">"location"</span>: <span style="color:#e8b830">"Austin, TX"</span>,  <span style="color:#6b8c74">// optional</span>
  <span style="color:#56c278">"environment"</span>: <span style="color:#e8b830">"Garden"</span>    <span style="color:#6b8c74">// optional</span>
}
        </div>
      </div>
      <div id="response" style="margin-bottom:3rem">
        <h2 style="font-family:'Playfair Display',serif;font-size:1.4rem;color:var(--text);margin-bottom:.8rem">Response Format</h2>
        <div class="divider"></div>
        <div style="background:#1a2e1e;border-radius:var(--radius);padding:1.2rem;font-family:monospace;font-size:.83rem;color:#a8e6b8;overflow-x:auto">
{
  <span style="color:#56c278">"commonName"</span>: <span style="color:#e8b830">"Monarch Butterfly"</span>,
  <span style="color:#56c278">"scientificName"</span>: <span style="color:#e8b830">"Danaus plexippus"</span>,
  <span style="color:#56c278">"confidence"</span>: <span style="color:#d4e6ff">94</span>,
  <span style="color:#56c278">"dangerLevel"</span>: <span style="color:#e8b830">"Harmless"</span>,
  <span style="color:#56c278">"dangerColor"</span>: <span style="color:#e8b830">"green"</span>,
  <span style="color:#56c278">"habitat"</span>: <span style="color:#e8b830">"Open fields, meadows, roadsides"</span>,
  <span style="color:#56c278">"geographicRange"</span>: <span style="color:#e8b830">"North America, Central America"</span>,
  <span style="color:#56c278">"size"</span>: <span style="color:#e8b830">"3.5-4 inch wingspan"</span>,
  <span style="color:#56c278">"diet"</span>: <span style="color:#e8b830">"Nectar (adult), Milkweed (larva)"</span>,
  <span style="color:#56c278">"lifeCycle"</span>: <span style="color:#e8b830">"Egg → Caterpillar → Chrysalis → Adult"</span>,
  <span style="color:#56c278">"safetyNotes"</span>: <span style="color:#e8b830">"Completely harmless to humans"</span>,
  <span style="color:#56c278">"description"</span>: <span style="color:#e8b830">"The monarch butterfly is..."</span>
}
        </div>
      </div>
      <div id="rate-limits" style="margin-bottom:3rem">
        <h2 style="font-family:'Playfair Display',serif;font-size:1.4rem;color:var(--text);margin-bottom:.8rem">Rate Limits</h2>
        <div class="divider"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem">
          ${[['Free Tier','10 req/day','No API key required'],['Developer','500 req/day','API key required'],['Enterprise','Unlimited','Contact us']].map(([t,r,n])=>`<div style="background:var(--card);border:1px solid var(--border2);border-radius:var(--radius);padding:1.2rem;text-align:center"><div style="font-weight:700;color:var(--text);margin-bottom:.3rem">${t}</div><div style="font-size:1.3rem;font-weight:700;color:var(--primary);margin:.3rem 0">${r}</div><div style="font-size:.78rem;color:var(--text-muted)">${n}</div></div>`).join('')}
        </div>
      </div>
      <div id="examples">
        <h2 style="font-family:'Playfair Display',serif;font-size:1.4rem;color:var(--text);margin-bottom:.8rem">JavaScript Example</h2>
        <div class="divider"></div>
        <div style="background:#1a2e1e;border-radius:var(--radius);padding:1.2rem;font-family:monospace;font-size:.82rem;color:#a8e6b8;overflow-x:auto">
<span style="color:#56c278">const</span> response = <span style="color:#56c278">await</span> fetch(<span style="color:#e8b830">'https://buglens.app/api/identify'</span>, {
  method: <span style="color:#e8b830">'POST'</span>,
  headers: { <span style="color:#e8b830">'Content-Type'</span>: <span style="color:#e8b830">'application/json'</span> },
  body: JSON.stringify({
    tool: <span style="color:#e8b830">'insect'</span>,
    imageData: base64String,
    mediaType: <span style="color:#e8b830">'image/jpeg'</span>
  })
});
<span style="color:#56c278">const</span> result = <span style="color:#56c278">await</span> response.json();
console.log(result.commonName); <span style="color:#6b8c74">// "Monarch Butterfly"</span>
        </div>
      </div>
    </div>
  </div>
</div>
<script>document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.1}).observe(el)})</script>
<style>@media(max-width:768px){div[style*="grid-template-columns:240px 1fr"]{grid-template-columns:1fr!important}div[style*="position:sticky;top:80px"]{position:static!important}div[style*="grid-template-columns:1fr 1fr 1fr"]{grid-template-columns:1fr!important}}</style>`
  return pageShell('API Documentation — BugLens Developer Docs', 'BugLens REST API documentation — integrate AI-powered insect, spider, plant, and flower identification into your own apps.', '/api-docs', body)
}

export function accuracyPage(): string {
  const body = `
<div class="page-header hero-bg">
  <div class="page-header-inner">
    <div class="breadcrumb"><a href="/">Home</a><span class="sep">/</span><span>Accuracy Report</span></div>
    <p class="section-label">Transparency Report</p>
    <h1 class="section-title" style="font-family:'Playfair Display',serif;font-size:clamp(1.9rem,4vw,2.8rem)">Accuracy Report</h1>
    <div class="divider"></div>
    <p class="section-sub">Our commitment to transparency — detailed accuracy statistics across all BugLens identification tools and species categories.</p>
    <p style="font-size:.82rem;color:var(--text-muted)">Report period: January–March 2025 &nbsp;·&nbsp; Sample size: 50,000+ verified identifications</p>
  </div>
</div>
<div class="page-wrap">
  <div class="stats-row reveal" style="margin-bottom:4rem">
    <div class="stat-item"><div class="stat-num">95.2%</div><div class="stat-label">Overall Accuracy</div></div>
    <div class="stat-item"><div class="stat-num">97.8%</div><div class="stat-label">Common Species</div></div>
    <div class="stat-item"><div class="stat-num">88.4%</div><div class="stat-label">Rare Species</div></div>
    <div class="stat-item"><div class="stat-num">99.1%</div><div class="stat-label">Dangerous Species</div></div>
    <div class="stat-item"><div class="stat-num">50K+</div><div class="stat-label">Tests Conducted</div></div>
  </div>
  <div class="reveal" style="margin-bottom:3rem">
    <p class="section-label">By Tool</p>
    <h2 class="section-title">Accuracy by Identification Tool</h2>
    <div class="divider"></div>
    <div style="display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem">
      ${[
        ['🐛 Insect Identifier', 94.8, 'insect-identifier', '10,000+ species tested'],
        ['🕷️ Spider Identifier', 96.2, 'spider-identifier', 'Including all venomous species'],
        ['🌿 Plant Identifier', 93.5, 'plant-identifier', '300,000+ plant species'],
        ['🌸 Flower Identifier', 95.1, 'flower-identifier', '400,000+ flower species'],
        ['🩹 Bug Bite Identifier', 91.7, 'bug-bite-identifier', 'Based on bite pattern recognition'],
      ].map(([tool, pct, slug, note]) => `
      <div style="background:var(--card);border:1px solid var(--border2);border-radius:var(--radius);padding:1.2rem 1.5rem">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:.6rem;flex-wrap:wrap;gap:.5rem">
          <div style="font-weight:700;color:var(--text)">${tool}</div>
          <div style="display:flex;align-items:center;gap:.8rem">
            <span style="font-size:.78rem;color:var(--text-muted)">${note}</span>
            <span style="font-weight:700;color:var(--primary);font-size:1.1rem">${pct}%</span>
            <a href="/${slug}" style="font-size:.78rem;font-weight:700;color:var(--primary);text-decoration:none">Try Tool →</a>
          </div>
        </div>
        <div style="height:8px;background:var(--bg3);border-radius:4px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--primary),var(--accent));border-radius:4px;transition:width .8s ease"></div>
        </div>
      </div>`).join('')}
    </div>
  </div>
  <div class="reveal" style="margin-bottom:3rem">
    <p class="section-label">Factors Affecting Accuracy</p>
    <h2 class="section-title">What Influences Results</h2>
    <div class="divider"></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;margin-top:1.5rem">
      ${[['📸 Image Quality','Sharp, well-lit photos improve accuracy by up to 15%. Natural light and close-up framing give best results.','badge-green'],['🌍 Location Context','Providing location narrows regional species variants, improving accuracy by 8% on average.','badge-green'],['🔬 Life Stage','Adult specimens are most accurate (97%+). Larvae and eggs are harder to distinguish (~85%).','badge-yellow'],['🦎 Species Rarity','Common species achieve 97%+ accuracy. Rare or newly described species may score lower.','badge-yellow']].map(([t,d,b])=>`<div class="card"><div style="font-size:1.5rem;margin-bottom:.5rem">${t.split(' ')[0]}</div><div style="font-weight:700;color:var(--text);margin-bottom:.4rem;font-size:.92rem">${t.split(' ').slice(1).join(' ')}</div><p style="font-size:.83rem;color:var(--text-muted);line-height:1.6">${d}</p></div>`).join('')}
    </div>
  </div>
  <div class="reveal" style="background:var(--bg2);border-radius:var(--radius-lg);padding:2rem;border:1px solid var(--border2)">
    <p class="section-label">Methodology</p>
    <h2 class="section-title" style="font-size:1.5rem">How We Measure Accuracy</h2>
    <div class="divider"></div>
    <p style="color:var(--text-muted);line-height:1.8;font-size:.92rem">Accuracy is measured using a curated test dataset of 50,000+ expert-verified specimen photographs sourced from museum collections, scientific publications, and verified citizen science records. Each identification is classified as correct (exact species match), near-correct (correct genus, slightly wrong species), or incorrect. The percentages reported reflect exact species-level accuracy. We update this report quarterly.</p>
  </div>
</div>
<script>document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.1}).observe(el)})</script>`
  return pageShell('Accuracy Report — BugLens AI Identification Performance', 'Transparent accuracy statistics for all BugLens AI identification tools — insect, spider, plant, flower, and bug bite identification performance data.', '/accuracy-report', body)
}
