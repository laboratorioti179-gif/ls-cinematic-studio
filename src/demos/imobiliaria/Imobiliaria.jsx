import React,{useEffect,useState} from 'react';
import Panorama360 from './Panorama360.jsx';
import './imobiliaria.css';

const media='/media/imobiliaria/';
const scenes=[
  {id:'living',name:'Living integrado',image:media+'altana-living-360.webp',yaw:0,pitch:0,fov:65},
  {id:'terraco',name:'Terraço & piscina',image:media+'altana-terraco-360.webp',yaw:15,pitch:0,fov:65},
  {id:'suite',name:'Suíte master',image:media+'altana-suite-360.webp',yaw:0,pitch:0,fov:65}
];
const specs=[['420','m² de área construída'],['4','suítes'],['4','vagas'],['1','piscina privativa']];

export default function Imobiliaria(){
  const [menu,setMenu]=useState(false);
  const [submitted,setSubmitted]=useState(false);
  useEffect(()=>{const old=document.title;document.title='ALTANA | Imóveis exclusivos';return()=>{document.title=old;};},[]);
  return <main className="im-site" id="inicio">
    <header className="im-header">
      <a className="im-logo" href="#inicio" aria-label="Altana imóveis, início"><span className="im-logo-mark" aria-hidden="true"><i/><i/><i/></span><span>ALTANA<small>IMÓVEIS EXCLUSIVOS</small></span></a>
      <nav id="im-nav" aria-label="Menu principal" className={menu?'im-nav im-nav-open':'im-nav'}>
        <a href="#imovel" onClick={()=>setMenu(false)}>O imóvel</a>
        <a href="#visita" onClick={()=>setMenu(false)}>Visita 360°</a>
        <a href="#detalhes" onClick={()=>setMenu(false)}>Diferenciais</a>
        <a href="#contato" onClick={()=>setMenu(false)}>Contato</a>
      </nav>
      <a href="#contato" className="im-header-cta">Agendar visita <span>↗</span></a>
      <button className="im-menu-button" aria-controls="im-nav" aria-expanded={menu} aria-label={menu?'Fechar menu':'Abrir menu'} onClick={()=>setMenu(v=>!v)}>{menu?'×':'☰'}</button>
    </header>
    <section className="im-hero" id="imovel">
      <div className="im-hero-inner im-shell">
        <div className="im-hero-copy">
          <p className="im-kicker"><i/> IMÓVEIS DE ALTO PADRÃO</p>
          <h1>Encontre o <span>seu próximo</span> <em>lar.</em></h1>
          <p className="im-hero-subtitle">Viva a experiência de conhecer um imóvel por dentro, antes mesmo de marcar a primeira visita.</p>
          <div className="im-hero-actions">
            <a className="im-primary im-hero-button" href="#visita"><span className="im-360-icon">360°</span> Iniciar visita virtual <span>↗</span></a>
            <a className="im-secondary" href="#propriedade">Ver detalhes <span>↓</span></a>
          </div>
          <div className="im-hero-foot"><span className="im-mini-tour">360°</span><p><strong>Visita virtual interativa</strong><small>3 ambientes para explorar</small></p></div>
        </div>
        <div className="im-hero-visual">
          <img className="im-hero-image" src={media+'altana-fachada.webp'} alt="Residência fictícia contemporânea, com fachada em pedra, madeira e jardim tropical." fetchPriority="high"/>
          <div className="im-property-tag"><div><span>RESIDÊNCIA EM DESTAQUE</span><strong>Casa Altana</strong><small>Residência conceitual · Alto padrão</small></div><a href="#visita" aria-label="Explorar a Casa Altana em 360 graus" className="im-tag-arrow">↗</a></div>
        </div>
      </div>
    </section>
    <section className="im-property im-shell" id="propriedade">
      <div><p className="im-kicker"><i/> O imóvel em detalhes</p><h2>Conheça a Casa Altana.</h2></div>
      <p>Uma residência que integra arquitetura contemporânea, conforto e natureza. Ambientes amplos, materiais naturais e uma área de lazer pensada para viver momentos especiais.</p>
      <div className="im-specs">{specs.map(([number,label])=><div key={label}><strong>{number}</strong><small>{label}</small></div>)}</div>
    </section>
    <section className="im-tour-section im-shell" id="visita">
      <div className="im-section-heading"><div><p className="im-kicker"><i/> Tour virtual 360°</p><h2>Abra as portas.<br/> <em>Explore cada ambiente.</em></h2></div><p>Arraste a imagem para olhar em todas as direções. Alterne os ambientes, aproxime os detalhes e explore a residência em 360°.</p></div>
      <Panorama360 scenes={scenes}/>
      <p className="im-tour-caption">Tour virtual de três ambientes conceituais. Use o mouse, o toque ou as setas do teclado; no celular, deslize fora do panorama para continuar a página.</p>
    </section>
    <section className="im-difference im-shell" id="detalhes">
      <div className="im-difference-photo"><img src={media+'altana-fachada.webp'} alt="Detalhe da fachada e área externa da residência Altana." loading="lazy"/></div>
      <div className="im-difference-copy"><p className="im-kicker"><i/> O que torna especial</p><h2>O espaço certo para <em>viver bem.</em></h2>
        <ul><li><strong>Integração à natureza</strong><span>Grandes aberturas e paisagismo que conectam os espaços.</span></li><li><strong>Conforto e privacidade</strong><span>Suítes e ambientes acolhedores para toda a família.</span></li><li><strong>Lazer exclusivo</strong><span>Terraço, piscina e espaços de convivência integrados.</span></li></ul>
        <a href="#contato" className="im-text-link">Conheça a experiência de uma visita <span>↗</span></a>
      </div>
    </section>
    <section className="im-contact im-shell" id="contato">
      <div><p className="im-kicker"><i/> Seu próximo endereço</p><h2>Vamos marcar <em>uma visita?</em></h2><p>Converse com a equipe e agende uma visita à propriedade.</p></div>
      <form onSubmit={e=>{e.preventDefault();setSubmitted(true);}}>
        <label htmlFor="im-name">Seu nome</label><input id="im-name" placeholder="Como podemos chamar você?" required onChange={()=>setSubmitted(false)}/>
        <label htmlFor="im-interest">Como podemos ajudar?</label>
        <select id="im-interest" onChange={()=>setSubmitted(false)}><option>Gostaria de conhecer a Casa Altana</option><option>Quero conhecer outros imóveis</option><option>Quero falar com um consultor</option></select>
        <button className="im-primary" type="submit">Solicitar contato <span>↗</span></button>
        <p role="status" className="im-demo-note">{submitted?'Solicitação demonstrativa concluída. Nenhum dado foi enviado.':'Demonstração: este formulário não envia dados.'}</p>
      </form>
    </section>
    <footer className="im-footer im-shell"><a className="im-logo" href="#inicio"><span className="im-logo-mark" aria-hidden="true"><i/><i/><i/></span><span>ALTANA<small>IMÓVEIS EXCLUSIVOS</small></span></a><p>Marca, imóvel, medidas e imagens fictícios. Experiência demonstrativa da LS Tecnologia.</p><a href="/">Portfólio LS ↗</a></footer>
  </main>;
}
