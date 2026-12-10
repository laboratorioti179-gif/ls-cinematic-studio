import React, { lazy, Suspense, useEffect } from 'react';
import { demos } from './demos/registry.js';
const routes = Object.fromEntries(demos.filter(d => d.status === 'ready').map(d => [d.path, lazy(d.load)]));
function Studio() {
  useEffect(() => { document.title = 'LS Cinematic Studio | Portfólio'; }, []);
  return <main className="studio"><header className="studio-head"><span className="studio-brand">LS<span>.</span> TECNOLOGIA</span><span>LABORATÓRIO DIGITAL / 2026</span></header><section className="studio-title"><p className="studio-kicker">DESIGN · TECNOLOGIA · EXPERIÊNCIA</p><h1>Sites que não passam<br/><i>despercebidos.</i></h1><p>Uma coleção de experiências digitais autorais. Escolha uma demonstração para explorar.</p></section><section className="studio-grid" aria-label="Demonstrações">{demos.map(d => d.status === 'ready' ? <a className="studio-card studio-card-live" key={d.path} href={d.path}><span>{d.category}</span><div><h2>{d.title}</h2><p>{d.description}</p></div><span>Abrir experiência ↗</span></a> : <article className="studio-card studio-card-planned" key={d.path}><span>{d.category}</span><h2>{d.title}</h2><span>Em desenvolvimento</span></article>)}</section><footer className="studio-footer">LS Tecnologia — Projetos conceituais para demonstração comercial.</footer></main>;
}
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return <Studio />;
  const Page = routes[path];
  if (!Page) return <main className="route-message"><h1>{demos.some(d => d.path === path) ? 'Experiência em desenvolvimento' : 'Página não encontrada'}</h1><a href="/">Voltar ao portfólio</a></main>;
  return <Suspense fallback={<div className="route-message" role="status">Carregando experiência…</div>}><Page/></Suspense>;
}
