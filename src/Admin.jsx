import { useState, useEffect } from 'react'
import { supabase } from './supabase.js'

const ADMIN_PW = import.meta.env.VITE_ADMIN_PASSWORD || 'abook2026'

export default function Admin() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [pwError, setPwError] = useState(false)
  const [tab, setTab] = useState('waitlist')
  const [waitlist, setWaitlist] = useState([])
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)

  const login = () => {
    if (pw === ADMIN_PW) { setAuthed(true); setPwError(false); }
    else setPwError(true)
  }

  useEffect(() => { if (authed) loadData() }, [authed])

  const loadData = async () => {
    setLoading(true)
    try {
      const { data: wl } = await supabase.from('waitlist').select('*').order('created_at', { ascending: false })
      setWaitlist(wl || [])
      const { data: fb } = await supabase.from('feedback').select('*').order('created_at', { ascending: false })
      setFeedbacks(fb || [])
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  const exportCSV = (data, filename) => {
    if (!data.length) return
    const headers = Object.keys(data[0])
    const csv = [headers.join(','), ...data.map(r => headers.map(h => `"${(r[h] ?? '').toString().replace(/"/g, '""')}"`).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click()
    URL.revokeObjectURL(url)
  }

  const goBack = () => { window.location.hash = '/' }

  // ── LOGIN SCREEN ──
  if (!authed) return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <div style={{ width: '100%', maxWidth: 380, padding: 20 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Abook Admin</h1>
          <p style={{ color: '#666', fontSize: 14 }}>Enter password to continue</p>
        </div>
        <div style={{ background: '#111', border: '1px solid #222', borderRadius: 16, padding: 28 }}>
          <input
            type="password" placeholder="Password" value={pw}
            onChange={e => { setPw(e.target.value); setPwError(false) }}
            onKeyDown={e => e.key === 'Enter' && login()}
            style={{ width: '100%', padding: '14px 16px', background: '#1a1a1a', border: pwError ? '1.5px solid #ff4444' : '1.5px solid #333', borderRadius: 10, color: '#fff', fontSize: 15, fontFamily: "'Syne',sans-serif", outline: 'none', marginBottom: 14, boxSizing: 'border-box' }}
          />
          {pwError && <p style={{ color: '#ff4444', fontSize: 13, marginBottom: 12 }}>Wrong password. Try again.</p>}
          <button onClick={login} style={{ width: '100%', padding: '14px', background: '#fff', color: '#000', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Syne',sans-serif" }}>Login</button>
        </div>
        <p style={{ textAlign: 'center', marginTop: 20 }}>
          <a href="#/" style={{ color: '#555', fontSize: 13, textDecoration: 'none' }}>← Back to site</a>
        </p>
      </div>
    </div>
  )

  // ── ADMIN DASHBOARD ──
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#fff', fontFamily: "'Syne',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        table{width:100%;border-collapse:collapse;font-size:13px}
        th{padding:12px 14px;text-align:left;font-weight:700;color:#aaa;border-bottom:1px solid #222;background:#111}
        td{padding:10px 14px;border-bottom:1px solid #1a1a1a}
        tr:hover td{background:rgba(255,255,255,.02)}
        @media(max-width:768px){
          .admin-stats{flex-direction:column !important}
          .admin-table-wrap{overflow-x:auto}
        }
      `}</style>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: 20 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, borderBottom: '1px solid #222', paddingBottom: 16 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800 }}>Abook Admin</h1>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={loadData} style={{ background: '#1a1a1a', border: '1px solid #333', color: '#fff', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 600 }}>↻ Refresh</button>
            <button onClick={goBack} style={{ background: 'transparent', border: '1px solid #333', color: '#fff', padding: '8px 18px', borderRadius: 8, cursor: 'pointer', fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 600 }}>← Site</button>
          </div>
        </div>

        {/* Stats */}
        <div className="admin-stats" style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
          {[
            { num: waitlist.length, label: 'Waitlist Signups', color: '#4ade80' },
            { num: feedbacks.length, label: 'Feedback Received', color: '#60a5fa' },
            { num: waitlist.filter(w => w.role === 'investor').length, label: 'Potential Investors', color: '#f59e0b' },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: 20, background: '#111', borderRadius: 12, border: '1px solid #222' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: s.color }}>{s.num}</div>
              <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Role breakdown */}
        <div style={{ padding: 20, background: '#111', borderRadius: 12, border: '1px solid #222', marginBottom: 28 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#888', marginBottom: 12 }}>Signups by Role</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {['student', 'teacher', 'admin', 'parent', 'investor', 'other'].map(role => {
              const count = waitlist.filter(w => w.role === role).length
              if (!count) return null
              return (
                <div key={role} style={{ padding: '6px 14px', borderRadius: 8, background: '#1a1a1a', fontSize: 13 }}>
                  <span style={{ color: '#fff', fontWeight: 700 }}>{count}</span>
                  <span style={{ color: '#666', marginLeft: 6 }}>{role}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          {['waitlist', 'feedback'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '10px 24px', borderRadius: 8, border: 'none', cursor: 'pointer',
              fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, textTransform: 'capitalize',
              background: tab === t ? '#fff' : '#1a1a1a', color: tab === t ? '#000' : '#888',
            }}>{t} ({t === 'waitlist' ? waitlist.length : feedbacks.length})</button>
          ))}
          <button onClick={() => exportCSV(tab === 'waitlist' ? waitlist : feedbacks, `abook-${tab}-${new Date().toISOString().slice(0,10)}.csv`)} style={{
            marginLeft: 'auto', padding: '10px 18px', borderRadius: 8, border: '1px solid #333',
            background: 'transparent', color: '#fff', cursor: 'pointer', fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 600
          }}>Export CSV ↓</button>
        </div>

        {/* Content */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 48, color: '#555' }}>Loading data...</div>
        ) : tab === 'waitlist' ? (
          <div className="admin-table-wrap" style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #222' }}>
            <table>
              <thead>
                <tr>
                  {['#', 'Name', 'Email', 'Phone', 'Role', 'Institution', 'Date'].map(h => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {waitlist.map((w, i) => (
                  <tr key={w.id || i}>
                    <td style={{ color: '#555' }}>{i + 1}</td>
                    <td style={{ fontWeight: 600 }}>{w.name}</td>
                    <td style={{ color: '#ccc' }}>{w.email}</td>
                    <td style={{ color: '#ccc' }}>{w.phone}</td>
                    <td><span style={{ padding: '3px 8px', borderRadius: 4, background: '#1a1a1a', fontSize: 11, fontWeight: 600, color: w.role === 'investor' ? '#f59e0b' : '#888' }}>{w.role}</span></td>
                    <td style={{ color: '#888' }}>{w.institution || '—'}</td>
                    <td style={{ color: '#666', fontSize: 11 }}>{w.created_at ? new Date(w.created_at).toLocaleString('en-IN') : '—'}</td>
                  </tr>
                ))}
                {!waitlist.length && <tr><td colSpan={7} style={{ textAlign: 'center', padding: 36, color: '#555' }}>No signups yet. Share your landing page!</td></tr>}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {feedbacks.map((f, i) => (
              <div key={f.id || i} style={{ padding: 20, background: '#111', borderRadius: 12, border: '1px solid #222' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    {f.name && <span style={{ fontWeight: 700 }}>{f.name}</span>}
                    {f.email && <span style={{ color: '#666', marginLeft: 8, fontSize: 12 }}>{f.email}</span>}
                    {f.phone && <span style={{ color: '#666', marginLeft: 8, fontSize: 12 }}>{f.phone}</span>}
                  </div>
                  <span style={{ fontSize: 11, color: '#555' }}>{f.created_at ? new Date(f.created_at).toLocaleString('en-IN') : ''}</span>
                </div>
                <p style={{ color: '#ddd', fontSize: 14, lineHeight: 1.7 }}>{f.message}</p>
              </div>
            ))}
            {!feedbacks.length && <div style={{ padding: 48, textAlign: 'center', color: '#555', background: '#111', borderRadius: 12 }}>No feedback yet.</div>}
          </div>
        )}
      </div>
    </div>
  )
}
