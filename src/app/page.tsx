'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { VERSES, SURAHS, HADITHS, DUAS, DUA_CATS, AZKAR, AZKAR_CATS, LESSONS, LESSON_CATS } from '@/lib/data'

// ── Scroll helper ────────────────────────────────────────────────────────────
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

// ── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const links = [
    { l: 'Quran', id: 'quran' }, { l: 'Hadith', id: 'hadith' },
    { l: 'Duas', id: 'duas' }, { l: 'Azkar', id: 'azkar' },
    { l: 'Lessons', id: 'lessons' }, { l: 'AI Guide', id: 'ai' },
    { l: 'Donate', id: 'donate' },
  ]
  return (
    <>
      <nav style={{ position:'fixed',top:0,left:0,right:0,zIndex:100,padding:'0 24px',
        background: scrolled ? 'rgba(11,11,15,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
        transition: 'all 0.3s' }}>
        <div style={{ maxWidth:1280,margin:'0 auto',height:64,display:'flex',alignItems:'center',justifyContent:'space-between',gap:16 }}>
          <button onClick={() => go('hero')} style={{ display:'flex',alignItems:'center',gap:10,background:'none',border:'none',cursor:'pointer',padding:0 }}>
            <div style={{ width:34,height:34,background:'#c49800',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16 }}>📖</div>
            <span style={{ fontWeight:800,fontSize:16,color:'#f5f3ee' }}>NurulQuran</span>
          </button>
          <div style={{ display:'flex',gap:2 }} className="hide-mobile">
            {links.map(l => (
              <button key={l.id} onClick={() => go(l.id)} style={{ background:'none',border:'none',color:'rgba(245,243,238,0.6)',fontSize:13,fontWeight:500,cursor:'pointer',padding:'8px 12px',borderRadius:8,transition:'color 0.2s',fontFamily:'inherit' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color='#c49800'}
                onMouseLeave={e => (e.target as HTMLElement).style.color='rgba(245,243,238,0.6)'}>
                {l.l}
              </button>
            ))}
          </div>
          <button onClick={() => go('quran')} className="btn-gold hide-mobile" style={{ padding:'8px 20px',fontSize:13 }}>
            Start Reading
          </button>
          <button onClick={() => setOpen(!open)} className="show-mobile" style={{ background:'none',border:'none',color:'#f5f3ee',fontSize:22,cursor:'pointer',padding:8 }}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>
      {open && (
        <div style={{ position:'fixed',top:64,left:0,right:0,background:'rgba(11,11,15,0.98)',borderBottom:'1px solid rgba(255,255,255,0.07)',padding:16,zIndex:99,display:'flex',flexDirection:'column',gap:4 }}>
          {links.map(l => (
            <button key={l.id} onClick={() => { go(l.id); setOpen(false) }} style={{ background:'none',border:'none',color:'rgba(245,243,238,0.7)',fontSize:14,fontWeight:500,cursor:'pointer',padding:'12px 16px',borderRadius:10,textAlign:'left',transition:'color 0.2s',fontFamily:'inherit' }}>
              {l.l}
            </button>
          ))}
          <button onClick={() => { go('quran'); setOpen(false) }} className="btn-gold" style={{ marginTop:8,padding:'12px',fontSize:14 }}>
            Start Reading
          </button>
        </div>
      )}
    </>
  )
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero({ search, setSearch }: { search: string; setSearch: (s: string) => void }) {
  const [vi, setVi] = useState(0)
  const [fade, setFade] = useState(false)
  useEffect(() => {
    const t = setInterval(() => {
      setFade(true)
      setTimeout(() => { setVi(v => (v + 1) % VERSES.length); setFade(false) }, 350)
    }, 7000)
    return () => clearInterval(t)
  }, [])
  const v = VERSES[vi]
  return (
    <section id="hero" style={{ minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'80px 24px 40px',position:'relative',overflow:'hidden',textAlign:'center' }}>
      <div style={{ position:'absolute',inset:0,pointerEvents:'none' }}>
        <div style={{ position:'absolute',top:'25%',left:'20%',width:400,height:400,background:'rgba(196,152,0,0.04)',borderRadius:'50%',filter:'blur(80px)' }}/>
        <div style={{ position:'absolute',bottom:'20%',right:'20%',width:300,height:300,background:'rgba(59,130,246,0.04)',borderRadius:'50%',filter:'blur(80px)' }}/>
        <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(196,152,0,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(196,152,0,0.025) 1px,transparent 1px)',backgroundSize:'50px 50px' }}/>
      </div>
      <div style={{ position:'relative',zIndex:1,maxWidth:800,width:'100%' }}>
        <div style={{ display:'inline-flex',alignItems:'center',gap:8,padding:'6px 16px',borderRadius:100,background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',fontSize:11,fontWeight:700,color:'#c49800',textTransform:'uppercase',letterSpacing:'0.12em',marginBottom:28 }}>
          ✨ Complete Islamic Companion ✨
        </div>
        <h1 style={{ fontSize:'clamp(2.4rem,6vw,4.2rem)',fontWeight:900,lineHeight:1.05,marginBottom:16 }}>
          <span style={{ color:'#f5f3ee' }}>Read. Learn.<br/></span>
          <span style={{ color:'#c49800' }}>Connect.</span>
        </h1>
        <p style={{ color:'rgba(245,243,238,0.55)',fontSize:'clamp(0.95rem,2vw,1.1rem)',marginBottom:32,lineHeight:1.7,maxWidth:560,margin:'0 auto 32px' }}>
          Quran · Hadith · Daily Duas · Azkar · Lessons · AI Guide
        </p>
        <div className="card-gold" style={{ padding:'24px 28px',maxWidth:560,margin:'0 auto 28px',borderRadius:18,opacity:fade?0:1,transition:'opacity 0.35s',transform:fade?'scale(0.97)':'scale(1)' }}>
          <div className="arabic" style={{ fontSize:'clamp(1.4rem,4vw,2rem)',color:'#c49800',lineHeight:2,marginBottom:10 }}>{v.ar}</div>
          <div style={{ color:'rgba(245,243,238,0.75)',fontStyle:'italic',marginBottom:6 }}>"{v.tr}"</div>
          <div style={{ color:'rgba(196,152,0,0.6)',fontSize:13,fontWeight:600 }}>{v.ref}</div>
        </div>
        <div style={{ position:'relative',maxWidth:460,margin:'0 auto 24px' }}>
          <span style={{ position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',color:'rgba(196,152,0,0.5)',fontSize:16 }}>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && go('quran')}
            placeholder="Search surahs, topics…"
            className="input-field"
            style={{ width:'100%',padding:'13px 110px 13px 42px',fontSize:14 }}/>
          <button onClick={() => go('quran')} className="btn-gold" style={{ position:'absolute',right:6,top:'50%',transform:'translateY(-50%)',padding:'8px 16px',fontSize:13 }}>
            Search
          </button>
        </div>
        <div style={{ display:'flex',flexWrap:'wrap',justifyContent:'center',gap:8,marginBottom:20 }}>
          {[{e:'📖',l:'Quran',id:'quran'},{e:'📜',l:'Hadith',id:'hadith'},{e:'🤲',l:'Duas',id:'duas'},{e:'📿',l:'Azkar',id:'azkar'},{e:'📚',l:'Lessons',id:'lessons'},{e:'🤖',l:'AI Guide',id:'ai'}].map(x => (
            <button key={x.id} onClick={() => go(x.id)} style={{ background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:100,padding:'7px 14px',fontSize:12,fontWeight:500,color:'rgba(245,243,238,0.6)',cursor:'pointer',transition:'all 0.2s',fontFamily:'inherit' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color='#c49800'; (e.currentTarget as HTMLElement).style.borderColor='rgba(196,152,0,0.3)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color='rgba(245,243,238,0.6)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.08)' }}>
              {x.e} {x.l}
            </button>
          ))}
        </div>
        <button onClick={() => go('quran')} style={{ background:'none',border:'none',color:'rgba(245,243,238,0.3)',fontSize:12,cursor:'pointer',fontFamily:'inherit' }}>Scroll to explore ↓</button>
      </div>
    </section>
  )
}

// ── Stats ────────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)',borderBottom:'1px solid rgba(255,255,255,0.06)',padding:'28px 24px' }}>
      <div style={{ maxWidth:1280,margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,textAlign:'center' }}>
        {[{v:'114',l:'Surahs'},{v:'6,236',l:'Ayahs'},{v:'30',l:'Juz'},{v:'50+',l:'Languages'}].map(s => (
          <div key={s.l}>
            <div style={{ fontSize:'clamp(1.5rem,3vw,2.2rem)',fontWeight:900,color:'#c49800' }}>{s.v}</div>
            <div style={{ fontSize:12,color:'rgba(245,243,238,0.3)',textTransform:'uppercase',letterSpacing:'0.1em',marginTop:4 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Quran ────────────────────────────────────────────────────────────────────
function QuranSection({ search }: { search: string }) {
  const [filter, setFilter] = useState('all')
  const filtered = SURAHS.filter(s => {
    const ok = filter === 'all' || s.p === filter
    const q = search.toLowerCase()
    return ok && (!q || s.tl.toLowerCase().includes(q) || s.tr.toLowerCase().includes(q) || s.name.includes(q) || String(s.id).includes(q))
  })
  return (
    <section id="quran" style={{ padding:'80px 24px',scrollMarginTop:64 }}>
      <div style={{ maxWidth:1280,margin:'0 auto' }}>
        <div style={{ display:'flex',flexWrap:'wrap',alignItems:'flex-end',justifyContent:'space-between',gap:16,marginBottom:28 }}>
          <div>
            <div className="section-label">114 Chapters</div>
            <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.4rem)',fontWeight:800,color:'#f5f3ee' }}>The Noble Quran</h2>
            <p style={{ color:'rgba(245,243,238,0.4)',fontSize:13,marginTop:4 }}>{filtered.length} surahs · Click to read on Quran.com</p>
          </div>
          <div style={{ display:'flex',gap:8,flexWrap:'wrap' }}>
            {(['all','makkah','madinah'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} className={'filter-btn' + (filter === f ? ' active' : '')} style={{ textTransform:'capitalize' }}>
                {f === 'all' ? 'All' : f === 'makkah' ? 'Makki' : 'Madani'}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:12 }}>
          {filtered.map(s => (
            <a key={s.id} href={`https://quran.com/${s.id}`} target="_blank" rel="noopener noreferrer"
              style={{ background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:14,padding:16,textDecoration:'none',display:'block',transition:'all 0.2s',cursor:'pointer' }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor='rgba(196,152,0,0.3)'; el.style.background='rgba(196,152,0,0.05)'; el.style.transform='translateY(-2px)' }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor='rgba(255,255,255,0.08)'; el.style.background='rgba(255,255,255,0.04)'; el.style.transform='none' }}>
              <div style={{ display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:10 }}>
                <div style={{ width:36,height:36,background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,color:'#c49800' }}>{s.id}</div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontSize:10,padding:'2px 8px',background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',color:'rgba(196,152,0,0.8)',borderRadius:100,marginBottom:3 }}>{s.v}v</div>
                  <div style={{ fontSize:10,color: s.p==='makkah'?'rgba(196,152,0,0.55)':'rgba(16,185,129,0.6)' }}>{s.p==='makkah'?'Makki':'Madani'}</div>
                </div>
              </div>
              <div className="arabic" style={{ fontSize:21,color:'#c49800',marginBottom:4,lineHeight:1.4,textAlign:'right' }}>{s.name}</div>
              <div style={{ fontWeight:700,fontSize:13,color:'rgba(245,243,238,0.85)' }}>{s.tl}</div>
              <div style={{ fontSize:11,color:'rgba(245,243,238,0.4)' }}>{s.tr}</div>
            </a>
          ))}
        </div>
        {!filtered.length && <div style={{ textAlign:'center',padding:48,color:'rgba(245,243,238,0.3)',fontSize:15 }}>No surahs match "{search}"</div>}
      </div>
    </section>
  )
}

// ── Hadith ───────────────────────────────────────────────────────────────────
function HadithSection() {
  const [expanded, setExpanded] = useState<number|null>(null)
  const [topic, setTopic] = useState('all')
  const topics = ['all', ...Array.from(new Set(HADITHS.map(h => h.topic)))]
  const filtered = topic === 'all' ? HADITHS : HADITHS.filter(h => h.topic === topic)
  return (
    <section id="hadith" style={{ padding:'80px 24px',background:'rgba(255,255,255,0.01)',scrollMarginTop:64 }}>
      <div style={{ maxWidth:1280,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:36 }}>
          <div className="section-label" style={{ justifyContent:'center' }}>Prophetic Traditions</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.4rem)',fontWeight:800,color:'#f5f3ee',marginBottom:8 }}>Hadith Collections 📜</h2>
          <p style={{ color:'rgba(245,243,238,0.45)',fontSize:14,maxWidth:500,margin:'0 auto' }}>Authentic sayings of Prophet Muhammad ﷺ from the six major Hadith books.</p>
        </div>
        <div className="filter-row" style={{ justifyContent:'center' }}>
          {topics.map(t => (
            <button key={t} onClick={() => setTopic(t)} className={'filter-btn' + (topic === t ? ' active' : '')}>
              {t === 'all' ? 'All Topics' : t}
            </button>
          ))}
        </div>
        <div style={{ display:'flex',flexDirection:'column',gap:10 }}>
          {filtered.map(h => (
            <div key={h.id} style={{ background:'rgba(255,255,255,0.04)',border:`1px solid ${expanded===h.id?'rgba(196,152,0,0.25)':'rgba(255,255,255,0.08)'}`,borderRadius:14,overflow:'hidden',transition:'border-color 0.2s' }}>
              <button onClick={() => setExpanded(expanded===h.id?null:h.id)} style={{ width:'100%',textAlign:'left',display:'flex',alignItems:'flex-start',gap:14,padding:'16px 18px',background:'none',border:'none',cursor:'pointer',fontFamily:'inherit',color:'inherit' }}>
                <div style={{ width:30,height:30,background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,fontWeight:700,color:'#c49800',flexShrink:0,marginTop:2 }}>{h.id}</div>
                <div style={{ flex:1,minWidth:0 }}>
                  <div style={{ display:'flex',alignItems:'center',gap:6,flexWrap:'wrap',marginBottom:6 }}>
                    <span style={{ fontSize:10,padding:'2px 8px',background:h.grade==='Sahih'?'rgba(16,185,129,0.1)':'rgba(59,130,246,0.1)',border:`1px solid ${h.grade==='Sahih'?'rgba(16,185,129,0.25)':'rgba(59,130,246,0.25)'}`,color:h.grade==='Sahih'?'#10b981':'#60a5fa',borderRadius:100 }}>{h.grade}</span>
                    <span style={{ fontSize:10,padding:'2px 8px',background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',color:'rgba(196,152,0,0.8)',borderRadius:100 }}>{h.topic}</span>
                  </div>
                  <div className="arabic" style={{ fontSize:15,color:'rgba(196,152,0,0.9)',lineHeight:1.8,marginBottom:6 }}>{h.ar}</div>
                  <div style={{ fontSize:13,color:'rgba(245,243,238,0.7)',lineHeight:1.6,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden' }}>{h.text}</div>
                </div>
                <span style={{ color:'rgba(245,243,238,0.3)',fontSize:18,flexShrink:0,transition:'transform 0.2s',transform:expanded===h.id?'rotate(180deg)':'none',marginTop:4 }}>⌄</span>
              </button>
              {expanded === h.id && (
                <div style={{ padding:'0 18px 16px',borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                  <p style={{ fontSize:13,color:'rgba(245,243,238,0.78)',lineHeight:1.7,marginTop:14,marginBottom:10 }}>{h.text}</p>
                  <div style={{ display:'flex',gap:16,flexWrap:'wrap',fontSize:12,color:'rgba(245,243,238,0.4)' }}>
                    <span>Narrator: <span style={{ color:'#c49800' }}>{h.narrator}</span></span>
                    <span>Source: <span style={{ color:'rgba(245,243,238,0.65)' }}>{h.source}</span></span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Duas ─────────────────────────────────────────────────────────────────────
function DuasSection() {
  const [cat, setCat] = useState('all')
  const [expanded, setExpanded] = useState<number|null>(null)
  const [copied, setCopied] = useState<number|null>(null)
  const filtered = cat === 'all' ? DUAS : DUAS.filter(d => d.cat === cat)
  const copy = (d: typeof DUAS[0]) => {
    navigator.clipboard.writeText(`${d.ar}\n\n${d.lit}\n\n"${d.tr}"\n\n— ${d.src}`)
    setCopied(d.id); setTimeout(() => setCopied(null), 2000)
  }
  return (
    <section id="duas" style={{ padding:'80px 24px',scrollMarginTop:64 }}>
      <div style={{ maxWidth:1280,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:36 }}>
          <div className="section-label" style={{ justifyContent:'center' }}>Supplications</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.4rem)',fontWeight:800,color:'#f5f3ee',marginBottom:8 }}>Daily Duas 🤲</h2>
          <p style={{ color:'rgba(245,243,238,0.45)',fontSize:14,maxWidth:500,margin:'0 auto' }}>Authentic supplications from Quran and Sunnah for every occasion.</p>
        </div>
        <div className="filter-row" style={{ justifyContent:'center' }}>
          {DUA_CATS.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} className={'filter-btn' + (cat === c.id ? ' active' : '')}>
              {c.e} {c.label}
            </button>
          ))}
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))',gap:14 }}>
          {filtered.map(d => (
            <div key={d.id} style={{ background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:16,overflow:'hidden',transition:'border-color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor='rgba(196,152,0,0.2)'}
              onMouseLeave={e => e.currentTarget.style.borderColor='rgba(255,255,255,0.08)'}>
              <div style={{ padding:'18px 18px 14px' }}>
                <div style={{ display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:10,marginBottom:10 }}>
                  <div>
                    <div style={{ fontWeight:700,fontSize:14,color:'#f5f3ee',marginBottom:4 }}>{d.title}</div>
                    <div style={{ fontSize:11,padding:'3px 9px',background:'rgba(196,152,0,0.08)',border:'1px solid rgba(196,152,0,0.15)',color:'rgba(196,152,0,0.75)',borderRadius:100,display:'inline-block' }}>{d.occ}</div>
                  </div>
                  <button onClick={() => copy(d)} style={{ background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:8,padding:'7px 8px',cursor:'pointer',color:copied===d.id?'#10b981':'rgba(245,243,238,0.35)',transition:'all 0.2s',lineHeight:1,fontSize:14 }}
                    title="Copy dua">
                    {copied === d.id ? '✅' : '📋'}
                  </button>
                </div>
                <div className="arabic" style={{ fontSize:20,color:'#c49800',lineHeight:1.9,textAlign:'right' }}>{d.ar}</div>
              </div>
              <button onClick={() => setExpanded(expanded===d.id?null:d.id)} style={{ width:'100%',background:'none',border:'none',borderTop:'1px solid rgba(255,255,255,0.05)',padding:'10px 18px',display:'flex',alignItems:'center',justifyContent:'space-between',color:'rgba(245,243,238,0.4)',fontSize:12,cursor:'pointer',fontFamily:'inherit',transition:'color 0.2s' }}>
                <span>Show translation &amp; transliteration</span>
                <span style={{ transition:'transform 0.2s',transform:expanded===d.id?'rotate(180deg)':'none' }}>⌄</span>
              </button>
              {expanded === d.id && (
                <div style={{ padding:'14px 18px 18px',borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize:10,textTransform:'uppercase',letterSpacing:'0.1em',color:'rgba(245,243,238,0.3)',marginBottom:4 }}>Transliteration</div>
                  <div style={{ fontStyle:'italic',color:'rgba(245,243,238,0.6)',fontSize:13,marginBottom:12,lineHeight:1.5 }}>{d.lit}</div>
                  <div style={{ fontSize:10,textTransform:'uppercase',letterSpacing:'0.1em',color:'rgba(245,243,238,0.3)',marginBottom:4 }}>Translation</div>
                  <div style={{ color:'rgba(245,243,238,0.8)',fontSize:13,lineHeight:1.6,marginBottom:10 }}>"{d.tr}"</div>
                  <div style={{ fontSize:11,fontWeight:600,color:'rgba(196,152,0,0.6)' }}>{d.src}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Azkar ────────────────────────────────────────────────────────────────────
function AzkarSection() {
  const [cat, setCat] = useState('all')
  const [counters, setCounters] = useState<Record<number,number>>({})
  const filtered = cat === 'all' ? AZKAR : AZKAR.filter(z => z.cat === cat)
  const total = Object.values(counters).reduce((a,b)=>a+b,0)
  const inc = (id: number, max: number) => setCounters(p => ({...p,[id]:Math.min((p[id]||0)+1,max)}))
  const reset = (id: number) => setCounters(p => ({...p,[id]:0}))
  return (
    <section id="azkar" style={{ padding:'80px 24px',background:'rgba(255,255,255,0.01)',scrollMarginTop:64 }}>
      <div style={{ maxWidth:1280,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:24 }}>
          <div className="section-label" style={{ justifyContent:'center' }}>Remembrance of Allah</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.4rem)',fontWeight:800,color:'#f5f3ee',marginBottom:8 }}>Azkar &amp; Tasbeeh 📿</h2>
          <p style={{ color:'rgba(245,243,238,0.45)',fontSize:14,maxWidth:500,margin:'0 auto' }}>Interactive counter — tap to count your tasbeeh and track daily dhikr.</p>
        </div>
        {total > 0 && (
          <div style={{ textAlign:'center',marginBottom:24 }}>
            <div style={{ display:'inline-flex',alignItems:'center',gap:10,padding:'8px 18px',background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',borderRadius:100 }}>
              <span style={{ fontSize:22,fontWeight:900,color:'#c49800' }}>{total}</span>
              <span style={{ fontSize:13,color:'rgba(245,243,238,0.55)' }}>total today</span>
              <button onClick={() => setCounters({})} style={{ fontSize:11,color:'rgba(245,243,238,0.3)',background:'none',border:'none',cursor:'pointer',fontFamily:'inherit',textDecoration:'underline' }}>Reset all</button>
            </div>
          </div>
        )}
        <div className="filter-row" style={{ justifyContent:'center',marginBottom:24 }}>
          {AZKAR_CATS.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} className={'filter-btn' + (cat === c.id ? ' active' : '')}>
              {c.e} {c.label}
            </button>
          ))}
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))',gap:14 }}>
          {filtered.map(z => {
            const cur = counters[z.id]||0
            const done = cur >= z.count
            const pct = Math.min((cur/z.count)*100,100)
            return (
              <div key={z.id} style={{ background:done?'rgba(16,185,129,0.04)':'rgba(255,255,255,0.04)',border:`1px solid ${done?'rgba(16,185,129,0.3)':'rgba(255,255,255,0.08)'}`,borderRadius:16,overflow:'hidden',transition:'all 0.2s' }}>
                <div className="progress-bar"><div className="progress-fill" style={{ width:`${pct}%`,background:done?'#10b981':'#c49800' }}/></div>
                <div style={{ padding:18 }}>
                  <div className="arabic" style={{ fontSize:22,color:'#c49800',lineHeight:1.8,marginBottom:6,textAlign:'right' }}>{z.ar}</div>
                  <div style={{ fontWeight:600,fontSize:13,color:'rgba(245,243,238,0.85)',marginBottom:2 }}>{z.tr}</div>
                  <div style={{ fontSize:11,color:'rgba(245,243,238,0.4)',fontStyle:'italic',marginBottom:6,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis' }}>{z.lit}</div>
                  <div style={{ fontSize:12,color:'rgba(245,243,238,0.45)',lineHeight:1.5,marginBottom:14,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden' }}>{z.virtue}</div>
                  <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',gap:8 }}>
                    <div style={{ display:'flex',gap:8,alignItems:'center' }}>
                      <button onClick={() => reset(z.id)} style={{ background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:8,padding:'7px 8px',cursor:'pointer',color:'rgba(245,243,238,0.3)',fontSize:14,lineHeight:1,transition:'all 0.2s' }}>↺</button>
                      <span style={{ fontSize:10,color:'rgba(245,243,238,0.3)',maxWidth:100,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{z.src.slice(0,20)}</span>
                    </div>
                    <button onClick={() => !done && inc(z.id, z.count)} disabled={done}
                      style={{ display:'flex',alignItems:'center',gap:6,padding:'8px 14px',borderRadius:10,border:done?'1px solid rgba(16,185,129,0.25)':'none',fontWeight:700,fontSize:13,cursor:done?'default':'pointer',transition:'all 0.2s',background:done?'rgba(16,185,129,0.15)':'#c49800',color:done?'#10b981':'#000',fontFamily:'inherit' }}
                      onMouseEnter={e => !done && ((e.currentTarget as HTMLElement).style.background='#e6b300')}
                      onMouseLeave={e => !done && ((e.currentTarget as HTMLElement).style.background='#c49800')}>
                      {done ? '✓ Done' : <>{cur}<span style={{ opacity:0.4 }}>/</span>{z.count} +</>}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Lessons ───────────────────────────────────────────────────────────────────
function LessonsSection() {
  const [cat, setCat] = useState('all')
  const [active, setActive] = useState<typeof LESSONS[0]|null>(null)
  const filtered = cat === 'all' ? LESSONS : LESSONS.filter(l => l.cat === cat)
  return (
    <section id="lessons" style={{ padding:'80px 24px',scrollMarginTop:64 }}>
      <div style={{ maxWidth:1280,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:36 }}>
          <div className="section-label" style={{ justifyContent:'center' }}>Islamic Knowledge</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.4rem)',fontWeight:800,color:'#f5f3ee',marginBottom:8 }}>Learning Lessons 📚</h2>
          <p style={{ color:'rgba(245,243,238,0.45)',fontSize:14,maxWidth:500,margin:'0 auto' }}>12 comprehensive lessons on Aqeedah, worship, character, Seerah and more.</p>
        </div>
        <div className="filter-row" style={{ justifyContent:'center' }}>
          {LESSON_CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} className={'filter-btn' + (cat === c ? ' active' : '')}>
              {c === 'all' ? '📚 All' : c}
            </button>
          ))}
        </div>
        {/* Modal */}
        {active && (
          <div onClick={() => setActive(null)} style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.8)',backdropFilter:'blur(6px)',zIndex:200,display:'flex',alignItems:'center',justifyContent:'center',padding:16 }}>
            <div onClick={e => e.stopPropagation()} style={{ background:'#0f0f18',border:'1px solid rgba(196,152,0,0.2)',borderRadius:20,maxWidth:640,width:'100%',maxHeight:'90vh',overflowY:'auto',boxShadow:'0 24px 80px rgba(0,0,0,0.6)' }}>
              <div style={{ padding:'22px 24px',borderBottom:'1px solid rgba(255,255,255,0.07)',display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:16,position:'sticky',top:0,background:'#0f0f18',zIndex:1 }}>
                <div style={{ display:'flex',gap:14,alignItems:'flex-start' }}>
                  <span style={{ fontSize:36 }}>{active.e}</span>
                  <div>
                    <div style={{ display:'flex',gap:6,flexWrap:'wrap',marginBottom:6 }}>
                      <span style={{ fontSize:10,padding:'2px 8px',background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',color:'rgba(196,152,0,0.8)',borderRadius:100 }}>{active.cat}</span>
                      <span style={{ fontSize:10,padding:'2px 8px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',color:'rgba(245,243,238,0.4)',borderRadius:100 }}>{active.level}</span>
                      <span style={{ fontSize:10,color:'rgba(245,243,238,0.35)' }}>⏱ {active.dur}</span>
                    </div>
                    <div style={{ fontSize:20,fontWeight:800,color:'#f5f3ee' }}>{active.title}</div>
                  </div>
                </div>
                <button onClick={() => setActive(null)} style={{ background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:8,width:32,height:32,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',color:'rgba(245,243,238,0.5)',fontSize:16,flexShrink:0,transition:'all 0.2s' }}>✕</button>
              </div>
              <div style={{ padding:24 }}>
                <p style={{ color:'rgba(245,243,238,0.65)',lineHeight:1.7,marginBottom:20 }}>{active.desc}</p>
                {active.verse && (
                  <div style={{ background:'rgba(255,255,255,0.04)',border:'1px solid rgba(196,152,0,0.2)',borderRadius:12,padding:18,marginBottom:20,textAlign:'right' }}>
                    <div className="arabic" style={{ fontSize:20,color:'#c49800',lineHeight:1.8,marginBottom:6 }}>{active.verse}</div>
                    <div style={{ fontSize:12,fontWeight:600,color:'rgba(196,152,0,0.6)' }}>{active.vref}</div>
                  </div>
                )}
                <div style={{ fontSize:14,fontWeight:700,color:'#f5f3ee',marginBottom:12,display:'flex',alignItems:'center',gap:6 }}>⭐ Key Points</div>
                <ul style={{ listStyle:'none',display:'flex',flexDirection:'column',gap:10,marginBottom:20 }}>
                  {active.points.map((p,i) => (
                    <li key={i} style={{ display:'flex',alignItems:'flex-start',gap:10,fontSize:13,color:'rgba(245,243,238,0.7)',lineHeight:1.6 }}>
                      <span style={{ width:22,height:22,borderRadius:'50%',background:'rgba(196,152,0,0.12)',border:'1px solid rgba(196,152,0,0.2)',color:'#c49800',fontSize:11,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1 }}>{i+1}</span>
                      {p}
                    </li>
                  ))}
                </ul>
                {active.hadith && (
                  <div style={{ background:'rgba(255,255,255,0.04)',borderLeft:'2px solid rgba(196,152,0,0.5)',borderRadius:12,padding:'14px 18px' }}>
                    <p style={{ fontStyle:'italic',color:'rgba(245,243,238,0.75)',fontSize:13,lineHeight:1.6,marginBottom:6 }}>"{active.hadith}"</p>
                    <span style={{ fontSize:11,fontWeight:600,color:'rgba(196,152,0,0.6)' }}>— {active.hsrc}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))',gap:14 }}>
          {filtered.map(l => (
            <button key={l.id} onClick={() => setActive(l)} style={{ background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:16,padding:20,textAlign:'left',cursor:'pointer',transition:'all 0.2s',fontFamily:'inherit',color:'inherit' }}
              onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor='rgba(196,152,0,0.25)'; el.style.background='rgba(196,152,0,0.04)'; el.style.transform='translateY(-2px)' }}
              onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor='rgba(255,255,255,0.08)'; el.style.background='rgba(255,255,255,0.04)'; el.style.transform='none' }}>
              <span style={{ fontSize:32,marginBottom:12,display:'block' }}>{l.e}</span>
              <div style={{ display:'flex',gap:6,flexWrap:'wrap',marginBottom:8 }}>
                <span style={{ fontSize:10,padding:'2px 8px',background:'rgba(196,152,0,0.1)',border:'1px solid rgba(196,152,0,0.2)',color:'rgba(196,152,0,0.8)',borderRadius:100 }}>{l.cat}</span>
                <span style={{ fontSize:10,color:'rgba(245,243,238,0.3)' }}>{l.level} · {l.dur}</span>
              </div>
              <div style={{ fontSize:14,fontWeight:700,color:'#f5f3ee',marginBottom:6,lineHeight:1.4 }}>{l.title}</div>
              <div style={{ fontSize:12,color:'rgba(245,243,238,0.45)',lineHeight:1.5,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden' }}>{l.desc}</div>
              <div style={{ fontSize:12,color:'rgba(196,152,0,0)' ,marginTop:10,fontWeight:600,transition:'color 0.2s' }} className="lesson-arrow">Read lesson →</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── AI Guide ─────────────────────────────────────────────────────────────────
type Msg = { role: 'user'|'assistant'; content: string }
function AISection() {
  const [msgs, setMsgs] = useState<Msg[]>([{ role:'assistant', content:"As-salamu alaykum! 🌙 I'm your NurulQuran AI guide, powered by Claude. Ask me anything about the Quran, Hadith, Islamic history, or how to apply Quranic wisdom in daily life." }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs])
  const send = useCallback(async (text?: string) => {
    const msg = (text||input).trim()
    if (!msg||loading) return
    setInput(''); setError(''); setLoading(true)
    const next: Msg[] = [...msgs,{role:'user',content:msg}]
    setMsgs(next)
    try {
      const res = await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:msg,history:msgs.slice(-6)})})
      const data = await res.json()
      if (!res.ok) throw new Error(data.error||'Failed')
      setMsgs([...next,{role:'assistant',content:data.reply}])
    } catch(e:any) {
      setError(e.message||'Something went wrong.')
    } finally { setLoading(false) }
  },[input,msgs,loading])
  const HINTS = ['What is Surah Al-Fatiha about?','Story of Prophet Yusuf','What does Quran say about patience?','Explain Tawakkul in Islam']
  return (
    <section id="ai" style={{ padding:'80px 24px',background:'rgba(255,255,255,0.01)',scrollMarginTop:64 }}>
      <div style={{ maxWidth:720,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:36 }}>
          <div className="section-label" style={{ justifyContent:'center' }}>Claude AI</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.4rem)',fontWeight:800,color:'#f5f3ee',marginBottom:8 }}>AI Islamic Guide 🤖</h2>
          <p style={{ color:'rgba(245,243,238,0.45)',fontSize:14,maxWidth:500,margin:'0 auto' }}>Ask anything about Quran, Hadith, or Islamic knowledge. Powered by Claude AI.</p>
        </div>
        <div style={{ background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:20,overflow:'hidden' }}>
          <div style={{ padding:'14px 20px',borderBottom:'1px solid rgba(255,255,255,0.06)',display:'flex',alignItems:'center',gap:12 }}>
            <div style={{ width:38,height:38,borderRadius:12,background:'linear-gradient(135deg,#2563eb,#1d4ed8)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18 }}>🤖</div>
            <div>
              <div style={{ fontWeight:700,fontSize:14,color:'#f5f3ee' }}>NurulQuran AI</div>
              <div style={{ display:'flex',alignItems:'center',gap:5,fontSize:12,color:'rgba(245,243,238,0.4)' }}>
                <div style={{ width:6,height:6,borderRadius:'50%',background:'#10b981',animation:'pulse 2s infinite' }}/>
                Online · Powered by Claude
              </div>
            </div>
          </div>
          <div style={{ height:300,overflowY:'auto',padding:'16px',display:'flex',flexDirection:'column',gap:12 }}>
            {msgs.map((m,i) => (
              <div key={i} style={{ display:'flex',gap:8,justifyContent:m.role==='user'?'flex-end':'flex-start',maxWidth:'82%',alignSelf:m.role==='user'?'flex-end':'flex-start' }}>
                {m.role==='assistant' && <div style={{ width:28,height:28,borderRadius:8,background:'linear-gradient(135deg,#2563eb,#1d4ed8)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,flexShrink:0,marginTop:2 }}>🤖</div>}
                <div style={{ padding:'10px 14px',borderRadius:14,fontSize:13,lineHeight:1.6,background:m.role==='user'?'rgba(196,152,0,0.12)':'rgba(59,130,246,0.1)',border:`1px solid ${m.role==='user'?'rgba(196,152,0,0.2)':'rgba(59,130,246,0.18)'}`,color:'rgba(245,243,238,0.85)',borderRadius:m.role==='user'?'14px 4px 14px 14px':'4px 14px 14px 14px' }}>
                  {m.content.split('\n').map((l,j)=><span key={j}>{l}{j<m.content.split('\n').length-1&&<br/>}</span>)}
                </div>
                {m.role==='user' && <div style={{ width:28,height:28,borderRadius:8,background:'rgba(196,152,0,0.2)',border:'1px solid rgba(196,152,0,0.25)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,flexShrink:0,marginTop:2 }}>👤</div>}
              </div>
            ))}
            {loading && (
              <div style={{ display:'flex',gap:8 }}>
                <div style={{ width:28,height:28,borderRadius:8,background:'linear-gradient(135deg,#2563eb,#1d4ed8)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13 }}>🤖</div>
                <div style={{ padding:'10px 14px',borderRadius:'4px 14px 14px 14px',background:'rgba(59,130,246,0.1)',border:'1px solid rgba(59,130,246,0.18)',display:'flex',gap:4,alignItems:'center' }}>
                  {[0,150,300].map(d=><div key={d} style={{ width:7,height:7,borderRadius:'50%',background:'#60a5fa',animation:`bounce 1.2s ${d}ms infinite` }}/>)}
                </div>
              </div>
            )}
            {error && <div style={{ background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.2)',color:'#ef4444',fontSize:12,padding:'8px 12px',borderRadius:8 }}>{error}</div>}
            <div ref={bottomRef}/>
          </div>
          {msgs.length <= 1 && (
            <div style={{ padding:'10px 16px',display:'flex',flexWrap:'wrap',gap:6 }}>
              {HINTS.map(q=><button key={q} onClick={()=>send(q)} style={{ background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:100,padding:'5px 12px',fontSize:11,color:'rgba(245,243,238,0.55)',cursor:'pointer',fontFamily:'inherit',transition:'all 0.2s' }}>{q}</button>)}
            </div>
          )}
          <div style={{ padding:'12px 14px',borderTop:'1px solid rgba(255,255,255,0.06)',display:'flex',gap:10,alignItems:'flex-end' }}>
            <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}} placeholder="Ask about any verse, surah, or Islamic topic…" rows={1} className="input-field" style={{ flex:1,padding:'10px 14px',fontSize:13,resize:'none',minHeight:42,maxHeight:100 }}/>
            <button onClick={()=>send()} disabled={!input.trim()||loading} style={{ width:42,height:42,background:input.trim()&&!loading?'#c49800':'rgba(255,255,255,0.06)',border:'none',borderRadius:11,cursor:input.trim()&&!loading?'pointer':'not-allowed',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,transition:'all 0.2s',flexShrink:0 }}>
              {loading?'⏳':'➤'}
            </button>
          </div>
          <div style={{ textAlign:'center',fontSize:10,color:'rgba(245,243,238,0.2)',padding:'4px 14px 10px' }}>
            For educational purposes only. Requires ANTHROPIC_API_KEY in Vercel settings.
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Donate ────────────────────────────────────────────────────────────────────
declare global { interface Window { Razorpay: any } }
function DonateSection() {
  const PRESETS = [100,500,1000,2500]
  const [amount, setAmount] = useState(500)
  const [custom, setCustom] = useState('')
  const [isCustom, setIsCustom] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const final = isCustom ? (parseFloat(custom)||0) : amount
  const loadRzp = () => new Promise<void>((res,rej)=>{
    if (window.Razorpay) return res()
    const s=document.createElement('script'); s.src='https://checkout.razorpay.com/v1/checkout.js'
    s.onload=()=>res(); s.onerror=()=>rej(new Error('Could not load payment gateway'))
    document.body.appendChild(s)
  })
  const donate = async () => {
    if (final<1){setError('Minimum ₹1');return}
    setError(''); setLoading(true)
    const btn = document.getElementById('donatebtn')
    try {
      await loadRzp()
      const r=await fetch('/api/payment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount:final,currency:'INR',notes:{donor:name||'Anonymous'}})})
      const d=await r.json()
      if (!r.ok) throw new Error(d.error||'Order failed')
      new window.Razorpay({
        key:d.keyId,amount:d.order.amount,currency:d.order.currency,
        name:'NurulQuran',description:'Sadaqah Jariyah',order_id:d.order.id,
        prefill:{name,email},theme:{color:'#c49800'},
        modal:{ondismiss:()=>setLoading(false)},
        handler:async(response:any)=>{
          const v=await fetch('/api/payment',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(response)})
          const vd=await v.json()
          if(vd.success) setSuccess(true)
          else setError('Verification failed.')
          setLoading(false)
        }
      }).open()
    } catch(e:any){setError(e.message);setLoading(false)}
  }
  if (success) return (
    <section id="donate" style={{ padding:'80px 24px',scrollMarginTop:64 }}>
      <div style={{ maxWidth:480,margin:'0 auto',textAlign:'center' }}>
        <div className="card-gold" style={{ padding:40,borderRadius:20 }}>
          <div style={{ fontSize:56,marginBottom:16 }}>🤲</div>
          <h3 style={{ fontSize:22,fontWeight:800,marginBottom:10 }}>JazakAllahu Khayran!</h3>
          <p style={{ color:'rgba(245,243,238,0.6)',marginBottom:20 }}>Your donation of <strong style={{ color:'#c49800' }}>₹{final}</strong> was received. May Allah accept it as Sadaqah Jariyah.</p>
          <button onClick={()=>setSuccess(false)} className="btn-ghost" style={{ padding:'10px 20px',fontSize:13 }}>Make Another Donation</button>
        </div>
      </div>
    </section>
  )
  return (
    <section id="donate" style={{ padding:'80px 24px',scrollMarginTop:64 }}>
      <div style={{ maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:48,alignItems:'center' }} className="donate-grid">
        <div>
          <div className="section-label">Sadaqah Jariyah</div>
          <h2 style={{ fontSize:'clamp(1.8rem,3.5vw,2.4rem)',fontWeight:800,color:'#f5f3ee',marginBottom:12 }}>Support NurulQuran<br/><span style={{ color:'#c49800' }}>Keep It Free For All</span></h2>
          <p style={{ color:'rgba(245,243,238,0.55)',lineHeight:1.7,marginBottom:24 }}>NurulQuran is completely free. Your donation helps maintain servers, improve features, and keep Islamic knowledge accessible to millions.</p>
          <div style={{ background:'rgba(255,255,255,0.04)',borderLeft:'2px solid rgba(196,152,0,0.6)',borderRadius:12,padding:'14px 18px',marginBottom:24 }}>
            <p style={{ fontStyle:'italic',color:'rgba(245,243,238,0.75)',fontSize:14,lineHeight:1.65,marginBottom:6 }}>"When a person dies, his deeds come to an end except for three: Sadaqah Jariyah, knowledge by which people benefit, or a pious son who prays for him."</p>
            <span style={{ fontSize:12,fontWeight:600,color:'rgba(196,152,0,0.6)' }}>— Sahih Muslim 1631</span>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12 }}>
            {[{v:'5M+',l:'Visitors/year'},{v:'114',l:'Surahs'},{v:'100%',l:'Free'}].map(s=>(
              <div key={s.l} style={{ textAlign:'center' }}>
                <div style={{ fontSize:22,fontWeight:900,color:'#c49800' }}>{s.v}</div>
                <div style={{ fontSize:11,color:'rgba(245,243,238,0.4)',marginTop:2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card-gold" style={{ padding:28,borderRadius:20 }}>
          <div style={{ display:'flex',alignItems:'center',gap:12,marginBottom:20 }}>
            <div style={{ width:40,height:40,background:'rgba(196,152,0,0.15)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20 }}>💛</div>
            <div><div style={{ fontWeight:700,color:'#f5f3ee' }}>Donate via Razorpay</div><div style={{ fontSize:12,color:'rgba(245,243,238,0.4)' }}>100% goes to platform</div></div>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,marginBottom:10 }}>
            {PRESETS.map(a=>(
              <button key={a} onClick={()=>{setAmount(a);setIsCustom(false);setCustom('')}} style={{ padding:'12px 8px',borderRadius:10,border:`1px solid ${!isCustom&&amount===a?'#c49800':'rgba(255,255,255,0.08)'}`,background:!isCustom&&amount===a?'#c49800':'rgba(255,255,255,0.04)',color:!isCustom&&amount===a?'#000':'rgba(245,243,238,0.65)',fontWeight:700,fontSize:13,cursor:'pointer',transition:'all 0.2s',fontFamily:'inherit' }}>₹{a}</button>
            ))}
          </div>
          <button onClick={()=>setIsCustom(!isCustom)} style={{ width:'100%',padding:'10px',borderRadius:10,border:`1px solid ${isCustom?'rgba(196,152,0,0.5)':'rgba(255,255,255,0.08)'}`,background:isCustom?'rgba(196,152,0,0.1)':'rgba(255,255,255,0.04)',color:isCustom?'#c49800':'rgba(245,243,238,0.5)',fontSize:13,cursor:'pointer',marginBottom:10,fontFamily:'inherit',transition:'all 0.2s' }}>Custom Amount</button>
          {isCustom && (
            <div style={{ position:'relative',marginBottom:14 }}>
              <span style={{ position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'#c49800',fontWeight:700 }}>₹</span>
              <input type="number" min="1" placeholder="Enter amount" value={custom} onChange={e=>setCustom(e.target.value)} autoFocus className="input-field" style={{ width:'100%',padding:'11px 14px 11px 28px',fontSize:14 }}/>
            </div>
          )}
          <div style={{ display:'flex',flexDirection:'column',gap:8,marginBottom:16 }}>
            <input placeholder="Your name (optional)" value={name} onChange={e=>setName(e.target.value)} className="input-field" style={{ padding:'11px 14px',fontSize:13 }}/>
            <input type="email" placeholder="Email for receipt (optional)" value={email} onChange={e=>setEmail(e.target.value)} className="input-field" style={{ padding:'11px 14px',fontSize:13 }}/>
          </div>
          {error && <div style={{ marginBottom:12,padding:'10px 14px',borderRadius:10,background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.2)',color:'#ef4444',fontSize:13 }}>{error}</div>}
          <button id="donatebtn" onClick={donate} disabled={loading||final<1} className="btn-gold" style={{ width:'100%',padding:15,fontSize:15,display:'flex',alignItems:'center',justifyContent:'center',gap:8,opacity:final<1||loading?0.4:1,cursor:final<1||loading?'not-allowed':'pointer' }}>
            {loading?'⏳ Processing…':`💛 Donate ₹${final||0}`}
          </button>
          <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:14,marginTop:12,fontSize:11,color:'rgba(245,243,238,0.25)' }}>
            <span>🔒 Secure</span><span>⭐ Sadaqah Jariyah</span><span>Razorpay</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const links = [
    {l:'Quran',id:'quran'},{l:'Hadith',id:'hadith'},{l:'Duas',id:'duas'},
    {l:'Azkar',id:'azkar'},{l:'Lessons',id:'lessons'},{l:'AI Guide',id:'ai'},{l:'Donate',id:'donate'},
  ]
  return (
    <footer style={{ borderTop:'1px solid rgba(255,255,255,0.06)',padding:'56px 24px 32px' }}>
      <div style={{ maxWidth:1280,margin:'0 auto' }}>
        <div style={{ display:'grid',gridTemplateColumns:'2fr 1fr 1fr',gap:40,marginBottom:40 }} className="footer-grid">
          <div>
            <div style={{ display:'flex',alignItems:'center',gap:10,marginBottom:14 }}>
              <div style={{ width:34,height:34,background:'#c49800',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16 }}>📖</div>
              <span style={{ fontWeight:800,fontSize:16,color:'#f5f3ee' }}>NurulQuran</span>
            </div>
            <p style={{ fontSize:13,color:'rgba(245,243,238,0.4)',lineHeight:1.6,marginBottom:12 }}>Your complete Islamic companion. Quran, Hadith, Duas, Azkar & Lessons — all free, forever.</p>
            <p style={{ fontSize:12,color:'rgba(245,243,238,0.2)',fontStyle:'italic' }}>"Indeed, it is We who sent down the Quran and indeed, We will be its guardian." — Al-Hijr 15:9</p>
          </div>
          <div>
            <div style={{ fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:'rgba(245,243,238,0.35)',marginBottom:14 }}>Explore</div>
            <div style={{ display:'flex',flexDirection:'column',gap:8 }}>
              {links.slice(0,4).map(l=><button key={l.id} onClick={()=>go(l.id)} style={{ background:'none',border:'none',fontSize:13,color:'rgba(245,243,238,0.4)',cursor:'pointer',textAlign:'left',fontFamily:'inherit',transition:'color 0.2s',padding:0 }}
                onMouseEnter={e=>(e.target as HTMLElement).style.color='#c49800'}
                onMouseLeave={e=>(e.target as HTMLElement).style.color='rgba(245,243,238,0.4)'}>{l.l}</button>)}
            </div>
          </div>
          <div>
            <div style={{ fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.12em',color:'rgba(245,243,238,0.35)',marginBottom:14 }}>Tools</div>
            <div style={{ display:'flex',flexDirection:'column',gap:8 }}>
              {links.slice(4).map(l=><button key={l.id} onClick={()=>go(l.id)} style={{ background:'none',border:'none',fontSize:13,color:'rgba(245,243,238,0.4)',cursor:'pointer',textAlign:'left',fontFamily:'inherit',transition:'color 0.2s',padding:0 }}
                onMouseEnter={e=>(e.target as HTMLElement).style.color='#c49800'}
                onMouseLeave={e=>(e.target as HTMLElement).style.color='rgba(245,243,238,0.4)'}>{l.l}</button>)}
            </div>
          </div>
        </div>
        <div className="divider" style={{ marginBottom:20 }}/>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:10 }}>
          <p style={{ fontSize:12,color:'rgba(245,243,238,0.2)' }}>© 2026 NurulQuran · Built with ❤️ for the Ummah · Free forever</p>
          <p style={{ fontSize:12,color:'rgba(245,243,238,0.2)' }}>Quran · Hadith · Duas · Azkar · Lessons</p>
        </div>
      </div>
    </footer>
  )
}

// ── Root page ─────────────────────────────────────────────────────────────────
export default function Page() {
  const [search, setSearch] = useState('')
  return (
    <>
      <style>{`
        .hide-mobile { display: flex !important; }
        .show-mobile { display: none !important; }
        .donate-grid { grid-template-columns: 1fr 1fr !important; }
        .footer-grid { grid-template-columns: 2fr 1fr 1fr !important; }
        @media(max-width:900px){
          .donate-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
        }
        @media(max-width:768px){
          .hide-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        .lesson-card:hover .lesson-arrow { color: rgba(196,152,0,0.7) !important; }
      `}</style>
      <Navbar />
      <Hero search={search} setSearch={setSearch} />
      <Stats />
      <QuranSection search={search} />
      <HadithSection />
      <DuasSection />
      <AzkarSection />
      <LessonsSection />
      <AISection />
      <DonateSection />
      <Footer />
    </>
  )
}
