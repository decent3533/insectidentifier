import { pageShell, UPLOAD_JS } from '../lib/layout'

function toolUploadCard(emoji: string, spinnerEmoji: string) {
  return `
  <div class="upload-card anim-4">
    <div class="drop-zone" id="dropZone"
      ondragover="handleDragOver(event)" ondragleave="handleDragLeave(event)"
      ondrop="handleDrop(event)" onclick="document.getElementById('fileInp').click()">
      <div class="drop-zone-icon">${emoji}</div>
      <p><strong>Drag & drop</strong> your photo here</p>
      <p style="font-size:.82rem">or click to browse</p>
      <p style="font-size:.74rem;color:var(--text-muted)">JPG · PNG · WEBP · GIF &nbsp;·&nbsp; Max 5MB</p>
    </div>
    <div class="preview-wrap" id="prevWrap">
      <img id="prevImg" src="" alt="Preview"/>
      <button class="preview-remove" onclick="resetFile()" title="Remove"><i class="fas fa-times"></i></button>
    </div>
    <div class="file-info" id="fileInf"></div>
    <div class="btn-row">
      <button class="btn-sec" onclick="document.getElementById('camInp').click()"><i class="fas fa-camera"></i> Camera</button>
      <button class="btn-sec" onclick="document.getElementById('fileInp').click()"><i class="fas fa-folder-open"></i> Upload</button>
    </div>
    <input type="file" id="fileInp" accept="image/*" style="display:none" onchange="handleFileSel(this)"/>
    <input type="file" id="camInp" accept="image/*" capture="environment" style="display:none" onchange="handleFileSel(this)"/>
    <div id="loadOver" class="loading-overlay">
      <div class="spinner-emoji">${spinnerEmoji}</div>
      <div class="dots"><span></span><span></span><span></span></div>
      <p class="loading-msg">Analyzing your image… usually 3–5 seconds</p>
    </div>
    <div class="error-box" id="errBox"></div>
    <button class="btn-identify" id="idBtn" onclick="doIdentify()">
      <i class="fas fa-search"></i> Identify Now
    </button>
  </div>`
}

