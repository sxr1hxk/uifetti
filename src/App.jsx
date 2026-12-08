import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import CatalogPage from './CatalogPage.jsx';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Copy, Heart, Layers3, Menu, MousePointer2, Package, Search, Sparkles as SparkleIcon, Sun, Moon, X, Zap } from 'lucide-react';

const sponsorUrl = 'https://github.com/sponsors/sxr1hxk';
const readThemePreference = () => { try { return window.localStorage.getItem('uifetti-theme') === 'dark'; } catch { return false; } };
const writeThemePreference = value => { try { window.localStorage.setItem('uifetti-theme', value); } catch { /* Theme still works for this session. */ } };
const categories = ['All', 'Buttons', 'Forms', 'Feedback', 'Navigation', 'Surfaces'];
const library = [
  {name:'Magnetic button',cat:'Buttons',tag:'Interaction',desc:'A responsive action with a little pull.',code:'<button class="uf-button">Get started <span>↗</span></button>'},
  {name:'Action group',cat:'Buttons',tag:'Interaction',desc:'A compact set of related actions.',code:'<div class="uf-actions"><button>Save</button><button>Share</button></div>'},
  {name:'Icon button',cat:'Buttons',tag:'Interaction',desc:'A clear icon action with a generous hit area.',code:'<button class="uf-icon-button" aria-label="Open settings">⚙</button>'},
  {name:'Split button',cat:'Buttons',tag:'Interaction',desc:'A primary action with a secondary menu affordance.',code:'<div class="uf-split"><button>Publish</button><button aria-label="More options">⌄</button></div>'},
  {name:'Smart input',cat:'Forms',tag:'Form',desc:'A crisp field with a useful helper state.',code:'<label class="uf-field">Email<input type="email" /></label>'},
  {name:'Toggle switch',cat:'Forms',tag:'Form',desc:'A tactile switch with an accessible label.',code:'<button role="switch" aria-checked="true">Enable motion</button>'},
  {name:'Checkbox list',cat:'Forms',tag:'Form',desc:'A tidy group for multi-select preferences.',code:'<fieldset class="uf-checkboxes"><label><input type="checkbox" /> Updates</label></fieldset>'},
  {name:'Select menu',cat:'Forms',tag:'Form',desc:'A compact native select with clear focus styling.',code:'<select class="uf-select"><option>Choose a plan</option></select>'},
  {name:'Toast stack',cat:'Feedback',tag:'Feedback',desc:'Small, clear messages that get out of the way.',code:'<div role="status" class="uf-toast">Changes saved ✓</div>'},
  {name:'Progress rail',cat:'Feedback',tag:'Feedback',desc:'A subtle indicator for longer tasks.',code:'<progress value="72" max="100"></progress>'},
  {name:'Skeleton loader',cat:'Feedback',tag:'Feedback',desc:'A quiet placeholder while content is on its way.',code:'<div class="uf-skeleton" aria-busy="true"></div>'},
  {name:'Inline alert',cat:'Feedback',tag:'Feedback',desc:'A contextual note with an unmistakable status.',code:'<div role="alert" class="uf-alert">Your changes need review.</div>'},
  {name:'Command search',cat:'Navigation',tag:'Navigation',desc:'A keyboard-friendly command palette.',code:'<button class="uf-command">⌘ K · Search anything</button>'},
  {name:'Segmented tabs',cat:'Navigation',tag:'Navigation',desc:'Compact navigation with an animated indicator.',code:'<div class="uf-segmented">Overview · Activity · Settings</div>'},
  {name:'Breadcrumb trail',cat:'Navigation',tag:'Navigation',desc:'A calm way to show where you are.',code:'<nav aria-label="Breadcrumb">Home / Library / Buttons</nav>'},
  {name:'Pagination',cat:'Navigation',tag:'Navigation',desc:'A clear way to move through larger collections.',code:'<nav aria-label="Pagination" class="uf-pagination">1 2 3 →</nav>'},
  {name:'Glass card',cat:'Surfaces',tag:'Surface',desc:'Layered depth with a quiet glass finish.',code:'<article class="uf-glass-card">A little clarity goes a long way.</article>'},
  {name:'Pricing tile',cat:'Surfaces',tag:'Commerce',desc:'A clear plan card with a strong hierarchy.',code:'<article class="uf-plan">Studio · $24 / month</article>'},
  {name:'Profile cluster',cat:'Surfaces',tag:'Surface',desc:'A social proof pattern with overlapping avatars.',code:'<div class="uf-avatars">••• +8</div>'},
  {name:'Stat card',cat:'Surfaces',tag:'Surface',desc:'A focused number with a useful supporting label.',code:'<article class="uf-stat"><strong>84%</strong><span>Completion</span></article>'},
  {name:'Tooltip',cat:'Feedback',tag:'Feedback',desc:'A small contextual hint for secondary details.',code:'<button class="uf-tooltip" aria-describedby="tip">Info<span id="tip">More details</span></button>'},
  {name:'Accordion',cat:'Navigation',tag:'Navigation',desc:'Progressive disclosure that keeps long pages calm.',code:'<details class="uf-accordion"><summary>Read more</summary><p>Details here.</p></details>'},
  {name:'Modal dialog',cat:'Surfaces',tag:'Surface',desc:'A focused overlay for important decisions.',code:'<dialog class="uf-dialog" open>Confirm your choice</dialog>'},
  {name:'Empty state',cat:'Surfaces',tag:'Surface',desc:'A helpful next step when there is nothing to show.',code:'<section class="uf-empty">Nothing here yet · Create new</section>'}
];

