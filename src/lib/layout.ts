// Shared layout: nav, footer, theme CSS
// Light green theme

// API key loaded from environment variable (set in .dev.vars for local, Cloudflare/Netlify env for production)
export const OPENAI_API_KEY = ''

export const THEME_CSS = `
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Source+Sans+3:wght@300;400;600;700&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:         #f0faf2;
  --bg2:        #e4f5e8;
  --bg3:        #d0edda;
  --card:       #ffffff;
  --card2:      #f7fdf8;
  --primary:    #2d8a4e;
  --primary-lt: #3daa62;
  --primary-dk: #1f6438;
  --accent:     #56c278;
  --accent2:    #a8e6b8;
  --text:       #1a2e1e;
  --text-mid:   #3a5240;
  --text-muted: #6b8c74;
  --border:     rgba(45,138,78,0.2);
  --border2:    rgba(45,138,78,0.12);
  --shadow:     0 4px 24px rgba(45,138,78,0.10);
  --shadow-lg:  0 8px 40px rgba(45,138,78,0.15);
  --red:        #e05555;
  --yellow:     #d4920a;
  --green-safe: #2d8a4e;
  --radius:     14px;
  --radius-lg:  20px;
}
html{scroll-behavior:smooth}
body{
  font-family:'Source Sans 3',sans-serif;
  background:var(--bg);
  color:var(--text);
  min-height:100vh;
  overflow-x:hidden;
}
::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:var(--bg2)}
::-webkit-scrollbar-thumb{background:var(--primary);border-radius:3px}

/* ── NAV ── */
nav{
  position:sticky;top:0;z-index:200;
  display:flex;align-items:center;justify-content:space-between;
  padding:0 clamp(1rem,5vw,3rem);
  height:62px;
  background:rgba(240,250,242,0.95);
  backdrop-filter:blur(14px);
  border-bottom:1px solid var(--border);
  box-shadow:0 2px 12px rgba(45,138,78,0.07);
}
.nav-logo{
  font-family:'Playfair Display',serif;
  font-size:1.35rem;font-weight:700;
  color:var(--primary);text-decoration:none;
  display:flex;align-items:center;gap:.4rem;
  letter-spacing:.01em;
}
.nav-logo span{color:var(--text)}
.nav-links{display:flex;align-items:center;gap:.2rem;list-style:none;flex-wrap:wrap}
.nav-links a{
  color:var(--text-mid);text-decoration:none;
  font-size:.85rem;font-weight:600;
  padding:.35rem .7rem;border-radius:8px;
  transition:all .18s;letter-spacing:.02em;
  white-space:nowrap;
}
.nav-links a:hover,.nav-links a.active{
  color:var(--primary);background:rgba(45,138,78,0.08);
}
.nav-badge{
  background:linear-gradient(135deg,var(--primary),var(--primary-lt));
  color:#fff;font-size:.7rem;font-weight:700;
  padding:.22rem .65rem;border-radius:20px;
  letter-spacing:.06em;text-transform:uppercase;
  white-space:nowrap;
}
.nav-hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:.4rem}
.nav-hamburger span{display:block;width:22px;height:2px;background:var(--text);border-radius:2px;transition:all .3s}
.nav-mobile{display:none;flex-direction:column;gap:.3rem;
  position:absolute;top:62px;left:0;right:0;
  background:rgba(240,250,242,0.98);
  padding:1rem 1.5rem 1.5rem;
  border-bottom:1px solid var(--border);
  box-shadow:0 8px 24px rgba(45,138,78,0.1);
  z-index:199;
}
.nav-mobile.open{display:flex}
.nav-mobile a{color:var(--text-mid);text-decoration:none;font-size:.95rem;font-weight:600;padding:.6rem .8rem;border-radius:8px;transition:all .18s}
.nav-mobile a:hover{color:var(--primary);background:rgba(45,138,78,0.08)}
@media(max-width:900px){
  .nav-links{display:none}
  .nav-hamburger{display:flex}
}

/* ── FOOTER ── */
footer{
  background:var(--primary-dk);
  color:rgba(255,255,255,0.85);
  padding:3.5rem clamp(1rem,5vw,3rem) 1.8rem;
  margin-top:4rem;
}
.footer-inner{
  max-width:1100px;margin:0 auto;
  display:grid;grid-template-columns:2fr 1fr 1fr 1fr;
  gap:2.5rem;margin-bottom:2.5rem;
}
@media(max-width:768px){.footer-inner{grid-template-columns:1fr 1fr}}
@media(max-width:480px){.footer-inner{grid-template-columns:1fr}}
.footer-brand .nav-logo{color:#a8e6b8}
.footer-brand .nav-logo span{color:#fff}
.footer-tagline{font-size:.85rem;color:rgba(255,255,255,.6);margin-top:.6rem;line-height:1.6;max-width:240px}
.footer-col h4{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent2);margin-bottom:.9rem}
.footer-col ul{list-style:none;display:flex;flex-direction:column;gap:.5rem}
.footer-col a{font-size:.87rem;color:rgba(255,255,255,.6);text-decoration:none;transition:color .18s}
.footer-col a:hover{color:#fff}
.footer-bottom{
  max-width:1100px;margin:0 auto;
  border-top:1px solid rgba(255,255,255,.12);
  padding-top:1.5rem;
  display:flex;flex-wrap:wrap;gap:1rem;
  align-items:center;justify-content:space-between;
  font-size:.78rem;color:rgba(255,255,255,.45);
}

/* ── SECTIONS SHARED ── */
.page-wrap{max-width:1100px;margin:0 auto;padding:clamp(2rem,6vw,5rem) clamp(1rem,5vw,2rem)}
.section-label{font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--primary);margin-bottom:.5rem}
h2.section-title{font-family:'Playfair Display',serif;font-size:clamp(1.7rem,3.5vw,2.4rem);font-weight:700;color:var(--text);margin-bottom:.8rem}
.section-sub{color:var(--text-muted);font-size:1rem;line-height:1.7;max-width:580px;margin-bottom:2.5rem}
.divider{width:50px;height:3px;background:linear-gradient(90deg,var(--primary),var(--accent));border-radius:2px;margin:.6rem 0 1.3rem}

/* ── CARDS ── */
.card{
  background:var(--card);
  border:1px solid var(--border2);
  border-radius:var(--radius-lg);
  padding:clamp(1.4rem,3vw,2.2rem);
  box-shadow:var(--shadow);
  transition:transform .22s,box-shadow .22s,border-color .22s;
}
.card:hover{transform:translateY(-3px);box-shadow:var(--shadow-lg);border-color:var(--border)}

/* ── BUTTONS ── */
.btn-primary{
  display:inline-flex;align-items:center;gap:.5rem;
  padding:.75rem 1.8rem;
  background:linear-gradient(135deg,var(--primary),var(--primary-lt));
  border:none;border-radius:var(--radius);
  color:#fff;font-family:'Source Sans 3',sans-serif;
  font-size:.97rem;font-weight:700;cursor:pointer;
  transition:all .22s;letter-spacing:.01em;
  text-decoration:none;
}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 6px 24px rgba(45,138,78,0.3);filter:brightness(1.07)}
.btn-outline{
  display:inline-flex;align-items:center;gap:.5rem;
  padding:.7rem 1.6rem;
  border:2px solid var(--primary);border-radius:var(--radius);
  color:var(--primary);background:transparent;
  font-family:'Source Sans 3',sans-serif;font-size:.95rem;font-weight:700;
  cursor:pointer;transition:all .22s;text-decoration:none;
}
.btn-outline:hover{background:var(--primary);color:#fff;transform:translateY(-2px)}

/* ── BADGES ── */
.badge{display:inline-flex;align-items:center;gap:.35rem;padding:.28rem .75rem;border-radius:20px;font-size:.76rem;font-weight:700;letter-spacing:.04em}
.badge-green{background:rgba(45,138,78,.12);border:1px solid rgba(45,138,78,.3);color:var(--primary)}
.badge-yellow{background:rgba(212,146,10,.1);border:1px solid rgba(212,146,10,.3);color:var(--yellow)}
.badge-red{background:rgba(224,85,85,.1);border:1px solid rgba(224,85,85,.3);color:var(--red)}
.badge-primary{background:linear-gradient(135deg,var(--primary),var(--primary-lt));color:#fff;border:none}

/* ── UPLOAD TOOL ── */
.tool-hero{
  background:linear-gradient(160deg,var(--bg2) 0%,var(--bg) 100%);
  padding:clamp(2.5rem,7vw,5rem) clamp(1rem,5vw,2rem);
  text-align:center;
  border-bottom:1px solid var(--border2);
}
.tool-eyebrow{
  display:inline-flex;align-items:center;gap:.5rem;
  font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;
  color:var(--primary);border:1px solid var(--border);
  padding:.28rem .9rem;border-radius:20px;margin-bottom:1.2rem;
  background:rgba(45,138,78,.06);
}
.tool-title{
  font-family:'Playfair Display',serif;
  font-size:clamp(2rem,5vw,3.4rem);font-weight:700;
  color:var(--text);line-height:1.15;max-width:680px;margin:0 auto .7rem;
}
.tool-title em{color:var(--primary);font-style:normal}
.tool-sub{font-size:clamp(.95rem,2vw,1.1rem);color:var(--text-muted);max-width:520px;margin:0 auto 2.2rem;line-height:1.7}

/* Upload card */
.upload-card{
  width:100%;max-width:580px;margin:0 auto;
  background:var(--card);
  border:1.5px solid var(--border);
  border-radius:var(--radius-lg);
  padding:clamp(1.4rem,3vw,2.2rem);
  box-shadow:var(--shadow-lg);
  transition:border-color .3s,box-shadow .3s;
}
.upload-card:hover{border-color:rgba(45,138,78,.5);box-shadow:0 12px 50px rgba(45,138,78,.15)}
.drop-zone{
  border:2px dashed rgba(45,138,78,.35);
  border-radius:var(--radius);padding:2rem 1rem;
  display:flex;flex-direction:column;align-items:center;gap:.6rem;
  cursor:pointer;transition:all .22s;text-align:center;
  background:rgba(45,138,78,.02);
}
.drop-zone:hover,.drop-zone.drag-over{border-color:var(--primary);background:rgba(45,138,78,.06)}
.drop-zone-icon{font-size:2.6rem;line-height:1}
.drop-zone p{color:var(--text-muted);font-size:.92rem}
.drop-zone strong{color:var(--primary)}
.preview-wrap{display:none;position:relative;border-radius:var(--radius);overflow:hidden;border:2px solid var(--border2)}
.preview-wrap.show{display:block}
.preview-wrap img{width:100%;max-height:240px;object-fit:cover;display:block}
.preview-remove{position:absolute;top:8px;right:8px;background:rgba(0,0,0,.55);color:#fff;border:none;cursor:pointer;width:28px;height:28px;border-radius:50%;font-size:.8rem;display:flex;align-items:center;justify-content:center;transition:background .2s}
.preview-remove:hover{background:var(--red)}
.file-info{display:none;font-size:.78rem;color:var(--text-muted);padding:.3rem .1rem}
.file-info.show{display:block}
.btn-row{display:flex;gap:.7rem;margin:.9rem 0}
.btn-sec{
  flex:1;padding:.6rem .9rem;background:#fff;
  border:1.5px solid var(--border);border-radius:var(--radius);
  color:var(--text-mid);font-family:'Source Sans 3',sans-serif;
  font-size:.88rem;font-weight:600;cursor:pointer;transition:all .2s;
  display:flex;align-items:center;justify-content:center;gap:.45rem;
}
.btn-sec:hover{border-color:var(--primary);color:var(--primary);background:rgba(45,138,78,.05)}
.extras{margin-top:.8rem;display:flex;flex-direction:column;gap:.7rem}
.extras label{font-size:.78rem;font-weight:700;color:var(--text-muted);margin-bottom:.25rem;display:block}
.extras input,.extras select,.extras textarea{
  width:100%;padding:.58rem .85rem;
  background:#fff;border:1.5px solid var(--border);
  border-radius:var(--radius);color:var(--text);
  font-family:'Source Sans 3',sans-serif;font-size:.9rem;
  transition:border-color .2s;
}
.extras input:focus,.extras select:focus,.extras textarea:focus{outline:none;border-color:var(--primary);box-shadow:0 0 0 3px rgba(45,138,78,.08)}
.extras select option{background:#fff;color:var(--text)}
.btn-identify{
  width:100%;padding:.85rem 1.5rem;
  background:linear-gradient(135deg,var(--primary),var(--primary-lt));
  border:none;border-radius:var(--radius);color:#fff;
  font-family:'Source Sans 3',sans-serif;font-size:1.05rem;font-weight:700;
  cursor:pointer;margin-top:1.1rem;transition:all .22s;
  display:flex;align-items:center;justify-content:center;gap:.6rem;
}
.btn-identify:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 28px rgba(45,138,78,.3)}
.btn-identify:disabled{opacity:.5;cursor:not-allowed;transform:none}

/* Loading */
.loading-overlay{display:none;flex-direction:column;align-items:center;gap:1rem;padding:1.8rem;text-align:center}
.loading-overlay.show{display:flex}
.spinner-emoji{font-size:2.8rem;animation:spin 1.6s linear infinite;display:inline-block}
@keyframes spin{to{transform:rotate(360deg)}}
.dots{display:flex;gap:.4rem;justify-content:center}
.dots span{width:7px;height:7px;background:var(--primary);border-radius:50%;animation:bounce 1.1s infinite}
.dots span:nth-child(2){animation-delay:.18s}
.dots span:nth-child(3){animation-delay:.36s}
@keyframes bounce{0%,80%,100%{transform:scale(.6);opacity:.35}40%{transform:scale(1);opacity:1}}
.loading-msg{color:var(--text-muted);font-size:.87rem}

/* Error */
.error-box{display:none;background:rgba(224,85,85,.08);border:1px solid rgba(224,85,85,.28);border-radius:var(--radius);padding:.9rem 1.1rem;color:#c0392b;font-size:.88rem;margin-top:.8rem;line-height:1.5}
.error-box.show{display:block}

/* Results */
.results-wrap{width:100%;max-width:860px;margin:2.5rem auto 0;animation:fadeUp .5s ease both}
.result-card{background:var(--card);border:1.5px solid var(--border);border-radius:var(--radius-lg);padding:clamp(1.4rem,3vw,2.2rem);box-shadow:var(--shadow-lg)}
.result-header{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1.3rem}
.result-name h2{font-family:'Playfair Display',serif;font-size:clamp(1.5rem,3.5vw,2rem);font-weight:700;color:var(--text)}
.result-name .sci{font-family:'Playfair Display',serif;font-style:italic;color:var(--text-muted);font-size:.97rem;margin-top:.25rem}
.result-badges{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-top:.3rem}
.result-desc{color:var(--text-muted);line-height:1.75;font-size:.95rem;margin-bottom:1.6rem;padding:1.1rem 1.2rem;border-radius:var(--radius);background:var(--bg2);border-left:3px solid var(--primary)}
.info-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:.9rem;margin-bottom:1.4rem}
.info-item{background:var(--card2);border:1px solid var(--border2);border-radius:var(--radius);padding:.9rem 1rem;transition:border-color .2s,transform .2s}
.info-item:hover{border-color:var(--border);transform:translateY(-2px)}
.info-icon{font-size:1.25rem;margin-bottom:.35rem}
.info-label{font-size:.68rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--primary);margin-bottom:.2rem}
.info-value{font-size:.85rem;color:var(--text);line-height:1.4}
.btn-another{display:inline-flex;align-items:center;gap:.5rem;padding:.7rem 1.6rem;border:2px solid var(--primary);border-radius:var(--radius);background:transparent;color:var(--primary);font-family:'Source Sans 3',sans-serif;font-size:.92rem;font-weight:700;cursor:pointer;transition:all .22s}
.btn-another:hover{background:var(--primary);color:#fff;transform:translateY(-2px)}

/* Trust badges */
.trust-row{display:flex;flex-wrap:wrap;gap:.7rem;justify-content:center;margin-top:1.8rem}
.trust-badge{background:#fff;border:1px solid var(--border2);border-radius:30px;padding:.4rem 1rem;font-size:.8rem;font-weight:600;color:var(--text-muted);display:flex;align-items:center;gap:.4rem;box-shadow:0 2px 8px rgba(45,138,78,.07)}

/* Animations */
@keyframes fadeDown{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
.anim-1{animation:fadeDown .55s ease both}
.anim-2{animation:fadeDown .55s .1s ease both}
.anim-3{animation:fadeDown .55s .2s ease both}
.anim-4{animation:fadeUp .55s .25s ease both}
.anim-5{animation:fadeUp .55s .4s ease both}
.reveal{opacity:0;transform:translateY(28px);transition:opacity .6s ease,transform .6s ease}
.reveal.visible{opacity:1;transform:translateY(0)}

/* Steps */
.steps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1.3rem}
.step-card{background:var(--card);border:1px solid var(--border2);border-radius:var(--radius-lg);padding:1.8rem 1.4rem;text-align:center;transition:transform .22s,border-color .22s;position:relative;overflow:hidden}
.step-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--primary),var(--accent));opacity:0;transition:opacity .22s}
.step-card:hover{transform:translateY(-4px);border-color:var(--border)}
.step-card:hover::before{opacity:1}
.step-num{width:44px;height:44px;background:linear-gradient(135deg,var(--primary),var(--primary-lt));border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1rem;color:#fff;margin:0 auto .9rem}
.step-icon{font-size:2rem;margin-bottom:.7rem}
.step-card h3{font-family:'Playfair Display',serif;font-size:1.1rem;margin-bottom:.5rem;color:var(--text)}
.step-card p{font-size:.87rem;color:var(--text-muted);line-height:1.6}

/* Cats */
.cats-scroll{display:flex;gap:.9rem;overflow-x:auto;padding-bottom:.8rem;scrollbar-width:thin;scrollbar-color:var(--primary) transparent}
.cat-card{flex:0 0 130px;background:var(--card);border:1px solid var(--border2);border-radius:var(--radius);padding:1.2rem .8rem;text-align:center;cursor:pointer;transition:all .22s;text-decoration:none;display:block}
.cat-card:hover{border-color:var(--primary);transform:translateY(-3px);background:rgba(45,138,78,.04)}
.cat-emoji{font-size:2rem;margin-bottom:.4rem}
.cat-name{font-size:.78rem;font-weight:700;color:var(--text-muted)}

/* Testimonials */
.testi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.3rem}
.testi-card{background:var(--card);border:1px solid var(--border2);border-radius:var(--radius-lg);padding:1.6rem 1.4rem;transition:transform .22s,border-color .22s}
.testi-card:hover{transform:translateY(-3px);border-color:var(--border)}
.testi-stars{color:var(--yellow);font-size:.95rem;margin-bottom:.7rem}
.testi-q{font-size:.92rem;line-height:1.72;color:var(--text-muted);margin-bottom:1.1rem;font-style:italic}
.testi-q::before{content:'\u201c';font-size:1.5rem;color:var(--primary);line-height:0;vertical-align:-.28em;margin-right:.1em}
.testi-author{display:flex;align-items:center;gap:.7rem}
.testi-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--bg3),var(--accent2));display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0}
.testi-name{font-weight:700;font-size:.85rem;color:var(--text)}
.testi-role{font-size:.75rem;color:var(--text-muted)}

/* FAQ */
.faq-list{max-width:720px;display:flex;flex-direction:column;gap:.7rem}
.faq-item{background:var(--card);border:1px solid var(--border2);border-radius:var(--radius);overflow:hidden;transition:border-color .2s}
.faq-item.open{border-color:var(--border)}
.faq-q{width:100%;padding:1rem 1.2rem;background:none;border:none;color:var(--text);text-align:left;font-family:'Source Sans 3',sans-serif;font-size:.93rem;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:.7rem;transition:color .2s}
.faq-q:hover{color:var(--primary)}
.faq-icon{color:var(--primary);font-size:.78rem;transition:transform .28s;flex-shrink:0}
.faq-item.open .faq-icon{transform:rotate(180deg)}
.faq-a{max-height:0;overflow:hidden;transition:max-height .38s ease,padding .28s;padding:0 1.2rem}
.faq-item.open .faq-a{max-height:300px;padding:0 1.2rem 1.1rem}
.faq-a p{font-size:.88rem;color:var(--text-muted);line-height:1.75}

/* Blog post card */
.blog-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.4rem}
.blog-card{background:var(--card);border:1px solid var(--border2);border-radius:var(--radius-lg);overflow:hidden;transition:all .22s;text-decoration:none;display:block;color:inherit}
.blog-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-lg);border-color:var(--border)}
.blog-img{width:100%;height:160px;object-fit:cover;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:3.5rem}
.blog-body{padding:1.2rem 1.3rem}
.blog-cat{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--primary);margin-bottom:.5rem}
.blog-title{font-family:'Playfair Display',serif;font-size:1.05rem;font-weight:700;color:var(--text);margin-bottom:.5rem;line-height:1.4}
.blog-excerpt{font-size:.83rem;color:var(--text-muted);line-height:1.6;margin-bottom:.8rem}
.blog-meta{font-size:.75rem;color:var(--text-muted);display:flex;gap:.7rem;align-items:center}
.blog-meta i{color:var(--primary)}

/* Breadcrumb */
.breadcrumb{display:flex;align-items:center;gap:.4rem;font-size:.8rem;color:var(--text-muted);margin-bottom:1.5rem;flex-wrap:wrap}
.breadcrumb a{color:var(--primary);text-decoration:none}
.breadcrumb a:hover{text-decoration:underline}
.breadcrumb .sep{color:var(--text-muted)}

/* Page header */
.page-header{background:linear-gradient(160deg,var(--bg2) 0%,var(--bg) 100%);padding:clamp(2.5rem,6vw,4rem) clamp(1rem,5vw,2rem);border-bottom:1px solid var(--border2)}
.page-header-inner{max-width:1100px;margin:0 auto}

/* Tool cards on homepage */
.tools-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1.3rem}
.tool-card{background:var(--card);border:1.5px solid var(--border2);border-radius:var(--radius-lg);padding:1.8rem 1.5rem;text-align:center;transition:all .25s;text-decoration:none;color:inherit;display:block}
.tool-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-lg);border-color:var(--primary)}
.tool-card-icon{font-size:3rem;margin-bottom:.9rem}
.tool-card h3{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:700;color:var(--text);margin-bottom:.5rem}
.tool-card p{font-size:.83rem;color:var(--text-muted);line-height:1.6;margin-bottom:1rem}
.tool-card .tc-link{font-size:.82rem;font-weight:700;color:var(--primary);display:inline-flex;align-items:center;gap:.3rem}

/* stat bar */
.stats-row{display:flex;flex-wrap:wrap;gap:1.5rem;justify-content:center;margin:2rem 0}
.stat-item{text-align:center;padding:.8rem 1.5rem;background:var(--card);border:1px solid var(--border2);border-radius:var(--radius);min-width:120px}
.stat-num{font-family:'Playfair Display',serif;font-size:2rem;font-weight:700;color:var(--primary)}
.stat-label{font-size:.78rem;color:var(--text-muted);margin-top:.2rem}

/* hero bg pattern */
.hero-bg{background:linear-gradient(160deg,var(--bg2) 0%,var(--bg) 100%);position:relative;overflow:hidden}
.hero-bg::before{content:'';position:absolute;inset:0;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Ccircle cx='30' cy='30' r='1.5' fill='rgba(45,138,78,0.12)'/%3E%3C/svg%3E");
  background-size:30px 30px;pointer-events:none}
</style>`