// ─────────────────────────────────────────────
// INSECT IDENTIFIER
// ─────────────────────────────────────────────
export function insectPage(): string {
  const body = `
<div class="tool-hero hero-bg" style="text-align:center;padding:clamp(2.5rem,7vw,5rem) clamp(1rem,5vw,2rem)">
  <div class="tool-eyebrow anim-1"><i class="fas fa-microscope"></i> &nbsp;AI-Powered · Free · Instant</div>
  <h1 class="tool-title anim-2">Identify Any <em>Insect</em> Instantly</h1>
  <p class="tool-sub anim-3">Upload a photo and get species identification, danger level, habitat, life cycle, and more — completely free.</p>
  ${toolUploadCard('🔬', '🪲')}
  <div id="resultsWrap" class="results-wrap" style="display:none"></div>
  <div class="trust-row anim-5">
    <div class="trust-badge"><i class="fas fa-check-circle" style="color:var(--primary)"></i> 95%+ Accuracy</div>
    <div class="trust-badge"><i class="fas fa-bolt" style="color:var(--yellow)"></i> Results in 5 sec</div>
    <div class="trust-badge"><i class="fas fa-infinity" style="color:var(--primary)"></i> Always Free</div>
    <div class="trust-badge"><i class="fas fa-database" style="color:var(--primary)"></i> 10,000+ Species</div>
  </div>
</div>
<section class="page-wrap">
  <div class="reveal">
    <p class="section-label">How It Works</p>
    <h2 class="section-title">Three Steps to Identification</h2>
    <div class="divider"></div>
  </div>
  <div class="steps-grid reveal">
    <div class="step-card"><div class="step-num">1</div><div class="step-icon">📸</div><h3>Upload Photo</h3><p>Take a clear photo or upload from gallery. Good lighting and focus give best results.</p></div>
    <div class="step-card"><div class="step-num">2</div><div class="step-icon">🧠</div><h3>AI Analysis</h3><p>GPT-4 Vision scans thousands of species characteristics in seconds.</p></div>
    <div class="step-card"><div class="step-num">3</div><div class="step-icon">📋</div><h3>Full Details</h3><p>Get species name, danger level, habitat, diet, life cycle &amp; safety notes instantly.</p></div>
  </div>
  <div style="margin-top:3rem" class="reveal">
    <p class="section-label">Also Try</p>
    <h2 class="section-title">More Identification Tools</h2>
    <div class="divider"></div>
    <div class="tools-grid" style="margin-top:1.5rem">
      <a href="/spider-identifier" class="tool-card"><div class="tool-card-icon">🕷️</div><h3>Spider Identifier</h3><p>Identify spider species and assess venom risk instantly.</p><span class="tc-link">Try Now <i class="fas fa-arrow-right"></i></span></a>
      <a href="/plant-identifier" class="tool-card"><div class="tool-card-icon">🌿</div><h3>Plant Identifier</h3><p>Identify plants, trees, and shrubs from any photo.</p><span class="tc-link">Try Now <i class="fas fa-arrow-right"></i></span></a>
      <a href="/flower-identifier" class="tool-card"><div class="tool-card-icon">🌸</div><h3>Flower Identifier</h3><p>Identify wildflowers, garden flowers, and rare blooms.</p><span class="tc-link">Try Now <i class="fas fa-arrow-right"></i></span></a>
      <a href="/bug-bite-identifier" class="tool-card"><div class="tool-card-icon">🩹</div><h3>Bug Bite ID</h3><p>Identify what bit you and get first aid guidance.</p><span class="tc-link">Try Now <i class="fas fa-arrow-right"></i></span></a>
    </div>
  </div>
</section>
<script>
${UPLOAD_JS}
async function doIdentify(){
  if(!_selFile){showErr('Please select a photo first.');return}
  hideErr();setLoading(true);
  const b64=await fileToB64(_selFile);
  const loc=document.getElementById('locInp')?.value||'';
  const env=document.getElementById('envSel')?.value||'';
  try{
    const r=await fetch('/api/identify',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({tool:'insect',imageData:b64,mediaType:_selFile.type,location:loc,environment:env})});
    const d=await r.json();
    if(!r.ok||d.error)throw new Error(d.error||'Identification failed');
    setLoading(false);renderInsect(d);
  }catch(e){setLoading(false);showErr(e.message||'Error occurred. Please try again.')}
}
function renderInsect(d){
  const dc=d.dangerColor==='red'?'badge-red':d.dangerColor==='yellow'?'badge-yellow':'badge-green';
  const di=d.dangerColor==='red'?'🔴':d.dangerColor==='yellow'?'🟡':'🟢';
  document.getElementById('resultsWrap').innerHTML=\`
  <div class="result-card">
    <div class="result-header">
      <div class="result-name"><h2>\${esc(d.commonName)}</h2><div class="sci">\${esc(d.scientificName)}</div></div>
      <div class="result-badges">
        <span class="badge badge-green">✅ \${d.confidence}% Confidence</span>
        <span class="badge \${dc}">\${di} \${esc(d.dangerLevel)}</span>
      </div>
    </div>
    <div class="result-desc">\${esc(d.description)}</div>
    <div class="info-grid">
      <div class="info-item"><div class="info-icon">📍</div><div class="info-label">Habitat</div><div class="info-value">\${esc(d.habitat)}</div></div>
      <div class="info-item"><div class="info-icon">🌍</div><div class="info-label">Range</div><div class="info-value">\${esc(d.geographicRange)}</div></div>
      <div class="info-item"><div class="info-icon">📏</div><div class="info-label">Size</div><div class="info-value">\${esc(d.size)}</div></div>
      <div class="info-item"><div class="info-icon">🍃</div><div class="info-label">Diet</div><div class="info-value">\${esc(d.diet)}</div></div>
      <div class="info-item"><div class="info-icon">🐛</div><div class="info-label">Life Cycle</div><div class="info-value">\${esc(d.lifeCycle)}</div></div>
      <div class="info-item"><div class="info-icon">⚠️</div><div class="info-label">Safety</div><div class="info-value">\${esc(d.safetyNotes)}</div></div>
    </div>
    <button class="btn-another" onclick="identifyAnother()"><i class="fas fa-redo"></i> Identify Another</button>
  </div>\`;
  document.getElementById('resultsWrap').style.display='block';
  document.getElementById('resultsWrap').scrollIntoView({behavior:'smooth',block:'start'});
}
</script>`
  return pageShell('Free AI Insect Identifier — Identify Any Bug Instantly', 'Upload a photo of any insect and get instant AI identification with species name, danger level, habitat, and more.', '/insect-identifier', body)
}