function Orb() {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.16;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.24) * 0.12;
  });
  return <Float speed={1.25} rotationIntensity={0.22} floatIntensity={0.42}>
    <mesh ref={mesh} scale={1.62}>
      <icosahedronGeometry args={[1, 32]} />
      <MeshDistortMaterial color="#cba6f7" roughness={0.16} metalness={0.82} distort={0.34} speed={1.45} radius={1} />
    </mesh>
    <mesh scale={2.04}>
      <icosahedronGeometry args={[1, 2]} />
      <meshBasicMaterial color="#0033ff" wireframe transparent opacity={0.16} />
    </mesh>
  </Float>;
}

class SceneBoundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.warn('Uifetti 3D preview unavailable; using the CSS fallback.', error); }
  render() {
    if (this.state.failed) return <div className="scene-fallback" aria-hidden="true"><div className="scene-fallback-orb"/></div>;
    return this.props.children;
  }
}

function Scene() {
  const [webglAvailable, setWebglAvailable] = useState(false);
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setWebglAvailable(Boolean(context));
    } catch { setWebglAvailable(false); }
  }, []);
  return <div className="scene" aria-label="Animated abstract 3D Uifetti sculpture">
    {webglAvailable ? <SceneBoundary><Canvas camera={{position:[0,0,6.2], fov:42}} dpr={[1,1.5]}>
      <ambientLight intensity={0.7} />
      <pointLight position={[4,4,5]} intensity={26} color="#ffffff" />
      <pointLight position={[-4,-2,1]} intensity={13} color="#cba6f7" />
      <Suspense fallback={null}><Orb /><Sparkles count={95} scale={7} size={1.5} speed={0.24} opacity={0.55} /></Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.38} minPolarAngle={1.1} maxPolarAngle={2.05} />
    </Canvas></SceneBoundary> : <div className="scene-fallback" aria-hidden="true"><div className="scene-fallback-orb"/></div>}
    <span className="scene-caption scene-caption-top">FIG. 001 — FORM IN MOTION</span>
    <span className="scene-caption scene-caption-bottom">DRAG TO EXPLORE <MousePointer2 size={12}/></span>
  </div>;
}

function Header({page='home'}) {
  const [open,setOpen] = useState(false);
  const [dark,setDark] = useState(()=>typeof window!=='undefined' && readThemePreference());
  useEffect(()=>{
    document.documentElement.dataset.theme=dark?'dark':'light';
    writeThemePreference(dark?'dark':'light');
  },[dark]);
  return <header className="topbar">
    <a className="brand" href="./"><img className="brand-mark-image" src="./assets/brand-mark.svg" alt="" /><span>uifetti<span className="brand-dot">.</span></span></a>
    <nav className={open?'nav-links nav-open':'nav-links'}>
      <a className={page==='home'?'active':''} href="./">Overview</a>
      <a className={page==='components'?'active':''} href="components.html">Components <span className="nav-count">100</span></a>
      <a href="docs.html">Documentation</a><a href="pricing.html">Pricing</a>
    </nav>
    <div className="top-actions">
      <button className="theme-toggle" onClick={()=>setDark(value=>!value)} aria-label={dark?"Switch to light theme":"Switch to dark theme"} title={dark?"Switch to light theme":"Switch to dark theme"}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
      <a className="sponsor-button" href="pricing.html">Explore plans <ArrowUpRight size={14}/></a>
      <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    </div>
  </header>;
}

