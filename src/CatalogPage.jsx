import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Layers3, Moon, Search, Sparkles, Sun } from 'lucide-react';
import { catalog, categories, componentSource } from './catalog.js';

function Demo({ item }) {
  const [active, setActive] = useState(false);
  const [value, setValue] = useState('');
  const [progress,setProgress] = useState(68);
  if (item.kind === 'input') return <label className="registry-demo-field"><span>{item.name}</span><input value={value} onChange={e=>setValue(e.target.value)} placeholder="Type something…" /><small>{value.length} characters</small></label>;
  if (item.kind === 'action') return <button className="registry-demo-action" onClick={()=>setActive(v=>!v)}>{active ? 'Nice. That worked.' : item.name}<ArrowUpRight size={14}/></button>;
  if (item.kind === 'disclosure' || item.kind === 'tabs') return <div className="registry-demo-panel"><button onClick={()=>setActive(v=>!v)}>{item.name}<span>{active?'−':'+'}</span></button>{active&&<p>A little interaction makes a big difference.</p>}</div>;
  if (item.kind === 'progress') return <div className="registry-demo-progress"><div><span>{item.name}</span><b>{progress}%</b></div><input aria-label={item.name+' value'} type="range" min="0" max="100" value={progress} onChange={e=>setProgress(Number(e.target.value))}/><div className="registry-progress-track"><i style={{width:progress+'%'}}/></div></div>;
  return <div className="registry-demo-card"><span>UIFETTI / {String(item.index).padStart(3,'0')}</span><strong>{item.name}</strong><p>{item.description}</p><button onClick={()=>setActive(v=>!v)}>{active?'Selected':'Try interaction'}</button></div>;
}

