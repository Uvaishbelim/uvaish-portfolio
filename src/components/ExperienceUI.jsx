import { useEffect, useRef, useState } from 'react';
import { navLinks, profile, projects, skillGroups } from '../data/portfolioData';

export function Modal({ title, children, onClose }) {
  const ref=useRef(null);
  useEffect(()=>{const el=ref.current, previous=document.activeElement;el.showModal();return()=>{el.close();previous?.focus();};},[]);
  return <dialog ref={ref} className="portfolio-dialog" aria-label={title} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current)onClose();}}><div className="dialog-content"><div className="dialog-head"><h2>{title}</h2><button className="utility-button" aria-label="Close dialog" onClick={onClose}>×</button></div>{children}</div></dialog>;
}

export function ThemeButton(){
  const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('portfolio-theme')==='light'?'light':'dark';}catch{return 'dark';}});
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme);}catch{}},[theme]);
  return <button className="utility-button" type="button" aria-label={`Switch to ${theme==='dark'?'light':'dark'} theme`} onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}>{theme==='dark'?'☀':'☾'}</button>;
}

export function CommandPalette({ open, onClose }){
  const [query,setQuery]=useState('');
  const items=[{label:'Home',href:'#top'},...navLinks.map(n=>({label:n.label,href:`#${n.id}`})),{label:'Developer terminal',href:'#terminal'},{label:'Résumé',href:'#resume'},{label:'GitHub',href:profile.github,external:true},{label:'LinkedIn',href:profile.linkedin,external:true}];
  const filtered=items.filter(i=>i.label.toLowerCase().includes(query.toLowerCase()));
  function go(item){if(!item)return;onClose();if(item.external)window.open(item.href,'_blank','noopener,noreferrer');else{location.hash=item.href;requestAnimationFrame(()=>document.querySelector(item.href)?.scrollIntoView());}}
  if(!open)return null;
  return <Modal title="Quick navigation" onClose={onClose}><input autoFocus className="field" aria-label="Search commands" placeholder="Search a page or link…" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')go(filtered[0]);}}/><div className="command-results">{filtered.map(i=><button key={i.label} onClick={()=>go(i)}>{i.label}<span>↗</span></button>)}{!filtered.length&&<p>No matching commands.</p>}</div><p className="small-note">Enter opens first result · Esc closes</p></Modal>;
}

export function Terminal(){
  const [command,setCommand]=useState('');const [lines,setLines]=useState([{command:'welcome',output:'Welcome to my portfolio. Type help to explore.'}]);
  const results={help:'Commands: about, skills, projects, education, contact, clear',about:`${profile.name} — ${profile.title}. Based in ${profile.location}.`,skills:skillGroups.map(g=>`${g.title}: ${g.items.join(', ')}`).join('\n'),projects:projects.map(p=>`${p.name}: ${p.description}`).join('\n'),education:'BE Information Technology, LDCE (2024); MERN training, Tops Technologies.',contact:`LinkedIn: ${profile.linkedin}\nGitHub: ${profile.github}`};
  function run(e){e.preventDefault();const value=command.trim().toLowerCase();if(!value)return;setCommand('');if(value==='clear'){setLines([]);return;}setLines(l=>[...l.slice(-15),{command:value,output:results[value]||'Unknown command. Try help.'}]);}
  return <section id="terminal" className="section section--tight"><div className="container terminal-layout"><div><p className="eyebrow">INTERACTIVE LAB / 01</p><h2>Talk to my portfolio.</h2><p className="muted">Explore my background with a few terminal commands.</p><div className="chip-list terminal-shortcuts">{['about','skills','projects','help'].map(c=><button className="chip" key={c} onClick={()=>setCommand(c)}>{c}</button>)}</div></div><div className="terminal"><div className="terminal-bar"><span>● ● ●</span><span>uvaish@portfolio: ~</span></div><div className="terminal-output" role="log" aria-live="polite">{lines.map((l,i)=><div key={i}><p className="terminal-prompt">❯ {l.command}</p><p>{l.output}</p></div>)}</div><form onSubmit={run}><label htmlFor="terminal-command">❯</label><input id="terminal-command" value={command} onChange={e=>setCommand(e.target.value)} placeholder="help" autoComplete="off"/><button type="submit">Run ↵</button></form></div></div></section>;
}