export function navHTML(active = '') {
  const links = [
    { href: '/', label: 'Home' },
    { href: '/insect-identifier', label: '🐛 Insect ID' },
    { href: '/spider-identifier', label: '🕷️ Spider ID' },
    { href: '/plant-identifier', label: '🌿 Plant ID' },
    { href: '/flower-identifier', label: '🌸 Flower ID' },
    { href: '/bug-bite-identifier', label: '🩹 Bug Bite' },
    { href: '/blog', label: 'Blog' },
  ]
  return `
<nav>
  <a href="/" class="nav-logo">🐛 Bug<span>Lens</span></a>
  <ul class="nav-links">
    ${links.map(l => `<li><a href="${l.href}"${active === l.href ? ' class="active"' : ''}>${l.label}</a></li>`).join('')}
    <li><span class="nav-badge">Free Tool</span></li>
  </ul>
  <div class="nav-hamburger" onclick="toggleNav()" aria-label="Menu"><span></span><span></span><span></span></div>
</nav>
<div class="nav-mobile" id="navMobile">
  ${links.map(l => `<a href="${l.href}"${active === l.href ? ' style="color:var(--primary)"' : ''}>${l.label}</a>`).join('')}
  <a href="/about">About</a><a href="/contact">Contact</a>
</div>`
}