function Reveal({children,delay=0,className=''}) {
  return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.16}} transition={{duration:0.65,delay,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}


function InterfaceStage() {
  const [active,setActive] = useState('Overview');
  const [motionOn,setMotionOn] = useState(true);
  return <div className="interface-stage">
    <div className="stage-scene"><Scene/></div>
    <div className="stage-halo"/>
    <motion.div className="stage-window" initial={{opacity:0,y:28,rotateX:8,rotateY:-8}} animate={{opacity:1,y:0,rotateX:0,rotateY:0}} transition={{duration:1,ease:[.2,.8,.2,1],delay:.25}} whileHover={{rotateX:-2,rotateY:2,y:-5}}>
      <div className="stage-chrome"><div className="stage-lights"><i/><i/><i/></div><span>uifetti / studio workspace</span><span className="stage-secure">PRIVATE PREVIEW</span></div>
      <div className="stage-layout">
        <aside className="stage-sidebar"><div className="stage-mini-brand">u<span>.</span></div><div className="stage-side-item selected"><Layers3 size={13}/> Workspace</div><div className="stage-side-item"><SparkleIcon size={13}/> Discover</div><div className="stage-side-item"><Zap size={13}/> Activity</div><div className="stage-side-bottom"><span className="stage-avatar">A</span><span>Alex Morgan<small>Studio plan</small></span></div></aside>
        <section className="stage-content">
          <div className="stage-welcome"><div><small>MONDAY, DECEMBER 08</small><h3>{active==='Overview'?'Good morning, Alex.':active==='Activity'?'Your work is moving.':'Make it feel right.'}</h3><p>A little progress, beautifully organised.</p></div><span className="stage-avatar large">A</span></div>
          <div className="stage-metrics"><article><small>ACTIVE PROJECTS</small><b>12</b><span>↗ 18.4%</span></article><article><small>COMPLETION</small><b>84%</b><span>↗ 6.2%</span></article><article><small>THIS WEEK</small><b>28.5h</b><span>↗ 3.8%</span></article></div>
          <div className="stage-lower"><div className="stage-chart"><div className="stage-chart-head"><b>Project activity</b><span>LAST 7 DAYS⌄</span></div><div className="stage-bars">{[36,55,43,76,58,92,68].map((height,i)=><i key={i} style={{height:height+'%'}} className={i===5?'hot':''}/>)}</div><div className="stage-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div><div className="stage-focus"><div><b>Focus mode</b><button className={motionOn?'on':''} onClick={()=>setMotionOn(v=>!v)} aria-label="Toggle focus mode"><i/></button></div><div className="stage-ring"><span>{motionOn?'72':'48'}<small>%</small></span></div><small>{motionOn?'You are in a good flow.':'Take a moment to reset.'}</small></div></div>
          <div className="stage-tabs">{['Overview','Activity','Settings'].map(tab=><button key={tab} className={active===tab?'active':''} onClick={()=>setActive(tab)}>{tab}</button>)}</div>
        </section>
      </div>
    </motion.div>
    <div className="stage-float-card"><span className="stage-float-icon"><SparkleIcon size={15}/></span><span><b>Thoughtful by default</b><small>THE LITTLE THINGS MATTER</small></span><i/></div>
    <div className="stage-orbit orbit-a"/><div className="stage-orbit orbit-b"/>
  </div>;
}

const ecosystem = [
  { name: 'shadcn/ui', type: 'Composable React components', detail: 'Copy the source into your app and make the design system yours.', url: 'https://ui.shadcn.com/', license: 'MIT' },
  { name: 'Radix UI', type: 'Accessible primitives', detail: 'Solid keyboard, focus and accessibility foundations for complex controls.', url: 'https://www.radix-ui.com/primitives', license: 'MIT' },
  { name: 'Magic UI', type: 'Motion + landing-page effects', detail: 'Expressive open-source effects for heroes, transitions and visual moments.', url: 'https://magicui.design/', license: 'MIT' },
  { name: 'Motion Primitives', type: 'Interface motion', detail: 'Small, reusable motion patterns for product interfaces.', url: 'https://motion-primitives.com/', license: 'MIT' },
];

function EcosystemSection() {
  return <section className="ecosystem-section">
    <div className="shell">
      <div className="ecosystem-heading">
        <div><span className="section-kicker">THE OPEN-SOURCE TOOLKIT</span><h2>Better building blocks.<br/><em>One clear point of view.</em></h2></div>
        <p>We study the best work across the frontend ecosystem, then curate and adapt patterns into a consistent Uifetti experience. Every reused source gets a licence check and attribution.</p>
      </div>
      <div className="ecosystem-grid">
        {ecosystem.map((item, index) => <a className="ecosystem-card" href={item.url} target="_blank" rel="noreferrer" key={item.name}>
          <div className="ecosystem-card-top"><span>0{index + 1} / SOURCE</span><span className="ecosystem-license">{item.license}</span></div>
          <h3>{item.name}<ArrowUpRight size={17}/></h3><b>{item.type}</b><p>{item.detail}</p>
        </a>)}
      </div>
      <p className="ecosystem-note">These are upstream resources, not claims that every upstream component is bundled in Uifetti. Component-level reuse is reviewed before inclusion.</p>
    </div>
  </section>;
}

function Home() {
  const [active,setActive] = useState('All');
  const [toast,setToast] = useState(false);
  
  const [copied,setCopied] = useState(false);
  const shown = library.filter(item=>active==='All'||item.cat===active);
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress,{stiffness:120,damping:28,restDelta:0.001});
  const copy = async () => {try {await navigator.clipboard.writeText('Explore the Uifetti component atelier at https://sxr1hxk.github.io/uifetti/components.html');setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{setCopied(false)}};
  return <><motion.div className="scroll-progress" style={{scaleX}}/><Header/>
    <main>
      <section className="hero shell">
        <div className="hero-copy">
          <motion.h1 initial={{opacity:0,y:26}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.18}}>Interfaces,<br/><em>considered.</em></motion.h1>
          <motion.p className="hero-lede" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.36}}>A sharper starting point for the things you build. Expressive React and Vue components, thoughtful motion, and details that make the difference.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.48}}>
            <a className="button button-primary" href="components.html">Explore the library <ArrowUpRight size={16}/></a>
            <a className="quiet-link" href="docs.html">Read the docs <ArrowRight size={15}/></a>
          </motion.div>
          <motion.div className="hero-meta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}><span><i className="live-dot"/> BUILT FOR THE DETAILS</span><span>REACT + VUE + THREE.JS</span><span>OPEN SOURCE CORE</span></motion.div>
        </div>
        <Reveal className="hero-visual"><InterfaceStage/></Reveal>
        <div className="hero-vertical">A TOOLKIT FOR THE CURIOUS <span>✳</span></div>
      </section>

      <section className="ticker" aria-label="Uifetti principles"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><React.Fragment key={i}>{['LESS NOISE','BETTER DEFAULTS','GOOD MOTION','CLEAR STATES','MORE CHARACTER','BUILT TO SHIP'].map((x,j)=><span key={x+i}>{x}<i>✳</i></span>)}</React.Fragment>)}</div></section>
      <EcosystemSection/>

      <section className="manifesto-line"><p>Design better. Build boldly. <em>Make it yours.</em></p></section>

      <section className="intro-section shell">
        <Reveal><h2>Not just components.<br/><em>A point of view.</em></h2></Reveal>
        <Reveal delay={.12} className="intro-aside"><p>Uifetti brings design taste and frontend craft into the same room. Start with a strong foundation, then make it unmistakably yours.</p><a className="line-link" href="docs.html">Get to know the system <ArrowUpRight size={15}/></a></Reveal>
      </section>

      <section className="collection-section" id="collection"><div className="shell">
        <Reveal className="collection-heading"><div><h2>Good things,<br/><em>well built.</em></h2></div><p>Useful patterns. Expressive details.<br/>Nothing here is just taking up space.</p></Reveal>
        <div className="filter-row" role="tablist" aria-label="Filter components">{categories.map(cat=><button key={cat} className={active===cat?'filter active-filter':'filter'} onClick={()=>setActive(cat)} role="tab" aria-selected={active===cat}>{cat}<span>{cat==='All'?library.length.toString().padStart(2,'0'):library.filter(x=>x.cat===cat).length.toString().padStart(2,'0')}</span></button>)}</div>
        <motion.div layout className="component-grid">{shown.map((item,i)=><motion.article layout key={item.name} className="component-card" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.35,delay:i*.035}}><div className="component-preview"><span className="preview-index">UF / {String(library.indexOf(item)+1).padStart(2,'0')}</span>{item.cat==='Buttons'?<button className="preview-cta" onClick={()=>setToast(true)}>Try interaction <ArrowUpRight size={13}/></button>:item.cat==='Forms'?<label className="preview-toggle"><input type="checkbox" defaultChecked/><span className="toggle-track"/><b>Enabled</b></label>:item.cat==='Feedback'?<div className="preview-toast"><Check size={14}/> All changes saved</div>:item.cat==='Navigation'?<div className="preview-tabs"><span>Overview</span><b>Activity</b><span>Settings</span></div>:<div className="preview-glass"><SparkleIcon size={22}/><b>Made with intent.</b><small>JUST THE RIGHT AMOUNT</small></div>}</div><div className="component-info"><div><span className="component-tag">{item.tag}</span><h3>{item.name}</h3><p>{item.desc}</p></div><button className="copy-button" title="Copy markup" onClick={async()=>{try{await navigator.clipboard.writeText(item.code);setToast(true)}catch{}}}><Copy size={14}/></button></div></motion.article>)}</motion.div>
        <div className="collection-bottom"><span>24 CURATED PREVIEWS · 100 IN THE ATELIER</span><a className="line-link" href="components.html">Browse all components <ArrowUpRight size={15}/></a></div>
      </div></section>

      <section className="install-section shell"><Reveal className="install-copy"><h2>From first idea<br/>to <em>first commit.</em></h2><p>Find a pattern, test its states, then copy the React or Vue starter into your own design system.</p><a href="docs.html" className="line-link">Read the implementation guide <ArrowUpRight size={15}/></a></Reveal><Reveal delay={.12} className="terminal atelier-cta"><div className="terminal-top"><span><i/> <i/> <i/></span><small>THE COMPONENT WORKFLOW</small><span>01 / 03</span></div><div className="atelier-steps"><div><b>01</b><span><strong>Explore</strong><small>Search 100 UI patterns</small></span></div><div><b>02</b><span><strong>Experiment</strong><small>Adjust states and preview sizes</small></span></div><div><b>03</b><span><strong>Take the source</strong><small>Copy React or Vue starter code</small></span></div></div><a className="atelier-cta-link" href="components.html">Open the interactive studio <ArrowUpRight size={15}/></a></Reveal></section>

      <section className="sponsor-band"><div className="shell sponsor-inner"><div><h2>Good tools grow<br/>with <em>good people.</em></h2><p>If Uifetti makes your work a little better, help keep it growing.</p></div><a className="sponsor-large" href={sponsorUrl} target="_blank" rel="noreferrer"><Heart size={17} fill="currentColor"/> Support the project <ArrowUpRight size={18}/></a><span className="sponsor-star">✳</span></div></section>
    </main>
    <Footer/>
    <AnimatePresence>{toast&&<motion.div className="toast-pop" initial={{opacity:0,y:18,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:10}}><Check size={15}/> Nice. Interaction received.<button onClick={()=>setToast(false)} aria-label="Dismiss notification"><X size={14}/></button></motion.div>}</AnimatePresence>
  </>;
}

