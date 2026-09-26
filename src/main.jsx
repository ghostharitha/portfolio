import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowDown, Menu, X, Github, Mail, Send, Code2, Database, Smartphone, Sparkles, Layers } from 'lucide-react';
import { profile, projects, skillGroups } from './data.js';
import './studio.css';

const categories = ['All projects', ...new Set(projects.map(p => p.category))];
const capabilities = [
  { name: 'FULL-STACK DEVELOPMENT', description: 'Connected web applications, from a thoughtful React interface to a secure Spring Boot or Node.js backend.', tools: 'REACT / SPRING BOOT / MERN', icon: Code2 },
  { name: 'MOBILE EXPERIENCES', description: 'Cross-platform applications that make everyday tasks simpler, built with React Native.', tools: 'REACT NATIVE / JAVASCRIPT', icon: Smartphone },
  { name: 'DATA & MACHINE LEARNING', description: 'Exploring patterns, building recommendation systems, and turning raw data into useful insights.', tools: 'PYTHON / R / MACHINE LEARNING', icon: Sparkles },
  { name: 'DATABASES & BUSINESS INTELLIGENCE', description: 'Structured data, reliable databases, and analytical workflows, from ETL to dashboards.', tools: 'SQL / MONGODB / POWER BI / SSIS', icon: Database },
  { name: 'APIS & APPLICATION SECURITY', description: 'RESTful services, authentication, and integrations that connect an application’s moving parts.', tools: 'REST APIS / SPRING SECURITY / GIT', icon: Layers },
];
const journey = [
  { label: 'THE FOUNDATION', title: 'IT meets data science.', text: 'BSc (Hons) in Information Technology, specializing in Data Science at SLIIT, Sri Lanka.', note: '2024 — PRESENT', icon: Database },
  { label: 'REAL-WORLD WORK', title: 'Built for a real client.', text: 'A medical center web system with patient access, doctor booking, and a secure backend.', note: 'CLIENT PROJECT / 2025', icon: Code2 },
  { label: 'ALWAYS EXPLORING', title: 'Curiosity, put to work.', text: 'Academic projects across ride booking, vehicle services, mobile healthcare, and AI-powered nutrition.', note: 'WEB / MOBILE / AI', icon: Sparkles },
];

