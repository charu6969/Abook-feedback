import { useState, useEffect, useRef } from 'react'
import { supabase } from './supabase.js'

const WEB3_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Landing() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', role: 'student', institution: '' })
  const [fbData, setFbData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [fbSubmitted, setFbSubmitted] = useState(false)
  const [waitlistCount, setWaitlistCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [fbLoading, setFbLoading] = useState(false)
  const [showInvestor, setShowInvestor] = useState(false)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const [scrollY, setScrollY] = useState(0)
  const sectionRefs = useRef({})

  useEffect(() => {
    loadCount()
    const hs = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', hs, { passive: true })
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setVisibleSections(p => new Set([...p, e.target.id])) }),
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    setTimeout(() => Object.values(sectionRefs.current).forEach(r => r && obs.observe(r)), 100)
    return () => { obs.disconnect(); window.removeEventListener('scroll', hs) }
  }, [])

  const loadCount = async () => {
    try {
      const { count } = await supabase.from('waitlist').select('*', { count: 'exact', head: true })
      setWaitlistCount(count || 0)
    } catch {}
  }

  const notify = async (type, data) => {
    if (!WEB3_KEY || WEB3_KEY === 'your-key-here') return
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3_KEY,
          subject: `Abook ${type}: ${data.name || 'Anonymous'}`,
          from_name: 'Abook Landing Page',
          to: 'dhananjay70123@gmail.com',
          message: `New ${type}!\n\nName: ${data.name || 'N/A'}\nEmail: ${data.email || 'N/A'}\nPhone: ${data.phone || 'N/A'}\n${data.role ? 'Role: ' + data.role : ''}\n${data.institution ? 'Institution: ' + data.institution : ''}\n${data.message ? 'Feedback: ' + data.message : ''}`,
        }),
      })
    } catch {}
  }

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) return
    setLoading(true)
    try {
      const { error } = await supabase.from('waitlist').insert([{
        name: formData.name, email: formData.email, phone: formData.phone,
        role: formData.role, institution: formData.institution
      }])
      if (!error) {
        setWaitlistCount(c => c + 1)
        setSubmitted(true)
        notify('Waitlist Signup', formData)
      }
    } catch {}
    setLoading(false)
  }

  const handleFeedback = async () => {
    if (!fbData.message) return
    setFbLoading(true)
    try {
      const { error } = await supabase.from('feedback').insert([{
        name: fbData.name, email: fbData.email, phone: fbData.phone, message: fbData.message
      }])
      if (!error) {
        setFbSubmitted(true)
        notify('Feedback', fbData)
      }
    } catch {}
    setFbLoading(false)
  }

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const sRef = id => el => { sectionRefs.current[id] = el }
  const vis = id => visibleSections.has(id)
  const shareText = 'Abook — One device replaces every notebook, textbook & exam paper. 10.3" E-Ink that feels like real paper. Join waitlist for ₹2,000 off! '
  const shareUrl = typeof window !== 'undefined' ? window.location.href.replace(/#.*/, '') : ''

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: "'Syne',sans-serif", overflowX: 'hidden' }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&display=swap" rel="stylesheet" />
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        ::selection{background:#fff;color:#000}
        @keyframes heroIn{0%{opacity:0;transform:translateY(50px)}100%{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes strike{0%{width:0}100%{width:100%}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes pop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}
        .grain{position:fixed;top:-50%;left:-50%;width:200%;height:200%;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");pointer-events:none;z-index:1000;opacity:.5}
        .sr{opacity:0;transform:translateY(40px);transition:all .9s cubic-bezier(.16,1,.3,1)}.sr.v{opacity:1;transform:translateY(0)}
        .sr.v .d1{animation:fadeUp .7s .1s ease both}.sr.v .d2{animation:fadeUp .7s .2s ease both}.sr.v .d3{animation:fadeUp .7s .35s ease both}.sr.v .d4{animation:fadeUp .7s .5s ease both}
        .bw{display:inline-flex;align-items:center;gap:8px;background:#fff;color:#000;border:none;padding:18px 44px;font-size:16px;font-weight:700;border-radius:100px;cursor:pointer;font-family:'Syne',sans-serif;transition:all .35s ease;letter-spacing:-.2px}
        .bw:hover{transform:scale(1.04);box-shadow:0 0 50px rgba(255,255,255,.15)}.bw:active{transform:scale(.97)}.bw:disabled{opacity:.35;cursor:not-allowed;transform:none}
        .bo{display:inline-flex;align-items:center;gap:8px;background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.2);padding:16px 36px;font-size:15px;font-weight:600;border-radius:100px;cursor:pointer;font-family:'Syne',sans-serif;transition:all .3s ease}
        .bo:hover{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.04)}
        input,select,textarea{width:100%;padding:15px 16px;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.12);border-radius:12px;color:#fff;font-size:15px;font-family:'Syne',sans-serif;outline:none;transition:border-color .3s ease;-webkit-appearance:none;box-sizing:border-box}
        input:focus,select:focus,textarea:focus{border-color:rgba(255,255,255,.4)}
        input::placeholder,textarea::placeholder{color:rgba(255,255,255,.3)}
        select option{background:#111;color:#fff}
        textarea{resize:vertical;min-height:90px;line-height:1.6}
        .ch{transition:all .35s ease}.ch:hover{transform:translateY(-4px);border-color:rgba(255,255,255,.18) !important}
        .mx{max-width:1100px;margin:0 auto;padding-left:20px;padding-right:20px}
        @media(max-width:768px){.ht{font-size:34px !important}.g3{grid-template-columns:1fr !important}.sf{flex-direction:column !important}.bn{font-size:48px !important}.cg{grid-template-columns:1fr !important}.bw{padding:16px 28px;font-size:15px;width:100%;justify-content:center}.bo{width:100%;justify-content:center}.fg{grid-template-columns:1fr !important}.st{font-size:28px !important}}
      `}</style>
      <div className="grain"/>

      {/* NAV */}
      <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:500,background:scrollY>50?'rgba(0,0,0,.88)':'transparent',backdropFilter:scrollY>50?'blur(20px)':'none',borderBottom:scrollY>50?'1px solid rgba(255,255,255,.06)':'none',transition:'all .4s ease'}}>
        <div style={{maxWidth:1100,margin:'0 auto',padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{display:'flex',alignItems:'baseline',gap:6}}>
            <span style={{fontSize:22,fontWeight:800,letterSpacing:'-1px'}}>Abook</span>
            <span style={{fontSize:11,color:'rgba(255,255,255,.35)',fontFamily:"'Newsreader',serif",fontStyle:'italic'}}>Curiosity Creates</span>
          </div>
          <button className="bw" style={{padding:'10px 24px',fontSize:13}} onClick={()=>scrollTo('waitlist')}>Join Waitlist</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{minHeight:'100vh',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',textAlign:'center',padding:'130px 20px 60px',position:'relative'}}>
        <div style={{position:'absolute',top:'25%',left:'50%',transform:'translate(-50%,-50%)',width:'70vw',height:'70vw',maxWidth:700,maxHeight:700,background:'radial-gradient(circle,rgba(255,255,255,.03) 0%,transparent 55%)',pointerEvents:'none'}}/>
        <div style={{position:'relative',zIndex:2,maxWidth:760}}>
          <div style={{animation:'fadeIn 1s .2s ease both',marginBottom:32}}>
            <span style={{display:'inline-flex',alignItems:'center',gap:8,padding:'8px 20px',borderRadius:100,border:'1px solid rgba(255,255,255,.15)',fontSize:12,fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',color:'rgba(255,255,255,.6)'}}>
              <span style={{width:7,height:7,borderRadius:'50%',background:'#4ade80',animation:'pulse 2s infinite'}}/>R&D Phase — Building Now
            </span>
          </div>
          <h1 className="ht" style={{fontSize:58,fontWeight:800,lineHeight:1.08,letterSpacing:'-2.5px',marginBottom:26,animation:'heroIn 1s .3s cubic-bezier(.16,1,.3,1) both'}}>
            The future is{' '}<span style={{fontFamily:"'Newsreader',serif",fontWeight:400,fontStyle:'italic',letterSpacing:'-1px'}}>just one book.</span><br/>
            <span style={{color:'rgba(255,255,255,.3)',position:'relative',display:'inline-block'}}>Not a thousand.<div style={{position:'absolute',top:'50%',left:-4,height:3,background:'#ff4444',borderRadius:2,animation:'strike .7s .8s ease both'}}/></span>
          </h1>
          <p style={{fontSize:18,lineHeight:1.75,color:'rgba(255,255,255,.55)',maxWidth:520,margin:'0 auto 40px',fontFamily:"'Newsreader',serif",animation:'fadeUp 1s .6s ease both'}}>
            A 10.3" E-Ink device that replaces every notebook, textbook, and exam paper you'll ever need. Feels like paper. Thinks with AI.
          </p>
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:14,animation:'fadeUp 1s .8s ease both'}}>
            <button className="bw" onClick={()=>scrollTo('waitlist')}>Reserve Yours — ₹2,000 Off</button>
            <span style={{fontSize:13,color:'rgba(255,255,255,.35)'}}>{waitlistCount>0?`${waitlistCount} people already joined`:'No payment needed. Free to join.'}</span>
          </div>
        </div>
        <div style={{position:'absolute',bottom:28,left:'50%',transform:'translateX(-50%)',animation:'fadeIn 1s 1.5s ease both',display:'flex',flexDirection:'column',alignItems:'center'}}>
          <div style={{width:1,height:36,background:'linear-gradient(180deg,rgba(255,255,255,.25),transparent)',marginBottom:6}}/>
          <span style={{fontSize:10,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.25)'}}>scroll</span>
        </div>
      </section>

      {/* CURIOSITY */}
      <section id="cur" ref={sRef('cur')} className={`sr${vis('cur')?' v':''}`} style={{padding:'120px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx">
          <p className="d1" style={{fontSize:13,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:22}}>Why This Exists</p>
          <h2 className="st d2" style={{fontSize:36,fontWeight:700,lineHeight:1.2,letterSpacing:'-1.5px',marginBottom:24,maxWidth:680}}>
            Social media didn't connect us.<br/><span style={{fontFamily:"'Newsreader',serif",fontWeight:400,fontStyle:'italic',color:'rgba(255,255,255,.55)'}}>It killed what makes us human — curiosity.</span>
          </h2>
          <p className="d3" style={{maxWidth:540,fontSize:16,lineHeight:1.85,color:'rgba(255,255,255,.45)',fontFamily:"'Newsreader',serif",marginBottom:56}}>
            Every scroll trains your brain to consume, not create. Every notification steals a thought that could have become something real. Abook is the opposite — a distraction-free space where curiosity becomes creation. No apps. No feeds. No ads.
          </p>
          <div className="cg d4" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:2,borderRadius:20,overflow:'hidden'}}>
            <div style={{background:'rgba(255,40,40,.04)',padding:'44px 32px'}}>
              <p style={{fontSize:12,fontWeight:700,letterSpacing:2,textTransform:'uppercase',color:'rgba(255,80,80,.6)',marginBottom:22}}>📱 Screens Today</p>
              {['Endless scrolling','Shrinking attention spans','Distracted learning','Eye strain & fatigue','Consuming others\' thoughts'].map((t,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'11px 0',borderBottom:'1px solid rgba(255,255,255,.04)',fontSize:14,color:'rgba(255,255,255,.45)'}}>
                  <span style={{color:'#ff5555',fontSize:12,fontWeight:700}}>✕</span>{t}
                </div>
              ))}
            </div>
            <div style={{background:'rgba(255,255,255,.025)',padding:'44px 32px'}}>
              <p style={{fontSize:12,fontWeight:700,letterSpacing:2,textTransform:'uppercase',color:'rgba(255,255,255,.7)',marginBottom:22}}>📖 Abook</p>
              {['Deep, focused writing','Hours of concentration','Paper-like learning','Zero eye strain (E-Ink)','Creating your own ideas'].map((t,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'11px 0',borderBottom:'1px solid rgba(255,255,255,.04)',fontSize:14,color:'rgba(255,255,255,.75)'}}>
                  <span style={{color:'#4ade80',fontSize:12,fontWeight:700}}>✓</span>{t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE MATH */}
      <section id="math" ref={sRef('math')} className={`sr${vis('math')?' v':''}`} style={{padding:'120px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx" style={{textAlign:'center'}}>
          <p className="d1" style={{fontSize:13,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:48}}>The Math</p>
          <div className="sf d2" style={{display:'flex',gap:0,justifyContent:'center',marginBottom:56}}>
            {[{num:'47',unit:'notebooks',sub:'used in a 4-year degree'},{num:'₹8,000+',unit:'per year',sub:'on paper & printouts'},{num:'4.7 kg',unit:'per day',sub:'weight of textbooks carried'}].map((s,i)=>(
              <div key={i} style={{flex:1,padding:'36px 20px',borderLeft:i>0?'1px solid rgba(255,255,255,.08)':'none'}}>
                <div className="bn" style={{fontSize:56,fontWeight:800,lineHeight:1,marginBottom:6}}>{s.num}</div>
                <div style={{fontSize:14,color:'rgba(255,255,255,.5)',fontWeight:600,marginBottom:6}}>{s.unit}</div>
                <p style={{fontSize:13,color:'rgba(255,255,255,.3)'}}>{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="d3" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:48,flexWrap:'wrap',padding:'40px 0'}}>
            <div style={{textAlign:'center'}}>
              <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2,marginBottom:14}}>
                {Array.from({length:9}).map((_,i)=>(<div key={i} style={{width:72+i*2,height:7,borderRadius:2,background:`rgba(255,255,255,${.04+i*.015})`,border:'1px solid rgba(255,255,255,.06)',transform:`rotate(${(i-4)*.4}deg)`}}/>))}
              </div>
              <p style={{fontSize:13,color:'rgba(255,255,255,.35)',fontWeight:600}}>1,000 papers</p>
            </div>
            <div style={{fontSize:28,color:'rgba(255,255,255,.2)'}}>→</div>
            <div style={{textAlign:'center'}}>
              <div style={{width:90,height:126,borderRadius:12,border:'2px solid rgba(255,255,255,.35)',background:'linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.02))',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px',animation:'float 5s ease-in-out infinite'}}>
                <span style={{fontSize:26,fontWeight:800}}>A</span>
              </div>
              <p style={{fontSize:13,color:'rgba(255,255,255,.65)',fontWeight:700}}>1 Abook</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="feat" ref={sRef('feat')} className={`sr${vis('feat')?' v':''}`} style={{padding:'120px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx">
          <p className="d1" style={{fontSize:13,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:14}}>What's Inside</p>
          <h2 className="st d2" style={{fontSize:34,fontWeight:700,letterSpacing:'-1.5px',marginBottom:52,maxWidth:500}}>
            Everything you carry. <span style={{fontFamily:"'Newsreader',serif",fontWeight:400,fontStyle:'italic',color:'rgba(255,255,255,.5)'}}>Nothing you don't.</span>
          </h2>
          <div className="g3 d3" style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
            {[
              {icon:'✍️',t:'Infinite Notebooks',d:'E-Ink that feels like paper. Templates, pens, highlighters. Unlimited pages, zero weight.'},
              {icon:'🧠',t:'AI Handwriting OCR',d:'Handwriting becomes searchable text. Find any note across all notebooks instantly.'},
              {icon:'📚',t:'Every Textbook',d:'Load PDFs, annotate side-by-side, highlight and search. Your entire library in 400 grams.'},
              {icon:'📝',t:'Smart Exam Portal',d:'Teachers create, students write, AI evaluates. Complete exam lifecycle — zero paper.'},
              {icon:'🔋',t:'70-Day Battery',d:'E-Ink holds images without power. Charge once, use for months. Not hours — months.'},
              {icon:'🏫',t:'Institution Control',d:'Admins manage devices remotely. Toggle features, push updates, control sharing — everything.'},
            ].map((f,i)=>(
              <div key={i} className="ch" style={{padding:28,borderRadius:18,background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.07)'}}>
                <div style={{fontSize:28,marginBottom:16}}>{f.icon}</div>
                <h3 style={{fontSize:17,fontWeight:700,marginBottom:8,color:'#fff'}}>{f.t}</h3>
                <p style={{fontSize:14,color:'rgba(255,255,255,.45)',lineHeight:1.7,fontFamily:"'Newsreader',serif"}}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="price" ref={sRef('price')} className={`sr${vis('price')?' v':''}`} style={{padding:'120px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx" style={{maxWidth:540}}>
          <div style={{textAlign:'center'}}>
            <p className="d1" style={{fontSize:13,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:14}}>Pricing</p>
            <h2 className="st d2" style={{fontSize:34,fontWeight:700,letterSpacing:'-1.5px',marginBottom:44}}>Less than a year of textbooks.</h2>
          </div>
          <div className="d3" style={{padding:44,borderRadius:24,border:'1.5px solid rgba(255,255,255,.15)',background:'linear-gradient(160deg,rgba(255,255,255,.04) 0%,rgba(0,0,0,.4) 100%)',textAlign:'center',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',top:0,left:'50%',transform:'translateX(-50%)',background:'#fff',color:'#000',padding:'6px 24px',borderRadius:'0 0 10px 10px',fontSize:11,fontWeight:800,letterSpacing:1.5,textTransform:'uppercase'}}>Early Bird</div>
            <div style={{marginTop:20,position:'relative',display:'inline-block'}}><span style={{fontSize:16,color:'rgba(255,255,255,.4)'}}>₹23,000</span><div style={{position:'absolute',top:'50%',left:-4,right:-4,height:2,background:'#ff4444',borderRadius:1}}/></div>
            <div style={{fontSize:56,fontWeight:800,lineHeight:1,margin:'10px 0 6px'}}>₹21,000</div>
            <p style={{fontSize:15,color:'rgba(255,255,255,.5)',marginBottom:32,fontFamily:"'Newsreader',serif",fontStyle:'italic'}}>Save ₹2,000 — only for waitlist members</p>
            <div style={{textAlign:'left',maxWidth:320,margin:'0 auto 32px'}}>
              {['10.3" E-Ink paper-like display','AI handwriting OCR','Complete exam portal','Digital textbook reader','Institution admin dashboard','70-day battery life','Free OTA updates forever'].map((f,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'8px 0',fontSize:14,color:'rgba(255,255,255,.6)'}}><span style={{color:'#4ade80',fontSize:11}}>✓</span>{f}</div>
              ))}
            </div>
            <button className="bw" style={{width:'100%'}} onClick={()=>scrollTo('waitlist')}>Join Waitlist — Lock ₹2,000 Off</button>
            <p style={{marginTop:12,fontSize:12,color:'rgba(255,255,255,.25)'}}>No payment now. Pay only at launch.</p>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="road" ref={sRef('road')} className={`sr${vis('road')?' v':''}`} style={{padding:'100px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx" style={{maxWidth:520,textAlign:'center'}}>
          <p className="d1" style={{fontSize:13,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:44}}>Roadmap</p>
          <div className="d2" style={{display:'flex',justifyContent:'space-between',position:'relative'}}>
            <div style={{position:'absolute',top:18,left:'16%',right:'16%',height:2,background:'rgba(255,255,255,.08)'}}><div style={{width:'33%',height:'100%',background:'#fff',borderRadius:1}}/></div>
            {[{l:'R&D',s:'Now',a:true},{l:'Beta',s:'Q3 2026',a:false},{l:'Launch',s:'Q4 2026',a:false}].map((s,i)=>(
              <div key={i} style={{flex:1,position:'relative',zIndex:2}}>
                <div style={{width:38,height:38,borderRadius:'50%',margin:'0 auto 12px',background:s.a?'#fff':'rgba(255,255,255,.06)',border:s.a?'none':'1.5px solid rgba(255,255,255,.12)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:800,color:s.a?'#000':'rgba(255,255,255,.3)'}}>{s.a?'✓':i+1}</div>
                <p style={{fontSize:14,fontWeight:700,color:s.a?'#fff':'rgba(255,255,255,.4)',marginBottom:4}}>{s.l}</p>
                <p style={{fontSize:12,color:'rgba(255,255,255,.25)'}}>{s.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" ref={sRef('waitlist')} className={`sr${vis('waitlist')?' v':''}`} style={{padding:'120px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx" style={{maxWidth:520}}>
          <div style={{textAlign:'center',marginBottom:40}}>
            <p className="d1" style={{fontSize:13,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:14}}>Reserve Your Abook</p>
            <h2 className="st d2" style={{fontSize:32,fontWeight:700,letterSpacing:'-1px',marginBottom:10}}>Join the waitlist.</h2>
            <p className="d3" style={{fontSize:15,color:'rgba(255,255,255,.4)',fontFamily:"'Newsreader',serif"}}>No payment. No commitment. Just your curiosity.</p>
          </div>
          {!submitted?(
            <div className="d4" style={{padding:32,borderRadius:22,background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.08)'}}>
              <div className="fg" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:12}}>
                {[{l:'Name *',p:'Your name',k:'name',t:'text'},{l:'Email *',p:'you@email.com',k:'email',t:'email'},{l:'Phone *',p:'+91 XXXXX XXXXX',k:'phone',t:'tel'}].map((f,i)=>(
                  <div key={i}><label style={{fontSize:11,color:'rgba(255,255,255,.35)',letterSpacing:1.5,textTransform:'uppercase',display:'block',marginBottom:5,fontWeight:600}}>{f.l}</label>
                  <input type={f.t} placeholder={f.p} value={formData[f.k]} onChange={e=>setFormData({...formData,[f.k]:e.target.value})}/></div>
                ))}
                <div><label style={{fontSize:11,color:'rgba(255,255,255,.35)',letterSpacing:1.5,textTransform:'uppercase',display:'block',marginBottom:5,fontWeight:600}}>I Am A</label>
                <select value={formData.role} onChange={e=>setFormData({...formData,role:e.target.value})}>
                  {[['student','Student'],['teacher','Teacher / Professor'],['admin','Institution Admin'],['parent','Parent'],['investor','Potential Investor'],['other','Other']].map(([v,l])=><option key={v} value={v}>{l}</option>)}
                </select></div>
              </div>
              <div style={{marginBottom:18}}><label style={{fontSize:11,color:'rgba(255,255,255,.35)',letterSpacing:1.5,textTransform:'uppercase',display:'block',marginBottom:5,fontWeight:600}}>Institution (optional)</label>
              <input placeholder="University, school, or company" value={formData.institution} onChange={e=>setFormData({...formData,institution:e.target.value})}/></div>
              <button className="bw" style={{width:'100%'}} onClick={handleSubmit} disabled={loading||!formData.name||!formData.email||!formData.phone}>{loading?'Joining...':'Join Waitlist & Save ₹2,000'}</button>
              <p style={{textAlign:'center',marginTop:10,fontSize:11,color:'rgba(255,255,255,.2)'}}>Your info stays private. Always.</p>
            </div>
          ):(
            <div style={{padding:44,borderRadius:22,border:'1.5px solid rgba(255,255,255,.2)',background:'rgba(255,255,255,.03)',textAlign:'center',animation:'fadeUp .6s ease both'}}>
              <div style={{fontSize:44,marginBottom:18}}>✦</div>
              <h3 style={{fontSize:26,fontWeight:800,letterSpacing:'-1px',marginBottom:8}}>You're in, {formData.name}!</h3>
              <p style={{color:'rgba(255,255,255,.5)',fontSize:15,fontFamily:"'Newsreader',serif",marginBottom:4}}>₹2,000 early bird discount locked.</p>
              <div style={{display:'inline-block',padding:'6px 20px',borderRadius:100,background:'rgba(255,255,255,.07)',fontSize:14,fontWeight:700,margin:'10px 0 24px',animation:'pop .5s .3s ease both'}}>#{waitlistCount} on waitlist</div>
              <p style={{color:'rgba(255,255,255,.3)',fontSize:13,marginBottom:24}}>Share with your classmates and colleagues:</p>
              <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}>
                <button className="bw" style={{padding:'14px 24px',fontSize:14}} onClick={()=>window.open(`https://wa.me/?text=${encodeURIComponent(shareText+shareUrl)}`,'_blank')}>Share on WhatsApp</button>
                <button className="bo" style={{padding:'14px 24px',fontSize:14}} onClick={()=>window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,'_blank')}>Share on LinkedIn</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FEEDBACK */}
      <section id="fbk" ref={sRef('fbk')} className={`sr${vis('fbk')?' v':''}`} style={{padding:'100px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx" style={{maxWidth:520}}>
          <div style={{textAlign:'center',marginBottom:36}}>
            <p className="d1" style={{fontSize:13,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:14}}>Have Thoughts?</p>
            <h2 className="st d2" style={{fontSize:28,fontWeight:700,letterSpacing:'-1px',marginBottom:8}}>Share your feedback</h2>
            <p className="d3" style={{fontSize:14,color:'rgba(255,255,255,.35)',fontFamily:"'Newsreader',serif"}}>Optional — but we'd love to hear what you think.</p>
          </div>
          {!fbSubmitted?(
            <div className="d4" style={{padding:28,borderRadius:20,background:'rgba(255,255,255,.02)',border:'1px solid rgba(255,255,255,.07)'}}>
              <div className="fg" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:12}}>
                <div><label style={{fontSize:11,color:'rgba(255,255,255,.35)',letterSpacing:1.5,textTransform:'uppercase',display:'block',marginBottom:5,fontWeight:600}}>Name</label>
                <input placeholder="Your name" value={fbData.name} onChange={e=>setFbData({...fbData,name:e.target.value})}/></div>
                <div><label style={{fontSize:11,color:'rgba(255,255,255,.35)',letterSpacing:1.5,textTransform:'uppercase',display:'block',marginBottom:5,fontWeight:600}}>Email</label>
                <input type="email" placeholder="you@email.com" value={fbData.email} onChange={e=>setFbData({...fbData,email:e.target.value})}/></div>
              </div>
              <div style={{marginBottom:12}}><label style={{fontSize:11,color:'rgba(255,255,255,.35)',letterSpacing:1.5,textTransform:'uppercase',display:'block',marginBottom:5,fontWeight:600}}>Phone (optional)</label>
              <input type="tel" placeholder="+91 XXXXX XXXXX" value={fbData.phone} onChange={e=>setFbData({...fbData,phone:e.target.value})}/></div>
              <div style={{marginBottom:18}}><label style={{fontSize:11,color:'rgba(255,255,255,.35)',letterSpacing:1.5,textTransform:'uppercase',display:'block',marginBottom:5,fontWeight:600}}>Your Feedback *</label>
              <textarea placeholder="What do you think about Abook? Any features you'd love?" value={fbData.message} onChange={e=>setFbData({...fbData,message:e.target.value})}/></div>
              <button className="bo" style={{width:'100%'}} onClick={handleFeedback} disabled={fbLoading||!fbData.message}>{fbLoading?'Sending...':'Submit Feedback'}</button>
            </div>
          ):(
            <div style={{padding:36,borderRadius:20,border:'1px solid rgba(255,255,255,.12)',background:'rgba(255,255,255,.02)',textAlign:'center',animation:'fadeUp .5s ease both'}}>
              <div style={{fontSize:32,marginBottom:12}}>🙏</div>
              <h3 style={{fontSize:20,fontWeight:700,marginBottom:6}}>Thank you!</h3>
              <p style={{color:'rgba(255,255,255,.4)',fontSize:14}}>Your feedback means the world to us.</p>
            </div>
          )}
        </div>
      </section>

      {/* INVESTOR */}
      <section id="inv" ref={sRef('inv')} className={`sr${vis('inv')?' v':''}`} style={{padding:'100px 0',borderTop:'1px solid rgba(255,255,255,.06)'}}>
        <div className="mx" style={{maxWidth:540,textAlign:'center'}}>
          <div style={{padding:48,borderRadius:22,background:'rgba(255,255,255,.02)',border:'1px solid rgba(255,255,255,.07)'}}>
            <p className="d1" style={{fontSize:12,fontWeight:700,letterSpacing:2,textTransform:'uppercase',color:'rgba(255,255,255,.4)',marginBottom:18}}>For Investors</p>
            <h2 className="d2" style={{fontSize:26,fontWeight:700,letterSpacing:'-1px',marginBottom:12}}>Believe in this vision?</h2>
            <p className="d3" style={{fontSize:15,color:'rgba(255,255,255,.4)',fontFamily:"'Newsreader',serif",fontStyle:'italic',lineHeight:1.7,marginBottom:28}}>We're building India's first purpose-built E-Ink learning device. Currently in R&D and looking for partners.</p>
            {!showInvestor?(
              <button className="bo d4" onClick={()=>setShowInvestor(true)}>Let's Talk →</button>
            ):(
              <div style={{display:'flex',flexDirection:'column',gap:10,alignItems:'center',animation:'fadeIn .5s ease both'}}>
                <a href="mailto:dhananjay70123@gmail.com?subject=Abook%20Investment%20Inquiry" style={{display:'inline-flex',alignItems:'center',gap:8,padding:'14px 28px',borderRadius:100,background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.12)',color:'#fff',textDecoration:'none',fontSize:14,fontWeight:600}}>📧 dhananjay70123@gmail.com</a>
                <a href="tel:+917022168549" style={{display:'inline-flex',alignItems:'center',gap:8,padding:'14px 28px',borderRadius:100,background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.12)',color:'#fff',textDecoration:'none',fontSize:14,fontWeight:600}}>📞 +91 70221 68549</a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{padding:'40px 20px',borderTop:'1px solid rgba(255,255,255,.06)',textAlign:'center'}}>
        <div style={{display:'flex',alignItems:'baseline',justifyContent:'center',gap:6,marginBottom:10}}>
          <span style={{fontSize:18,fontWeight:800,letterSpacing:'-1px'}}>Abook</span>
          <span style={{fontSize:12,color:'rgba(255,255,255,.3)',fontFamily:"'Newsreader',serif",fontStyle:'italic'}}>Curiosity Creates</span>
        </div>
        <p style={{fontSize:11,color:'rgba(255,255,255,.15)'}}>© 2026 Abook. Built for Indian education.</p>
      </footer>
    </div>
  )
}