// ─────────────────────────────────────────────
// SPIDER IDENTIFIER
// ─────────────────────────────────────────────
export function spiderPage(): string {
  const body = `
<div class="tool-hero hero-bg" style="text-align:center;padding:clamp(2.5rem,7vw,5rem) clamp(1rem,5vw,2rem)">
  <div class="tool-eyebrow anim-1"><i class="fas fa-spider"></i> &nbsp;Venom Risk · Species ID · Safety Guide</div>
  <h1 class="tool-title anim-2">AI <em>Spider Identifier</em></h1>
  <p class="tool-sub anim-3">Instantly identify any spider species, assess venom risk level, and get expert safety guidance — completely free.</p>
  ${toolUploadCard('🕷️', '🕷️')}
  <div id="resultsWrap" class="results-wrap" style="display:none"></div>
  <div class="trust-row anim-5">
    <div class="trust-badge"><i class="fas fa-shield-alt" style="color:var(--primary)"></i> Venom Assessment</div>
    <div class="trust-badge"><i class="fas fa-bolt" style="color:var(--yellow)"></i> Instant Results</div>
    <div class="trust-badge"><i class="fas fa-globe" style="color:var(--primary)"></i> 45,000+ Species</div>
    <div class="trust-badge"><i class="fas fa-heart" style="color:var(--red)"></i> Safety First</div>
  </div>
</div>
<section class="page-wrap">
  <div class="reveal">
    <p class="section-label">Why Use BugLens Spider ID</p>
    <h2 class="section-title">Expert Spider Identification</h2>
    <div class="divider"></div>
    <p class="section-sub">From harmless cellar spiders to dangerous widow and recluse species — our AI identifies them all and gives you the safety information you need.</p>
  </div>
  <div class="steps-grid reveal">
    <div class="step-card"><div class="step-num">1</div><div class="step-icon">📸</div><h3>Photograph Safely</h3><p>Take a photo from a safe distance. Never handle an unknown spider with bare hands.</p></div>
    <div class="step-card"><div class="step-num">2</div><div class="step-icon">🧠</div><h3>AI Venom Analysis</h3><p>Our AI evaluates body markings, leg patterns, and web type to identify the species.</p></div>
    <div class="step-card"><div class="step-num">3</div><div class="step-icon">🛡️</div><h3>Safety Guidance</h3><p>Get color-coded venom risk, bite symptoms, and first-aid steps if needed.</p></div>
  </div>
  <div style="margin-top:3rem" class="reveal">
    <p class="section-label">Dangerous Spiders We Identify</p>
    <h2 class="section-title">Common Venomous Spiders</h2>
    <div class="divider"></div>
    <div class="tools-grid" style="margin-top:1.5rem">
      ${['Black Widow 🕷️','Brown Recluse 🕷️','Funnel-Web 🕷️','Redback Spider 🕷️','Wolf Spider 🕷️','Tarantula 🕷️'].map(s=>`<div class="card" style="text-align:center;padding:1.2rem"><div style="font-size:1.5rem;margin-bottom:.4rem">${s.split(' ').pop()}</div><div style="font-weight:700;font-size:.9rem;color:var(--text)">${s.split(' ').slice(0,-1).join(' ')}</div></div>`).join('')}
    </div>
  </div>
</section>
<script>
${UPLOAD_JS}
async function doIdentify(){
  if(!_selFile){showErr('Please select a photo first.');return}
  hideErr();setLoading(true);
  const b64=await fileToB64(_selFile);
  try{
    const r=await fetch('/api/identify',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({tool:'spider',imageData:b64,mediaType:_selFile.type})});
    const d=await r.json();
    if(!r.ok||d.error)throw new Error(d.error||'Identification failed');
    setLoading(false);renderSpider(d);
  }catch(e){setLoading(false);showErr(e.message||'Error occurred. Please try again.')}
}
function renderSpider(d){
  const dc=d.dangerColor==='red'?'badge-red':d.dangerColor==='yellow'?'badge-yellow':'badge-green';
  const di=d.dangerColor==='red'?'🔴 Venomous':d.dangerColor==='yellow'?'🟡 Mildly Venomous':'🟢 Harmless';
  document.getElementById('resultsWrap').innerHTML=\`
  <div class="result-card">
    <div class="result-header">
      <div class="result-name"><h2>\${esc(d.commonName)}</h2><div class="sci">\${esc(d.scientificName)}</div></div>
      <div class="result-badges">
        <span class="badge badge-green">✅ \${d.confidence}% Confidence</span>
        <span class="badge \${dc}">\${di}</span>
      </div>
    </div>
    <div class="result-desc">\${esc(d.description)}</div>
    <div class="info-grid">
      <div class="info-item"><div class="info-icon">🌍</div><div class="info-label">Range</div><div class="info-value">\${esc(d.geographicRange)}</div></div>
      <div class="info-item"><div class="info-icon">📏</div><div class="info-label">Size</div><div class="info-value">\${esc(d.size)}</div></div>
      <div class="info-item"><div class="info-icon">🕸️</div><div class="info-label">Web Type</div><div class="info-value">\${esc(d.webType||d.habitat)}</div></div>
      <div class="info-item"><div class="info-icon">🍃</div><div class="info-label">Diet</div><div class="info-value">\${esc(d.diet)}</div></div>
      <div class="info-item"><div class="info-icon">⚠️</div><div class="info-label">Bite Symptoms</div><div class="info-value">\${esc(d.biteSymptoms||d.safetyNotes)}</div></div>
      <div class="info-item"><div class="info-icon">🏥</div><div class="info-label">First Aid</div><div class="info-value">\${esc(d.firstAid||d.safetyNotes)}</div></div>
    </div>
    <button class="btn-another" onclick="identifyAnother()"><i class="fas fa-redo"></i> Identify Another</button>
  </div>\`;
  document.getElementById('resultsWrap').style.display='block';
  document.getElementById('resultsWrap').scrollIntoView({behavior:'smooth',block:'start'});
}
</script>`
  return pageShell('Free AI Spider Identifier — Identify Any Spider & Venom Risk', 'Identify any spider species instantly with AI. Get venom risk assessment, bite symptoms, and first aid guidance for free.', '/spider-identifier', body)
}

