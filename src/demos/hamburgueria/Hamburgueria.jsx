import React,{useEffect,useRef,useState} from 'react';
import './hamburgueria.css';

const media='/media/hamburgueria/';
const items=[
  {id:'salada',name:'X-Salada da Brasa',description:'Hambúrguer de carne, queijo derretido, alface crespa, tomate e pão com gergelim.',price:29.90,image:'x-salada.webp'},
  {id:'smash',name:'Duplo Incêndio',description:'Dois smash burgers, cheddar, picles, cebola caramelizada e pão brioche.',price:39.90,image:'smash.webp'},
  {id:'bacon',name:'Bacon Fumaça',description:'Carne na brasa, bacon crocante, queijo defumado, cebola e barbecue.',price:36.90,image:'bacon.webp'},
  {id:'frango',name:'Frango Crocante',description:'Frango empanado, alface, cebola roxa e molho cremoso no pão brioche.',price:31.90,image:'frango.webp'}
];
const money=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
// Transparent food photography sprites; layout uses the same 840-unit stage as the original.
const bread={name:'Pão inferior',x:134,y:1305,w:738,h:218,top:575};
const meat={name:'Carne na brasa',x:142,y:1035,w:726,h:244,top:442};
const cheese={name:'Queijo',x:128,y:824,w:745,h:205,top:389};
const tomato={name:'Tomate',x:139,y:584,w:726,h:199,top:324};
const lettuce={name:'Alface',x:112,y:333,w:798,h:208,top:257};
const bun={name:'Pão superior',x:147,y:11,w:723,h:280,top:134,topBun:true};
// New transparent bacon, pickle and onion photographs.
const bacon={name:'Bacon crocante',sheet:'extras.webp',x:45,y:234,w:935,h:259,displayW:755,displayH:155,top:278};
const pickles={name:'Picles',sheet:'extras.webp',x:62,y:700,w:901,h:212,displayW:730,displayH:112,top:200};
const onion={name:'Cebola caramelizada',sheet:'extras.webp',x:69,y:1120,w:891,h:233,displayW:725,displayH:112,top:332};
const burgers=[
  {id:'bacon',name:'Bacon Fumaça',position:'left',offset:.08,first:1,layers:[
    bread,meat,cheese,onion,bacon,{...bun,top:112}
  ]},
  {id:'salada',name:'X-Salada da Brasa',position:'center',offset:0,first:-1,layers:[
    bread,meat,cheese,tomato,lettuce,bun
  ]},
  {id:'smash',name:'Duplo Incêndio',position:'right',offset:.16,first:-1,layers:[
    bread,{...meat,top:468,displayH:166},
    {...cheese,top:414,displayH:128},
    {...meat,top:340,displayH:166},
    {...cheese,top:286,displayH:128},
    {...pickles,top:246,displayH:82},
    {...onion,top:200,displayH:84},
    {...bun,top:36}
  ]}
];
function BurgerAssembly(){
  const [run,setRun]=useState(0);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    let cancelled=false;
    const preload=name=>new Promise((resolve,reject)=>{
      const img=new Image();img.onload=resolve;img.onerror=reject;img.src=media+name;
    });
    Promise.all(['ingredientes.webp','extras.webp'].map(preload))
      .then(()=>{if(!cancelled)setReady(true)})
      .catch(()=>{if(!cancelled)setFailed(true)});
    return()=>{cancelled=true};
  },[]);
  return <div className="pb-assembly">
    <div className="pb-assembly-glow" aria-hidden="true"/>
    <div className="pb-stage pb-trio-stage" role="img" aria-label="Três lanches: Bacon Fumaça, X-Salada da Brasa e Duplo Incêndio, montados ingrediente por ingrediente">
      <div key={run} className="pb-stack" aria-hidden="true">
        {burgers.map(burger=><div key={burger.id} className={'pb-burger pb-burger-'+burger.position}>
          {ready&&!failed?<><div className="pb-burger-shadow"/>
            {burger.layers.map((layer,i)=>{
              const w=layer.displayW||layer.w,h=layer.displayH||layer.h;
              const delay=burger.offset+i*(1.05/(burger.layers.length-1));
              return <div key={i+'-'+layer.name} className={layer.topBun?"pb-layer pb-layer-top":"pb-layer"} style={{
                width:(w/840*100)+'%',height:(h/840*100)+'%',
                left:((840-w)/2/840*100)+'%',top:(layer.top/840*100)+'%',
                zIndex:i+1,'--delay':delay+'s','--direction':burger.first*(i%2===0?1:-1)
              }}><img src={media+(layer.sheet||'ingredientes.webp')} draggable="false" alt="" style={{
                width:((layer.sheetW||1024)/layer.w*100)+'%',height:((layer.sheetH||1536)/layer.h*100)+'%',
                left:(-layer.x/layer.w*100)+'%',top:(-layer.y/layer.h*100)+'%'
              }}/></div>
            })}
          </>:<img className="pb-stage-fallback" alt="" src={media+items.find(item=>item.id===burger.id).image}/>}
        </div>)}
      </div>
    </div>
    <div className="pb-assembly-footer">
      <div><span className="pb-assembly-caption">OS CLÁSSICOS DA CASA</span><strong>Bacon · X-Salada · Duplo</strong></div>
      <button type="button" className="pb-replay" onClick={()=>setRun(v=>v+1)} disabled={!ready||failed} aria-label="Repetir montagem dos três lanches"><span aria-hidden="true">↻</span> Rever montagem</button>
    </div>
  </div>;
}