function ComponentsPage() {
  const [query,setQuery]=useState('');
  const [active,setActive]=useState('All');
  const needle=query.trim().toLowerCase();
  const filtered=library.filter(x=>(active==='All'||x.cat===active)&&[x.name,x.cat,x.tag,x.desc].some(value=>value.toLowerCase().includes(needle)));
  return <><Header page="components"/><main className="subpage shell"><h1>Components,<br/><em>with character.</em></h1><p className="subpage-lede">Explore 100 expressive patterns for React and Vue. Preview each idea, switch frameworks, and copy a starter implementation to make it yours.</p><div className="library-toolbar"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a component..." aria-label="Search components"/></div><div className="library-filters">{categories.map(c=><button key={c} onClick={()=>setActive(c)} className={active===c?'active-filter':''}>{c}</button>)}</div></div><div className="component-grid">{filtered.map((item,i)=><Reveal key={item.name} delay={i*.025}><article className="component-card"><div className="component-preview"><span className="preview-index">UF / {String(i+1).padStart(2,'0')}</span><div className="preview-glass"><Layers3 size={22}/><b>{item.name}</b><small>{item.cat.toUpperCase()}</small></div></div><div className="component-info"><div><span className="component-tag">{item.tag}</span><h3>{item.name}</h3><p>{item.desc}</p><code>{item.code}</code></div><button className="copy-button" onClick={()=>navigator.clipboard?.writeText(item.code)}><Copy size={14}/></button></div></article></Reveal>)}</div>{filtered.length===0&&<p className="empty-state">No matches. Try a different search.</p>}</main><Footer/></>;
}