// ─────────────────────────────────────────────
// PLANT IDENTIFIER
// ─────────────────────────────────────────────
export function plantPage(): string {
  const body = `
<div class="tool-hero hero-bg" style="text-align:center;padding:clamp(2.5rem,7vw,5rem) clamp(1rem,5vw,2rem)">
  <div class="tool-eyebrow anim-1"><i class="fas fa-leaf"></i> &nbsp;Plants · Trees · Shrubs · Ferns</div>
  <h1 class="tool-title anim-2">AI <em>Plant Identifier</em></h1>
  <p class="tool-sub anim-3">Snap a photo of any plant, tree, shrub, or fern and get instant identification with care tips, toxicity info, and growing conditions.</p>
  ${toolUploadCard('🌿', '🌱')}
  <div id="resultsWrap" class="results-wrap" style="display:none"></div>
  <div class="trust-row anim-5">
    <div class="trust-badge"><i class="fas fa-seedling" style="color:var(--primary)"></i> 300,000+ Plants</div>
    <div class="trust-badge"><i class="fas fa-skull-crossbones" style="color:var(--red)"></i> Toxicity Check</div>
    <div class="trust-badge"><i class="fas fa-tint" style="color:#4a90d9)"></i> Care Guide</div>
    <div class="trust-badge"><i class="fas fa-bolt" style="color:var(--yellow)"></i> Instant Results</div>
  </div>
</div>
<section class="page-wrap">
  <div class="reveal">
    <p class="section-label">Plant Categories</p>
    <h2 class="section-title">What Can BugLens Identify?</h2>
    <div class="divider"></div>
  </div>
  <div class="cats-scroll reveal" style="margin-bottom:3rem">
    ${[['🌳','Trees'],['🌿','Shrubs'],['🌾','Grasses'],['🍀','Groundcovers'],['🌵','Succulents'],['🎋','Bamboo'],['🍄','Fungi'],['🌱','Seedlings'],['🌴','Palms'],['🍃','Ferns']].map(([e,n])=>`<div class="cat-card"><div class="cat-emoji">${e}</div><div class="cat-name">${n}</div></div>`).join('')}
  </div>
  <div class="steps-grid reveal">
    <div class="step-card"><div class="step-num">1</div><div class="step-icon">📸</div><h3>Photo Tips</h3><p>Photograph leaves, flowers, or bark clearly. Multiple angles improve accuracy significantly.</p></div>
    <div class="step-card"><div class="step-num">2</div><div class="step-icon">🧠</div><h3>AI Recognition</h3><p>Our AI analyzes leaf shape, venation, texture, color, and growth pattern for precise ID.</p></div>
    <div class="step-card"><div class="step-num">3</div><div class="step-icon">📋</div><h3>Full Plant Profile</h3><p>Get scientific name, toxicity rating, sunlight needs, watering guide, and propagation tips.</p></div>
  </div>
</section>
<script>
${UPLOAD_JS}
async function doIdentify(){
  if(!_selFile){showErr('Please select a photo first.');return}
  hideErr();setLoading(true);
  const b64=await fileToB64(_selFile);
  try{
    const r=await fetch('/api/identify',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({tool:'plant',imageData:b64,mediaType:_selFile.type})});
    const d=await r.json();
    if(!r.ok||d.error)throw new Error(d.error||'Identification failed');
    setLoading(false);renderPlant(d);
  }catch(e){setLoading(false);showErr(e.message||'Error occurred. Please try again.')}
}
function renderPlant(d){
  const tc=d.toxicityColor==='red'?'badge-red':d.toxicityColor==='yellow'?'badge-yellow':'badge-green';
  document.getElementById('resultsWrap').innerHTML=\`
  <div class="result-card">
    <div class="result-header">
      <div class="result-name"><h2>\${esc(d.commonName)}</h2><div class="sci">\${esc(d.scientificName)}</div></div>
      <div class="result-badges">
        <span class="badge badge-green">✅ \${d.confidence}% Confidence</span>
        <span class="badge \${tc}">☠️ \${esc(d.toxicity||'Non-toxic')}</span>
      </div>
    </div>
    <div class="result-desc">\${esc(d.description)}</div>
    <div class="info-grid">
      <div class="info-item"><div class="info-icon">🌍</div><div class="info-label">Native Range</div><div class="info-value">\${esc(d.nativeRange||d.geographicRange)}</div></div>
      <div class="info-item"><div class="info-icon">☀️</div><div class="info-label">Sunlight</div><div class="info-value">\${esc(d.sunlight||d.habitat)}</div></div>
      <div class="info-item"><div class="info-icon">💧</div><div class="info-label">Watering</div><div class="info-value">\${esc(d.watering||d.care)}</div></div>
      <div class="info-item"><div class="info-icon">🌡️</div><div class="info-label">Climate</div><div class="info-value">\${esc(d.climate||d.habitat)}</div></div>
      <div class="info-item"><div class="info-icon">📏</div><div class="info-label">Max Size</div><div class="info-value">\${esc(d.size)}</div></div>
      <div class="info-item"><div class="info-icon">⚠️</div><div class="info-label">Toxicity Notes</div><div class="info-value">\${esc(d.toxicityNotes||d.safetyNotes)}</div></div>
    </div>
    <button class="btn-another" onclick="identifyAnother()"><i class="fas fa-redo"></i> Identify Another</button>
  </div>\`;
  document.getElementById('resultsWrap').style.display='block';
  document.getElementById('resultsWrap').scrollIntoView({behavior:'smooth',block:'start'});
}
</script>`
  return pageShell('Free AI Plant Identifier — Identify Any Plant, Tree or Shrub', 'Identify any plant instantly with AI. Get species name, toxicity info, care tips, watering guide, and growing conditions for free.', '/plant-identifier', body)
}