export function footerHTML() {
  return `
<footer>
  <div class="footer-inner">
    <div class="footer-brand footer-col">
      <a href="/" class="nav-logo">🐛 Bug<span>Lens</span></a>
      <p class="footer-tagline">Your pocket field guide — AI-powered identification for insects, spiders, plants, flowers & bug bites.</p>
    </div>
    <div class="footer-col">
      <h4>Tools</h4>
      <ul>
        <li><a href="/insect-identifier">Insect Identifier</a></li>
        <li><a href="/spider-identifier">Spider Identifier</a></li>
        <li><a href="/plant-identifier">Plant Identifier</a></li>
        <li><a href="/flower-identifier">Flower Identifier</a></li>
        <li><a href="/bug-bite-identifier">Bug Bite Identifier</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="/about">About</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/privacy-policy">Privacy Policy</a></li>
        <li><a href="/resources">Resources</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Support</h4>
      <ul>
        <li><a href="/faq">FAQ</a></li>
        <li><a href="/reviews">Reviews</a></li>
        <li><a href="/api-docs">API Docs</a></li>
        <li><a href="/accuracy-report">Accuracy Report</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2025 BugLens. All rights reserved.</span>
    <span>Built with ❤️ for nature enthusiasts & curious minds</span>
  </div>
</footer>
<script>
function toggleNav(){document.getElementById('navMobile').classList.toggle('open')}
document.addEventListener('click',e=>{const m=document.getElementById('navMobile');if(m&&!m.contains(e.target)&&!e.target.closest('.nav-hamburger'))m.classList.remove('open')})
document.querySelectorAll('.reveal').forEach(el=>{new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');e.srcElement instanceof Element&&new IntersectionObserver(()=>{}).disconnect()}})},{threshold:.1}).observe(el)})
function toggleFAQ(b){const i=b.closest('.faq-item'),o=i.classList.contains('open');document.querySelectorAll('.faq-item').forEach(x=>x.classList.remove('open'));if(!o)i.classList.add('open')}
</script>`
}

