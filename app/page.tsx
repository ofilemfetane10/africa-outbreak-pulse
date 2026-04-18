'use client'
import { useEffect, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, Cell
} from 'recharts'

interface OutbreakEvent {
  id: string; disease: string; country: string; region: string
  status: string; alertLevel: number; casesReported: number; deaths: number; cfr: number
  startDate: string; lastUpdate: string; responseStatus: string
  crossBorderRisk: string; notes: string
}
interface CountrySurveillance {
  country: string; iso: string; auRegion: string; ihrScore: number; idsr: number
  laboratoryCapacity: number; surveillanceScore: number; responseCapacity: number
  riskLevel: string; activeOutbreaks: number; reportingTimeliness: number
  verificationRate: number; population: number; healthMinistryCapacity: string
}
interface DiseaseProfile {
  disease: string; category: string; activeCountries: number
  totalCases2023: number; totalDeaths2023: number; avgCfr: number
  trend: string; ihrPriority: boolean; vectorBorne: boolean; zoonotic: boolean
}
interface RegionalSummary {
  region: string; countries: number; avgIhrScore: number
  activeOutbreaks: number; criticalCountries: number; totalCases2023: number
}

export default function OutbreakPulseMonitor() {
  const [events, setEvents] = useState<OutbreakEvent[]>([])
  const [countries, setCountries] = useState<CountrySurveillance[]>([])
  const [diseases, setDiseases] = useState<DiseaseProfile[]>([])
  const [regions, setRegions] = useState<RegionalSummary[]>([])
  const [selectedEvent, setSelectedEvent] = useState<OutbreakEvent | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<CountrySurveillance | null>(null)
  const [view, setView] = useState<'events'|'countries'|'diseases'>('events')
  const [loaded, setLoaded] = useState(false)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(d => {
      setEvents(d.outbreakEvents)
      setCountries(d.countrySurveillance)
      setDiseases(d.diseaseProfiles)
      setRegions(d.regionalSummary)
      setSelectedEvent(d.outbreakEvents[0])
      setSelectedCountry(d.countrySurveillance[0])
      setLoaded(true)
    })
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  const alertColor = (level: number) => {
    if (level === 1) return '#ff2222'
    if (level === 2) return '#ff6600'
    if (level === 3) return '#ffcc00'
    return '#00cc44'
  }

  const riskColor = (r: string) => {
    if (r === 'critical') return '#ff2222'
    if (r === 'high') return '#ff6600'
    if (r === 'moderate') return '#ffcc00'
    return '#00cc44'
  }

  const statusLabel = (s: string) => {
    if (s === 'active') return '● ACTIVE'
    if (s === 'contained') return '◉ CONTAINED'
    if (s === 'monitoring') return '○ MONITORING'
    return '✕ CLOSED'
  }

  const now = new Date().toISOString().replace('T',' ').split('.')[0]

  if (!loaded) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'#000', fontFamily:'IBM Plex Mono, monospace' }}>
      <div>
        <div style={{ color:'#ff2222', fontSize:'0.7rem', letterSpacing:'0.2em', marginBottom:'16px' }}>INITIALISING SURVEILLANCE SYSTEM...</div>
        <div style={{ color:'#333', fontSize:'0.65rem' }}>LOADING AFRICA CDC / WHO AFRO DATA FEEDS</div>
      </div>
    </div>
  )

  const activeEvents = events.filter(e => e.status === 'active')
  const criticalEvents = events.filter(e => e.alertLevel === 1 && e.status === 'active')

  return (
    <div style={{ fontFamily:'IBM Plex Mono, monospace', background:'#000', minHeight:'100vh', color:'#fff' }}>

      {/* Top Status Bar */}
      <div style={{ background:'#0a0a0a', borderBottom:'1px solid #1a1a1a', padding:'0 0', height:'32px', display:'flex', alignItems:'center', overflow:'hidden' }}>
        <div style={{ background:'#ff2222', padding:'0 16px', height:'100%', display:'flex', alignItems:'center', fontSize:'0.65rem', letterSpacing:'0.15em', fontWeight:700, flexShrink:0 }}>
          ALERT
        </div>
        <div style={{ overflow:'hidden', flex:1 }}>
          <div className="ticker-inner" style={{ fontSize:'0.62rem', color:'#cc6600', letterSpacing:'0.08em' }}>
            {[...activeEvents, ...activeEvents].map((e, i) => (
              <span key={i}>⬤ {e.country.toUpperCase()} · {e.disease.toUpperCase()} · {e.casesReported.toLocaleString()} CASES · CFR {e.cfr}% &nbsp;&nbsp;&nbsp;</span>
            ))}
          </div>
        </div>
        <div style={{ padding:'0 16px', fontSize:'0.62rem', color:'#444', flexShrink:0, borderLeft:'1px solid #1a1a1a' }}>
          {now} UTC
        </div>
      </div>

      {/* Header */}
      <div style={{ padding:'16px 24px', borderBottom:'1px solid #111', display:'grid', gridTemplateColumns:'1fr auto', alignItems:'center', gap:'24px' }}>
        <div>
          <div style={{ fontSize:'0.6rem', color:'#444', letterSpacing:'0.2em', marginBottom:'6px' }}>AU HEALTH INTELLIGENCE // 01 // AFRICA CDC · WHO AFRO</div>
          <div style={{ fontSize:'1.4rem', fontWeight:700, letterSpacing:'-0.01em', lineHeight:1 }}>
            OUTBREAK PULSE MONITOR
          </div>
          <div style={{ fontSize:'0.7rem', color:'#666', marginTop:'6px' }}>
            Disease surveillance & IHR compliance — {countries.length} AU member states · Reference: 2022–2023
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'#111' }}>
          {[
            { label:'ACTIVE', value: activeEvents.length, color:'#ff2222' },
            { label:'CRITICAL', value: criticalEvents.length, color:'#ff2222' },
            { label:'MONITORING', value: events.filter(e=>e.status==='monitoring').length, color:'#ffcc00' },
            { label:'CONTAINED', value: events.filter(e=>e.status==='contained').length, color:'#00cc44' },
          ].map((s,i) => (
            <div key={i} style={{ background:'#0a0a0a', padding:'10px 16px', textAlign:'center', minWidth:'80px' }}>
              <div style={{ fontSize:'1.4rem', fontWeight:700, color:s.color, lineHeight:1 }}>{s.value}</div>
              <div style={{ fontSize:'0.55rem', color:'#444', letterSpacing:'0.15em', marginTop:'4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ display:'grid', gridTemplateColumns:'280px 1fr 320px', height:'calc(100vh - 130px)' }}>

        {/* Left: Event List */}
        <div style={{ borderRight:'1px solid #111', overflowY:'auto' }}>
          <div style={{ padding:'10px 16px', borderBottom:'1px solid #111', fontSize:'0.6rem', color:'#444', letterSpacing:'0.15em', display:'flex', justifyContent:'space-between' }}>
            <span>EVENTS</span>
            <span>{events.length} TOTAL</span>
          </div>
          {events.map((e) => (
            <div
              key={e.id}
              onClick={() => setSelectedEvent(e)}
              style={{
                padding:'12px 16px',
                borderBottom:'1px solid #0f0f0f',
                cursor:'pointer',
                background: selectedEvent?.id === e.id ? '#111' : 'transparent',
                borderLeft: `3px solid ${selectedEvent?.id === e.id ? alertColor(e.alertLevel) : 'transparent'}`,
              }}
            >
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'4px' }}>
                <span style={{ fontSize:'0.75rem', fontWeight:600, fontFamily:'IBM Plex Sans, sans-serif' }}>{e.disease}</span>
                {e.status === 'active' && e.alertLevel === 1 && (
                  <span className="blink" style={{ fontSize:'0.55rem', color:'#ff2222', letterSpacing:'0.1em' }}>●</span>
                )}
              </div>
              <div style={{ fontSize:'0.65rem', color:'#666', marginBottom:'6px' }}>{e.country}</div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:'0.6rem', color:alertColor(e.alertLevel), letterSpacing:'0.05em' }}>
                  {statusLabel(e.status)}
                </span>
                <span style={{ fontSize:'0.6rem', color:'#444' }}>L{e.alertLevel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Center: Main Panel */}
        <div style={{ overflowY:'auto', display:'flex', flexDirection:'column' }}>

          {/* View Tabs */}
          <div style={{ display:'flex', borderBottom:'1px solid #111', flexShrink:0 }}>
            {(['events','countries','diseases'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  padding:'10px 20px',
                  background: view === v ? '#111' : 'transparent',
                  border:'none',
                  borderBottom: view === v ? `2px solid #ff2222` : '2px solid transparent',
                  color: view === v ? '#fff' : '#444',
                  fontFamily:'IBM Plex Mono, monospace',
                  fontSize:'0.62rem',
                  letterSpacing:'0.12em',
                  cursor:'pointer',
                  textTransform:'uppercase'
                }}
              >
                {v === 'events' ? 'Event Detail' : v === 'countries' ? 'Country IHR' : 'Disease Profiles'}
              </button>
            ))}
          </div>

          <div style={{ padding:'20px 24px', flex:1 }}>

            {/* Event Detail */}
            {view === 'events' && selectedEvent && (
              <div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px', paddingBottom:'16px', borderBottom:'1px solid #111' }}>
                  <div>
                    <div style={{ fontSize:'0.6rem', color:'#444', letterSpacing:'0.15em', marginBottom:'6px' }}>{selectedEvent.id} // {selectedEvent.region}</div>
                    <h2 style={{ fontSize:'1.3rem', fontWeight:700, fontFamily:'IBM Plex Sans', marginBottom:'4px' }}>{selectedEvent.disease}</h2>
                    <div style={{ fontSize:'0.8rem', color:'#888', fontFamily:'IBM Plex Sans' }}>{selectedEvent.country}</div>
                  </div>
                  <div style={{ textAlign:'right' }}>
                    <div style={{ fontSize:'2rem', fontWeight:700, color:alertColor(selectedEvent.alertLevel), lineHeight:1 }}>L{selectedEvent.alertLevel}</div>
                    <div style={{ fontSize:'0.55rem', color:'#444', letterSpacing:'0.1em', marginTop:'4px' }}>ALERT LEVEL</div>
                    <div style={{ marginTop:'8px', fontSize:'0.65rem', color:alertColor(selectedEvent.alertLevel) }}>
                      {statusLabel(selectedEvent.status)}
                    </div>
                  </div>
                </div>

                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'#111', marginBottom:'20px' }}>
                  {[
                    { l:'Cases', v: selectedEvent.casesReported.toLocaleString(), c:'#fff' },
                    { l:'Deaths', v: selectedEvent.deaths.toLocaleString(), c:'#ff2222' },
                    { l:'CFR', v:`${selectedEvent.cfr}%`, c: selectedEvent.cfr > 10 ? '#ff2222' : selectedEvent.cfr > 5 ? '#ff6600' : '#ffcc00' },
                    { l:'Cross-border', v: selectedEvent.crossBorderRisk.toUpperCase(), c: selectedEvent.crossBorderRisk === 'high' ? '#ff2222' : '#ff6600' },
                  ].map((s,i) => (
                    <div key={i} style={{ background:'#0a0a0a', padding:'14px 16px' }}>
                      <div style={{ fontSize:'0.55rem', color:'#444', letterSpacing:'0.15em', marginBottom:'6px' }}>{s.l}</div>
                      <div style={{ fontSize:'1.1rem', fontWeight:700, color:s.c }}>{s.v}</div>
                    </div>
                  ))}
                </div>

                <div style={{ background:'#0a0a0a', border:'1px solid #1a1a1a', padding:'14px 16px', marginBottom:'16px' }}>
                  <div style={{ fontSize:'0.55rem', color:'#444', letterSpacing:'0.15em', marginBottom:'8px' }}>INTELLIGENCE NOTE</div>
                  <div style={{ fontSize:'0.75rem', color:'#aaa', lineHeight:1.6, fontFamily:'IBM Plex Sans' }}>{selectedEvent.notes}</div>
                </div>

                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                  <div style={{ background:'#0a0a0a', border:'1px solid #1a1a1a', padding:'14px 16px' }}>
                    <div style={{ fontSize:'0.55rem', color:'#444', letterSpacing:'0.15em', marginBottom:'8px' }}>RESPONSE STATUS</div>
                    <div style={{ fontSize:'0.85rem', fontWeight:700, color:
                      selectedEvent.responseStatus === 'inadequate' ? '#ff2222' :
                      selectedEvent.responseStatus === 'partial' ? '#ff6600' :
                      selectedEvent.responseStatus === 'adequate' ? '#ffcc00' : '#00cc44'
                    }}>{selectedEvent.responseStatus.toUpperCase()}</div>
                  </div>
                  <div style={{ background:'#0a0a0a', border:'1px solid #1a1a1a', padding:'14px 16px' }}>
                    <div style={{ fontSize:'0.55rem', color:'#444', letterSpacing:'0.15em', marginBottom:'8px' }}>LAST UPDATED</div>
                    <div style={{ fontSize:'0.85rem', fontWeight:700, color:'#888' }}>{selectedEvent.lastUpdate}</div>
                  </div>
                </div>

                {/* Regional IHR comparison */}
                <div style={{ marginTop:'20px', background:'#0a0a0a', border:'1px solid #1a1a1a', padding:'14px 16px' }}>
                  <div style={{ fontSize:'0.55rem', color:'#444', letterSpacing:'0.15em', marginBottom:'14px' }}>REGIONAL IHR SCORES</div>
                  <ResponsiveContainer width="100%" height={140}>
                    <BarChart data={regions} margin={{ top:0, right:0, left:-30, bottom:0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#111" />
                      <XAxis dataKey="region" tick={{ fill:'#444', fontSize:9, fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill:'#333', fontSize:9, fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} domain={[0,100]} />
                      <Tooltip contentStyle={{ background:'#0a0a0a', border:'1px solid #222', fontSize:'10px', fontFamily:'IBM Plex Mono', color:'#fff' }} />
                      <Bar dataKey="avgIhrScore" radius={[1,1,0,0]} name="IHR Score">
                        {regions.map((r,i) => (
                          <Cell key={i} fill={r.avgIhrScore < 30 ? '#ff2222' : r.avgIhrScore < 50 ? '#ff6600' : r.avgIhrScore < 65 ? '#ffcc00' : '#00cc44'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Country IHR */}
            {view === 'countries' && (
              <div>
                <div style={{ fontSize:'0.6rem', color:'#444', letterSpacing:'0.15em', marginBottom:'16px' }}>
                  IHR COMPLIANCE MATRIX // WHO SPAR 2022 // {countries.length} MEMBER STATES
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:'1px' }}>
                  {[...countries].sort((a,b) => a.ihrScore - b.ihrScore).map((c,i) => (
                    <div key={i} style={{
                      display:'grid', gridTemplateColumns:'160px 60px 1fr 80px 80px',
                      gap:'16px', alignItems:'center', padding:'10px 12px',
                      background:'#080808', borderBottom:'1px solid #0f0f0f',
                      borderLeft:`3px solid ${riskColor(c.riskLevel)}`
                    }}>
                      <div>
                        <div style={{ fontSize:'0.75rem', fontWeight:600, fontFamily:'IBM Plex Sans' }}>{c.country}</div>
                        <div style={{ fontSize:'0.6rem', color:'#444' }}>{c.auRegion}</div>
                      </div>
                      <div style={{ fontWeight:700, fontSize:'1rem', color:riskColor(c.riskLevel), textAlign:'center' }}>
                        {c.ihrScore}
                      </div>
                      <div style={{ height:'4px', background:'#111', borderRadius:'2px' }}>
                        <div style={{
                          height:'100%', borderRadius:'2px',
                          width:`${c.ihrScore}%`,
                          background:`linear-gradient(90deg, ${riskColor(c.riskLevel)}, ${riskColor(c.riskLevel)}88)`
                        }}></div>
                      </div>
                      <div style={{ textAlign:'center' }}>
                        <div style={{ fontSize:'0.65rem', color:c.activeOutbreaks > 0 ? '#ff2222' : '#444', fontWeight: c.activeOutbreaks > 0 ? 700 : 400 }}>{c.activeOutbreaks}</div>
                        <div style={{ fontSize:'0.55rem', color:'#333' }}>ACTIVE</div>
                      </div>
                      <div style={{ textAlign:'center' }}>
                        <div style={{ fontSize:'0.65rem', color:'#666' }}>{c.reportingTimeliness}%</div>
                        <div style={{ fontSize:'0.55rem', color:'#333' }}>REPORT</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Disease Profiles */}
            {view === 'diseases' && (
              <div>
                <div style={{ fontSize:'0.6rem', color:'#444', letterSpacing:'0.15em', marginBottom:'16px' }}>
                  DISEASE THREAT MATRIX // AFRICA CDC // 2023
                </div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={[...diseases].sort((a,b) => b.totalDeaths2023 - a.totalDeaths2023).slice(0,6)} margin={{ top:0, right:0, left:-20, bottom:20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#111" />
                    <XAxis dataKey="disease" tick={{ fill:'#444', fontSize:9, fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} angle={-25} textAnchor="end" />
                    <YAxis tick={{ fill:'#333', fontSize:9, fontFamily:'IBM Plex Mono' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background:'#0a0a0a', border:'1px solid #222', fontSize:'10px', fontFamily:'IBM Plex Mono', color:'#fff' }} />
                    <Bar dataKey="totalDeaths2023" fill="#ff2222" name="Deaths 2023" radius={[2,2,0,0]} opacity={0.8} />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ marginTop:'12px', display:'flex', flexDirection:'column', gap:'1px' }}>
                  {diseases.map((d,i) => (
                    <div key={i} style={{ display:'grid', gridTemplateColumns:'140px 60px 80px 80px 80px 80px', gap:'12px', padding:'10px 12px', background:'#080808', borderBottom:'1px solid #0f0f0f', alignItems:'center' }}>
                      <div style={{ fontSize:'0.72rem', fontWeight:600, fontFamily:'IBM Plex Sans' }}>{d.disease}</div>
                      <div style={{ fontSize:'0.65rem', color:'#666' }}>{d.category}</div>
                      <div style={{ fontSize:'0.7rem', color: d.trend === 'increasing' ? '#ff2222' : d.trend === 'decreasing' ? '#00cc44' : '#ffcc00', textAlign:'center' }}>
                        {d.trend === 'increasing' ? '↑' : d.trend === 'decreasing' ? '↓' : '→'} {d.trend.toUpperCase().slice(0,4)}
                      </div>
                      <div style={{ textAlign:'center' }}>
                        <div style={{ fontSize:'0.65rem', color:'#888' }}>{d.activeCountries}</div>
                        <div style={{ fontSize:'0.5rem', color:'#333' }}>COUNTRIES</div>
                      </div>
                      <div style={{ textAlign:'center' }}>
                        <div style={{ fontSize:'0.65rem', color: d.avgCfr > 10 ? '#ff2222' : d.avgCfr > 5 ? '#ff6600' : '#888' }}>{d.avgCfr}%</div>
                        <div style={{ fontSize:'0.5rem', color:'#333' }}>CFR</div>
                      </div>
                      <div style={{ display:'flex', gap:'4px', justifyContent:'center' }}>
                        {d.ihrPriority && <span style={{ fontSize:'0.5rem', padding:'1px 4px', background:'rgba(255,34,34,0.1)', color:'#ff2222', border:'1px solid rgba(255,34,34,0.2)' }}>IHR</span>}
                        {d.zoonotic && <span style={{ fontSize:'0.5rem', padding:'1px 4px', background:'rgba(255,102,0,0.1)', color:'#ff6600', border:'1px solid rgba(255,102,0,0.2)' }}>ZOO</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Country Detail & Regions */}
        <div style={{ borderLeft:'1px solid #111', overflowY:'auto' }}>
          <div style={{ padding:'10px 16px', borderBottom:'1px solid #111', fontSize:'0.6rem', color:'#444', letterSpacing:'0.15em' }}>
            REGIONAL BREAKDOWN
          </div>
          {regions.map((r,i) => (
            <div key={i} style={{ padding:'12px 16px', borderBottom:'1px solid #0f0f0f' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px' }}>
                <span style={{ fontSize:'0.72rem', fontWeight:600, fontFamily:'IBM Plex Sans' }}>{r.region}</span>
                <span style={{ fontSize:'0.65rem', color: r.activeOutbreaks > 3 ? '#ff2222' : r.activeOutbreaks > 1 ? '#ff6600' : '#666' }}>
                  {r.activeOutbreaks} ACTIVE
                </span>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'8px', marginBottom:'8px' }}>
                {[
                  { l:'IHR AVG', v: r.avgIhrScore },
                  { l:'CRITICAL', v: r.criticalCountries },
                  { l:'COUNTRIES', v: r.countries },
                ].map((s,j) => (
                  <div key={j}>
                    <div style={{ fontSize:'0.85rem', fontWeight:700, color: j===1 && r.criticalCountries > 0 ? '#ff2222' : '#fff' }}>{s.v}</div>
                    <div style={{ fontSize:'0.5rem', color:'#333', letterSpacing:'0.1em' }}>{s.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ height:'2px', background:'#111', borderRadius:'1px' }}>
                <div style={{ height:'100%', width:`${r.avgIhrScore}%`, background: r.avgIhrScore < 30 ? '#ff2222' : r.avgIhrScore < 50 ? '#ff6600' : '#00cc44', borderRadius:'1px' }}></div>
              </div>
            </div>
          ))}

          <div style={{ padding:'10px 16px', borderBottom:'1px solid #111', borderTop:'1px solid #111', marginTop:'8px', fontSize:'0.6rem', color:'#444', letterSpacing:'0.15em' }}>
            HIGH PRIORITY COUNTRIES
          </div>
          {countries.filter(c => c.riskLevel === 'critical').map((c,i) => (
            <div key={i} style={{ padding:'10px 16px', borderBottom:'1px solid #0f0f0f', borderLeft:'3px solid #ff2222' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'4px' }}>
                <span style={{ fontSize:'0.72rem', fontWeight:600, fontFamily:'IBM Plex Sans' }}>{c.country}</span>
                <span style={{ fontSize:'0.6rem', color:'#ff2222', fontWeight:700 }}>IHR {c.ihrScore}</span>
              </div>
              <div style={{ fontSize:'0.6rem', color:'#444' }}>{c.healthMinistryCapacity.toUpperCase()} MINISTRY CAPACITY</div>
              {c.activeOutbreaks > 0 && (
                <div style={{ marginTop:'4px', fontSize:'0.6rem', color:'#ff2222' }} className="blink">
                  {c.activeOutbreaks} ACTIVE OUTBREAK{c.activeOutbreaks > 1 ? 'S' : ''}
                </div>
              )}
            </div>
          ))}

          <div style={{ padding:'16px', marginTop:'8px' }}>
            <div style={{ fontSize:'0.55rem', color:'#333', letterSpacing:'0.1em', marginBottom:'8px' }}>DATA SOURCES</div>
            {['Africa CDC Weekly Reports', 'WHO AFRO IDSR', 'WHO IHR SPAR 2022', 'Africa CDC EBS Platform'].map((s,i) => (
              <div key={i} style={{ fontSize:'0.55rem', color:'#333', marginBottom:'3px' }}>// {s}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop:'1px solid #111', padding:'8px 24px', display:'flex', justifyContent:'space-between', alignItems:'center', background:'#050505' }}>
        <div style={{ display:'flex', gap:'24px' }}>
          {[['ACTIVE', activeEvents.length, '#ff2222'], ['CRITICAL', criticalEvents.length, '#ff2222'], ['TOTAL EVENTS', events.length, '#666']].map(([l,v,c],i) => (
            <span key={i} style={{ fontSize:'0.6rem', color: c as string }}>
              {l}: <strong>{v}</strong>
            </span>
          ))}
        </div>
        <span style={{ fontSize:'0.55rem', color:'#333' }}>AU HEALTH INTELLIGENCE · OFILE MFETANE · OUTBREAK PULSE MONITOR v1.0</span>
      </div>
    </div>
  )
}