// ─────────────────────────────────────────────
// FLOWER IDENTIFIER
// ─────────────────────────────────────────────
export function flowerPage(): string {
  const body = `
<div class="tool-hero hero-bg" style="text-align:center;padding:clamp(2.5rem,7vw,5rem) clamp(1rem,5vw,2rem)">
  <div class="tool-eyebrow anim-1"><i class="fas fa-spa"></i> &nbsp;Wildflowers · Garden Blooms · Rare Species</div>
  <h1 class="tool-title anim-2">AI <em>Flower Identifier</em></h1>
  <p class="tool-sub anim-3">Photograph any flower and discover its name, meaning, growing tips, pollinator relationships, and seasonal bloom info — all free.</p>
  ${toolUploadCard('🌸', '🌺')}
  <div id="resultsWrap" class="results-wrap" style="display:none"></div>
  <div class="trust-row anim-5">
    <div class="trust-badge"><i class="fas fa-flower" style="color:var(--primary)"></i> 400,000+ Flowers</div>
    <div class="trust-badge"><i class="fas fa-bees" style="color:var(--yellow)"></i> Pollinator Info</div>
    <div class="trust-badge"><i class="fas fa-calendar" style="color:var(--primary)"></i> Bloom Seasons</div>
    <div class="trust-badge"><i class="fas fa-heart" style="color:var(--red)"></i> Flower Meanings</div>
  </div>
</div>
<section class="page-wrap">
  <div class="reveal">
    <p class="section-label">Flower Categories</p>
    <h2 class="section-title">Every Bloom Identified</h2>
    <div class="divider"></div>
  </div>
  <div class="cats-scroll reveal" style="margin-bottom:3rem">
    ${[['🌻','Sunflowers'],['🌹','Roses'],['🌷','Tulips'],['🌼','Daisies'],['🪷','Lotuses'],['💐','Orchids'],['🌸','Cherry Blossom'],['🏵️','Wildflowers'],['🌺','Hibiscus'],['💜','Lavender']].map(([e,n])=>`<div class="cat-card"><div class="cat-emoji">${e}</div><div class="cat-name">${n}</div></div>`).join('')}
  </div>
  <div class="steps-grid reveal">
    <div class="step-card"><div class="step-num">1</div><div class="step-icon">📸</div><h3>Capture the Bloom</h3><p>Photograph the flower head, petals, and leaves. Natural light makes colors most accurate.</p></div>
    <div class="step-card"><div class="step-num">2</div><div class="step-icon">🌸</div><h3>Petal Analysis</h3><p>AI examines petal count, shape, color patterns, stamen structure, and leaf arrangement.</p></div>
    <div class="step-card"><div class="step-num">3</div><div class="step-icon">📋</div><h3>Flower Profile</h3><p>Get scientific name, bloom season, meaning, pollinator info, and care instructions.</p></div>
  </div>
</section>
<script>
${UPLOAD_JS}
async function doIdentify(){
  if(!_selFile){showErr('Please select a photo first.');return}
  hideErr();setLoading(true);
  const b64=await fileToB64(_selFile);
  try{
    const r=await fetch('/api/identify',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({tool:'flower',imageData:b64,mediaType:_selFile.type})});
    const d=await r.json();
    if(!r.ok||d.error)throw new Error(d.error||'Identification failed');
    setLoading(false);renderFlower(d);
  }catch(e){setLoading(false);showErr(e.message||'Error occurred. Please try again.')}
}
function renderFlower(d){
  document.getElementById('resultsWrap').innerHTML=\`
  <div class="result-card">
    <div class="result-header">
      <div class="result-name"><h2>\${esc(d.commonName)}</h2><div class="sci">\${esc(d.scientificName)}</div></div>
      <div class="result-badges">
        <span class="badge badge-green">✅ \${d.confidence}% Confidence</span>
        <span class="badge badge-primary">🌸 \${esc(d.family||'Flowering Plant')}</span>
      </div>
    </div>
    <div class="result-desc">\${esc(d.description)}</div>
    <div class="info-grid">
      <div class="info-item"><div class="info-icon">🌍</div><div class="info-label">Native Region</div><div class="info-value">\${esc(d.geographicRange||d.nativeRange)}</div></div>
      <div class="info-item"><div class="info-icon">📅</div><div class="info-label">Bloom Season</div><div class="info-value">\${esc(d.bloomSeason||d.season)}</div></div>
      <div class="info-item"><div class="info-icon">🐝</div><div class="info-label">Pollinators</div><div class="info-value">\${esc(d.pollinators||d.diet)}</div></div>
      <div class="info-item"><div class="info-icon">💬</div><div class="info-label">Flower Meaning</div><div class="info-value">\${esc(d.meaning||d.symbolism)}</div></div>
      <div class="info-item"><div class="info-icon">☀️</div><div class="info-label">Sunlight</div><div class="info-value">\${esc(d.sunlight||d.habitat)}</div></div>
      <div class="info-item"><div class="info-icon">⚠️</div><div class="info-label">Toxicity</div><div class="info-value">\${esc(d.toxicityNotes||d.safetyNotes)}</div></div>
    </div>
    <button class="btn-another" onclick="identifyAnother()"><i class="fas fa-redo"></i> Identify Another</button>
  </div>\`;
  document.getElementById('resultsWrap').style.display='block';
  document.getElementById('resultsWrap').scrollIntoView({behavior:'smooth',block:'start'});
}
</script>`
  return pageShell('Free AI Flower Identifier — Identify Any Flower Instantly', 'Identify any flower with AI. Get species name, bloom season, flower meaning, pollinator info, and care tips for free.', '/flower-identifier', body)
}

