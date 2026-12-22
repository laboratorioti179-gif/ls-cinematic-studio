import React, { useEffect, useRef, useState } from 'react';

const rad = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const vertex = `
attribute vec2 a_position;
varying vec2 v_position;
void main(){v_position=a_position;gl_Position=vec4(a_position,0.0,1.0);}
`;
const fragment = `
precision mediump float;
varying vec2 v_position;
uniform sampler2D u_image;
uniform float u_aspect,u_fov,u_yaw,u_pitch;
const float PI=3.141592653589793;
void main(){
  vec3 d=normalize(vec3(v_position.x*u_aspect*u_fov,v_position.y*u_fov,1.0));
  float cp=cos(u_pitch),sp=sin(u_pitch);
  d=vec3(d.x,cp*d.y+sp*d.z,-sp*d.y+cp*d.z);
  float cy=cos(u_yaw),sy=sin(u_yaw);
  d=vec3(cy*d.x+sy*d.z,d.y,-sy*d.x+cy*d.z);
  vec2 uv=vec2(fract(0.5+atan(d.x,d.z)/(2.0*PI)),clamp(0.5-asin(clamp(d.y,-1.0,1.0))/PI,0.0,1.0));
  gl_FragColor=texture2D(u_image,uv);
}
`;

function createRenderer(canvas) {
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!gl) return null;
  function compile(type,source) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) {
      const message=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw new Error(message);
    }
    return shader;
  }
  const program=gl.createProgram(), vs=compile(gl.VERTEX_SHADER,vertex), fs=compile(gl.FRAGMENT_SHADER,fragment);
  gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  gl.deleteShader(vs);gl.deleteShader(fs);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);throw new Error('Não foi possível iniciar o panorama.');}
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,'a_position');
  gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  gl.uniform1i(gl.getUniformLocation(program,'u_image'),0);
  const loc=Object.fromEntries(['aspect','fov','yaw','pitch'].map(k=>[k,gl.getUniformLocation(program,'u_'+k)]));
  return {
    upload(img) {
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      if(gl.getError()!==gl.NO_ERROR) throw new Error('Textura indisponível.');
    },
    draw(view,w,h) {
      gl.viewport(0,0,w,h);gl.useProgram(program);
      gl.uniform1f(loc.aspect,w/h);gl.uniform1f(loc.fov,Math.tan(view.fov*rad/2));
      gl.uniform1f(loc.yaw,view.yaw);gl.uniform1f(loc.pitch,view.pitch);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    },
    dispose(){gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);}
  };
}

// A cylindrical fallback keeps the full horizontal 360° available if WebGL is blocked.
function createFallback(canvas) {
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  let image=null;
  return {
    upload(value){image=value;},
    draw(view,w,h) {
      if(!image)return;
      const iw=image.naturalWidth, ih=image.naturalHeight;
      const hfov=2*Math.atan(Math.tan(view.fov*rad/2)*w/h);
      const sw=clamp(hfov/(2*Math.PI)*iw,iw*.08,iw*.5);
      const sh=Math.min(ih,sw*h/w);
      const start=((.5+view.yaw/(2*Math.PI))*iw-sw/2)%iw;
      const sx=(start+iw)%iw, sy=clamp(ih*.5-view.pitch/Math.PI*ih-sh/2,0,ih-sh);
      const first=Math.min(sw,iw-sx);
      ctx.clearRect(0,0,w,h);
      ctx.drawImage(image,sx,sy,first,sh,0,0,w*first/sw,h);
      if(first<sw)ctx.drawImage(image,0,sy,sw-first,sh,w*first/sw,0,w*(sw-first)/sw,h);
    },
    dispose(){}
  };
}

