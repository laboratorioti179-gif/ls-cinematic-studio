import React, { useEffect, useRef, useState } from 'react';
import PixelReveal from './PixelReveal.jsx';
import './arquitetura.css';

const media = '/media/arquitetura/';
const photo = media + 'casa-horizonte.webp';
const plan = media + 'planta-horizonte.webp';
const interior = media + 'interior-horizonte.webp';
const services = [
  ['01', 'Arquitetura residencial', 'Residências projetadas a partir dos hábitos, da luz e da relação com a paisagem.'],
  ['02', 'Interiores', 'Materialidade, proporção e atmosfera em espaços que traduzem a identidade de quem os vive.'],
  ['03', 'Projeto integrado', 'Do estudo conceitual ao detalhamento, cada decisão nasce de uma visão de conjunto.']
];
const steps = [
  ['Escuta', 'Conhecer o lugar, o estilo de vida e as possibilidades do projeto.'],
  ['Conceito', 'Transformar desejos em uma linguagem espacial, com estudos e volumetria.'],
  ['Desenvolvimento', 'Aprofundar materiais, soluções e detalhes em um projeto coerente.']
];

export default function Arquitetura() {
  const siteRef = useRef(null);
  const [menu, setMenu] = useState(false);
  const [interest, setInterest] = useState('Arquitetura residencial');
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    const title = document.title;
    document.title = 'ATELIÊ VÉRTICE — Arquitetura e Interiores';
    return () => { document.title = title; };
  }, []);
  // Animate below-the-fold copy only when it enters the viewport, once per visit.
  // Browsers without IntersectionObserver and reduced-motion users see content immediately.
  useEffect(() => {
    const root = siteRef.current;
    if (!root || !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = root.querySelectorAll('[data-at-scroll]');
    root.classList.add('at-motion-ready');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('at-in-view');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.10, rootMargin: '0px 0px -24px 0px' });
    targets.forEach(target => observer.observe(target));
    return () => { observer.disconnect(); root.classList.remove('at-motion-ready'); };
  }, []);
  const closeMenu = () => setMenu(false);
  return (
    <main ref={siteRef} className="at-site" id="inicio">
      <header className="at-header">
        <a className="at-logo" href="#inicio" aria-label="Ateliê Vértice, início"><span className="at-mark" aria-hidden="true"><i/><i/><i/></span><span>VÉRTICE<small>ATELIÊ DE ARQUITETURA</small></span></a>
        <nav className={'at-nav' + (menu ? ' at-menu-open' : '')} aria-label="Navegação principal" id="at-nav">
          <a href="#projeto" onClick={closeMenu}>Projeto</a><a href="#studio" onClick={closeMenu}>Estúdio</a><a href="#servicos" onClick={closeMenu}>Serviços</a>
          <a className="at-mobile-contact" href="#contato" onClick={closeMenu}>Contato ↗</a>
        </nav>
        <a className="at-header-cta" href="#contato">Vamos conversar <span>↗</span></a>
        <button className="at-menu-button" type="button" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} aria-controls="at-nav" onClick={() => setMenu(v => !v)}>{menu ? '×' : '☰'}</button>
      </header>
      <section className="at-hero at-shell" id="projeto">
        <div className="at-hero-heading">
          <div>
            <p className="at-eyebrow at-hero-eyebrow"><span/> Arquitetura · Interiores · Projetos</p>
            <h1 className="at-hero-title"><span className="at-title-line at-title-left">Arquitetura que</span><em className="at-title-line at-title-right">dá forma à vida.</em></h1>
          </div>
          <div className="at-hero-copy">
            <p>Arquitetura residencial e interiores. Do primeiro traço à última luz, criamos espaços que transformam a forma de viver.</p>
            <a href="#estudo" className="at-text-link">Conheça a Casa Horizonte <span>↓</span></a>
          </div>
        </div>
        <PixelReveal photo={photo} plan={plan}/>
      </section>

      <section className="at-shell at-project" id="estudo">
        <div data-at-scroll="left">
          <p className="at-eyebrow"><span/> Projeto em destaque</p>
          <h2>Casa <em>Horizonte.</em></h2>
        </div>
        <div className="at-project-description" data-at-scroll="right"><p>Uma residência que dissolve os limites entre interior e exterior. Planos horizontais, transparência e matéria natural criam uma experiência de pausa, silêncio e conexão.</p><p className="at-project-note">Residência fictícia • Estudo conceitual de arquitetura</p></div>
        <div className="at-project-facts" data-at-scroll="up">
          <div><small>Tipologia</small><strong>Residencial</strong></div><div><small>Conceito</small><strong>Integração à paisagem</strong></div><div><small>Materialidade</small><strong>Concreto, madeira e vidro</strong></div>
        </div>
      </section>
      <section className="at-interior" id="studio">
        <div className="at-interior-visual" data-at-scroll="left"><img src={interior} alt="Estudo de interior contemporâneo com madeira, concreto, mobiliário neutro e luz natural." loading="lazy"/></div>
        <div className="at-interior-copy" data-at-scroll="right">
          <p className="at-eyebrow"><span/> O estúdio</p>
          <h2>Forma.<br/>Matéria.<br/><em>Emoção.</em></h2>
          <p>Acreditamos que arquitetura não é apenas a construção de espaços. É a criação de experiências: o modo como a luz toca uma parede, como a paisagem entra pela janela, como um ambiente acolhe quem chega.</p>
          <a className="at-text-link" href="#servicos">Nossa abordagem <span>↓</span></a>
        </div>
      </section>

      <section className="at-shell at-services" id="servicos">
        <div className="at-section-heading" data-at-scroll="left"><p className="at-eyebrow"><span/> O que fazemos</p><h2>Do conceito <em>à realidade.</em></h2></div>
        <div className="at-service-grid">{services.map(([n,title,description],i) => <article key={n} data-at-scroll={i === 1 ? "up" : i === 0 ? "left" : "right"}><span className="at-service-num">{n}</span><h3>{title}</h3><p>{description}</p><a href="#contato" onClick={() => { setInterest(title); setSubmitted(false); }}>Conversar sobre o projeto <span>↗</span></a></article>)}</div>
      </section>
      <section className="at-process at-shell">
        <div data-at-scroll="left"><p className="at-eyebrow"><span/> Nosso processo</p><h2>Todo espaço começa<br/> <em>com uma intenção.</em></h2></div>
        <div className="at-process-list" data-at-scroll="right">{steps.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
      </section>
      <section className="at-contact at-shell" id="contato">
        <div data-at-scroll="left"><p className="at-eyebrow"><span/> Vamos criar juntos</p><h2>Seu próximo espaço<br/><em>começa aqui.</em></h2><p>Conte um pouco sobre o que você imagina para seu projeto.</p></div>
        <form data-at-scroll="right" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
          <label htmlFor="at-interest">Qual é o seu projeto?</label>
          <select id="at-interest" value={interest} onChange={e=>{setInterest(e.target.value);setSubmitted(false)}}>{services.map(([,title])=><option key={title}>{title}</option>)}<option>Outro projeto</option></select>
          <label htmlFor="at-message">Conte sua ideia (opcional)</label>
          <textarea id="at-message" placeholder="Ex.: Uma casa integrada à natureza..." rows="3" onChange={()=>setSubmitted(false)}/>
          <button type="submit" className="at-submit">Iniciar conversa <span>↗</span></button>
          <p className="at-demo-note" role="status">{submitted ? 'Demonstração concluída! Nenhuma informação foi transmitida. Em um site real, este formulário se conectaria ao atendimento do arquiteto.' : 'Experiência demonstrativa. Nenhuma informação é transmitida.'}</p>
        </form>
      </section>
      <footer className="at-footer at-shell">
        <a href="#inicio" className="at-logo"><span className="at-mark" aria-hidden="true"><i/><i/><i/></span><span>VÉRTICE<small>ATELIÊ DE ARQUITETURA</small></span></a>
        <p>Marca e projetos fictícios · Demonstração pela LS Tecnologia.</p>
        <a href="/">Portfólio LS <span>↗</span></a>
      </footer>
    </main>
  );
}