export default function CatalogPage() {
  const [framework,setFramework] = useState('react');
  const [dark,setDark] = useState(()=>typeof window!=='undefined' && window.localStorage.getItem('uifetti-theme')==='dark');
  const [category,setCategory] = useState('All');
  const [query,setQuery] = useState('');
  const [selected,setSelected] = useState(catalog[0]);
  const [copied,setCopied] = useState(false);
  const [showCode,setShowCode] = useState(false);
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';window.localStorage.setItem('uifetti-theme',dark?'dark':'light');},[dark]);
  const filtered = useMemo(()=>catalog.filter(item=>(category==='All'||item.category===category)&&[item.name,item.description,item.category].some(v=>v.toLowerCase().includes(query.toLowerCase()))),[category,query]);
  useEffect(()=>{if(filtered.length && !filtered.some(item=>item.id===selected.id)){setSelected(filtered[0]);setShowCode(false);}},[filtered,selected.id]);
  const source = componentSource(selected,framework);
  async function copySource(){try{await navigator.clipboard.writeText(source);setCopied(true);setTimeout(()=>setCopied(false),1600)}catch{setCopied(false)}}
  return <div className="registry-page">
    <header className="registry-topbar">
      <a className="registry-brand" href="./"><img className="registry-brandmark" src="./assets/brand-mark.svg" alt="" />uifetti<span>.</span></a>
      <nav><a href="./">Overview</a><a className="current" href="components.html">Components <i>100</i></a><a href="docs.html">Documentation</a><a href="pricing.html">Pricing</a></nav>
      <div className="registry-top-actions"><button className="registry-theme-toggle" onClick={()=>setDark(v=>!v)} aria-label={dark?"Switch to light theme":"Switch to dark theme"}>{dark?<Sun size={15}/>:<Moon size={15}/>}</button><a className="registry-top-cta" href="https://github.com/sxr1hxk/uifetti" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></div>
    </header>
    <main>
      <section className="registry-hero">
        <div className="registry-orbit orbit-one"/><div className="registry-orbit orbit-two"/>
        <div className="registry-hero-inner">
          <div className="registry-overline"><span/> THE UIFETTI COMPONENT ATELIER <span>VOL. 01 — 2026</span></div>
          <h1>Good interfaces<br/><em>start here.</em></h1>
          <p>A growing collection of expressive, ready-to-adapt interface pieces. Built for React and Vue, with motion, detail and practical code you can make your own.</p>
          <div className="registry-hero-stats"><div><b>100</b><span>COMPONENT PATTERNS</span></div><i/><div><b>02</b><span>FRAMEWORKS</span></div><i/><div><b>∞</b><span>WAYS TO MAKE IT YOURS</span></div></div>
        </div>
        <div className="registry-hero-art"><div className="art-orbit"><div className="art-core"><Sparkles size={34}/></div><span className="art-node node-a"/><span className="art-node node-b"/><span className="art-node node-c"/></div><div className="art-caption">FORM / FUNCTION / FEELING</div></div>
      </section>
      <section className="registry-library" id="library">
        <div className="registry-library-head"><div><div className="registry-kicker">THE COLLECTION <span>01 — 100</span></div><h2>Find your next<br/><em>building block.</em></h2></div><p>Every pattern comes with a live preview and framework-specific starter source. Choose a piece, inspect the code, then adapt it to your product.</p></div>
        <div className="registry-controls">
          <div className="registry-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search 100 components…" aria-label="Search components"/><kbd>⌘ K</kbd></div>
          <div className="framework-switch" aria-label="Choose framework"><button className={framework==='react'?'selected':''} onClick={()=>setFramework('react')}>React</button><button className={framework==='vue'?'selected':''} onClick={()=>setFramework('vue')}>Vue</button></div>
        </div>
        <div className="registry-categories">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}<small>{c==='All'?catalog.length:catalog.filter(x=>x.category===c).length}</small></button>)}</div>
        <div className="registry-workspace">
          <aside className="registry-list">
            <div className="registry-list-label">COMPONENTS <span>{filtered.length} RESULTS</span></div>
            {filtered.map(item=><button key={item.id} className={selected.id===item.id?'active':''} onClick={()=>{setSelected(item);setShowCode(false)}}><span className="registry-list-number">{String(item.index).padStart(2,'0')}</span><span>{item.name}<small>{item.category}</small></span><ArrowUpRight size={13}/></button>)}
            {filtered.length===0&&<p className="registry-no-results">No components match that search.</p>}
          </aside>
          <section className="registry-detail">
            <div className="registry-detail-head"><div><span className="registry-kicker">{selected.category.toUpperCase()} / {String(selected.index).padStart(3,'0')}</span><h3>{selected.name}</h3><p>{selected.description}</p></div><span className="registry-framework-label">{framework==='react'?'REACT 18+':'VUE 3+'}</span></div>
            <div className="registry-preview-stage"><div className="registry-preview-top"><span>LIVE PREVIEW</span><span><i/> INTERACTIVE DEMO</span></div><div className="registry-preview-content"><Demo key={selected.id} item={selected}/></div><div className="registry-preview-foot"><span>RESPONSIVE BY DEFAULT</span><span>TRY IT ↗</span></div></div>
            <div className="registry-code-head"><div><span className="registry-kicker">IMPLEMENTATION</span><h4>Make it yours.</h4></div><div className="registry-code-actions"><button onClick={()=>setShowCode(v=>!v)}><Code2 size={14}/>{showCode?'Hide code':'View source'}</button><button className="copy-source" onClick={copySource}>{copied?<Check size={14}/>:<Copy size={14}/>} {copied?'Copied':'Copy code'}</button></div></div>
            {showCode&&<div className="registry-code-panel"><div className="registry-code-toolbar"><span>{framework==='react'?'component.jsx':'Component.vue'}</span><button onClick={copySource}><Copy size={13}/> COPY</button></div><pre><code>{source}</code></pre></div>}
            <div className="registry-detail-bottom"><span><Layers3 size={14}/> {framework==='react'?'React component':'Vue single-file component'} · starter source</span><span>U / {String(selected.index).padStart(3,'0')}</span></div>
          </section>
        </div>
        <div className="registry-footnote"><Sparkles size={16}/><p><b>Built to be adapted.</b> These are starter implementations and visual patterns, not a claim of universal production readiness. Review accessibility, focus handling and dependencies for your application before shipping.</p></div>
      </section>
    </main>
    <footer className="registry-footer"><a className="registry-brand" href="./"><img className="registry-brandmark" src="./assets/brand-mark.svg" alt="" />uifetti<span>.</span></a><p>Interfaces with a little more feeling.</p><span>© {new Date().getFullYear()} UIFETTI · OPEN SOURCE CORE</span></footer>
  </div>;
}