function DocsPage() {
 const [copied,setCopied] = useState(false);
 const command = 'Browse the component library → choose React or Vue → copy the starter source';
 const copy = async () => { try { await navigator.clipboard.writeText(command); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); } };
 return <><Header page="docs"/><main className="docs-page shell">
   <div className="docs-hero"><span className="docs-kicker">THE UIFETTI FIELD GUIDE · V1.0</span><h1>Good work starts<br/><em>with good tools.</em></h1><p>A practical guide to exploring the collection, taking source into your project, and finishing the details that make an interface feel considered.</p><a className="button button-primary" href="components.html">Open the playground <ArrowUpRight size={16}/></a></div>
   <section className="docs-start"><div><span className="docs-kicker">01 / GET STARTED</span><h2>Start with a pattern.</h2><p>Uifetti is currently a browser-based component atelier. Explore a pattern, switch between React and Vue, then copy its starter source into your project. A published package installer is not available yet.</p></div><div className="docs-command"><div><span><i/><i/><i/></span><small>TERMINAL</small></div><code>{command}</code><button onClick={copy}>{copied?<Check size={14}/>:<Copy size={14}/>} {copied?'COPIED':'COPY COMMAND'}</button></div></section>
   <section className="docs-steps"><div className="docs-section-head"><span className="docs-kicker">02 / THE WORKFLOW</span><h2>From pattern to product.</h2></div><div className="docs-grid"><article><span>01</span><h3>Find the right piece</h3><p>Search by name or category. Try the preview and explore its interactive states before you copy anything.</p></article><article><span>02</span><h3>Tune the canvas</h3><p>Switch desktop, tablet and mobile widths. Change the accent and density to see how a pattern sits in a different visual system.</p></article><article><span>03</span><h3>Take the source</h3><p>Choose React or Vue, copy the starter snippet, then adapt the markup, styles, content and state to your application.</p></article></div></section>
   <section className="docs-tokens"><div><span className="docs-kicker">03 / DESIGN FOUNDATION</span><h2>Start with a<br/><em>clear system.</em></h2><p>Keep your palette, spacing, type and motion consistent. These starter tokens are a base to customise, not a rigid theme.</p></div><pre><code>{':root {\n  --uf-paper: #f7f5f0;\n  --uf-ink: #201d29;\n  --uf-muted: #817b89;\n  --uf-accent: #7965b8;\n  --uf-radius: 12px;\n  --uf-space: 1rem;\n}\n\n.button {\n  border-radius: var(--uf-radius);\n  background: var(--uf-accent);\n}'}</code></pre></section>
   <section className="docs-checklist"><div><span className="docs-kicker">04 / BEFORE YOU SHIP</span><h2>Finish the details.</h2></div><ul><li><Check size={15}/> Add visible focus styles and test keyboard-only navigation.</li><li><Check size={15}/> Give controls accessible names and correct ARIA state.</li><li><Check size={15}/> Validate forms and provide useful error and success feedback.</li><li><Check size={15}/> Test responsive layouts with real content and long labels.</li><li><Check size={15}/> Respect <code>prefers-reduced-motion</code> and avoid motion that blocks tasks.</li><li><Check size={15}/> Review dependencies and licensing in your own project.</li></ul></section>
   <div className="docs-note"><SparkleIcon size={17}/><p><b>Honest status.</b> The catalog includes interactive browser previews and React/Vue starter source. It is not yet a fully audited production package, and there is no npm release or paid tier live today.</p></div>
 </main><Footer/></>;
}

