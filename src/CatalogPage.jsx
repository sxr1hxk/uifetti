import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Layers3, Moon, Search, Sparkles, Sun, SlidersHorizontal, Smartphone, Tablet, Monitor, RefreshCw, ChevronDown, Star, Plus, X, Play, MoreHorizontal } from 'lucide-react';
import { catalog, categories, componentSource } from './catalog.js';

const readThemePreference = () => { try { return window.localStorage.getItem('uifetti-theme') === 'dark'; } catch { return false; } };
const writeThemePreference = value => { try { window.localStorage.setItem('uifetti-theme', value); } catch { /* Theme still works for this session. */ } };

const accents = [
  { name: 'Iris', value: '#7965b8' },
  { name: 'Cobalt', value: '#315efb' },
  { name: 'Jade', value: '#31866f' },
  { name: 'Coral', value: '#d66c60' },
];

function Demo({ item, accent, density, viewport }) {
  const [active, setActive] = useState(false);
  const [value, setValue] = useState('');
  const [progress, setProgress] = useState(68);
  const [rating, setRating] = useState(4);
  const [tab, setTab] = useState('Overview');
  const [checked, setChecked] = useState(true);
  const [page, setPage] = useState(2);
  const [show, setShow] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [count, setCount] = useState(24);
  const [color, setColor] = useState(accent);
  const [selected, setSelected] = useState('Monthly');
  const compact = density === 'compact';
  const style = { '--demo-accent': accent, '--demo-pad': compact ? '12px' : '18px' };
  const frameClass = 'demo-frame ' + (viewport === 'mobile' ? 'demo-mobile' : viewport === 'tablet' ? 'demo-tablet' : '');
  const action = (label, secondary) => <button className={secondary ? 'demo-button secondary' : 'demo-button'} onClick={() => setActive(!active)}>{active ? 'Done' : label}<ArrowUpRight size={14}/></button>;
  const card = (children, extra) => <div className={'demo-card ' + (extra || '')}>{children}</div>;

  if (item.id === 'command-palette' || item.id === 'command-menu') {
    const commands = ['Create a project','Open components','View documentation','Manage settings'];
    const matches = commands.filter(x => x.toLowerCase().includes(value.toLowerCase()));
    return <div className={frameClass} style={style}><div className="demo-command"><div className="demo-command-search"><Search size={15}/><input autoFocus value={value} onChange={e=>setValue(e.target.value)} placeholder="Search commands…"/><kbd>ESC</kbd></div><small>QUICK ACTIONS</small>{matches.map((command,i)=><button key={command} onClick={()=>{setActive(true);setValue(command)}}><span>{['＋','⌘','↗','⚙'][commands.indexOf(command)]}</span>{command}<kbd>↵</kbd></button>)}{matches.length===0&&<p>No matching commands.</p>}{active&&<em className="demo-hint">Selected: {value}</em>}</div></div>;
  }
  if (item.id === 'modal-dialog' || item.id === 'drawer') {
    return <div className={frameClass} style={style}><button className="demo-button" onClick={()=>setShow(true)}>Open {item.id==='drawer'?'drawer':'dialog'} <ArrowUpRight size={14}/></button>{show&&<div className={'demo-overlay '+(item.id==='drawer'?'drawer':'')} onClick={()=>setShow(false)}><section className="demo-overlay-card" role="dialog" aria-modal="true" aria-labelledby="demo-overlay-title" onClick={e=>e.stopPropagation()}><button className="demo-overlay-close" onClick={()=>setShow(false)} aria-label="Close dialog"><X size={16}/></button><span className="demo-status-icon"><Sparkles/></span><b id="demo-overlay-title">{item.id==='drawer'?'Project details':'Publish your changes?'}</b><small>{item.id==='drawer'?'A focused side panel for secondary workflows.':'Your latest changes are ready to go live.'}</small><div className="demo-overlay-actions"><button onClick={()=>setShow(false)}>Cancel</button><button className="primary" onClick={()=>{setShow(false);setActive(true)}}>Confirm</button></div></section></div>}</div>;
  }
  if (item.id === 'accordion' || item.id === 'accordion-group' || item.id === 'disclosure') {
    return <div className={frameClass} style={style}><div className="demo-accordion"><button onClick={()=>setShow(v=>!v)} aria-expanded={show}><b>What is included?</b><ChevronDown className={show?'rotated':''} size={16}/></button>{show&&<p>Reusable patterns, considered states and adaptable source code for your product interface.</p>}<button onClick={()=>setActive(v=>!v)} aria-expanded={active}><b>Can I customise it?</b><ChevronDown className={active?'rotated':''} size={16}/></button>{active&&<p>Yes. Copy the starter and adapt its styles, tokens and behavior to your own system.</p>}</div></div>;
  }
  if (item.id === 'pricing-card') {
    return <div className={frameClass} style={style}><div className="demo-pricing"><div><span>STUDIO PLAN</span><b>{selected==='Monthly'?'$12':'$99'}<small> / {selected==='Monthly'?'mo':'yr'}</small></b><p>For people who care about the details.</p></div><div className="demo-billing"><button className={selected==='Monthly'?'selected':''} onClick={()=>setSelected('Monthly')}>Monthly</button><button className={selected==='Yearly'?'selected':''} onClick={()=>setSelected('Yearly')}>Yearly</button></div><ul><li><Check/> Advanced component patterns</li><li><Check/> Motion and interaction pack</li><li><Check/> Product page templates</li></ul><button className="demo-button" onClick={()=>setActive(v=>!v)}>{active?'Added to shortlist':'Choose Studio'} <ArrowUpRight size={14}/></button></div></div>;
  }
  if (item.id === 'form-stepper') {
    return <div className={frameClass} style={style}><div className="demo-stepper"><div className="demo-stepper-track"><i style={{width:(progress/3*100)+'%'}}/></div><b>Step {progress} of 3</b><p>{['Your details','Choose preferences','Review and finish'][progress-1]}</p><div><button onClick={()=>setProgress(v=>Math.max(1,v-1))}>Back</button><button className="primary" onClick={()=>setProgress(v=>Math.min(3,v+1))}>{progress===3?'Finish':'Continue'}</button></div></div></div>;
  }
  if (item.category === 'Actions') {
    if (item.id === 'button-group') return <div className={frameClass} style={style}><div className="demo-button-group"><button onClick={()=>setActive(false)}>Cancel</button><button className="primary" onClick={()=>setActive(true)}>{active?'Saved':'Save changes'}</button><button aria-label="More options" onClick={()=>setShow(!show)}><MoreHorizontal size={16}/></button></div>{show&&<small className="demo-hint">More actions · Duplicate · Archive</small>}</div>;
    if (item.id === 'split-button') return <div className={frameClass} style={style}><div className="demo-split"><button onClick={()=>setActive(!active)}>{active?'Published':'Publish project'}</button><button aria-label="Open options" onClick={()=>setShow(!show)}><ChevronDown size={14}/></button></div>{show&&<div className="demo-menu"><button>Schedule publish</button><button>Save as draft</button></div>}</div>;
    if (item.id === 'icon-button') return <div className={frameClass} style={style}><button className="demo-icon-button" aria-label="Add item" onClick={()=>setActive(!active)}>{active?<Check/>:<Plus/>}</button><small className="demo-hint">{active?'Added to your workspace':'Icon button · 44px target'}</small></div>;
    if (item.id === 'loading-button') return <div className={frameClass} style={style}><button className="demo-button" onClick={()=>{setActive(true);setTimeout(()=>setActive(false),1100)}}>{active?<><span className="demo-spinner"/> Working…</>:'Save changes'}</button></div>;
    return <div className={frameClass} style={style}><div className={'demo-button ' + (item.id==='neon-button'?'neon':'') + (item.id==='shimmer-button'?' shimmer':'') + (item.id==='gradient-button'?' gradient':'')} role="presentation"><button onClick={()=>setActive(!active)}>{active?'That felt good':item.name}<ArrowUpRight size={14}/></button></div>{item.id==='magnetic-button'&&<small className="demo-hint">Move your cursor over the action</small>}</div>;
  }

  if (item.category === 'Forms') {
    if (item.id === 'toggle-switch') return <div className={frameClass} style={style}><label className="demo-switch-row"><span><b>Product updates</b><small>Get the occasional good thing.</small></span><button className={'demo-switch '+(checked?'on':'')} role="switch" aria-checked={checked} onClick={()=>setChecked(!checked)}><i/></button></label></div>;
    if (item.id === 'range-slider') return <div className={frameClass} style={style}><div className="demo-control-head"><b>{item.name}</b><strong>{progress}{item.id==='range-slider'?'%':''}</strong></div><input className="demo-range" aria-label={item.name} type="range" min="0" max="100" value={progress} onChange={e=>setProgress(Number(e.target.value))}/><div className="demo-progress-track"><i style={{width:progress+'%'}}/></div></div>;
    if (item.id === 'rating-input') return <div className={frameClass} style={style}><div className="demo-rating">{[1,2,3,4,5].map(n=><button key={n} aria-label={'Rate '+n+' stars'} onClick={()=>setRating(n)}><Star size={25} fill={n<=rating?accent:'transparent'} color={n<=rating?accent:'#c8c2d0'}/></button>)}</div><small className="demo-hint">{rating} out of 5 · Thank you for your feedback</small></div>;
    if (item.id === 'color-picker') return <div className={frameClass} style={style}><label className="demo-color"><span>Choose an accent</span><input type="color" value={color} onChange={e=>setColor(e.target.value)}/><b>{color.toUpperCase()}</b></label></div>;
    if (item.id === 'checkbox' || item.id === 'checkbox-group' || item.id === 'onboarding-checklist') return <div className={frameClass} style={style}><div className="demo-options"><label><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/> Send me product notes</label><label><input type="checkbox" checked={active} onChange={e=>setActive(e.target.checked)}/> Include release updates</label></div></div>;
    if (item.id === 'radio-group') return <div className={frameClass} style={style}><div className="demo-options"><label><input type="radio" name="plan" checked={selected==='Monthly'} onChange={()=>setSelected('Monthly')}/> Monthly plan</label><label><input type="radio" name="plan" checked={selected==='Yearly'} onChange={()=>setSelected('Yearly')}/> Yearly plan <em>Save 20%</em></label></div></div>;
    if (item.id === 'file-dropzone') return <div className={frameClass} style={style}><label className="demo-dropzone"><Plus size={20}/><b>{value||'Choose a file'}</b><small>Browse from your device · SVG, PNG, ZIP</small><input type="file" onChange={e=>setValue(e.target.files?.[0]?.name||'')}/></label></div>;
    if (item.id === 'date-picker' || item.id === 'time-picker') return <div className={frameClass} style={style}><label className="demo-field"><span>{item.name}</span><input type={item.id==='date-picker'?'date':'time'} defaultValue={item.id==='date-picker'?'2026-12-08':'10:30'}/></label></div>;
    if (item.id === 'otp-input') return <div className={frameClass} style={style}><div className="demo-otp">{[0,1,2,3,4,5].map(i=><input key={i} aria-label={'Digit '+(i+1)} maxLength="1" inputMode="numeric" value={(value[i]||'')} onChange={e=>setValue(v=>{const a=v.split('');a[i]=e.target.value.replace(/\\D/g,'').slice(-1);return a.join('').slice(0,6)})}/>)}</div><small className="demo-hint">Enter your 6-digit verification code</small></div>;
    if (item.id === 'textarea' || item.id === 'signature-pad') return <div className={frameClass} style={style}><label className="demo-field"><span>{item.name}</span><textarea value={value} onChange={e=>setValue(e.target.value)} placeholder="A thought worth sharing…" rows="3"/><small>{value.length} / 240 characters</small></label></div>;
    if (item.id === 'select-menu') return <div className={frameClass} style={style}><label className="demo-field"><span>Choose a workspace</span><select value={selected} onChange={e=>setSelected(e.target.value)}><option>Monthly</option><option>Yearly</option><option>Personal</option><option>Team</option></select></label></div>;
    return <div className={frameClass} style={style}><label className="demo-field"><span>{item.name}</span><input type={item.id==='password-input'?'password':'text'} value={value} onChange={e=>setValue(e.target.value)} placeholder={item.id==='search-field'?'Search anything…':item.id==='otp-input'?'• • • • • •':'Your answer here…'}/><small>{item.id==='password-input'?'Use at least 8 characters':value.length+' characters entered'}</small></label></div>;
  }

  if (item.category === 'Feedback') {
    if (item.id === 'progress-bar' || item.id === 'circular-progress') return <div className={frameClass} style={style}><div className="demo-control-head"><b>Uploading your files</b><strong>{progress}%</strong></div><div className="demo-progress-track"><i style={{width:progress+'%'}}/></div><input className="demo-range" aria-label="Progress" type="range" min="0" max="100" value={progress} onChange={e=>setProgress(Number(e.target.value))}/></div>;
    if (item.id === 'skeleton-loader') return <div className={frameClass} style={style}>{card(<><div className="demo-skeleton-line short"/><div className="demo-skeleton-line"/><div className="demo-skeleton-line medium"/></>)}</div>;
    if (item.id === 'spinner') return <div className={frameClass} style={style}><span className="demo-spinner large"/><small className="demo-hint">Preparing your workspace…</small></div>;
    if (item.id === 'empty-state') return <div className={frameClass} style={style}>{card(<><span className="demo-empty-icon"><Layers3/></span><b>Your space is ready</b><small>Start with a blank canvas and make it yours.</small>{action('Create first project')}</>,'empty')}</div>;
    if (item.id === 'error-state') return <div className={frameClass} style={style}>{card(<><span className="demo-status-icon error"><X/></span><b>Something went sideways</b><small>Your work is safe. Give it another try.</small>{action('Try again')}</>,'empty')}</div>;
    if (item.id === 'success-state') return <div className={frameClass} style={style}>{card(<><span className="demo-status-icon"><Check/></span><b>All wrapped up</b><small>Your changes are saved and ready.</small>{action('View project')}</>,'empty')}</div>;
    return <div className={frameClass} style={style}><div className="demo-toast"><span><Check size={15}/></span><div><b>{item.id==='banner'?'You’re all caught up': 'Changes saved'}</b><small>{item.id==='toast-stack'?'3 updates · just now':'Everything is up to date.'}</small></div><button aria-label="Dismiss" onClick={()=>setActive(!active)}><X size={14}/></button></div>{active&&<small className="demo-hint">Notification dismissed</small>}</div>;
  }

  if (item.category === 'Overlays' || item.category === 'Navigation' || item.category === 'Disclosure') {
    if (item.id === 'tabs' || item.id === 'segmented-control' || item.id === 'data-table') return <div className={frameClass} style={style}><div className="demo-tabs">{['Overview','Activity','Settings'].map(t=><button key={t} className={tab===t?'selected':''} onClick={()=>setTab(t)}>{t}</button>)}</div><div className="demo-tab-content"><b>{tab}</b><small>{tab==='Overview'?'A clear view of what matters.':tab==='Activity'?'Your latest updates, all in one place.':'Make the system feel like yours.'}</small></div></div>;
    if (item.id === 'breadcrumbs') return <div className={frameClass} style={style}><nav className="demo-breadcrumb"><span>Workspace</span><i>/</i><span>Projects</span><i>/</i><b>Overview</b></nav></div>;
    if (item.id === 'pagination') return <div className={frameClass} style={style}><div className="demo-pagination"><button onClick={()=>setPage(Math.max(1,page-1))}>←</button>{[1,2,3,4].map(n=><button key={n} className={page===n?'selected':''} onClick={()=>setPage(n)}>{n}</button>)}<button onClick={()=>setPage(Math.min(4,page+1))}>→</button></div><small className="demo-hint">Page {page} of 4</small></div>;
    if (item.id === 'stepper') return <div className={frameClass} style={style}><div className="demo-stepper">{['Details','Design','Review'].map((t,i)=><button key={t} onClick={()=>setPage(i+1)} className={page===i+1?'selected':''}><i>{page>i+1?'✓':i+1}</i><span>{t}</span></button>)}</div></div>;
    if (item.id === 'accordion' || item.id === 'accordion-group' || item.id === 'disclosure') return <div className={frameClass} style={style}>{card(<><button className="demo-accordion" aria-expanded={active} onClick={()=>setActive(!active)}><b>{item.name}: the details</b><span>{active?'−':'+'}</span></button>{active&&<p className="demo-copy">A good disclosure pattern keeps the page calm while making deeper information easy to reach.</p>}</>)}</div>;
    if (item.id === 'tooltip') return <div className={frameClass} style={style}><span className="demo-tooltip-wrap"><button className="demo-button secondary" onClick={()=>setShow(!show)}>Hover or tap for a hint</button>{show&&<span className="demo-tooltip">A little context goes a long way.</span>}</span></div>;
    if (item.id === 'modal-dialog' || item.id === 'drawer' || item.id === 'popover') return <div className={frameClass} style={style}><button className="demo-button" onClick={()=>setShow(!show)}>Open {item.name.toLowerCase()} <ArrowUpRight size={14}/></button>{show&&<div className="demo-overlay-card"><button className="demo-close" aria-label="Close" onClick={()=>setShow(false)}><X size={14}/></button><b>{item.id==='modal-dialog'?'Ready to publish?':item.id==='drawer'?'Project details':'Quick actions'}</b><small>{item.id==='modal-dialog'?'This will make your latest changes visible.':'A focused surface for the next step.'}</small><button className="demo-button" onClick={()=>setShow(false)}>Continue <Check size={14}/></button></div>}</div>;
    if (item.id === 'dropdown-menu' || item.id === 'context-menu' || item.id === 'command-menu' || item.id === 'command-palette') return <div className={frameClass} style={style}><button className="demo-button secondary" onClick={()=>setShow(!show)}>{item.id.includes('command')?'⌘ K  Open commands':'More actions'} <ChevronDown size={14}/></button>{show&&<div className="demo-menu"><button onClick={()=>setShow(false)}>Edit project</button><button onClick={()=>setShow(false)}>Duplicate item</button><button onClick={()=>setShow(false)}>Archive</button></div>}</div>;
    if (item.id === 'floating-dock' || item.id === 'navigation-rail') return <div className={frameClass} style={style}><div className="demo-dock">{['⌂','◫','⌘','⚙'].map((x,i)=><button key={x} className={tab===String(i)?'selected':''} onClick={()=>setTab(String(i))}>{x}</button>)}</div></div>;
    return <div className={frameClass} style={style}><div className="demo-menu"><button>Overview</button><button>Activity</button><button>Settings</button></div></div>;
  }

  if (item.category === 'Surfaces') {
    if (item.id === 'pricing-card') return <div className={frameClass} style={style}>{card(<><span className="demo-eyebrow">STUDIO PLAN</span><b className="demo-price">$18 <small>/ month</small></b><small>For the details people notice.</small><button className="demo-button" onClick={()=>setActive(!active)}>{active?'Selected':'Choose Studio'} <ArrowUpRight size={14}/></button></>)}</div>;
    if (item.id === 'stat-card') return <div className={frameClass} style={style}>{card(<><span className="demo-eyebrow">TOTAL REVENUE</span><b className="demo-stat">$24,680</b><small className="demo-positive">↗ 12.8% this month</small></>)}</div>;
    if (item.id === 'profile-card') return <div className={frameClass} style={style}>{card(<><div className="demo-avatar">AM</div><b>Alex Morgan</b><small>Product designer · New York</small><button className="demo-button secondary" onClick={()=>setActive(!active)}>{active?'Following':'Follow'}</button></>,'profile')}</div>;
    if (item.id === 'testimonial-card') return <div className={frameClass} style={style}>{card(<><div className="demo-stars">★★★★★</div><b>“The details make the difference.”</b><small>Jordan Lee · Founder</small></>,'quote')}</div>;
    if (item.id === 'flip-card' || item.id === '3d-tilt-card') return <div className={frameClass} style={style}><button className={'demo-flip '+(active?'flipped':'')} onClick={()=>setActive(!active)}><span><Sparkles/><b>{active?'A little more depth.':item.name}</b><small>Tap to explore</small></span></button></div>;
    return <div className={frameClass} style={style}>{card(<><span className="demo-eyebrow">UIFETTI / {String(item.index).padStart(3,'0')}</span><b className="demo-surface-title">{item.name}</b><small>Thoughtful layers. Useful by design.</small><button className="demo-button secondary" onClick={()=>setActive(!active)}>{active?'Saved to collection':'Save this pattern'} <Plus size={14}/></button></>, item.id==='glass-card'?'glass':'')}</div>;
  }

  if (item.category === 'Motion & 3D') {
    if (item.id === 'gradient-text') return <div className={frameClass} style={style}><b className="demo-gradient-text">Move with intent.</b></div>;
    if (item.id === 'aurora-background' || item.id === 'mesh-gradient' || item.id === 'particle-field') return <div className={frameClass} style={style}><div className={'demo-aurora '+item.id}><span>FORM IN MOTION</span><i/><i/><i/></div></div>;
    if (item.id === '3d-product-viewer') return <div className={frameClass} style={style}><div className="demo-product"><div className="demo-product-orb"/><span>DRAG TO EXPLORE</span></div></div>;
    return <div className={frameClass} style={style}><button className="demo-motion-card" onClick={()=>setActive(!active)}><span>{active?'✳':'✧'}</span><b>{item.name}</b><small>{active?'Motion engaged':'Interact to see the effect'}</small></button></div>;
  }

  if (item.category === 'Data Display') {
    if (item.id === 'animated-counter' || item.id === 'number-ticker') return <div className={frameClass} style={style}>{card(<><span className="demo-eyebrow">TOTAL IMPRESSIONS</span><b className="demo-stat">{count.toLocaleString()}</b><button className="demo-button secondary" onClick={()=>setCount(count+1)}>Increment <Plus size={13}/></button></>)}</div>;
    if (item.id === 'progress-ring') return <div className={frameClass} style={style}><div className="demo-ring" style={{'--progress':progress+'%'}}><b>{progress}%</b></div><input className="demo-range" aria-label="Ring progress" type="range" min="0" max="100" value={progress} onChange={e=>setProgress(Number(e.target.value))}/></div>;
    if (item.id === 'data-table') return <div className={frameClass} style={style}><div className="demo-table"><div><b>Project</b><b>Status</b><b>Value</b></div><div><span>Atlas UI</span><em>Active</em><span>$2.4k</span></div><div><span>Northstar</span><em>Review</em><span>$1.8k</span></div><div><span>Mono Studio</span><em>Active</em><span>$960</span></div></div></div>;
    if (item.id === 'kanban-board') return <div className={frameClass} style={style}><div className="demo-kanban">{['To do','Doing','Done'].map((x,i)=><div key={x}><b>{x}</b><span>{['Design tokens','Motion study','Ship v1'][i]}</span></div>)}</div></div>;
    if (item.id === 'bar-chart' || item.id === 'sparkline' || item.id === 'activity-heatmap') return <div className={frameClass} style={style}><div className="demo-chart"><div className="demo-chart-head"><b>Weekly activity</b><small>+18.4%</small></div><div className="demo-bars">{[32,55,42,76,59,91,68,82,48,72,61,95].map((n,i)=><i key={i} style={{height:n+'%'}}/>)}</div><div className="demo-chart-foot"><span>MON</span><span>WED</span><span>FRI</span><span>SUN</span></div></div></div>;
    return <div className={frameClass} style={style}><div className="demo-timeline"><span/><div><b>Project created</b><small>Today · 9:42 AM</small></div><span/><div><b>Design approved</b><small>Yesterday · 4:18 PM</small></div><span/><div><b>First commit</b><small>Dec 04 · 11:02 AM</small></div></div></div>;
  }

  if (item.category === 'Identity & Media') {
    if (item.id === 'avatar' || item.id === 'avatar-group') return <div className={frameClass} style={style}><div className="demo-avatar-group"><span>AM</span><span>JL</span><span>SK</span><b>+8</b></div></div>;
    if (item.id === 'badge' || item.id === 'status-dot' || item.id === 'chip') return <div className={frameClass} style={style}><div className="demo-badges"><span className="demo-badge">New</span><span className="demo-badge green">Published</span><button className="demo-chip" onClick={()=>setActive(!active)}>{active?'React ×':'React +'}</button></div></div>;
    if (item.id === 'image-compare') return <div className={frameClass} style={style}><div className="demo-compare"><span>BEFORE</span><b>AFTER</b><i/></div></div>;
    if (item.id === 'video-player-shell' || item.id === 'audio-player') return <div className={frameClass} style={style}><div className="demo-media"><button onClick={()=>setPlaying(!playing)}>{playing?'Ⅱ':<Play size={16}/>}</button><div><b>{item.id==='audio-player'?'The shape of sound':'Designing in motion'}</b><small>{playing?'Playing now':'04:32 · Preview'}</small></div><span>•••</span></div></div>;
    return <div className={frameClass} style={style}><div className="demo-gallery"><div/><div/><div/></div></div>;
  }

  return <div className={frameClass} style={style}>{card(<><b>{item.name}</b><small>{item.description}</small>{action('Try interaction')}</>)}</div>;
}