export function pageShell(title: string, desc: string, active: string, body: string, extraHead = ''): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${title} | BugLens</title>
<meta name="description" content="${desc}"/>
${THEME_CSS}
${extraHead}
</head>
<body>
${navHTML(active)}
${body}
${footerHTML()}
</body>
</html>`
}

export const UPLOAD_JS = `
let _selFile=null;
function handleDragOver(e){e.preventDefault();e.currentTarget.classList.add('drag-over')}
function handleDragLeave(e){e.currentTarget.classList.remove('drag-over')}
function handleDrop(e){e.preventDefault();e.currentTarget.classList.remove('drag-over');const f=e.dataTransfer.files[0];if(f)processFile(f)}
function handleFileSel(inp){if(inp.files[0])processFile(inp.files[0])}
function processFile(f){
  if(!f.type.startsWith('image/')){showErr('Please select an image file.');return}
  if(f.size>5*1024*1024){showErr('File too large — max 5MB.');return}
  _selFile=f;hideErr();
  const r=new FileReader();
  r.onload=e=>{
    document.getElementById('prevImg').src=e.target.result;
    document.getElementById('prevWrap').classList.add('show');
    document.getElementById('dropZone').style.display='none';
    const kb=(f.size/1024).toFixed(1);
    const fi=document.getElementById('fileInf');fi.textContent='📎 '+f.name+' ('+kb+' KB)';fi.classList.add('show');
  };
  r.readAsDataURL(f);
}
function resetFile(){
  _selFile=null;
  document.getElementById('prevImg').src='';
  document.getElementById('prevWrap').classList.remove('show');
  document.getElementById('dropZone').style.display='flex';
  document.getElementById('fileInf').classList.remove('show');
  document.getElementById('fileInp').value='';
  document.getElementById('camInp').value='';
  hideErr();
}
function showErr(m){const b=document.getElementById('errBox');b.innerHTML='<i class="fas fa-exclamation-triangle" style="margin-right:.4rem"></i>'+m;b.classList.add('show')}
function hideErr(){document.getElementById('errBox').classList.remove('show')}
function setLoading(on){
  document.getElementById('loadOver').classList.toggle('show',on);
  const btn=document.getElementById('idBtn');btn.disabled=on;btn.style.display=on?'none':'flex';
}
function fileToB64(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=e=>res(e.target.result.split(',')[1]);r.onerror=rej;r.readAsDataURL(f)})}
function identifyAnother(){
  document.getElementById('resultsWrap').style.display='none';
  resetFile();
  document.querySelector('.upload-card').scrollIntoView({behavior:'smooth',block:'center'});
}
function esc(s){if(!s)return'';return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
`
