import { pageShell } from '../lib/layout'

export function homePage(): string {
  const body = `
<!-- HERO -->
<div class="hero-bg" style="padding:clamp(3rem,8vw,6rem) clamp(1rem,5vw,2rem);text-align:center;border-bottom:1px solid var(--border2)">
  <div style="max-width:900px;margin:0 auto">
    <div class="tool-eyebrow anim-1" style="display:inline-flex;margin-bottom:1.4rem"><i class="fas fa-robot"></i>&nbsp; GPT-4 Vision Powered · Free · Instant</div>
    <h1 style="font-family:'Playfair Display',serif;font-size:clamp(2.3rem,6vw,4rem);font-weight:700;line-height:1.12;color:var(--text);margin-bottom:.9rem" class="anim-2">
      The <span style="color:var(--primary)">AI Field Guide</span><br/>for Nature Explorers
    </h1>
    <p style="font-size:clamp(1rem,2vw,1.18rem);color:var(--text-muted);max-width:580px;margin:0 auto 2.5rem;line-height:1.7" class="anim-3">
      Identify insects, spiders, plants, flowers, and bug bites in seconds using advanced AI vision. Free, accurate, and always available.
    </p>
    <div style="display:flex;flex-wrap:wrap;gap:.9rem;justify-content:center" class="anim-4">
      <a href="/insect-identifier" class="btn-primary"><i class="fas fa-search"></i> Start Identifying</a>
      <a href="/about" class="btn-outline"><i class="fas fa-info-circle"></i> Learn More</a>
    </div>
    <div class="stats-row anim-5">
      <div class="stat-item"><div class="stat-num">10K+</div><div class="stat-label">Insect Species</div></div>
      <div class="stat-item"><div class="stat-num">45K+</div><div class="stat-label">Spider Species</div></div>
      <div class="stat-item"><div class="stat-num">300K+</div><div class="stat-label">Plant Species</div></div>
      <div class="stat-item"><div class="stat-num">95%+</div><div class="stat-label">Accuracy Rate</div></div>
      <div class="stat-item"><div class="stat-num">5s</div><div class="stat-label">Avg. ID Time</div></div>
    </div>
  </div>
</div>

<!-- TOOLS GRID -->
<section class="page-wrap">
  <div class="reveal" style="text-align:center;margin-bottom:2.5rem">
    <p class="section-label" style="justify-content:center;display:flex">Our Free AI Tools</p>
    <h2 class="section-title" style="text-align:center">Choose Your Identifier</h2>
    <div class="divider" style="margin:0.6rem auto 0"></div>
  </div>
  <div class="tools-grid reveal">
    <a href="/insect-identifier" class="tool-card">
      <div class="tool-card-icon">🐛</div>
      <h3>Insect Identifier</h3>
      <p>Identify any insect with danger level, habitat, diet, life cycle, and safety notes.</p>
      <span class="tc-link">Identify Insect <i class="fas fa-arrow-right"></i></span>
    </a>
    <a href="/spider-identifier" class="tool-card">
      <div class="tool-card-icon">🕷️</div>
      <h3>Spider Identifier</h3>
      <p>Identify any spider species and instantly assess its venom risk and bite dangers.</p>
      <span class="tc-link">Identify Spider <i class="fas fa-arrow-right"></i></span>
    </a>
    <a href="/plant-identifier" class="tool-card">
      <div class="tool-card-icon">🌿</div>
      <h3>Plant Identifier</h3>
      <p>Identify plants, trees, and shrubs with toxicity info, care tips, and origin data.</p>
      <span class="tc-link">Identify Plant <i class="fas fa-arrow-right"></i></span>
    </a>
    <a href="/flower-identifier" class="tool-card">
      <div class="tool-card-icon">🌸</div>
      <h3>Flower Identifier</h3>
      <p>Identify wildflowers and garden blooms with meaning, season, and pollinator info.</p>
      <span class="tc-link">Identify Flower <i class="fas fa-arrow-right"></i></span>
    </a>
    <a href="/bug-bite-identifier" class="tool-card">
      <div class="tool-card-icon">🩹</div>
      <h3>Bug Bite Identifier</h3>
      <p>Photo your bite for instant culprit ID, severity rating, and first-aid treatment steps.</p>
      <span class="tc-link">Identify Bite <i class="fas fa-arrow-right"></i></span>
    </a>
    <a href="/blog" class="tool-card" style="background:var(--bg2);border-style:dashed">
      <div class="tool-card-icon">📰</div>
      <h3>Nature Blog</h3>
      <p>15 expert articles on insects, spiders, plants, and wildlife identification tips.</p>
      <span class="tc-link">Read Blog <i class="fas fa-arrow-right"></i></span>
    </a>
  </div>
</section>

<!-- HOW IT WORKS -->
<div style="background:var(--bg2);border-top:1px solid var(--border2);border-bottom:1px solid var(--border2);padding:clamp(3rem,7vw,5rem) clamp(1rem,5vw,2rem)">
  <div style="max-width:1100px;margin:0 auto">
    <div class="reveal" style="text-align:center;margin-bottom:2.5rem">
      <p class="section-label" style="justify-content:center;display:flex">How BugLens Works</p>
      <h2 class="section-title" style="text-align:center">Identification in 3 Steps</h2>
      <div class="divider" style="margin:.6rem auto 0"></div>
    </div>
    <div class="steps-grid reveal">
      <div class="step-card"><div class="step-num">1</div><div class="step-icon">📸</div><h3>Take a Photo</h3><p>Photograph any insect, spider, plant, flower, or bite. Camera or gallery — your choice.</p></div>
      <div class="step-card"><div class="step-num">2</div><div class="step-icon">🤖</div><h3>GPT-4 Vision Analyzes</h3><p>Our AI engine examines thousands of visual features and compares against a vast species database.</p></div>
      <div class="step-card"><div class="step-num">3</div><div class="step-icon">📋</div><h3>Instant Results</h3><p>Get the full identification report with species name, danger level, care info, and expert guidance.</p></div>
    </div>
  </div>
</div>

<!-- TESTIMONIALS -->
<section class="page-wrap">
  <div class="reveal" style="text-align:center;margin-bottom:2.5rem">
    <p class="section-label" style="display:flex;justify-content:center">Trusted by 50,000+ Users</p>
    <h2 class="section-title" style="text-align:center">What People Are Saying</h2>
    <div class="divider" style="margin:.6rem auto 0"></div>
  </div>
  <div class="testi-grid reveal">
    <div class="testi-card"><div class="testi-stars">★★★★★</div><p class="testi-q">BugLens identified the brown recluse in my garage in 3 seconds. The danger assessment was spot-on and the first aid info potentially saved me a trip to the ER.</p><div class="testi-author"><div class="testi-av">🏠</div><div><div class="testi-name">Marcus R.</div><div class="testi-role">Homeowner, Arizona</div></div></div></div>
    <div class="testi-card"><div class="testi-stars">★★★★★</div><p class="testi-q">I'm a botany teacher and I use the Plant Identifier with my students every week. The scientific accuracy is impressive and the kids absolutely love it.</p><div class="testi-author"><div class="testi-av">🌱</div><div><div class="testi-name">Dr. Priya M.</div><div class="testi-role">Botany Teacher, California</div></div></div></div>
    <div class="testi-card"><div class="testi-stars">★★★★★</div><p class="testi-q">Got a strange bite hiking in Costa Rica. BugLens identified it as a bullet ant bite and gave me exactly the right first aid steps. This app is a must for any outdoor enthusiast.</p><div class="testi-author"><div class="testi-av">🏕️</div><div><div class="testi-name">Sophie K.</div><div class="testi-role">Wildlife Photographer</div></div></div></div>
  </div>
  <div style="text-align:center;margin-top:2rem" class="reveal">
    <a href="/reviews" class="btn-outline"><i class="fas fa-star"></i> Read All Reviews</a>
  </div>
</section>

<!-- BLOG PREVIEW -->
<div style="background:var(--bg2);border-top:1px solid var(--border2);padding:clamp(3rem,7vw,5rem) clamp(1rem,5vw,2rem)">
  <div style="max-width:1100px;margin:0 auto">
    <div class="reveal" style="display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:2rem">
      <div>
        <p class="section-label">Latest Articles</p>
        <h2 class="section-title" style="margin-bottom:0">From the BugLens Blog</h2>
        <div class="divider"></div>
      </div>
      <a href="/blog" class="btn-outline reveal"><i class="fas fa-newspaper"></i> View All 15 Posts</a>
    </div>
    <div class="blog-grid reveal">
      <a href="/blog/how-to-identify-dangerous-spiders" class="blog-card">
        <div class="blog-img">🕷️</div>
        <div class="blog-body">
          <div class="blog-cat">Spider ID</div>
          <div class="blog-title">How to Identify the 10 Most Dangerous Spiders in North America</div>
          <div class="blog-excerpt">From black widows to brown recluses — learn the key visual features that distinguish dangerous spiders from harmless ones.</div>
          <div class="blog-meta"><i class="fas fa-clock"></i> 8 min read <i class="fas fa-calendar"></i> Mar 2025</div>
        </div>
      </a>
      <a href="/blog/common-garden-insects" class="blog-card">
        <div class="blog-img">🐛</div>
        <div class="blog-body">
          <div class="blog-cat">Insect ID</div>
          <div class="blog-title">50 Common Garden Insects: Friend or Foe?</div>
          <div class="blog-excerpt">Not all garden insects are pests. Discover which bugs protect your plants and which ones you need to manage carefully.</div>
          <div class="blog-meta"><i class="fas fa-clock"></i> 10 min read <i class="fas fa-calendar"></i> Mar 2025</div>
        </div>
      </a>
      <a href="/blog/wildflower-identification-guide" class="blog-card">
        <div class="blog-img">🌸</div>
        <div class="blog-body">
          <div class="blog-cat">Flower ID</div>
          <div class="blog-title">The Complete Wildflower Identification Guide for Beginners</div>
          <div class="blog-excerpt">Learn the five key features to examine when identifying any wildflower, with tips on using AI tools effectively.</div>
          <div class="blog-meta"><i class="fas fa-clock"></i> 7 min read <i class="fas fa-calendar"></i> Feb 2025</div>
        </div>
      </a>
    </div>
  </div>
</div>

<!-- CTA -->
<section class="page-wrap" style="text-align:center">
  <div class="reveal" style="background:linear-gradient(135deg,var(--primary),var(--primary-lt));border-radius:var(--radius-lg);padding:clamp(2.5rem,5vw,4rem) clamp(1.5rem,4vw,3rem);color:#fff">
    <div style="font-size:3rem;margin-bottom:1rem">🔬</div>
    <h2 style="font-family:'Playfair Display',serif;font-size:clamp(1.6rem,3.5vw,2.2rem);font-weight:700;margin-bottom:.7rem">Start Identifying for Free</h2>
    <p style="opacity:.85;max-width:480px;margin:0 auto 2rem;line-height:1.65;font-size:.97rem">No signup required. No API key needed. Just upload a photo and let our AI do the rest.</p>
    <div style="display:flex;flex-wrap:wrap;gap:.9rem;justify-content:center">
      <a href="/insect-identifier" style="background:#fff;color:var(--primary);padding:.75rem 1.8rem;border-radius:var(--radius);font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:.5rem;transition:all .22s" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform=''"><i class="fas fa-bug"></i> Insect ID</a>
      <a href="/spider-identifier" style="background:rgba(255,255,255,.18);color:#fff;border:2px solid rgba(255,255,255,.5);padding:.7rem 1.6rem;border-radius:var(--radius);font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:.5rem;transition:all .22s" onmouseover="this.style.background='rgba(255,255,255,.28)'" onmouseout="this.style.background='rgba(255,255,255,.18)'"><i class="fas fa-spider"></i> Spider ID</a>
      <a href="/plant-identifier" style="background:rgba(255,255,255,.18);color:#fff;border:2px solid rgba(255,255,255,.5);padding:.7rem 1.6rem;border-radius:var(--radius);font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:.5rem;transition:all .22s" onmouseover="this.style.background='rgba(255,255,255,.28)'" onmouseout="this.style.background='rgba(255,255,255,.18)'"><i class="fas fa-leaf"></i> Plant ID</a>
    </div>
  </div>
</section>
<script>
document.querySelectorAll('.reveal').forEach(el=>{
  new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}})},{threshold:.1}).observe(el)
})
</script>`
  return pageShell('BugLens — Free AI Insect, Spider, Plant & Flower Identifier', 'Identify insects, spiders, plants, flowers, and bug bites instantly with AI. Free, accurate, and no signup required.', '/', body)
}