export default function CatalogPage() {
  const searchRef = useRef(null);
  const [framework, setFramework] = useState('react');
  const [dark, setDark] = useState(() => typeof window !== 'undefined' && readThemePreference());
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(catalog[0]);
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(true);
  const [accent, setAccent] = useState(accents[0].value);
  const [density, setDensity] = useState('comfortable');
  const [viewport, setViewport] = useState('desktop');
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; writeThemePreference(dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => { const onShortcut = event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); searchRef.current?.focus(); } if (event.key === 'Escape' && document.activeElement === searchRef.current) setQuery(''); }; window.addEventListener('keydown', onShortcut); return () => window.removeEventListener('keydown', onShortcut); }, []);
  const filtered = useMemo(() => catalog.filter(item => (category === 'All' || item.category === category) && [item.name, item.description, item.category].some(v => v.toLowerCase().includes(query.toLowerCase()))), [category, query]);
  useEffect(() => { if (filtered.length && !filtered.some(item => item.id === selected.id)) { setSelected(filtered[0]); setShowCode(true); } }, [filtered, selected.id]);
  const source = componentSource(selected, framework);
  async function copySource() { try { await navigator.clipboard.writeText(source); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); } }
  return <div className="registry-page">
    <header className="registry-topbar">
      <a className="registry-brand" href="./"><img className="registry-brandmark" src="./assets/brand-mark.svg" alt="" />uifetti<span>.</span></a>
      <nav><a href="./">Overview</a><a className="current" href="components.html">Components <i>100</i></a><a href="docs.html">Documentation</a><a href="pricing.html">Pricing</a></nav>
      <div className="registry-top-actions"><button className="registry-theme-toggle" onClick={() => setDark(v => !v)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={15}/> : <Moon size={15}/>}</button><a className="registry-top-cta" href="pricing.html">Explore plans <ArrowUpRight size={14}/></a></div>
    </header>
    <main>
      <section className="registry-hero">
        <div className="registry-orbit orbit-one"/><div className="registry-orbit orbit-two"/>
        <div className="registry-hero-inner">
          <div className="registry-overline"><span/> THE UIFETTI COMPONENT ATELIER <span>VOL. 01 — 2026</span></div>
          <h1>Less browsing.<br/><em>More building.</em></h1>
          <p>One hundred patterns, a real playground, and source you can take with you. Tune the canvas, try the states, switch frameworks, and copy a starting point that feels like yours.</p>
          <div className="registry-hero-stats"><div><b>100</b><span>COMPONENT PATTERNS</span></div><i/><div><b>02</b><span>FRAMEWORKS</span></div><i/><div><b>LIVE</b><span>PREVIEW STUDIO</span></div></div>
        </div>
        <div className="registry-hero-art"><div className="art-orbit"><div className="art-core"><Sparkles size={34}/></div><span className="art-node node-a"/><span className="art-node node-b"/><span className="art-node node-c"/></div><div className="art-caption">FORM / FUNCTION / FEELING</div></div>
      </section>
      <section className="registry-library" id="library">
        <div className="registry-library-head"><div><div className="registry-kicker">THE COLLECTION <span>01 — 100</span></div><h2>Make it yours,<br/><em>down to the detail.</em></h2></div><p>Pick a pattern and experiment with its live states. Adjust the canvas, preview responsive layouts, and take the React or Vue starter source into your project.</p></div>
        <div className="registry-controls">
          <div className="registry-search"><Search size={17}/><input ref={searchRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search 100 components…" aria-label="Search components"/><kbd>⌘ K</kbd></div>
          <div className="framework-switch" aria-label="Choose framework"><button className={framework === 'react' ? 'selected' : ''} onClick={() => setFramework('react')}>React</button><button className={framework === 'vue' ? 'selected' : ''} onClick={() => setFramework('vue')}>Vue</button></div>
        </div>
        <div className="registry-categories">{categories.map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c}<small>{c === 'All' ? catalog.length : catalog.filter(x => x.category === c).length}</small></button>)}</div>
        <div className="registry-workspace">
          <aside className="registry-list">
            <div className="registry-list-label">COMPONENTS <span>{filtered.length} RESULTS</span></div>
            {filtered.map(item => <button key={item.id} className={selected.id === item.id ? 'active' : ''} onClick={() => { setSelected(item); setShowCode(true); }}><span className="registry-list-number">{String(item.index).padStart(2, '0')}</span><span>{item.name}<small>{item.category}</small></span><ArrowUpRight size={13}/></button>)}
            {filtered.length === 0 && <p className="registry-no-results">No components match that search.</p>}
          </aside>
          <section className="registry-detail">
            <div className="registry-detail-head"><div><span className="registry-kicker">{selected.category.toUpperCase()} / {String(selected.index).padStart(3, '0')}</span><h3>{selected.name}</h3><p>{selected.description}</p></div><span className="registry-framework-label">{framework === 'react' ? 'REACT 18+' : 'VUE 3+'}</span></div>
            <div className="studio-toolbar">
              <div className="studio-toolbar-label"><span className="studio-live-dot"/> LIVE CANVAS <small>Changes update instantly</small></div>
              <div className="studio-viewports"><button className={viewport === 'desktop' ? 'selected' : ''} onClick={() => setViewport('desktop')} aria-label="Desktop preview"><Monitor size={14}/></button><button className={viewport === 'tablet' ? 'selected' : ''} onClick={() => setViewport('tablet')} aria-label="Tablet preview"><Tablet size={14}/></button><button className={viewport === 'mobile' ? 'selected' : ''} onClick={() => setViewport('mobile')} aria-label="Mobile preview"><Smartphone size={14}/></button></div>
            </div>
            <div className="registry-preview-stage"><div className="registry-preview-top"><span>PREVIEW / {viewport.toUpperCase()}</span><span><i/> INTERACTIVE DEMO</span></div><div className="registry-preview-content"><Demo key={selected.id + accent + density + viewport} item={selected} accent={accent} density={density} viewport={viewport}/></div><div className="registry-preview-foot"><span>TRY THE CONTROLS · EXPLORE THE STATES</span><span>U / {String(selected.index).padStart(3, '0')}</span></div></div>
            <div className="studio-inspector">
              <div className="inspector-group"><span><SlidersHorizontal size={13}/> APPEARANCE</span><div className="inspector-colors">{accents.map(a => <button key={a.value} title={a.name} aria-label={a.name+' accent'} className={accent === a.value ? 'selected' : ''} style={{'--swatch':a.value}} onClick={() => setAccent(a.value)}/>)}</div></div>
              <div className="inspector-group"><span>DENSITY</span><div className="inspector-segment"><button className={density === 'compact' ? 'selected' : ''} onClick={() => setDensity('compact')}>Compact</button><button className={density === 'comfortable' ? 'selected' : ''} onClick={() => setDensity('comfortable')}>Comfortable</button></div></div>
              <button className="inspector-reset" onClick={() => { setAccent(accents[0].value); setDensity('comfortable'); setViewport('desktop'); }}><RefreshCw size={12}/> Reset canvas</button>
            </div>
            <div className="registry-code-head"><div><span className="registry-kicker">IMPLEMENTATION / {framework.toUpperCase()}</span><h4>Take the source.</h4></div><div className="registry-code-actions"><button onClick={() => setShowCode(v => !v)}><Code2 size={14}/>{showCode ? 'Hide code' : 'View source'}</button><button className="copy-source" onClick={copySource}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Copied' : 'Copy code'}</button></div></div>
            {showCode && <div className="registry-code-panel"><div className="registry-code-toolbar"><span>{framework === 'react' ? 'component.jsx' : 'Component.vue'}</span><button onClick={copySource}><Copy size={13}/> COPY SOURCE</button></div><pre><code>{source}</code></pre></div>}
            <div className="registry-detail-bottom"><span><Layers3 size={14}/> {framework === 'react' ? 'React component' : 'Vue single-file component'} · adaptable starter source</span><span>U / {String(selected.index).padStart(3, '0')}</span></div>
          </section>
        </div>
        <div className="registry-footnote"><Sparkles size={16}/><p><b>Built to be adapted.</b> The playground is interactive and the snippets are starter implementations. Review accessibility, keyboard behavior, validation and dependencies for your app before shipping.</p></div>
      </section>
    </main>
    <footer className="registry-footer"><a className="registry-brand" href="./"><img className="registry-brandmark" src="./assets/brand-mark.svg" alt=""/>uifetti<span>.</span></a><p>Interfaces with a little more feeling.</p><nav className="registry-legal-links"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="refunds.html">Refunds</a><a href="license.html">License</a></nav><span>© {new Date().getFullYear()} UIFETTI</span></footer>
  </div>;
}
