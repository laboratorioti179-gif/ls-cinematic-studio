import { useEffect, useRef, useState } from 'react';
import Reveal from '../../components/Reveal.jsx';
import { clinic } from './data.js';
import './dentista.css';
function Mark({ className = '' }) { return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M40 16C26 5 8 13 11 32c2 15 10 33 15 32 6-1 3-24 14-24s8 23 14 24c5 1 13-17 15-32C72 13 54 5 40 16Z" stroke="currentColor" strokeWidth="1.8"/><path d="M25 15q15 13 30 0" stroke="currentColor" strokeWidth="1.3"/></svg>; }
function Brand(){return <span className="a-brand"><Mark/><span>AUREA<small>ODONTOLOGIA</small></span></span>}
function Arrow({ direction = 'diagonal' }) {
  return <svg className="a-arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {direction === 'down' ? <path d="M12 4v15m-6-6 6 6 6-6"/> : <path d="M6 18 18 6M7 6h11v11"/>}
  </svg>;
}
function CinematicHero({ book }) {
  const hero = useRef(null);
  const video = useRef(null);
  const [scene, setScene] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData ? 'final' : 'loading'
  );
  const [doctorVisible, setDoctorVisible] = useState(false);
  const finished = scene === 'final';
  const syncDoctor = (e) => {
    const el = e.currentTarget;
    if (Number.isFinite(el.duration) && el.duration - el.currentTime <= 4) {
      setDoctorVisible(true);
    }
  };
  useEffect(() => {
    if (finished) return;
    const el = video.current;
    if (!el) return;
    let active = true;
    el.defaultMuted = true;
    el.muted = true;
    el.playbackRate = 1.65;
    const finish = () => { if (active) setScene('final'); };
    const timeout = window.setTimeout(finish, scene === 'loading' ? 2300 : 7500);
    if (scene === 'loading') {
      const promise = el.play();
      promise?.catch(finish);
    }
    return () => { active = false; window.clearTimeout(timeout); };
  }, [scene, finished]);
  useEffect(() => {
    if (!finished) return;
    video.current?.pause();
    const node = hero.current;
    if (!node || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let raf = 0, x = 0, y = 0, scroll = 0;
    const render = () => {
      raf = 0;
      node.style.setProperty('--ax', `${x}px`);
      node.style.setProperty('--ay', `${y}px`);
      node.style.setProperty('--as', `${scroll}px`);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(render); };
    const move = (e) => { const r = node.getBoundingClientRect(); x = ((e.clientX-r.left)/r.width-.5)*14; y = ((e.clientY-r.top)/r.height-.5)*9; schedule(); };
    const leave = () => { x = 0; y = 0; schedule(); };
    const onScroll = () => { const r = node.getBoundingClientRect(); scroll = Math.min(12, Math.max(0, -r.top * .025)); schedule(); };
    node.addEventListener('pointermove', move, { passive:true });
    node.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', onScroll, { passive:true });
    return () => { cancelAnimationFrame(raf); node.removeEventListener('pointermove', move); node.removeEventListener('pointerleave', leave); window.removeEventListener('scroll', onScroll); };
  }, [finished]);
  return <section ref={hero} className={`a-hero a-cinema ${finished?'a-cinema-final':''} ${doctorVisible?'a-doctor-live':''}`} id="inicio" aria-label="Apresentação">
    <div className="a-cinema-stage" aria-hidden="true">
      <div className="a-cinema-background">
        <img className="a-cinema-frame" src={clinic.heroImage} alt="" fetchPriority="high"/>
        {!finished && <video ref={video} className={`a-cinema-video ${scene==='playing'?'is-playing':''}`} src={clinic.heroVideo} muted autoPlay playsInline preload="auto" onLoadedMetadata={e=>{e.currentTarget.playbackRate=1.65}} onPlaying={e=>{setScene('playing');syncDoctor(e)}} onTimeUpdate={syncDoctor} onEnded={()=>setScene('final')} onError={()=>setScene('final')}/>}
      </div>
      <div className="a-cinema-light"/>
      <div className="a-cinema-person"><div className="a-cinema-person-glow"/><img src={clinic.doctorImage} alt="" decoding="async" fetchPriority="high"/></div>
      <div className="a-cinema-floorfade"/>
      <div className="a-cinema-shade"/>
    </div>
    <div className="a-hero-content"><p className="a-eyebrow"><span/> ODONTOLOGIA CONTEMPORÂNEA · ALPHAVILLE</p><h1>A arte de<br/>transformar<br/><em>sorrisos.</em></h1><p className="a-hero-desc">Um novo olhar sobre a odontologia. Cuidado individualizado, tecnologia e atenção em cada detalhe.</p><button className="a-btn" onClick={book}>Agende sua avaliação <Arrow/></button></div>
    {!finished && <button className="a-cinema-skip" onClick={()=>setScene('final')}>Pular apresentação <Arrow/></button>}
    <div className="a-hero-foot"><a href="#clinica"><Arrow direction="down"/> EXPLORE A EXPERIÊNCIA</a><span>01 — AUREA / CONCEITO</span></div>
  </section>;
}
function Booking({ dialogRef }){
  const [sent,setSent]=useState(false);
  function submit(e){e.preventDefault(); const service=new FormData(e.currentTarget).get('service'); if(clinic.demo || !clinic.whatsapp){setSent(true);return;} window.open(`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de solicitar uma avaliação para '+service+'.')}`,'_blank','noopener,noreferrer');dialogRef.current.close();}
  return <dialog ref={dialogRef} className="a-dialog" onClose={()=>setSent(false)} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><div className="a-dialog-inner"><button className="a-close" aria-label="Fechar" onClick={()=>dialogRef.current.close()}>×</button><Mark className="a-dialog-mark"/><p className="a-eyebrow">SEU PRÓXIMO PASSO</p><h2>Solicite uma avaliação.</h2>{sent?<div role="status"><p>Fluxo de agendamento demonstrado com sucesso. Nenhuma informação foi enviada e nenhum horário foi reservado.</p><button className="a-btn" onClick={()=>dialogRef.current.close()}>Concluir <Arrow/></button></div>:<form onSubmit={submit}><p>{clinic.demo?'Este é um agendamento simulado. Nenhum dado pessoal é necessário.':'Escolha o motivo da consulta para iniciar o contato.'}</p><label htmlFor="a-service">Qual cuidado você procura?</label><select id="a-service" name="service" required defaultValue=""><option value="" disabled>Selecione uma opção</option>{clinic.services.map(s=><option key={s.n}>{s.title}</option>)}<option>Primeira avaliação</option></select><button className="a-btn" type="submit">{clinic.demo?'Simular solicitação':'Continuar no WhatsApp'} <Arrow/></button></form>}</div></dialog>
}
const clinicMenu = [
  ['Visão geral', '#clinica'],
  ['Nossa estrutura', '#estrutura'],
  ['Tecnologia e segurança', '#tecnologia'],
  ['Experiência do paciente', '#experiencia'],
  ['Perguntas frequentes', '#perguntas']
];

function ClinicMenu({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);
  return <div ref={root} className="a-clinic-nav" onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button type="button" ref={trigger} className="a-clinic-trigger" aria-expanded={open} aria-controls="a-clinic-subnav" onClick={() => setOpen(value => !value)}>
      A clínica <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>
    <div id="a-clinic-subnav" className="a-clinic-dropdown" hidden={!open}>
      {clinicMenu.map(([name, url], i) => <a key={url} href={url} onClick={() => { setOpen(false); onNavigate(); }}><span className="a-clinic-index">0{i+1}</span><span>{name}</span><span aria-hidden="true" className="a-clinic-arrow"><Arrow/></span></a>)}
    </div>
  </div>;
}

function ClinicDetails({ book }) {
  return <>
    <section className="a-structure a-pad" id="estrutura" aria-labelledby="a-structure-title">
      <Reveal className="a-clinic-heading">
        <p className="a-eyebrow">A CLÍNICA / NOSSA ESTRUTURA</p>
        <h2 id="a-structure-title">Um espaço feito <em>para acolher.</em></h2>
        <p>Ambientes pensados para que a visita ao dentista seja tranquila, desde a chegada até o atendimento.</p>
      </Reveal>
      <div className="a-structure-grid">
        <Reveal className="a-structure-card"><figure><img src="/media/dentista/clinica-recepcao.webp" alt="Recepção ilustrativa da clínica, com luz natural e acabamento em madeira" width="960" height="540" loading="lazy" decoding="async"/><figcaption>01 / RECEPÇÃO</figcaption></figure><h3>Bem-vindo à AUREA.</h3><p>Um ambiente agradável, com iluminação natural e espaços de espera confortáveis.</p></Reveal>
        <Reveal className="a-structure-card"><figure><img src="/media/dentista/clinica-consultorio.webp" alt="Consultório odontológico ilustrativo com cadeira e equipamentos" width="960" height="540" loading="lazy" decoding="async"/><figcaption>02 / CONSULTÓRIO</figcaption></figure><h3>Conforto em cada detalhe.</h3><p>Salas organizadas, com privacidade e estrutura voltada ao cuidado individualizado.</p></Reveal>
      </div>
    </section>
    <section className="a-technology a-pad" id="tecnologia" aria-labelledby="a-technology-title">
      <Reveal className="a-clinic-heading">
        <p className="a-eyebrow">A CLÍNICA / TECNOLOGIA E SEGURANÇA</p>
        <h2 id="a-technology-title">Cuidado com <em>precisão.</em></h2>
        <p>O conceito AUREA reúne planejamento, tecnologia e atenção à segurança em cada etapa da jornada.</p>
      </Reveal>
      <div className="a-technology-grid">
        {[
          ['01','Planejamento individualizado','Avaliação cuidadosa e recursos de diagnóstico indicados conforme as necessidades de cada paciente.'],
          ['02','Tecnologia odontológica','Recursos digitais e equipamentos de apoio ao planejamento e à comunicação durante o tratamento.'],
          ['03','Biossegurança','A proposta inclui processos de higienização, esterilização de instrumentos e organização do ambiente clínico.'],
          ['04','Atendimento humanizado','Escuta, explicação das alternativas e respeito ao ritmo de cada pessoa.']
        ].map(([n,title,description]) => <Reveal className="a-technology-card" key={n}><span>{n} /</span><h3>{title}</h3><p>{description}</p></Reveal>)}
      </div>
      <Reveal className="a-technology-cta"><button className="a-btn" onClick={book}>Conheça nossa proposta <Arrow/></button>{clinic.demo && <p>Ambientes e recursos ilustrativos deste projeto conceitual.</p>}</Reveal>
    </section>
  </>;
}

export default function Dentista(){
 const [menu,setMenu]=useState(false); const dialog=useRef(null);
 const book=()=>dialog.current?.showModal();
 useEffect(()=>{document.title='AUREA Odontologia | Experiência demonstrativa';},[]);
 const nav=[['Início','#inicio'],['A clínica','#clinica'],['Tratamentos','#tratamentos'],['Sobre nós','#sobre-nos'],['Contato','#contato']];
 return <div className="a-site"><header className="a-header"><a href="#inicio" aria-label="Aurea, início"><Brand/></a><button className="a-menu" aria-expanded={menu} aria-controls="a-nav" aria-label={menu?'Fechar menu':'Abrir menu'} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button><nav id="a-nav" className={menu?'a-nav open':'a-nav'}>{nav.map(([name,url])=>url==='#clinica'?<ClinicMenu key={url} onNavigate={()=>setMenu(false)}/>:<a href={url} key={url} onClick={()=>setMenu(false)}>{name}</a>)}<button className="a-nav-mobile" onClick={()=>{setMenu(false);book()}}>Agendar avaliação <Arrow/></button></nav><button className="a-header-cta" onClick={book}>Agendar avaliação <Arrow/></button></header>
 <main><CinematicHero book={book}/>


 <section className="a-about a-pad" id="clinica"><Reveal className="a-about-copy"><p className="a-eyebrow">01 / NOSSA ESSÊNCIA</p><h2>Seu sorriso.<br/><em>Sua história.</em></h2><p>Mais do que tratar dentes, acreditamos em compreender pessoas. A AUREA nasce como um conceito de odontologia que combina escuta, planejamento e um ambiente acolhedor.</p><a className="a-text-link" href="#tratamentos">Conheça nossos cuidados <Arrow/></a></Reveal><Reveal className="a-photo a-care-photo"><img src={clinic.careImage} alt="Imagem ilustrativa de atendimento odontológico" loading="lazy"/><span>PRECISÃO · ATENÇÃO · CUIDADO</span></Reveal></section>
 <ClinicDetails book={book}/>
 <section className="a-services a-pad" id="tratamentos"><Reveal className="a-section-head"><div><p className="a-eyebrow">02 / TRATAMENTOS</p><h2>Cuidado em<br/><em>cada detalhe.</em></h2></div><p>Possibilidades de tratamento planejadas de forma individual, sempre a partir de uma avaliação.</p></Reveal><div className="a-service-grid">{clinic.services.map(s=><Reveal key={s.n} className="a-service"><span>{s.n} /</span><h3>{s.title}</h3><p>{s.text}</p><button onClick={book} aria-label={`Solicitar avaliação de ${s.title}`}>Saiba mais <Arrow/></button></Reveal>)}</div></section>
 <section className="a-experience" id="experiencia" style={{backgroundImage:`linear-gradient(90deg,#101a19f2,#101a1966),url(${clinic.detailImage})`}}><Reveal><p className="a-eyebrow">03 / EXPERIÊNCIA AUREA</p><h2>Precisão que se vê.<br/><em>Cuidado que se sente.</em></h2><p>Da primeira conversa ao acompanhamento, cada etapa merece atenção.</p><button className="a-btn" onClick={book}>Conheça a proposta <Arrow/></button></Reveal></section>
 <section className="a-faq a-pad" id="perguntas"><Reveal><p className="a-eyebrow">04 / PERGUNTAS FREQUENTES</p><h2>Antes da<br/><em>primeira visita.</em></h2></Reveal><div>{clinic.faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
 <section className="a-founder a-pad" id="sobre-nos" aria-labelledby="a-founder-title">
   <Reveal className="a-founder-heading">
     <p className="a-eyebrow">CONHEÇA A FUNDADORA</p>
     <h2 id="a-founder-title">Por trás de <em>cada sorriso.</em></h2>
   </Reveal>
   <Reveal className="a-founder-profile">
     <figure className="a-founder-figure">
       <div className="a-founder-portrait">
         <img src={clinic.doctorImage} alt="Retrato ilustrativo da fundadora fictícia da AUREA" width="1536" height="2048" loading="lazy" decoding="async"/>
       </div>
       <figcaption>
         <h3>Dra. Helena Duarte</h3>
         <p>Cirurgiã-dentista · Fundadora da AUREA</p>
       </figcaption>
     </figure>
     <div className="a-founder-story">
       <span className="a-founder-rule" aria-hidden="true"/>
       <h4>Nossa história</h4>
       <p>Desde o início da sua trajetória na odontologia, a Dra. Helena Duarte acreditava que cuidar de um sorriso era também uma forma de cuidar de uma história. O contato com pacientes que chegavam ao consultório com medo ou insegurança despertou nela o desejo de construir um espaço onde cada pessoa pudesse se sentir acolhida e ouvida.</p>
       <p>Foi desse propósito que nasceu a AUREA Odontologia, em Alphaville. A clínica foi idealizada para reunir conhecimento técnico, planejamento individualizado e um atendimento próximo, em um ambiente tranquilo e preparado para respeitar o tempo de cada paciente.</p>
       <p>À frente da AUREA, Helena conduz seu trabalho com uma convicção: a confiança começa na primeira conversa. Cada tratamento é pensado a partir das necessidades de quem chega, com atenção à saúde, ao bem-estar e à naturalidade do sorriso.</p>
       <blockquote>“Antes de cuidar de um sorriso, é preciso conhecer a pessoa que existe por trás dele.”</blockquote>
       <button className="a-btn" onClick={book}>Agende sua avaliação <Arrow/></button>
       {clinic.demo && <p className="a-founder-demo">Perfil e história fictícios para demonstração do site.</p>}
     </div>
   </Reveal>
 </section>
 <section className="a-contact a-pad" id="contato"><Reveal><Mark/><p className="a-eyebrow">05 / VAMOS CONVERSAR</p><h2>O próximo sorriso<br/><em>começa aqui.</em></h2><p>{clinic.location} · Localização ilustrativa</p><button className="a-btn" onClick={book}>Solicitar avaliação <Arrow/></button></Reveal></section></main><footer className="a-footer"><Brand/><p>Projeto conceitual fictício. Imagens ilustrativas. Não representa uma clínica real.</p><span>DESIGN BY LS TECNOLOGIA</span></footer><button className="a-float" onClick={book} aria-label="Abrir agendamento demonstrativo"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z" stroke="currentColor" strokeWidth="1.6"/><path d="M8 11.5h8M8 15h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"/></svg></button><Booking dialogRef={dialog}/></div>
}
