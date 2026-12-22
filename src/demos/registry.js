// Cada demonstração tem sua própria rota, dados, estilos e carregamento sob demanda.
export const demos = [
  { path: '/dentista', title: 'AUREA Odontologia', category: '01 / Saúde e bem-estar', description: 'Odontologia em uma experiência de cuidado, precisão e elegância.', status: 'ready', load: () => import('./dentista/Dentista.jsx') },
  { path: '/arquitetura', title: 'VÉRTICE Arquitetura', category: '02 / Design', description: 'Arquitetura cinematográfica com revelação interativa de planta 3D.', status: 'ready', load: () => import('./arquitetura/Arquitetura.jsx') },
  { path: '/imobiliaria', title: 'ALTANA Imóveis', category: '03 / Imóveis', description: 'Imóveis de alto padrão com uma visita virtual em 360°.', status: 'ready', load: () => import('./imobiliaria/Imobiliaria.jsx') },
  { path: '/estetica', title: 'Estética', category: '04 / Bem-estar', status: 'planned' },
  { path: '/hamburgueria', title: 'PONTO BRASA Burger', category: '05 / Gastronomia', description: 'Hamburgueria cinematográfica com montagem de X-salada e cardápio interativo.', status: 'ready', load: () => import('./hamburgueria/Hamburgueria.jsx') },
  { path: '/restaurante', title: 'Gastronomia', category: '05 / Experiência', status: 'planned' },
];
