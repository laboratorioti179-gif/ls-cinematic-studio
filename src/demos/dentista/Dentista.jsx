import { useEffect, useRef, useState } from 'react';
import Reveal from '../../components/Reveal.jsx';
import { clinic } from './data.js';
import './dentista.css';
function Mark({ className = '' }) { return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M40 16C26 5 8 13 11 32c2 15 10 33 15 32 6-1 3-24 14-24s8 23 14 24c5 1 13-17 15-32C72 13 54 5 40 16Z" stroke="currentColor" strokeWidth="1.8"/><path d="M25 15q15 13 30 0" stroke="currentColor" strokeWidth="1.3"/></svg>; }
function Brand(){return <span className="a-brand"><Mark/><span>AUREA<small>ODONTOLOGIA</small></span></span>}
function Arrow(){return <span aria-hidden="true">↗</span>}
function CinematicHero({ book }) {
  const track = useRef(null);
  const hero = useRef(null);
  const video = useRef(null);
  const [staticMode, setStaticMode] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData));
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setStaticMode(media.matches || Boolean(navigator.connection?.saveData));
    media.addEventListener?.('change', change);
    return () => media.removeEventListener?.('change', change);
  }, []);
  useEffect(() => {
    const section = track.current;
    const stage = hero.current;
    const el = video.current;
    if (!section || !stage || staticMode || !el) return;
    let raf = 0, target = 0, lastProgress = -1;
    let x = 0, y = 0;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const render = () => {
      raf = 0;
      const range = Math.max(1, section.offsetHeight - stage.offsetHeight);
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const progress = Math.max(0, Math.min(1, (stickyTop - section.getBoundingClientRect().top) / range));
      if (Math.abs(progress - lastProgress) > .0005) {
        stage.style.setProperty('--a-progress', String(progress));
        lastProgress = progress;
      }
      stage.style.setProperty('--ax', `${x}px`);
      stage.style.setProperty('--ay', `${y}px`);
      if (Number.isFinite(el.duration) && el.duration > 0 && el.readyState >= 1) {
        target = progress * Math.max(0, el.duration - 0.06);
        // Keep only the newest scroll target; avoid flooding mobile video decoders.
        if (!el.seeking && Math.abs(el.currentTime - target) >= .038) {
          try { el.currentTime = target; } catch { /* Poster remains available. */ }
        }
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(render); };
    const move = (e) => {
      const rect = stage.getBoundingClientRect();
      x = ((e.clientX - rect.left) / rect.width - .5) * 18;
      y = ((e.clientY - rect.top) / rect.height - .5) * 12;
      schedule();
    };
    const leave = () => { x = 0; y = 0; schedule(); };
    el.pause();
    el.addEventListener('loadedmetadata', schedule);
    el.addEventListener('loadeddata', schedule);
    el.addEventListener('seeked', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    if (finePointer) {
      stage.addEventListener('pointermove', move, { passive: true });
      stage.addEventListener('pointerleave', leave);
    }
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('loadedmetadata', schedule);
      el.removeEventListener('loadeddata', schedule);
      el.removeEventListener('seeked', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
    };
  }, [staticMode]);
  return <section ref={track} id="inicio" className={`a-cinema-scroll${staticMode ? ' a-cinema-static' : ''}`} aria-label="Apresentação">
    <div ref={hero} className="a-hero a-cinema a-owner-hero">
      <div className="a-cinema-stage" aria-hidden="true">
        <div className="a-cinema-background">
          <img className="a-cinema-frame" src={clinic.heroImage} alt="" fetchPriority="high"/>
          {!staticMode && <video ref={video} className={`a-cinema-video${videoReady ? ' is-playing' : ''}`} src={clinic.heroVideo} poster={clinic.heroImage} muted playsInline preload="auto" disablePictureInPicture disableRemotePlayback onLoadedData={()=>setVideoReady(true)} onCanPlay={()=>setVideoReady(true)} onError={()=>{setVideoReady(false);setStaticMode(true)}}/>}
        </div>
        <div className="a-cinema-shade"/>
        <div className="a-owner-position">
          <div className="a-owner-portrait">
            <img src={clinic.doctorImage} alt="" decoding="async" fetchPriority="high"/>
          </div>
        </div>
        <div className="a-owner-ground"/>
      </div>
      <div className="a-hero-content"><p className="a-eyebrow"><span/> ODONTOLOGIA CONTEMPORÂNEA · ALPHAVILLE</p><h1>A arte de<br/>transformar<br/><em>sorrisos.</em></h1><p className="a-hero-desc">Um novo olhar sobre a odontologia. Cuidado individualizado, tecnologia e atenção em cada detalhe.</p><button className="a-btn" onClick={book}>Agende sua avaliação <Arrow/></button></div>
      <div className="a-hero-foot"><a href="#clinica">↓ &nbsp; EXPLORE A EXPERIÊNCIA</a><span>01 — AUREA / CONCEITO</span></div>
      {!staticMode && <div className="a-scroll-indicator" aria-hidden="true"><span>ROLE PARA EXPLORAR</span><div><i/></div></div>}
    </div>
  </section>;
}
function Booking({ dialogRef }){
  const [sent,setSent]=useState(false);
  function submit(e){e.preventDefault(); const service=new FormData(e.currentTarget).get('service'); if(clinic.demo || !clinic.whatsapp){setSent(true);return;} window.open(`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de solicitar uma avaliação para '+service+'.')}`,'_blank','noopener,noreferrer');dialogRef.current.close();}
  return <dialog ref={dialogRef} className="a-dialog" onClose={()=>setSent(false)} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><div className="a-dialog-inner"><button className="a-close" aria-label="Fechar" onClick={()=>dialogRef.current.close()}>×</button><Mark className="a-dialog-mark"/><p className="a-eyebrow">SEU PRÓXIMO PASSO</p><h2>Solicite uma avaliação.</h2>{sent?<div role="status"><p>Fluxo de agendamento demonstrado com sucesso. Nenhuma informação foi enviada e nenhum horário foi reservado.</p><button className="a-btn" onClick={()=>dialogRef.current.close()}>Concluir <Arrow/></button></div>:<form onSubmit={submit}><p>{clinic.demo?'Este é um agendamento simulado. Nenhum dado pessoal é necessário.':'Escolha o motivo da consulta para iniciar o contato.'}</p><label htmlFor="a-service">Qual cuidado você procura?</label><select id="a-service" name="service" required defaultValue=""><option value="" disabled>Selecione uma opção</option>{clinic.services.map(s=><option key={s.n}>{s.title}</option>)}<option>Primeira avaliação</option></select><button className="a-btn" type="submit">{clinic.demo?'Simular solicitação':'Continuar no WhatsApp'} <Arrow/></button></form>}</div></dialog>
}
export default function Dentista(){
 const [menu,setMenu]=useState(false); const dialog=useRef(null);
 const book=()=>dialog.current?.showModal();
 useEffect(()=>{document.title='AUREA Odontologia | Experiência demonstrativa';},[]);
 const nav=[['Início','#inicio'],['A clínica','#clinica'],['Tratamentos','#tratamentos'],['Contato','#contato']];
 return <div className="a-site"><header className="a-header"><a href="#inicio" aria-label="Aurea, início"><Brand/></a><button className="a-menu" aria-expanded={menu} aria-controls="a-nav" aria-label={menu?'Fechar menu':'Abrir menu'} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button><nav id="a-nav" className={menu?'a-nav open':'a-nav'}>{nav.map(([name,url])=><a href={url} key={url} onClick={()=>setMenu(false)}>{name}</a>)}<button className="a-nav-mobile" onClick={()=>{setMenu(false);book()}}>Agendar avaliação ↗</button></nav><button className="a-header-cta" onClick={book}>Agendar avaliação <Arrow/></button></header>
 <main><CinematicHero book={book}/>
 <section className="a-about a-pad" id="clinica"><Reveal className="a-about-copy"><p className="a-eyebrow">01 / NOSSA ESSÊNCIA</p><h2>Seu sorriso.<br/><em>Sua história.</em></h2><p>Mais do que tratar dentes, acreditamos em compreender pessoas. A AUREA nasce como um conceito de odontologia que combina escuta, planejamento e um ambiente acolhedor.</p><a className="a-text-link" href="#tratamentos">Conheça nossos cuidados <Arrow/></a></Reveal><Reveal className="a-photo a-care-photo"><img src={clinic.careImage} alt="Imagem ilustrativa de atendimento odontológico" loading="lazy"/><span>PRECISÃO · ATENÇÃO · CUIDADO</span></Reveal></section>
 <section className="a-services a-pad" id="tratamentos"><Reveal className="a-section-head"><div><p className="a-eyebrow">02 / TRATAMENTOS</p><h2>Cuidado em<br/><em>cada detalhe.</em></h2></div><p>Possibilidades de tratamento planejadas de forma individual, sempre a partir de uma avaliação.</p></Reveal><div className="a-service-grid">{clinic.services.map(s=><Reveal key={s.n} className="a-service"><span>{s.n} /</span><h3>{s.title}</h3><p>{s.text}</p><button onClick={book} aria-label={`Solicitar avaliação de ${s.title}`}>Saiba mais <Arrow/></button></Reveal>)}</div></section>
 <section className="a-experience" style={{backgroundImage:`linear-gradient(90deg,#101a19f2,#101a1966),url(${clinic.detailImage})`}}><Reveal><p className="a-eyebrow">03 / EXPERIÊNCIA AUREA</p><h2>Precisão que se vê.<br/><em>Cuidado que se sente.</em></h2><p>Da primeira conversa ao acompanhamento, cada etapa merece atenção.</p><button className="a-btn" onClick={book}>Conheça a proposta <Arrow/></button></Reveal></section>
 <section className="a-faq a-pad"><Reveal><p className="a-eyebrow">04 / PERGUNTAS FREQUENTES</p><h2>Antes da<br/><em>primeira visita.</em></h2></Reveal><div>{clinic.faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
 <section className="a-contact a-pad" id="contato"><Reveal><Mark/><p className="a-eyebrow">05 / VAMOS CONVERSAR</p><h2>O próximo sorriso<br/><em>começa aqui.</em></h2><p>{clinic.location} · Localização ilustrativa</p><button className="a-btn" onClick={book}>Solicitar avaliação <Arrow/></button></Reveal></section></main><footer className="a-footer"><Brand/><p>Projeto conceitual fictício. Imagens ilustrativas. Não representa uma clínica real.</p><span>DESIGN BY LS TECNOLOGIA</span></footer><button className="a-float" onClick={book} aria-label="Abrir agendamento demonstrativo"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z" stroke="currentColor" strokeWidth="1.6"/><path d="M8 11.5h8M8 15h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"/></svg></button><Booking dialogRef={dialog}/></div>
}
