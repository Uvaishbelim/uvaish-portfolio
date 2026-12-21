import { useEffect, useState } from 'react';
import './App.css';
import './upgrade.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CommandPalette, GitHubPanel, ScrollEffects, Terminal } from './components/ExperienceUI';
import { navLinks } from './data/portfolioData';
import useActiveSection from './hooks/useActiveSection';
const SECTION_IDS=['top',...navLinks.map(l=>l.id)];
export default function App(){
  const activeId=useActiveSection(SECTION_IDS);const [open,setOpen]=useState(false);
  useEffect(()=>{function key(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(v=>!v);}}addEventListener('keydown',key);return()=>removeEventListener('keydown',key);},[]);
  return <><a className="skip-link" href="#main">Skip to main content</a><ScrollEffects/><Navbar activeId={activeId} onCommand={()=>setOpen(true)}/><main id="main"><Hero/><About/><Skills/><Projects/><GitHubPanel/><Education/><Terminal/><Resume/><Contact/></main><Footer/>{open&&<CommandPalette open onClose={()=>setOpen(false)}/>}</>;
}