// The separate X-salada stays beside the page content, not in a scroll-blocking hero.
const sideLayers=[
  {...bread,top:465,openTop:1173},
  {...meat,top:332,openTop:913},
  {...cheese,top:279,openTop:693},
  {...tomato,top:214,openTop:478},
  {...lettuce,top:147,openTop:259},
  {...bun,top:24,openTop:8}
];
function ScrollingBurger({contentRef}){
  const railRef=useRef(null);
  const stickyRef=useRef(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const content=contentRef.current,rail=railRef.current,sticky=stickyRef.current;
    if(!content||!rail||!sticky)return;
    let frame=0;
    const clamp=n=>Math.max(0,Math.min(1,n));
    function update(){
      frame=0;
      const rect=content.getBoundingClientRect();
      const top=parseFloat(getComputedStyle(sticky).top)||0;
      // Map the whole remaining page to the six-layer sequence, reaching full separation near the footer.
      const travel=Math.max(1,rect.height-window.innerHeight+top);
      const raw=clamp((top-rect.top)/travel);
      const eased=raw*raw*(3-2*raw);
      rail.style.setProperty('--explode',eased.toFixed(5));
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;
    observer?.observe(content);
    return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);observer?.disconnect();if(frame)cancelAnimationFrame(frame)};
  },[contentRef]);
  return <aside className="pb-side-rail" ref={railRef} aria-label="X-Salada da Brasa interativo">
    <div className="pb-side-sticky" ref={stickyRef}>
      <div className="pb-side-heading"><strong>X-SALADA DA BRASA</strong><span>Role para abrir as camadas</span></div>
      <div className="pb-side-visual" role="img" aria-label="Hambúrguer que se separa em pão, alface, tomate, queijo, carne e pão inferior conforme a rolagem">
        <div className="pb-side-stage" aria-hidden="true">
          {failed?<img className="pb-stage-fallback" src={media+'x-salada.webp'} alt=""/>:
          <div className="pb-side-stack">
            <div className="pb-side-shadow"/>
            {sideLayers.map((layer,i)=><div key={layer.name} className={'pb-layer pb-side-layer'+(layer.topBun?' pb-layer-top':'')} style={{
              width:(layer.w/840*100)+'%',height:(layer.h/840*100)+'%',
              left:((840-layer.w)/2/840*100)+'%',
              top:'calc('+layer.top/840*100+'% + var(--explode) * '+(layer.openTop-layer.top)/840*100+'%)',
              zIndex:i+1
            }}><img src={media+'ingredientes.webp'} alt="" draggable="false" onError={()=>setFailed(true)} style={{
              width:(1024/layer.w*100)+'%',height:(1536/layer.h*100)+'%',
              left:(-layer.x/layer.w*100)+'%',top:(-layer.y/layer.h*100)+'%'
            }}/></div>)}
          </div>}
        </div>
      </div>
    </div>
  </aside>;
}

