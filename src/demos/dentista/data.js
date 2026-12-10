// Todos os dados são fictícios. Para produção, substitua textos, imagens e contatos.
export const clinic = {
  name: 'AUREA Odontologia',
  demo: true,
  whatsapp: '', // Número real com DDI e DDD, somente dígitos. Vazio = modo demonstração.
  location: 'Alphaville · São Paulo',
  heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=82',
  careImage: 'https://images.unsplash.com/photo-1657470179447-0f5aa16daa91?auto=format&fit=crop&w=1200&q=80',
  detailImage: 'https://images.unsplash.com/photo-1685022036266-7db6e5161ee1?auto=format&fit=crop&w=1200&q=80',
  doctorImage: '/media/dentista/dentista-hero.webp',
  heroVideo: '', // Ex.: '/media/dentista/hero.mp4' após inserir o vídeo na pasta public.
  services: [
    { n:'01', title:'Estética dental', text:'Planejamento individualizado para valorizar a harmonia do seu sorriso.' },
    { n:'02', title:'Implantodontia', text:'Avaliação e planejamento para reabilitação oral e recuperação da função mastigatória.' },
    { n:'03', title:'Ortodontia', text:'Soluções para alinhamento dental, de acordo com as necessidades de cada paciente.' },
    { n:'04', title:'Prevenção e cuidado', text:'Acompanhamento, orientação e cuidado contínuo com a saúde bucal.' },
  ],
  faq: [
    ['Como funciona a primeira consulta?', 'A primeira consulta é destinada à avaliação, à escuta das suas necessidades e à elaboração de um plano de cuidado individualizado.'],
    ['Quais tratamentos são oferecidos?', 'A proposta da clínica contempla estética dental, implantodontia, ortodontia e odontologia preventiva. A indicação depende da avaliação profissional.'],
    ['Como posso solicitar um horário?', 'Use o botão de agendamento para explorar o fluxo demonstrativo. Nesta versão nenhuma consulta é reservada.'],
  ],
};