// ─────────────────────────────────────────────
// BUG BITE IDENTIFIER
// ─────────────────────────────────────────────
export function bugBitePage(): string {
  const body = `
<div class="tool-hero hero-bg" style="text-align:center;padding:clamp(2.5rem,7vw,5rem) clamp(1rem,5vw,2rem)">
  <div class="tool-eyebrow anim-1" style="color:var(--red);border-color:rgba(224,85,85,.3);background:rgba(224,85,85,.06)"><i class="fas fa-first-aid"></i> &nbsp;First Aid · Bite ID · Treatment Guide</div>
  <h1 class="tool-title anim-2">Identify Your <em>Bug Bite</em></h1>
  <p class="tool-sub anim-3">Photo your bite or sting, and get instant identification of the likely culprit, severity assessment, and clear first-aid steps.</p>
  <div style="background:rgba(224,85,85,.08);border:1px solid rgba(224,85,85,.25);border-radius:var(--radius);padding:.8rem 1.2rem;max-width:580px;margin:0 auto .8rem;font-size:.83rem;color:#c0392b;text-align:left" class="anim-3">
    <i class="fas fa-exclamation-triangle"></i> <strong>Medical Disclaimer:</strong> This tool provides general guidance only and is not a substitute for professional medical advice. If you experience severe symptoms — difficulty breathing, severe swelling, or anaphylaxis — call emergency services immediately.
  </div>
  ${toolUploadCard('🩹', '🔍')}
  <div id="resultsWrap" class="results-wrap" style="display:none"></div>
  <div class="trust-row anim-5">
    <div class="trust-badge"><i class="fas fa-hospital" style="color:var(--red)"></i> First Aid Guide</div>
    <div class="trust-badge"><i class="fas fa-bolt" style="color:var(--yellow)"></i> Instant Results</div>
    <div class="trust-badge"><i class="fas fa-thermometer" style="color:var(--primary)"></i> Severity Rating</div>
    <div class="trust-badge"><i class="fas fa-pills" style="color:var(--primary)"></i> Treatment Tips</div>
  </div>
</div>
<section class="page-wrap">
  <div class="reveal">
    <p class="section-label">Common Biting Insects</p>
    <h2 class="section-title">Bites We Can Identify</h2>
    <div class="divider"></div>
  </div>
  <div class="cats-scroll reveal" style="margin-bottom:3rem">
    ${[['🦟','Mosquito'],['🕷️','Spider'],['🐝','Bee / Wasp'],['🪲','Beetle'],['🐜','Ant / Fire Ant'],['🪰','Horse Fly'],['🪱','Tick'],['🦂','Scorpion'],['🐛','Caterpillar'],['🦗','Flea']].map(([e,n])=>`<div class="cat-card"><div class="cat-emoji">${e}</div><div class="cat-name">${n}</div></div>`).join('')}
  </div>
  <div class="steps-grid reveal">
    <div class="step-card"><div class="step-num">1</div><div class="step-icon">📸</div><h3>Photograph the Bite</h3><p>Take a clear, close-up photo of the bite or sting site in good lighting. Include surrounding skin for context.</p></div>
    <div class="step-card"><div class="step-num">2</div><div class="step-icon">🔬</div><h3>AI Pattern Analysis</h3><p>Our AI analyzes bite shape, swelling pattern, coloration, and size to identify the likely culprit.</p></div>
    <div class="step-card"><div class="step-num">3</div><div class="step-icon">🏥</div><h3>Treatment Guide</h3><p>Get severity rating, likely insect, immediate first-aid steps, and when to seek medical care.</p></div>
  </div>
</section>
<script>
${UPLOAD_JS}
async function doIdentify(){
  if(!_selFile){showErr('Please select a photo first.');return}
  hideErr();setLoading(true);
  const b64=await fileToB64(_selFile);
  const syms=document.getElementById('sympInp')?.value||'';
  try{
    const r=await fetch('/api/identify',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({tool:'bugbite',imageData:b64,mediaType:_selFile.type,symptoms:syms})});
    const d=await r.json();
    if(!r.ok||d.error)throw new Error(d.error||'Identification failed');
    setLoading(false);renderBite(d);
  }catch(e){setLoading(false);showErr(e.message||'Error occurred. Please try again.')}
}
function renderBite(d){
  const sc=d.severityColor==='red'?'badge-red':d.severityColor==='yellow'?'badge-yellow':'badge-green';
  document.getElementById('resultsWrap').innerHTML=\`
  <div class="result-card">
    <div style="background:rgba(224,85,85,.07);border:1px solid rgba(224,85,85,.22);border-radius:var(--radius);padding:.8rem 1rem;margin-bottom:1.2rem;font-size:.83rem;color:#c0392b">
      <i class="fas fa-exclamation-triangle"></i> <strong>Not medical advice.</strong> Consult a doctor for persistent or severe symptoms.
    </div>
    <div class="result-header">
      <div class="result-name"><h2>\${esc(d.likelyCulprit||d.commonName)}</h2><div class="sci">\${esc(d.culpritType||d.scientificName)}</div></div>
      <div class="result-badges">
        <span class="badge badge-green">✅ \${d.confidence}% Confidence</span>
        <span class="badge \${sc}">⚠️ \${esc(d.severity||d.dangerLevel)}</span>
      </div>
    </div>
    <div class="result-desc">\${esc(d.description)}</div>
    <div class="info-grid">
      <div class="info-item"><div class="info-icon">🩺</div><div class="info-label">Symptoms</div><div class="info-value">\${esc(d.symptoms||d.biteSymptoms)}</div></div>
      <div class="info-item"><div class="info-icon">🏥</div><div class="info-label">First Aid</div><div class="info-value">\${esc(d.firstAid)}</div></div>
      <div class="info-item"><div class="info-icon">⏱️</div><div class="info-label">Recovery Time</div><div class="info-value">\${esc(d.recoveryTime||d.duration)}</div></div>
      <div class="info-item"><div class="info-icon">💊</div><div class="info-label">Treatment</div><div class="info-value">\${esc(d.treatment||d.safetyNotes)}</div></div>
      <div class="info-item"><div class="info-icon">📞</div><div class="info-label">Seek Help If</div><div class="info-value">\${esc(d.seekHelpIf||d.emergencySignals)}</div></div>
      <div class="info-item"><div class="info-icon">🚫</div><div class="info-label">Avoid</div><div class="info-value">\${esc(d.avoid||d.avoidActions)}</div></div>
    </div>
    <button class="btn-another" onclick="identifyAnother()"><i class="fas fa-redo"></i> Identify Another</button>
  </div>\`;
  document.getElementById('resultsWrap').style.display='block';
  document.getElementById('resultsWrap').scrollIntoView({behavior:'smooth',block:'start'});
}
</script>`
  return pageShell('Free AI Bug Bite Identifier — Identify Your Bite & Get First Aid', 'Upload a photo of your bug bite or sting and get instant identification, severity assessment, and first aid guidance for free.', '/bug-bite-identifier', body)
}
