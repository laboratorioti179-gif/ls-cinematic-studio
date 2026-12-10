// Cada demonstração tem sua própria rota, dados, estilos e carregamento sob demanda.
export const demos = [
  { path: '/dentista', title: 'AUREA Odontologia', category: '01 / Saúde e bem-estar', description: 'Odontologia em uma experiência de cuidado, precisão e elegância.', status: 'ready', load: () => import('./dentista/Dentista.jsx') },
  { path: '/arquitetura', title: 'Arquitetura', category: '02 / Design', status: 'planned' },
  { path: '/imobiliaria', title: 'Imobiliária', category: '03 / Imóveis', status: 'planned' },
  { path: '/estetica', title: 'Estética', category: '04 / Bem-estar', status: 'planned' },
  { path: '/restaurante', title: 'Gastronomia', category: '05 / Experiência', status: 'planned' },
];