function SimplePage({type}) {
 const content={
 docs:{title:'Make it yours.',lead:'A small set of principles and practical steps to get Uifetti into your workflow.',items:[['01 / Choose your framework','React + Vue starter source','Browse the 100-pattern catalog and switch between React JSX and Vue 3 single-file component examples.'],['02 / Copy and compose','Make the pattern yours','Copy a component starter, move its styles into your system, and replace the sample content with real product data.'],['03 / Review and ship','Finish the production details','Audit keyboard behavior, focus management, validation, reduced motion and responsive states before shipping.']]},
 pricing:{title:'Start free.',lead:'The starter collection is open source. A commercial tier is a future direction; there is no checkout or paid access yet.',items:[['FREE / AVAILABLE','Core component collection','Browse and adapt the starter patterns under the MIT license.'],['STUDIO / PLANNED','Expanded component system','A future paid tier with deeper variants, templates and team workflows.'],['SUPPORT / OPEN','Sponsor the project','Help fund the time and care that goes into building independent tools.']]},
 faq:{title:'Good questions.',lead:'A little clarity before you get building.',items:[['Is Uifetti free?','The core collection is open source.','The repository starter code is available under the MIT license. Check third-party dependency licenses separately.'],['Is Premium available?','Not yet.','Premium is planned, but there is no payment system or paid tier live today.'],['Can I use React and Vue?','Absolutely.','Yes. The catalog includes framework-specific starter source for React 18+ and Vue 3+. Review and adapt each snippet before production use.']]}
 }[type];
 return <><Header page={type}/><main className="subpage shell"><h1>{content.title.split(' ')[0]}<br/><em>{content.title.split(' ').slice(1).join(' ')}</em></h1><p className="subpage-lede">{content.lead}</p><div className="simple-list">{content.items.map((it,i)=><Reveal key={it[0]}><article><span>{it[0]}</span><h2>{it[1]}</h2><p>{it[2]}</p></article></Reveal>)}</div></main><Footer/></>;
}