function Motif({ type = 'flower', className = '' }) {
  return <span className={`motif ${type} ${className}`} aria-hidden="true">{[0,1,2,3].map(i => <i key={i}/>)}</span>;
}
function ProjectArt({ project, compact = false }) {
  return <div className={`project-art ${project.style} ${compact ? 'compact' : ''}`} aria-hidden="true">
    <div className="visual-orb orb-one"/><div className="visual-orb orb-two"/>
    <div className="visual-grid"/>
    <span className="visual-label">{project.category} / CONCEPT VISUAL</span>
    <div className="visual-copy"><span>{project.symbol}</span><h4>{project.visualTitle}</h4><p>{project.visualSubtitle}</p></div>
    <div className="visual-interface"><div className="interface-top"><i/><i/><i/><span>{project.title}</span></div><div className="interface-body"><span className="interface-greeting">{project.category === 'AI / ML' ? 'Your daily balance' : project.category === 'Mobile' ? 'Care, wherever you are.' : 'Everything, connected.'}</span><div className="interface-stat"><b>{project.symbol}</b><span>{project.tags[0]}<small>{project.category}</small></span></div><div className="interface-bars">{[42,76,54,90,64,83,100].map((n,i)=><i key={i} style={{height:n+'%'}}/>)}</div><div className="interface-lines"><i/><i/></div></div></div>
  </div>;
}
function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  const [filter, setFilter] = useState('All projects');
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('');
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-10% 0px -55% 0px' });
    document.querySelectorAll('main > section[id]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!selected) return;
    dialogRef.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [selected]);
  function openProject(project, event) { triggerRef.current = event.currentTarget; setSelected(project); }
  function closeProject() { dialogRef.current?.close(); setSelected(null); triggerRef.current?.focus(); }
  function submitContact(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${fields.get('name')}`);
    const body = encodeURIComponent(`Name: ${fields.get('name')}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your email draft is ready to open. Send it from your email app, or contact me using the address on the left.');
  }
  const visibleProjects = projects.filter(p => filter === 'All projects' || p.category === filter);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container nav">
      <a className="wordmark" href="#home" aria-label="Haritha Kodagoda home">hk<span>®</span></a>
      <nav id="main-navigation" className={menu ? 'open' : ''} aria-label="Main navigation">{[['about','About'],['skills','Capabilities'],['projects','Projects'],['experience','Journey'],['contact','Contact']].map(([id,label])=><a href={'#'+id} key={id} aria-current={active===id ? 'location' : undefined} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <span className="nav-status"><i/> AVAILABLE FOR OPPORTUNITIES</span>
      <button className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="main-navigation" onClick={()=>setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
    </div></header>
    <main id="main">
      <section id="home" className="hero container">
        <div className="hero-meta"><span>DEVELOPER. EXPLORER. CREATIVE THINKER.</span><span>SRI LANKA / {new Date().getFullYear()}</span></div>
        <h1>HI, I'M HARITHA<span>.</span></h1>
        <div className="hero-stage"><div className="hero-intro"><p>TURNING IDEAS INTO<br/>DIGITAL EXPERIENCES<br/>WITH CODE & CURIOSITY <Sparkles size={15}/></p><span>IT & Data Science undergraduate<br/>at SLIIT, Sri Lanka.</span></div>
          <div className="hero-character"><img src="/developer-mascot.png" width="1254" height="1254" alt="Playful 3D developer character with dark hair and glasses" fetchPriority="high"/></div>
          <div className="hero-actions"><a href="#contact" className="button gradient">CONTACT ME <ArrowUpRight size={18}/></a><a className="text-link" href={profile.cv} download>Download CV <ArrowDown size={15}/></a></div>
        </div>
        <div className="hero-baseline"><span>GOOD THINGS START WITH AN IDEA.</span><a href="#gallery">SCROLL TO DISCOVER <ArrowDown size={14}/></a></div>
      </section>
      <section id="gallery" className="showcase" aria-label="Explore selected project concepts">
        <div className="gallery-row">{[...projects.slice(0,3),projects[4]].map((p,i)=><button key={p.title} className="gallery-tile" aria-label={'Explore '+p.title} onClick={e=>openProject(p,e)}><ProjectArt project={p} compact/><span className="gallery-link"><ArrowUpRight size={22}/></span></button>)}</div>
        <div className="gallery-row reverse">{[projects[3],projects[4],projects[1],projects[0]].map(p=><button key={p.title} className="gallery-tile" aria-label={'Explore '+p.title} onClick={e=>openProject(p,e)}><ProjectArt project={p} compact/><span className="gallery-link"><ArrowUpRight size={22}/></span></button>)}</div>
      </section>
      <section id="about" className="about container section">
        <span className="eyebrow">01 / THE PERSON BEHIND THE PIXELS</span><h2 className="display-heading">A LITTLE ABOUT ME</h2>
        <Motif type="flower" className="about-flower"/><Motif type="ring" className="about-ring"/>
        <div className="about-copy"><p>Hey, I’m Haritha. I bring a developer’s mindset<br className="wide-only"/> and a data scientist’s curiosity to everything I build.</p><p>I’m studying Information Technology at SLIIT, specializing in Data Science. From full-stack web applications to mobile experiences and machine learning, I love connecting ideas with practical solutions.</p><p className="about-invitation">Let’s make something worth exploring.</p></div>
        <a href="#contact" className="button gradient">LET'S CONNECT <ArrowUpRight size={18}/></a>
      </section>
      <section id="skills" className="capabilities light-panel section">
        <div className="container"><div className="section-top"><span className="eyebrow">02 / WHAT I BRING TO THE TABLE</span><span className="small-note">IDEAS → BUILD → IMPACT</span></div><h2 className="display-heading outline-heading">CAPABILITIES</h2>
          <div className="capability-list">{capabilities.map(({name,description,tools,icon:Icon},i)=><article className="capability" key={name}><span className="row-number">0{i+1}</span><div><h3>{name}</h3><p>{description}</p><span className="tool-note">{tools}</span></div><Icon className="capability-icon" size={32} strokeWidth={1.3}/></article>)}</div>
          <details className="toolbox"><summary>EXPLORE MY FULL TOOLKIT <span>+</span></summary><div className="toolbox-grid">{skillGroups.map(group=><div key={group.name}><h3>{group.name}</h3><p>{group.detail}</p></div>)}</div></details>
        </div>
      </section>
      <section id="projects" className="projects section container">
        <div className="section-top"><span className="eyebrow">03 / A FEW THINGS I'VE BUILT</span><span className="small-note">CLIENT + ACADEMIC WORK</span></div><h2 className="display-heading">SELECTED WORK<span className="heading-star">✳</span></h2>
        <div className="project-filters" aria-label="Filter projects">{categories.map(x=><button key={x} aria-pressed={filter===x} className={filter===x?'selected':''} onClick={()=>setFilter(x)}>{x}{x==='All projects' && <span>{String(projects.length).padStart(2,'0')}</span>}</button>)}</div>
        <div className="project-stack">{visibleProjects.map(project=><article className="project-card" key={project.title} style={{'--stack-index':projects.indexOf(project)}}>
          <div className="project-card-heading"><span className="project-number">{String(projects.indexOf(project)+1).padStart(2,'0')}</span><div><span className="project-type">{project.type}</span><h3>{project.title}</h3></div><button className="button outline" onClick={e=>openProject(project,e)}>VIEW PROJECT <ArrowUpRight size={16}/></button></div>
          <div className="project-composition"><button className="project-visual-button" aria-label={'View '+project.title} onClick={e=>openProject(project,e)}><ProjectArt project={project}/></button><div className={'project-side '+project.style}><span className="project-side-symbol" aria-hidden="true">{project.symbol}</span><div><span className="eyebrow">THE IDEA</span><p>{project.subtitle}</p><div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></div></div>
        </article>)}</div>
        <div className="projects-end"><span>ALWAYS LEARNING. ALWAYS BUILDING.</span><a href={profile.github} target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={17}/></a></div>
      </section>
      <section id="experience" className="journey section">
        <div className="container"><span className="eyebrow">04 / THE JOURNEY SO FAR</span><h2 className="display-heading">LEARNING BY DOING.</h2><div className="journey-grid">{journey.map(({label,title,text,note,icon:Icon})=><article className="journey-card" key={title}><div className="journey-card-top"><Icon size={30} strokeWidth={1.4}/><span>{label}</span></div><h3>{title}</h3><p>{text}</p><span className="journey-note">{note}</span></article>)}</div><div className="journey-bottom"><Motif type="flower"/><p>A little curiosity can go a long way.<br/><span>Currently open to internships, projects, and new challenges.</span></p><a href={profile.cv} className="button outline" download>MY RESUME <ArrowDown size={16}/></a></div></div>
      </section>
      <section id="contact" className="contact light-panel section"><div className="container"><div className="section-top"><span className="eyebrow">05 / YOUR NEXT IDEA STARTS HERE</span><span className="small-note">SAY HELLO ↗</span></div><div className="contact-grid"><div className="contact-copy"><h2 className="display-heading">LET'S GET<br/>IN TOUCH<span>.</span></h2><a className="contact-email" href={'mailto:'+profile.email}>{profile.email}</a><p>A project, an opportunity, or just a hello.<br/>I’d love to hear what you have in mind.</p><Motif type="ring" className="contact-ring"/></div><form onSubmit={submitContact}><label>Your name<input name="name" placeholder="What should I call you?" required minLength={2} maxLength={100} autoComplete="name"/></label><label>Email address<input name="email" placeholder="you@example.com" type="email" required maxLength={254} autoComplete="email"/></label><label>What’s on your mind?<textarea name="message" placeholder="Tell me about your idea…" required minLength={10} maxLength={5000} rows={3}/></label><button type="submit" className="button send-button">OPEN EMAIL DRAFT <Send size={16}/></button><p role="status" className="form-status">{status || 'Opens a draft in your email app. You send it from there.'}</p></form></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-top"><a className="footer-name" href="#home" aria-label="Back to top">HARITHA<br/>KODAGODA</a><div><span className="eyebrow">FIND ME ONLINE</span><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a>}<a href={profile.cv} download>Resume <ArrowDown size={14}/></a></div><div><span className="eyebrow">LET'S TALK</span><a href={'mailto:'+profile.email}>{profile.email}</a><a href={profile.phoneHref}>{profile.phone}</a><span>{profile.location}</span></div></div><div className="footer-shapes" aria-hidden="true"><Motif type="flower"/><Motif type="dots"/><Motif type="crescent"/><Motif type="disc"/><Motif type="zigzag"/><Motif type="bowtie"/><Motif type="tree"/><Motif type="ring"/></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>MADE WITH CURIOSITY.</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
    <dialog ref={dialogRef} aria-labelledby="project-dialog-title" onCancel={closeProject} onClick={e=>{if(e.target===dialogRef.current)closeProject();}}>{selected && <><button className="dialog-close" onClick={closeProject} aria-label="Close project details" autoFocus><X/></button><ProjectArt project={selected}/><div className="dialog-content"><span className="eyebrow">{selected.type}</span><h2 id="project-dialog-title">{selected.title}</h2><p>{selected.description}</p><div className="tags">{selected.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="dialog-actions">{selected.repository && <a className="button gradient" href={selected.repository} target="_blank" rel="noreferrer"><Github size={17}/> VIEW SOURCE <ArrowUpRight size={16}/></a>}<a className="button outline" href="#contact" onClick={closeProject}>LET'S TALK <Mail size={16}/></a></div></div></>}</dialog>
  </>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