function Icon({name}) {
  const paths={
    left:<path d="m14 6-6 6 6 6"/>,right:<path d="m10 6 6 6-6 6"/>,
    up:<path d="m6 14 6-6 6 6"/>,down:<path d="m6 10 6 6 6-6"/>,
    minus:<path d="M6 12h12"/>,plus:<path d="M6 12h12M12 6v12"/>,
    reset:<><path d="M3 12a9 9 0 1 0 3-7"/><path d="M3 4v6h6"/></>,
    play:<path d="m9 5 11 7-11 7z"/>,pause:<><path d="M9 5v14M15 5v14"/></>,
    full:<path d="M8 4H4v4M16 4h4v4M20 16v4h-4M8 20H4v-4"/>,
    close:<path d="m6 6 12 12M18 6 6 18"/>
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
export default function Panorama360({scenes}) {
  const root=useRef(null), stage=useRef(null), webgl=useRef(null), fallback=useRef(null), engine=useRef(null), view=useRef({yaw:0,pitch:0,fov:70}), drag=useRef(null), autoRef=useRef(false);
  const [scene,setScene]=useState(0),[ready,setReady]=useState(false),[failed,setFailed]=useState(false),[mode,setMode]=useState('webgl'),[auto,setAuto]=useState(false),[full,setFull]=useState(false);
  const current=scenes[scene];

  useEffect(()=>{
    let disposed=false, renderer=null, img=null, canvas=webgl.current, frame=0, last=0, loaded=false;
    setReady(false);setFailed(false);
    view.current={yaw:(current.yaw||0)*rad,pitch:(current.pitch||0)*rad,fov:current.fov||70};
    try{renderer=createRenderer(canvas);}catch(e){renderer=null;}
    if(!renderer){canvas=fallback.current;renderer=createFallback(canvas);setMode('fallback');}
    else setMode('webgl');
    if(!renderer){setFailed(true);return;}
    function draw(){
      if(!loaded||disposed)return;
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      const w=Math.max(1,Math.round(stage.current.clientWidth*dpr)),h=Math.max(1,Math.round(stage.current.clientHeight*dpr));
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      renderer.draw(view.current,w,h);
    }
    function loop(t){
      frame=0;
      if(disposed||!autoRef.current)return;
      if(last)view.current.yaw+=Math.min(40,t-last)*.00022;
      last=t;draw();frame=requestAnimationFrame(loop);
    }
    function sync(){
      if(autoRef.current&&!frame){last=0;frame=requestAnimationFrame(loop);}
      if(!autoRef.current&&frame){cancelAnimationFrame(frame);frame=0;}
      draw();
    }
    engine.current={draw,sync};
    img=new Image();
    img.onload=()=>{
      if(disposed)return;
      try{renderer.upload(img);loaded=true;setReady(true);draw();sync();}
      catch(e){
        try{renderer.dispose();canvas=fallback.current;renderer=createFallback(canvas);renderer.upload(img);setMode('fallback');loaded=true;setReady(true);draw();sync();}
        catch{setFailed(true);}
      }
    };
    img.onerror=()=>{if(!disposed)setFailed(true);};img.src=current.image;
    const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(draw):null;
    observer?.observe(stage.current);window.addEventListener('resize',draw);
    return ()=>{disposed=true;img.onload=img.onerror=null;observer?.disconnect();window.removeEventListener('resize',draw);if(frame)cancelAnimationFrame(frame);renderer?.dispose();engine.current=null;};
  },[current]);

  useEffect(()=>{autoRef.current=auto;engine.current?.sync();},[auto]);
  useEffect(()=>{
    if(!full)return;
    const previous=document.body.style.overflow;document.body.style.overflow='hidden';
    function onKey(event){if(event.key==='Escape')setFull(false);}
    window.addEventListener('keydown',onKey);
    return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',onKey);};
  },[full]);
  useEffect(()=>{
    const el=stage.current;
    function wheel(e){if(!el.contains(document.activeElement)||!ready)return;e.preventDefault();zoom(e.deltaY<0?-5:5);}
    el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);
  },[ready]);

  function change(x,y) {
    view.current.yaw+=x;view.current.pitch=clamp(view.current.pitch+y,-85*rad,85*rad);
    engine.current?.draw();
  }
  function zoom(n){view.current.fov=clamp(view.current.fov+n,35,95);engine.current?.draw();}
  function stopAuto(){setAuto(false);autoRef.current=false;engine.current?.sync();}
  function reset(){stopAuto();view.current={yaw:(current.yaw||0)*rad,pitch:(current.pitch||0)*rad,fov:current.fov||70};engine.current?.draw();}
  function choose(i){if(i===scene)return;stopAuto();setScene(i);}
  function down(e){
    if(!ready||e.button!==0)return;
    stopAuto();stage.current.focus({preventScroll:true});drag.current={id:e.pointerId,x:e.clientX,y:e.clientY};
    e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.classList.add('im-dragging');
  }
  function move(e){
    const d=drag.current;if(!d||d.id!==e.pointerId)return;
    const speed=.0048*(view.current.fov/70);
    change(-(e.clientX-d.x)*speed,(e.clientY-d.y)*speed);
    d.x=e.clientX;d.y=e.clientY;
  }
  function end(e){if(drag.current?.id===e.pointerId){drag.current=null;e.currentTarget.classList.remove('im-dragging');if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}
  function key(e){
    const keys={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]};
    if(keys[e.key]){e.preventDefault();stopAuto();change(...keys[e.key]);}
    else if(['+','=','-','_'].includes(e.key)){e.preventDefault();zoom(e.key==='-'||e.key==='_'?7:-7);}
  }

  return <div ref={root} className={'im-tour-frame'+(full?' im-tour-full':'')}>
    <div className="im-tour-top">
      <div><span className="im-tour-live"><i/> VISITA VIRTUAL 360°</span><h3>{current.name}</h3></div>
      <button className="im-icon-button im-full-btn" type="button" onClick={()=>setFull(v=>!v)} aria-label={full?'Sair da tela cheia':'Tela cheia'} title={full?'Sair da tela cheia':'Tela cheia'}><Icon name={full?'close':'full'}/><span>{full?'Fechar':'Tela cheia'}</span></button>
    </div>
    <div className="im-pano-stage" ref={stage} tabIndex={0} role="region" aria-label={'Panorama 360°: '+current.name+'. Arraste, ou use as setas do teclado e mais ou menos para zoom.'} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} onKeyDown={key}>
      <canvas ref={webgl} className="im-pano-canvas" style={{display:mode==='webgl'?'block':'none'}} aria-hidden="true"/>
      <canvas ref={fallback} className="im-pano-canvas" style={{display:mode==='fallback'?'block':'none'}} aria-hidden="true"/>
      {!ready&&<div className="im-pano-loading" role="status">{failed?'Não foi possível carregar este ambiente. Tente selecionar outro.':'Preparando a experiência 360°…'}</div>}
      {ready&&<><div className="im-pano-indicator" aria-hidden="true">360° <span>Explore livremente</span></div><div className="im-pano-hint" aria-hidden="true">↔ Arraste para olhar ao redor</div></>}
    </div>
    <div className="im-tour-toolbar">
      <div className="im-scenes" role="group" aria-label="Ambientes da visita">
        {scenes.map((s,i)=><button type="button" key={s.id} aria-pressed={i===scene} className={i===scene?'im-scene active':'im-scene'} onClick={()=>choose(i)}><span>{String(i+1).padStart(2,'0')}</span>{s.name}</button>)}
      </div>
      <div className="im-controls" role="group" aria-label="Controles do panorama">
        <button type="button" className="im-icon-button" aria-label="Olhar à esquerda" title="Olhar à esquerda" disabled={!ready} onClick={()=>{stopAuto();change(-.22,0);}}><Icon name="left"/></button>
        <button type="button" className="im-icon-button" aria-label="Olhar à direita" title="Olhar à direita" disabled={!ready} onClick={()=>{stopAuto();change(.22,0);}}><Icon name="right"/></button>
        <button type="button" className="im-icon-button" aria-label="Olhar para cima" title="Olhar para cima" disabled={!ready} onClick={()=>{stopAuto();change(0,.18);}}><Icon name="up"/></button>
        <button type="button" className="im-icon-button" aria-label="Olhar para baixo" title="Olhar para baixo" disabled={!ready} onClick={()=>{stopAuto();change(0,-.18);}}><Icon name="down"/></button>
        <button type="button" className="im-icon-button" aria-label="Diminuir zoom" title="Diminuir zoom" disabled={!ready} onClick={()=>zoom(7)}><Icon name="minus"/></button>
        <button type="button" className="im-icon-button" aria-label="Aumentar zoom" title="Aumentar zoom" disabled={!ready} onClick={()=>zoom(-7)}><Icon name="plus"/></button>
        <button type="button" className="im-icon-button" aria-label="Reiniciar visão" title="Reiniciar visão" disabled={!ready} onClick={reset}><Icon name="reset"/></button>
        <button type="button" className="im-icon-button" aria-pressed={auto} aria-label={auto?'Pausar rotação':'Rotação automática'} title={auto?'Pausar rotação':'Rotação automática'} disabled={!ready} onClick={()=>setAuto(v=>!v)}><Icon name={auto?'pause':'play'}/></button>
      </div>
    </div>
    {mode==='fallback'&&ready&&<p className="im-fallback-note">Modo compatível: panorama horizontal 360°.</p>}
  </div>;
}