export default function Hamburgueria(){
  const [menu,setMenu]=useState(false);
  const [cart,setCart]=useState({});
  const [open,setOpen]=useState(false);
  const [finished,setFinished]=useState(false);
  const dialog=useRef(null);
  const contentRef=useRef(null);
  const total=items.reduce((sum,item)=>sum+item.price*(cart[item.id]||0),0);
  const count=Object.values(cart).reduce((sum,n)=>sum+n,0);
  useEffect(()=>{const old=document.title;document.title='PONTO BRASA | Hamburgueria artesanal';return()=>{document.title=old}},[]);
  useEffect(()=>{
    const el=dialog.current;if(!el)return;
    if(open&&!el.open)el.showModal();else if(!open&&el.open)el.close();
    if(!open)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';
    return()=>{document.body.style.overflow=old};
  },[open]);
  function adjust(id,n){
    setFinished(false);
    setCart(old=>{const next={...old};const q=Math.max(0,(old[id]||0)+n);if(q)next[id]=q;else delete next[id];return next});
  }
  function add(id){adjust(id,1);setOpen(true)}
  function close(){setOpen(false)}
  return <main className="pb-site" id="inicio">
    <header className="pb-header">
      <a className="pb-logo" href="#inicio" aria-label="Ponto Brasa, início"><span className="pb-logo-icon" aria-hidden="true">✹</span><span>PONTO<span className="pb-logo-orange">BRASA</span><small>HAMBURGUERIA ARTESANAL</small></span></a>
      <nav className={menu?'pb-nav pb-nav-open':'pb-nav'} id="pb-nav" aria-label="Navegação principal">
        <a href="#inicio" onClick={()=>setMenu(false)}>Início</a>
        <a href="#cardapio" onClick={()=>setMenu(false)}>Cardápio</a>
        <a href="#brasa" onClick={()=>setMenu(false)}>Nossa brasa</a>
      </nav>
      <div className="pb-header-actions"><button type="button" className="pb-cart-button" onClick={()=>{setFinished(false);setOpen(true)}}>Meu pedido <span>{count}</span></button>
      <button type="button" className="pb-menu-button" aria-label={menu?'Fechar menu':'Abrir menu'} aria-expanded={menu} aria-controls="pb-nav" onClick={()=>setMenu(v=>!v)}>{menu?'×':'☰'}</button></div>
    </header>
    <section className="pb-hero pb-shell">
      <div className="pb-hero-copy">
        <p className="pb-eyebrow"><span/> HAMBÚRGUER NA BRASA</p>
        <h1><span>FOME</span><span>DE <em>BRASA.</em></span></h1>
        <p>Carne na brasa, queijo derretendo e ingredientes frescos. O sabor de um bom hambúrguer, sem complicação.</p>
        <a href="#cardapio" className="pb-primary">Explorar cardápio <span>↗</span></a>
        <div className="pb-hero-note"><i aria-hidden="true"/> Assista aos três lanches ganhando forma.</div>
      </div>
      <BurgerAssembly/>
    </section>
    <div className="pb-strip" aria-label="Características dos hambúrgueres">
      <span>CARNE NA BRASA</span><i aria-hidden="true">✹</i><span>INGREDIENTES FRESCOS</span><i aria-hidden="true">✹</i><span>PÃO TOSTADO</span><i aria-hidden="true">✹</i><span>QUEIJO DERRETIDO</span>
    </div>
    <div className="pb-content-layout" ref={contentRef}>
      <div className="pb-content-main">
    <section className="pb-menu-section pb-shell" id="cardapio">
      <div className="pb-section-head"><div><p className="pb-eyebrow"><span/> CARDÁPIO</p><h2>ESCOLHA <em>O SEU.</em></h2></div><p>Quatro combinações criadas para uma experiência artesanal. Escolha seu favorito e monte seu pedido demonstrativo.</p></div>
      <div className="pb-product-grid">
        {items.map(item=><article className="pb-product" key={item.id}>
          <div className="pb-product-photo"><img src={media+item.image} alt={item.name} loading="lazy"/></div>
          <div className="pb-product-info"><h3>{item.name}</h3><p>{item.description}</p><div className="pb-product-bottom"><strong>{money.format(item.price)}</strong><button type="button" onClick={()=>add(item.id)} aria-label={'Adicionar '+item.name}>Adicionar <span>+</span></button></div></div>
        </article>)}
      </div>
      <p className="pb-demo-note">Cardápio, preços e imagens fictícios para demonstração.</p>
    </section>
    <section className="pb-story" id="brasa">
      <div className="pb-story-photo"><img src={media+'bacon.webp'} alt="Hambúrguer artesanal com bacon, queijo e carne na brasa." loading="lazy"/></div>
      <div className="pb-story-copy"><p className="pb-eyebrow"><span/> A EXPERIÊNCIA PONTO BRASA</p><h2>O FOGO FAZ<br/><em>A DIFERENÇA.</em></h2><p>Uma combinação de textura, calor e sabor. Da carne marcada na brasa ao pão tostado, cada camada faz parte da experiência.</p><a href="#cardapio" className="pb-primary">Ver nossos lanches <span>↗</span></a></div>
    </section>
    <section className="pb-last pb-shell"><h2>BATEU <em>A FOME?</em></h2><button className="pb-primary" type="button" onClick={()=>{setFinished(false);setOpen(true)}}>Ver meu pedido <span>↗</span></button></section>
    <footer className="pb-footer pb-shell"><a className="pb-logo" href="#inicio"><span className="pb-logo-icon" aria-hidden="true">✹</span><span>PONTO<span className="pb-logo-orange">BRASA</span><small>HAMBURGUERIA ARTESANAL</small></span></a><p>Marca, produtos e preços fictícios. Demonstração LS Tecnologia.</p><a href="/">Portfólio LS ↗</a></footer>

      </div>
      <ScrollingBurger contentRef={contentRef}/>
    </div>

    <dialog className="pb-order" ref={dialog} onCancel={close} onClose={close} onClick={e=>{if(e.target===dialog.current)close()}} aria-labelledby="pb-order-title">
      <div className="pb-order-inner">
        <div className="pb-order-head"><div><p className="pb-eyebrow"><span/> SEU CARRINHO</p><h2 id="pb-order-title">Meu pedido</h2></div><button aria-label="Fechar pedido" className="pb-close" onClick={close} type="button">×</button></div>
        {count===0?<div className="pb-empty"><strong>Seu pedido está vazio.</strong><p>Escolha seus lanches favoritos no cardápio.</p><button className="pb-primary" type="button" onClick={()=>{close();document.getElementById('cardapio')?.scrollIntoView({behavior:'smooth'})}}>Ver cardápio <span>↗</span></button></div>:
        <><div className="pb-order-list">{items.filter(i=>cart[i.id]).map(item=><div className="pb-order-item" key={item.id}><img src={media+item.image} alt=""/><div><strong>{item.name}</strong><small>{money.format(item.price*cart[item.id])}</small><div className="pb-qty"><button type="button" onClick={()=>adjust(item.id,-1)} aria-label={'Diminuir '+item.name}>−</button><span>{cart[item.id]}</span><button type="button" onClick={()=>adjust(item.id,1)} aria-label={'Aumentar '+item.name}>+</button></div></div></div>)}</div><div className="pb-order-total"><span>Total</span><strong>{money.format(total)}</strong></div><button type="button" className="pb-primary pb-checkout" onClick={()=>setFinished(true)}>Finalizar pedido demonstrativo <span>↗</span></button><p className="pb-demo-note" role="status">{finished?'Pedido demonstrativo finalizado. Nenhum pagamento ou pedido foi enviado.':'Nenhum pagamento será realizado.'}</p></>}
      </div>
    </dialog>
  </main>;
}