export function GitHubPanel(){
  const [state,setState]=useState({status:'idle',repos:[],user:null});const ref=useRef(null);
  useEffect(()=>{const abort=new AbortController();let started=false;const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting||started)return;started=true;setState(s=>({...s,status:'loading'}));const username=profile.github.split('/').filter(Boolean).pop();const get=async url=>{const r=await fetch(url,{signal:abort.signal});if(!r.ok)throw Error('GitHub API unavailable');return r.json();};Promise.all([get(`https://api.github.com/users/${username}`),get(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)]).then(([user,repos])=>{if(!abort.signal.aborted)setState({status:'ready',user,repos});}).catch(()=>{if(!abort.signal.aborted)setState({status:'error',repos:[],user:null});});observer.disconnect();});observer.observe(ref.current);return()=>{observer.disconnect();abort.abort();};},[]);
  return <section className="section section--tight" ref={ref} id="github"><div className="container github-panel"><div><p className="eyebrow">OPEN SOURCE / LIVE</p><h2>From my GitHub.</h2><p className="muted">{state.status==='ready'?`${state.user.public_repos} public repositories · ${state.user.followers} followers`:state.status==='error'?'Live data is temporarily unavailable. Visit GitHub to explore my repositories.':'Explore my public repositories and recent updates.'}</p><a className="btn btn--ghost btn--sm" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub ↗</a> <a className="github-contributions" href={`${profile.github}?tab=overview`} target="_blank" rel="noreferrer">Contribution activity ↗</a></div><div className="github-repos" aria-live="polite">{state.status==='loading'&&<p>Loading public repositories…</p>}{state.repos.map(r=><a key={r.id} href={r.html_url} target="_blank" rel="noreferrer"><strong>{r.name}</strong><span>{r.language||'Repository'} · ★ {r.stargazers_count}</span><small>Updated {new Date(r.updated_at).toLocaleDateString()}</small></a>)}</div></div></section>;
}

export function ContactForm(){
  const [status,setStatus]=useState('');const [name,setName]=useState(''),[email,setEmail]=useState(''),[message,setMessage]=useState('');
  async function submit(e){e.preventDefault();if(!name.trim()||!message.trim()){setStatus('Please enter a name and message.');return;}const text=`From: ${name.trim()} (${email})\n\n${message.trim()}`;if(profile.email){location.href=`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio inquiry')}&body=${encodeURIComponent(text)}`;setStatus('Your email app should open with a draft.');return;}try{await navigator.clipboard.writeText(text);setStatus('Message copied. Open LinkedIn to paste and send it.');}catch{setStatus('Clipboard unavailable. Copy your message manually and send it on LinkedIn.');}}
  return <form className="contact-form" onSubmit={submit}><h3>Start a conversation</h3><label>Name<input className="field" required maxLength={100} value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label><label>Email<input className="field" type="email" required maxLength={200} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Message<textarea className="field" required rows={4} maxLength={2000} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell me about your opportunity…"/></label><button className="btn btn--primary" type="submit">{profile.email?'Open email draft':'Copy message'}</button><p className="small-note">{profile.email?'Uses your email app.':'No server required: copy your message, then send it on LinkedIn.'}</p><p role="status">{status}</p><a href={profile.linkedin} target="_blank" rel="noreferrer">Open LinkedIn ↗</a></form>;
}

export function ScrollEffects(){
  useEffect(()=>{const root=document.documentElement;const dot=document.querySelector('.custom-cursor');const motion=matchMedia('(prefers-reduced-motion: reduce)');const fine=matchMedia('(pointer: fine)');let raf=0;let magnetic=null;
    function update(){raf=0;const max=root.scrollHeight-innerHeight;root.style.setProperty('--page-progress',max>0?scrollY/max:0);root.style.setProperty('--hero-scroll',Math.min(scrollY,innerHeight));}
    function scroll(){if(!raf)raf=requestAnimationFrame(update);}
    function reset(){if(magnetic){magnetic.style.removeProperty('--mx');magnetic.style.removeProperty('--my');magnetic=null;}}
    function move(e){if(motion.matches||!fine.matches)return;dot.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;dot.style.opacity='1';dot.classList.toggle('is-active',!!e.target.closest('a,button'));const button=e.target.closest('.btn');if(button!==magnetic)reset();if(button){magnetic=button;const r=button.getBoundingClientRect();button.style.setProperty('--mx',`${(e.clientX-r.left-r.width/2)*.12}px`);button.style.setProperty('--my',`${(e.clientY-r.top-r.height/2)*.15}px`);}const card=e.target.closest('[data-tilt]');if(card){const r=card.getBoundingClientRect();card.style.setProperty('--rx',`${(0.5-(e.clientY-r.top)/r.height)*9}deg`);card.style.setProperty('--ry',`${((e.clientX-r.left)/r.width-.5)*9}deg`);}}
    function leave(e){const card=e.target.closest?.('[data-tilt]');if(card&&!(e.relatedTarget instanceof Node&&card.contains(e.relatedTarget))){card.style.removeProperty('--rx');card.style.removeProperty('--ry');}if(magnetic&&!(e.relatedTarget instanceof Node&&magnetic.contains(e.relatedTarget)))reset();}
    function hide(){dot.style.opacity='0';reset();}
    addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);document.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerout',leave);document.addEventListener('pointerleave',hide);update();return()=>{cancelAnimationFrame(raf);removeEventListener('scroll',scroll);removeEventListener('resize',scroll);document.removeEventListener('pointermove',move);document.removeEventListener('pointerout',leave);document.removeEventListener('pointerleave',hide);reset();};},[]);
  return <><div className="scroll-progress" aria-hidden="true"/><div className="custom-cursor" aria-hidden="true"/></>;
}