function PricingPage() {
 const [annual,setAnnual]=useState(true);
 const plans=[
  {name:'Free',price:'$0',period:'forever',description:'Explore the system and build with the essentials.',features:['100 component patterns','Interactive browser previews','React + Vue starter snippets','Core updates','Personal and commercial use under the applicable license'],cta:'Explore free library',href:'components.html'},
  {name:'Pro',price:annual?'$99':'$12',period:annual?'per year':'per month',description:'A deeper toolkit for independent makers and serious frontend work.',featured:true,features:['Everything in Free','Premium interaction and motion pack','Advanced dashboard and data patterns','Full-page UI templates','Extended variants and states','New premium drops during the subscription'],cta:'Pro — coming soon',href:'#pro'},
  {name:'Team',price:annual?'$249':'$29',period:annual?'per year · 3 seats':'per month · 3 seats',description:'A shared component language for small product teams.',features:['Everything in Pro','3 team seats included','Team project templates','Shared design tokens and presets','Commercial team license','Priority product feedback'],cta:'Team — coming soon',href:'#team'}
 ];
 return <><Header page="pricing"/><main className="pricing-page shell"><div className="pricing-hero"><span className="docs-kicker">SIMPLE, TRANSPARENT PLANS</span><h1>Build beautifully.<br/><em>Choose your pace.</em></h1><p>Start with a generous free library. Upgrade when you need deeper interaction systems, production-ready page patterns and a shared team workflow.</p><div className="billing-switch"><span className={!annual?'chosen':''}>Monthly</span><button role="switch" aria-checked={annual} onClick={()=>setAnnual(v=>!v)}><i/></button><span className={annual?'chosen':''}>Yearly <b>Save 31%</b></span></div></div><div className="pricing-grid">{plans.map(plan=><article className={'pricing-card '+(plan.featured?'featured':'')} key={plan.name}>{plan.featured&&<span className="pricing-popular">MOST POPULAR</span>}<span className="pricing-plan-name">{plan.name}</span><h2>{plan.price}<small> / {plan.period}</small></h2><p>{plan.description}</p>{plan.href==='components.html'?<a className="pricing-card-link" href="components.html">{plan.cta} <ArrowUpRight size={15}/></a>:<button className={plan.featured?'button button-primary pricing-disabled':'pricing-card-link pricing-disabled'} type="button" disabled>{plan.cta}</button>}<div className="pricing-divider"/><span className="pricing-includes">INCLUDED</span><ul>{plan.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul></article>)}</div><section className="premium-roadmap"><div><span className="docs-kicker">WHAT PRO SHOULD UNLOCK</span><h2>Premium should mean<br/><em>more than a badge.</em></h2><p>The proposed paid library is focused on the patterns that take real time to design, animate and maintain.</p></div><div className="premium-roadmap-grid"><article><b>01 / MOTION SYSTEMS</b><h3>Polished interactions</h3><p>Command palettes, advanced menus, drag-and-drop boards, transitions, and reduced-motion variants.</p></article><article><b>02 / PRODUCT UI</b><h3>Complete experiences</h3><p>Analytics dashboards, onboarding flows, settings screens, billing pages and multi-step forms.</p></article><article><b>03 / DESIGN OPS</b><h3>Team-ready foundations</h3><p>Token presets, component recipes, responsive states, accessibility notes and consistent patterns.</p></article></div></section><div className="pricing-disclaimer"><SparkleIcon size={17}/><p><b>Launch status:</b> These are proposed plans and prices for planning purposes. Checkout, subscriptions, premium downloads, account access and license enforcement are not live. No payment is being accepted on this page. Final pricing, taxes, license scope and cancellation terms will be published before launch.</p></div></main><Footer/></>;
}

const legalCopy = {
 privacy:{kicker:'LEGAL / PRIVACY',title:'Your data, handled with care.',intro:'This draft explains the intended privacy approach for the Uifetti website. It must be reviewed and completed with the actual operator details, hosting configuration and analytics choices before commercial launch.',sections:[['Who operates Uifetti','Uifetti is an independent frontend component resource. The legal operator name, business address and privacy contact email must be added here before launch.'],['Information collected','The static site is designed to work without an account. The hosting provider may process standard request data such as IP address, browser details, requested pages and timestamps in server logs. If analytics, forms, payments or accounts are added later, this policy must be updated before those features go live.'],['Cookies and local storage','The site may store a theme preference in your browser local storage. This preference is used to remember light or dark appearance; it is not an authentication token. No advertising or cross-site tracking cookies are intentionally part of the current static experience.'],['Payments and third parties','There is no live checkout or subscription service at present. Do not send payment card details through this website. If a payment provider or embedded third-party service is introduced, its data processing and privacy terms will be disclosed here.'],['Your choices','You can clear browser storage to remove the saved theme preference. For privacy requests, the operator must publish a monitored contact email before launch.'],['Policy changes','This policy should be updated whenever data practices change. The effective date and operator contact details must be completed before the site is used as a commercial service.']]},
 terms:{kicker:'LEGAL / TERMS',title:'Clear terms. Better building.',intro:'These draft terms are a starting point for the Uifetti website and component library. They are not a substitute for jurisdiction-specific legal review. The operator identity and governing law must be completed before launch.',sections:[['Using the site','You may browse the site and use the interactive previews for evaluation. You are responsible for checking copied code, dependencies, accessibility, security and suitability before using it in a production application.'],['Component licensing','The current starter collection is intended to be distributed under the MIT License where the relevant source file includes that license. Third-party libraries and assets remain subject to their own licenses. A future paid tier may include a separate commercial license; its exact scope will be published before any sale.'],['No warranty','The website and sample code are provided on an as-is basis to the extent permitted by applicable law. The examples are educational starting points and are not represented as audited, secure or production-certified components.'],['Acceptable use','Do not use the service to violate law, infringe rights, distribute malware, interfere with the site or misrepresent the origin or license of third-party materials.'],['Changes and availability','Features, examples and documentation may change. The site may be unavailable temporarily for maintenance or technical reasons.'],['Operator and governing law','Add the legal operator name, business address, contact email and governing jurisdiction before launch. Mandatory consumer rights remain unaffected.']]},
 refunds:{kicker:'LEGAL / REFUNDS',title:'A fair refund approach.',intro:'This is a proposed refund policy for a future Uifetti paid plan. There is no paid plan or checkout currently available, so no purchases are being accepted through this site.',sections:[['Current status','Uifetti is not currently selling subscriptions, licenses or digital downloads. This page does not create a purchase or payment obligation.'],['Proposed subscription refunds','At launch, the proposed approach is to offer a 14-day refund window for a customer’s first subscription purchase if the product is materially unavailable or does not substantially match its published description. This proposal must be confirmed against applicable consumer law and the final billing provider rules.'],['Renewals and cancellations','The intended model is that customers can cancel renewal at any time and retain access until the end of the paid billing period. A cancellation would stop future renewal; it would not automatically refund a period already used, subject to mandatory legal rights and the final policy.'],['Duplicate or incorrect charges','If duplicate billing or an incorrect charge occurs after launch, customers should be able to request review and correction through a monitored support contact. Publish the support email before accepting payments.'],['Digital downloads and exceptions','Any exceptions for downloaded digital content, chargebacks, taxes or statutory cooling-off rights must be clearly disclosed at checkout and reviewed for each sales region before launch.'],['How to request a refund','A monitored support email and the payment provider’s dispute process must be added here before the first sale. Never publish this policy as final until those details are operational.']]},
 license:{kicker:'LEGAL / LICENSE',title:'Know what you can ship.',intro:'The license for each source file governs how it may be used. Check the license included with the exact version you download; do not assume every third-party dependency shares the same terms.',sections:[['Core starter code','The repository starter code is marked MIT. Where an MIT LICENSE file applies to a source file, you may use, copy, modify, merge, publish, distribute, sublicense and sell copies, subject to preserving the copyright and license notice.'],['Third-party software','React, Vue, Three.js, Framer Motion, icon libraries, fonts and any other third-party dependencies have their own licenses. You are responsible for reviewing and complying with those licenses.'],['Future Pro content','A future Pro tier may include a separate license covering premium components, templates and team use. The license will specify seats, client work, redistribution restrictions, updates and termination before payment is accepted.'],['No blanket trademark grant','The Uifetti name, logo and brand assets are not automatically included in a grant to use the software under an open-source code license.'],['Questions','A public licensing contact must be added before commercial launch. When in doubt, review the exact file license and seek qualified legal advice.']]},
 faq:{kicker:'HELP / FAQ',title:'Good questions.',intro:'A little clarity before you get building.',sections:[['Is Uifetti free?','The current core starter collection is intended to be MIT-licensed. Review the license file and all third-party licenses before shipping.'],['Is Pro available?','Not yet. The pricing page describes a proposed offer only. There is no checkout, premium entitlement system or paid download today.'],['Are all 100 patterns production-ready?','No. The catalog provides interactive previews and starter source. Some examples are more complete than others; audit keyboard support, focus handling, validation, accessibility and responsive behavior before production.'],['Can I use React and Vue?','The catalog offers React JSX and Vue 3 starter snippets. Review the output and install any dependencies your chosen pattern requires.'],['Can I use the components commercially?','Follow the license attached to the exact source you use. The proposed Pro license does not apply until it is published and available for purchase.'],['How do I get support?','A monitored support email and response commitment must be published before commercial launch. Until then, the site is an informational component library rather than a supported SaaS product.']]}
};
function LegalPage({type}) {
 const page=legalCopy[type]||legalCopy.faq;
 return <><Header page={type}/><main className="legal-page shell"><span className="docs-kicker">{page.kicker}</span><h1>{page.title}</h1><p className="legal-intro">{page.intro}</p><div className="legal-sections">{page.sections.map((section,i)=><article key={section[0]}><span>{String(i+1).padStart(2,'0')}</span><div><h2>{section[0]}</h2><p>{section[1]}</p></div></article>)}</div><p className="legal-review-note">Draft policy · Review and complete operator details before commercial launch.</p></main><Footer/></>;
}

function Footer() {
 return <footer className="footer"><div className="shell footer-main"><div><a className="brand footer-brand" href="./"><img className="brand-mark-image" src="./assets/brand-mark.svg" alt="" /><span>uifetti<span className="brand-dot">.</span></span></a><p>Interfaces, considered.<br/>Built for the love of the details.</p><a className="footer-sponsor" href={sponsorUrl} target="_blank" rel="noreferrer"><Heart size={14} fill="currentColor"/> Sponsor the project <ArrowUpRight size={13}/></a></div><div className="footer-col"><span>EXPLORE</span><a href="components.html">Components</a><a href="docs.html">Documentation</a><a href="pricing.html">Pricing</a></div><div className="footer-col"><span>INFORMATION</span><a href="faq.html">FAQ</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="refunds.html">Refund policy</a><a href="license.html">License</a></div><div className="footer-manifesto">Make it<br/><em>matter.</em><span>INDEPENDENTLY MADE · OPEN TO IDEAS</span></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} UIFETTI. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION <b>✳</b></span></div></footer>;
}

export default function App() {
 const path=window.location.pathname;
 useEffect(()=>{document.documentElement.classList.add('app-ready');},[]);
 if(path.endsWith('components.html')) return <CatalogPage/>;
 if(path.endsWith('docs.html')) return <DocsPage/>;
 if(path.endsWith('pricing.html')) return <PricingPage/>;
 if(path.endsWith('faq.html')) return <LegalPage type="faq"/>;
 if(path.endsWith('privacy.html')) return <LegalPage type="privacy"/>;
 if(path.endsWith('terms.html')) return <LegalPage type="terms"/>;
 if(path.endsWith('refunds.html')) return <LegalPage type="refunds"/>;
 if(path.endsWith('license.html')) return <LegalPage type="license"/>;
 return <Home/>;
}