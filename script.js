// ============================================================
// CONFIGURAÇÃO RÁPIDA — troque pelos dados do cliente
// ============================================================
const CONFIG = {
  whatsapp: "5515999999999", // DDI + DDD + número, só dígitos
  city: "Sorocaba/SP",
  address: "Av. Exemplo, 123 · Centro",
  siteUrl: "https://www.exemplo.com.br/" // placeholder: domínio real do cliente (canonical/OG/JSON-LD)
};

const H = (open, close) => [open, close];
const WEEKDAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
const PROFESSIONAL_HOURS = { 0:null, 1:H(8,18), 2:H(8,18), 3:H(8,18), 4:H(8,18), 5:H(8,18), 6:H(8,12) };

// Paletas: [principal, escura, suave clara, nome, texto no tema escuro, fundo suave escuro]
const PALETTES = {
  teal:["#0f766e","#115e59","#ccfbf1","Verde-azulado","#5eead4","#123f3a"],
  ouro:["#9a7b2d","#6d5518","#f1e5c3","Ouro","#fde68a","#453711"],
  azul:["#0284c7","#075985","#e0f2fe","Azul","#7dd3fc","#123a52"],
  violeta:["#7c3aed","#5b21b6","#ede9fe","Violeta","#c4b5fd","#35205f"],
  rosa:["#db2777","#9d174d","#fce7f3","Rosa","#f9a8d4","#4a1630"],
  coral:["#e4572e","#b23a1d","#ffe3d9","Coral","#fdba74","#4c2417"],
  esmeralda:["#059669","#065f46","#d1fae5","Esmeralda","#6ee7b7","#123f31"]
};

// Item unificado: serviço profissional ou item de catálogo.
// price só é usado no carrinho de loja/restaurante.
const item = (id, icon, title, desc, extra = {}) => ({ id, icon, title, desc, cat:"Geral", price:0, img:"", tag:"", for:"self", style:"classic", ...extra });
// Membro de equipe ilustrativo: nome, cargo, especialidade (filtro), credenciais, foto.
const member = (name, role, cat, credentials, img) => ({ name, role, cat, credentials, img });
const portrait = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=75`;
// Ícones profissionais em SVG inline (estilo line icons/Lucide),
// desenhados no código: sem emoji e sem dependência de CDN.
const ICON_PATHS = {
  sparkles:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
  syringe:'<path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 12-10 1 8-2 14-7 15"/><path d="M4 21c4-6 8-10 12-12"/>',
  droplets:'<path d="M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11z"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5"/>',
  microscope:'<path d="M10 2v6"/><path d="M14 2v4"/><path d="M12 6a4 4 0 0 1 4 4v1H8v-1a4 4 0 0 1 4-4z"/><path d="M12 11v3a5 5 0 0 0 5 5h3"/><path d="M5 22h14"/><path d="M8 15h8"/>',
  clipboard:'<rect x="6" y="4" width="12" height="18" rx="2"/><path d="M9 4a3 3 0 0 1 6 0"/><path d="M9 12h6M9 16h4"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5a3.5 3.5 0 0 1 0 6.6"/><path d="M17.5 14.4c2 .8 3.5 2.8 3.5 5.6"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  home:'<path d="m3 11 9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  shield:'<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z"/><path d="m9 12 2 2 4-4"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  scale:'<path d="M12 3v18"/><path d="M8 21h8"/><path d="M12 6H5m7 0h7"/><path d="M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6z"/><path d="M19 6l-2.5 6a3.5 3.5 0 0 0 5 0L19 6z"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"/><path d="M9 9.5h.01M15 9.5h.01"/>',
  wand:'<path d="m6 21 9-9"/><path d="M15 4l.7 1.8L17.5 6.5l-1.8.7L15 9l-.7-1.8L12.5 6.5l1.8-.7L15 4z"/><path d="M20 11l.5 1.3 1.3.5-1.3.5L20 14.6l-.5-1.3-1.3-.5 1.3-.5L20 11z"/>',
  baby:'<circle cx="12" cy="12" r="9"/><path d="M12 3c1.5 1.2 1.5 3 0 4"/><path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/><path d="M9 10h.01M15 10h.01"/>',
  ruler:'<rect x="3" y="9" width="18" height="6" rx="1" transform="rotate(-30 12 12)"/><path d="m8 13 1.5 1.5M11 11l1.5 1.5M14 9l1.5 1.5"/>',
  stethoscope:'<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M6 3H4m12 0h-2"/><path d="M10 13v3a5 5 0 0 0 5 5h1a4 4 0 0 0 4-4v-1"/><circle cx="20" cy="12" r="2"/>',
  heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.8c0 5.7-8 10.7-8 10.7z"/>',
  brain:'<path d="M9 4a3 3 0 0 0-3 3 3.5 3.5 0 0 0-1 6.8A3.5 3.5 0 0 0 9 20V6a3 3 0 0 0 0-2z"/><path d="M15 4a3 3 0 0 1 3 3 3.5 3.5 0 0 1 1 6.8A3.5 3.5 0 0 1 15 20V6a3 3 0 0 1 0-2z"/>',
  salad:'<path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M7 13c-1-3 1-6 4-6 1-2 4-3 6-1 2 0 3 2 2 4-1 2-3 3-5 3"/><path d="M9 21h6"/>',
  bone:'<path d="M7 10a2.5 2.5 0 1 1 3-3l4 4a2.5 2.5 0 1 1 3 3 2.5 2.5 0 1 1-3 3l-4-4a2.5 2.5 0 1 1-3-3z"/>',
  sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3z"/><path d="M6 20v-2m12 2v-2"/>',
  building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2"/><path d="M10 21v-3h4v3"/>',
  hammer:'<path d="m14 5 5 5L9.5 19.5a2.1 2.1 0 0 1-3-3L16 7"/><path d="m13 4 3-2 5 5-2 3"/>',
  lightbulb:'<path d="M9 18h6M10 22h4"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>',
  utensils:'<path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 10v11"/><path d="M17 3c-1.5 2-2 5-2 8h2v10M17 3v8"/>',
  chef:'<path d="M7 13.5A4 4 0 0 1 8.5 6a5 5 0 0 1 7 0A4 4 0 0 1 17 13.5V18H7v-4.5z"/><path d="M7 21h10"/>',
  flame:'<path d="M12 3c1 3-2 4.5-2 7a4 4 0 0 0 8 0c0-1.5-.5-2.5-1-4 2 1.5 3 3.7 3 6a8 8 0 0 1-16 0c0-4 3-6 5-9 1 1.5 2 2.5 3 3 0-1 0-2 0-3z"/>',
  pizza:'<path d="M4 5c5-2 11-2 16 0L12 21 4 5z"/><path d="M4 5c5 2 11 2 16 0"/><circle cx="10" cy="10" r="1.4"/><circle cx="14" cy="13" r="1.4"/>',
  package:'<path d="M12 3 4 7v10l8 4 8-4V7l-8-4z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
  gift:'<rect x="4" y="10" width="16" height="4"/><path d="M6 14v7h12v-7M12 10v11"/><path d="M12 10a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 10a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
  citrus:'<circle cx="12" cy="13" r="7"/><path d="M12 6c0-2 2-3 4-3 0 2-1.5 3.5-4 3z"/><path d="M12 9v8M8.5 10.5l7 5M15.5 10.5l-7 5"/>',
  flower:'<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5c-2-2-2-5 0-6.5 2 1.5 2 4.5 0 6.5zM14.5 12c2-2 5-2 6.5 0-1.5 2-4.5 2-6.5 0zM12 14.5c2 2 2 5 0 6.5-2-1.5-2-4.5 0-6.5zM9.5 12c-2 2-5 2-6.5 0 1.5-2 4.5-2 6.5 0z"/>',
  cross:'<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7V3z"/>'
};
const iconSvg = (name, cls = "line-icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ICON_PATHS.sparkles}</svg>`;


// ============================================================
// DADOS POR NICHO
// type "profissional": apresentação, SEM carrinho.
// type "loja": restaurante/loja de itens, COM catálogo e carrinho.
// ============================================================
const NICHES = {
  medicina: {
    type:"profissional", label:"Medicina", palette:"teal",
    brand:"Dra. Exemplo", subtitle:"Medicina estética", icon:"sparkles",
    place:"Clínica", placeGender:"a", badgeSuffix:"Resposta rápida no WhatsApp",
    title:"Cuidado especializado para você se sentir bem, com confiança.",
    text:"Atendimento humanizado, avaliação individual e um plano claro desde o primeiro contato. Clique, escolha o melhor horário e fale direto com a equipe.",
    heroImage:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=faces&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Tratamentos e consultas", hours:PROFESSIONAL_HOURS,
    aboutTitle:"Experiência, escuta e um plano feito para o seu momento.",
    aboutText:"Aqui entra a história da médica, formação, especialidades e o jeito de atender. Quem chega pelo Instagram ou pelo Google entende em segundos por que confiar e como agendar.",
    checks:["Avaliação individual, sem protocolo genérico","Explicação clara de cada etapa","Acompanhamento pós-procedimento","Ambiente acolhedor e sigiloso"],
    items:[
      item("med1","sparkles","Avaliação estética","Análise completa do rosto e da pele para indicar o melhor caminho.",{for:"self",style:"classic"}),
      item("med2","syringe","Harmonização facial","Resultados naturais, respeitando seus traços e sua identidade.",{for:"self",style:"modern"}),
      item("med3","leaf","Tratamento de melasma","Protocolo personalizado para manchas, com acompanhamento contínuo.",{for:"self",style:"classic"}),
      item("med4","droplets","Skinbooster e hidratação","Pele viçosa e hidratada de dentro para fora.",{for:"gift",style:"modern"}),
      item("med5","microscope","Dermatologia clínica","Acne, rosácea, dermatites e saúde da pele em todas as fases.",{for:"share",style:"classic"}),
      item("med6","clipboard","Check-up preventivo","Consulta completa com solicitação e leitura de exames.",{for:"share",style:"surprise"})
    ],
    team:[
      member("Dra. Exemplo","Médica responsável","Estética","CRM-SP 000.000 · Dermatologia e medicina estética",portrait("1559839734-2b71ea197ec2")),
      member("Dr. Rafael Exemplo","Médico","Clínica","CRM-SP 000.000 · Clínica médica e check-up preventivo",portrait("1622253692010-333f2da6031d")),
      member("Dra. Camila Exemplo","Médica","Estética","CRM-SP 000.000 · Harmonização facial natural",portrait("1594824476967-48c8b964273f"))
    ],
    serviceDetail:{ duration:"50 minutos", priceFrom:250, prep:["Traga exames recentes, se tiver","Evite maquiagem no dia da avaliação facial","Liste medicamentos em uso"], care:["Retorno de acompanhamento incluído","Orientações pós-procedimento por escrito","Suporte no WhatsApp após o atendimento"] },
    plans:[["Primeira avaliação",250,"Consulta completa e plano de tratamento"],["Tratamento essencial",890,"Protocolo inicial com retorno incluído"],["Protocolo completo",1890,"Acompanhamento por 90 dias e suporte no WhatsApp"]]
  },
  advocacia: {
    type:"profissional", label:"Advocacia", palette:"ouro",
    brand:"Exemplo Advocacia", subtitle:"Advocacia especializada", icon:"scale",
    place:"Escritório", placeGender:"o", badgeSuffix:"Primeira conversa sem compromisso",
    title:"Seus direitos defendidos com estratégia, clareza e proximidade.",
    text:"Você explica seu caso, entende os caminhos possíveis e recebe uma orientação honesta antes de qualquer decisão. Sem juridiquês.",
    heroImage:"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Áreas de atuação", hours:{0:null,1:H(9,18),2:H(9,18),3:H(9,18),4:H(9,18),5:H(9,18),6:null},
    aboutTitle:"Advocacia técnica, humana e transparente do início ao fim.",
    aboutText:"Aqui entram a trajetória do escritório, áreas de atuação e diferenciais. O cliente entende rapidamente se o escritório resolve o problema dele e como começar.",
    checks:["Análise honesta do caso, sem promessa vazia","Atualização em cada etapa do processo","Honorários claros antes de assinar","Atendimento presencial e online"],
    items:[
      item("adv1","users","Família e sucessões","Divórcio, guarda, pensão, inventário e testamento com condução sensível.",{for:"share",style:"classic"}),
      item("adv2","briefcase","Direito trabalhista","Verbas rescisórias, horas extras, assédio e acordos.",{for:"self",style:"classic"}),
      item("adv3","home","Direito imobiliário","Compra e venda, locação, despejo e regularização de imóveis.",{for:"share",style:"modern"}),
      item("adv4","shield","Previdenciário","Aposentadoria, benefícios negados e revisão de benefício.",{for:"self",style:"classic"}),
      item("adv5","file","Contratos","Elaboração e revisão para você assinar com segurança.",{for:"gift",style:"modern"}),
      item("adv6","scale","Direito do consumidor","Cobrança indevida, negativação e problemas com empresas.",{for:"self",style:"surprise"})
    ],
    team:[
      member("Dra. Exemplo","Sócia-fundadora","Família","OAB/SP 000.000 · Família e sucessões há 12 anos",portrait("1573496359142-b8d87734a5a2")),
      member("Dr. Rafael Exemplo","Sócio","Trabalhista","OAB/SP 000.000 · Direito trabalhista e acordos",portrait("1560250097-0b93528c311a")),
      member("Dra. Camila Exemplo","Advogada associada","Previdenciário","OAB/SP 000.000 · Benefícios e aposentadorias",portrait("1580489944761-15a19d654956"))
    ],
    serviceDetail:{ duration:"60 minutos", priceFrom:200, prep:["Separe documentos do caso (contratos, notificações)","Traga documento com foto","Anote prazos e datas importantes"], care:["Sigilo absoluto garantido","Atualização em cada etapa","Honorários claros antes de assinar"] },
    plans:[["Consulta inicial",200,"Análise do caso e próximos passos"],["Atuação essencial",1500,"Processo ou acordo com acompanhamento"],["Assessoria completa",2900,"Acompanhamento contínuo para você ou sua empresa"]]
  },
  odontologia: {
    type:"profissional", label:"Odontologia", palette:"azul",
    brand:"Dr. Exemplo", subtitle:"Odontologia estética", icon:"smile",
    place:"Clínica", placeGender:"a", badgeSuffix:"Planejamento digital do sorriso",
    title:"Um sorriso bonito, saudável e do seu jeito.",
    text:"Tecnologia, conforto e planejamento visual para você enxergar o resultado antes de começar o tratamento.",
    heroImage:"https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Tratamentos odontológicos", hours:PROFESSIONAL_HOURS,
    aboutTitle:"Odontologia moderna, sem dor e sem surpresa no orçamento.",
    aboutText:"Aqui entram formação, tecnologia da clínica e diferenciais. O paciente perde o medo, entende o tratamento e agenda com confiança.",
    checks:["Planejamento digital do sorriso","Anestesia computadorizada e conforto","Orçamento fechado antes de começar","Parcelamento facilitado"],
    items:[
      item("odo1","smile","Lentes e facetas","Transformação do sorriso com naturalidade e precisão.",{for:"self",style:"modern"}),
      item("odo2","sparkles","Implantes dentários","Recupere função e estética com planejamento seguro.",{for:"self",style:"classic"}),
      item("odo3","wand","Clareamento dental","Dentes mais brancos com protocolo supervisionado.",{for:"gift",style:"modern"}),
      item("odo4","baby","Odontopediatria","Cuidado leve e divertido para as crianças.",{for:"share",style:"classic"}),
      item("odo5","ruler","Ortodontia invisível","Alinhadores transparentes, sem aparelho metálico.",{for:"self",style:"surprise"}),
      item("odo6","stethoscope","Clínica geral","Limpeza, restaurações e prevenção para toda a família.",{for:"share",style:"classic"})
    ],
    team:[
      member("Dr. Exemplo","Dentista responsável","Estética","CRO-SP 00.000 · Lentes, facetas e reabilitação",portrait("1622253692010-333f2da6031d")),
      member("Dra. Camila Exemplo","Dentista","Implantes","CRO-SP 00.000 · Implantodontia e cirurgia",portrait("1594824476967-48c8b964273f")),
      member("Dra. Juliana Exemplo","Dentista","Infantil","CRO-SP 00.000 · Odontopediatria e ortodontia",portrait("1559839734-2b71ea197ec2"))
    ],
    serviceDetail:{ duration:"60 minutos", priceFrom:150, prep:["Traga radiografias recentes, se tiver","Informe alergias e medicamentos","Chegue 10 minutos antes"], care:["Orçamento fechado antes de começar","Retorno de revisão incluído","Orientações de higiene personalizadas"] },
    plans:[["Avaliação completa",150,"Exame, fotos e plano de tratamento"],["Clareamento",990,"Protocolo completo com moldeiras"],["Reabilitação do sorriso",4900,"Planejamento digital e acompanhamento total"]]
  },
  clinica: {
    type:"profissional", label:"Clínica", palette:"violeta",
    brand:"Clínica Exemplo", subtitle:"Saúde integrada", icon:"cross",
    place:"Clínica", placeGender:"a", badgeSuffix:"Atendimento integrado",
    title:"Sua saúde cuidada por uma equipe completa, perto de você.",
    text:"Consultas, exames e acompanhamento com agendamento simples pelo WhatsApp e horários que cabem na sua rotina.",
    heroImage:"https://images.unsplash.com/photo-1666886573230-2b730505f3c3?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Especialidades da clínica", hours:{0:null,1:H(7,20),2:H(7,20),3:H(7,20),4:H(7,20),5:H(7,20),6:H(8,13)},
    aboutTitle:"Uma equipe, um prontuário, um cuidado contínuo.",
    aboutText:"Aqui entram as especialidades, convênios atendidos e diferenciais da clínica. O paciente encontra tudo em um lugar só e agenda sem burocracia.",
    checks:["Agendamento em menos de 1 minuto","Equipe multidisciplinar integrada","Resultados de exame pelo celular","Horários estendidos para quem trabalha"],
    items:[
      item("cli1","stethoscope","Clínica médica","Consulta completa e acompanhamento da sua saúde.",{for:"self",style:"classic"}),
      item("cli2","heart","Cardiologia","Prevenção, exames e cuidado com o coração.",{for:"self",style:"classic"}),
      item("cli3","brain","Psicologia","Terapia individual, casal e família.",{for:"share",style:"modern"}),
      item("cli4","salad","Nutrição","Plano alimentar realista para o seu objetivo.",{for:"self",style:"modern"}),
      item("cli5","bone","Fisioterapia","Reabilitação e tratamento da dor.",{for:"gift",style:"classic"}),
      item("cli6","microscope","Exames laboratoriais","Coleta no local com resultado rápido.",{for:"share",style:"surprise"})
    ],
    team:[
      member("Dra. Exemplo","Diretora clínica","Clínica médica","CRM-SP 000.000 · Clínica médica integrada",portrait("1559839734-2b71ea197ec2")),
      member("Dr. Rafael Exemplo","Cardiologista","Cardiologia","CRM-SP 000.000 · Prevenção e exames do coração",portrait("1622253692010-333f2da6031d")),
      member("Camila Exemplo","Psicóloga","Psicologia","CRP 00/000.000 · Terapia individual e de casal",portrait("1573497019940-1c28c88b4f3e"))
    ],
    serviceDetail:{ duration:"40 minutos", priceFrom:220, prep:["Traga exames recentes e lista de medicamentos","Chegue 10 minutos antes para cadastro","Informe convênio, se for usar"], care:["Resultados de exame pelo celular","Retorno orientado pela equipe","Prontuário integrado entre especialidades"] },
    plans:[["Consulta avulsa",220,"Com qualquer especialidade da clínica"],["Plano cuidado",590,"Consultas e exames de rotina inclusos"],["Plano família",990,"Cuidado completo para até 4 pessoas"]]
  },
  studio: {
    type:"profissional", label:"Studio", palette:"rosa",
    brand:"Studio Exemplo", subtitle:"Arquitetura e interiores", icon:"home",
    place:"Studio", placeGender:"o", badgeSuffix:"Projetos em todo o Brasil",
    title:"Espaços que contam a sua história, do conceito à entrega.",
    text:"Projeto autoral, orçamento transparente e acompanhamento de obra para você tirar a ideia do papel sem dor de cabeça.",
    heroImage:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"O que o studio faz", hours:{0:null,1:H(9,18),2:H(9,18),3:H(9,18),4:H(9,18),5:H(9,18),6:H(9,12)},
    aboutTitle:"Design com identidade, técnica e respeito ao seu orçamento.",
    aboutText:"Aqui entram portfólio, estilo e processo de trabalho. O cliente visualiza o resultado, entende as etapas e pede orçamento com confiança.",
    checks:["Estudo preliminar sem compromisso","Imagens 3D realistas do projeto","Lista de compras e orçamento detalhado","Acompanhamento de obra opcional"],
    items:[
      item("stu1","home","Projeto residencial","Casas e apartamentos pensados para o seu jeito de viver.",{for:"share",style:"classic"}),
      item("stu2","sofa","Design de interiores","Ambientes completos, do layout à decoração.",{for:"self",style:"modern"}),
      item("stu3","building","Projetos comerciais","Lojas, clínicas e escritórios que vendem mais.",{for:"share",style:"modern"}),
      item("stu4","hammer","Reformas","Reforma planejada, sem estouro de prazo e orçamento.",{for:"self",style:"classic"}),
      item("stu5","lightbulb","Consultoria express","Soluções rápidas para um ambiente específico.",{for:"gift",style:"surprise"}),
      item("stu6","ruler","Projeto executivo","Detalhamento técnico completo para a obra.",{for:"self",style:"classic"})
    ],
    team:[
      member("Arq. Exemplo","Arquiteta fundadora","Residencial","CAU/SP 000.000 · Projetos residenciais autorais",portrait("1573496359142-b8d87734a5a2")),
      member("Rafael Exemplo","Designer de interiores","Interiores","Interiores residenciais e comerciais há 9 anos",portrait("1507003211169-0a1dd7228f2d")),
      member("Camila Exemplo","Arquiteta","Comercial","CAU/SP 000.000 · Lojas, clínicas e escritórios",portrait("1438761681033-6461ffad8d80"))
    ],
    serviceDetail:{ duration:"Reunião de 60 minutos", priceFrom:490, prep:["Separe referências e fotos do espaço","Meça os ambientes, se possível","Defina uma faixa de investimento"], care:["Estudo preliminar sem compromisso","Imagens 3D realistas","Lista de compras e orçamento detalhado"] },
    plans:[["Consultoria",490,"Reunião + relatório de soluções"],["Projeto de interiores",3900,"Layout, 3D e lista de compras"],["Projeto completo",8900,"Do conceito ao acompanhamento de obra"]]
  },

  // ----- Loja/Restaurante: únicos nichos com catálogo e carrinho -----
  restaurante: {
    type:"loja", label:"Restaurante", palette:"coral",
    brand:"Sabor & Arte", subtitle:"Restaurante · Delivery", icon:"utensils",
    place:"Restaurante", placeGender:"o", badgeSuffix:"Delivery e retirada",
    title:"Comida de verdade, pedida em segundos.",
    text:"Cardápio digital, pedido no WhatsApp e reserva de mesa em uma página rápida, bonita e pensada para o celular.",
    heroImage:"https://images.pexels.com/photos/299348/pexels-photo-299348.jpeg?auto=compress&cs=tinysrgb&w=1200",
    aboutImage:"https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=1200",
    servicesTitle:"Nosso cardápio", catalogTitle:"Nosso cardápio",
    hours:{0:H(11,16),1:null,2:H(11.5,23),3:H(11.5,23),4:H(11.5,23),5:H(11.5,24),6:H(11.5,24)},
    aboutTitle:"Cozinha autoral, ingredientes frescos e pedido sem burocracia.",
    aboutText:"Aqui entram a história do restaurante, o chef e os diferenciais. O cliente vê o cardápio, monta o pedido e envia pronto para o WhatsApp.",
    checks:["Ingredientes frescos todos os dias","Delivery e retirada no balcão","Reserva de mesa pelo WhatsApp","Opções para compartilhar"],
    items:[
      item("res1","utensils","Filé com legumes assados","Carne macia, legumes na manteiga e molho da casa.",{cat:"Pratos",price:38.9,tag:"Mais pedido",for:"self",style:"classic",img:"https://images.pexels.com/photos/299348/pexels-photo-299348.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res2","chef","Prato do chef","Empratamento de restaurante, sabor de casa.",{cat:"Pratos",price:46,for:"share",style:"modern",img:"https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res3","flame","Cordeiro com polenta","Receita especial para ocasiões diferentes.",{cat:"Pratos",price:52,tag:"Especial",for:"gift",style:"surprise",img:"https://images.pexels.com/photos/3659862/pexels-photo-3659862.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res4","salad","Marmita fit colorida","Leve, equilibrada e cheia de sabor.",{cat:"Marmitas",price:29.9,for:"self",style:"modern",img:"https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res5","pizza","Pizza individual artesanal","Massa fina, muito sabor, tamanho certo.",{cat:"Pizzas",price:34,tag:"Novo",for:"share",style:"classic",img:"https://images.pexels.com/photos/6223196/pexels-photo-6223196.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res6","pizza","Pizza de calabresa","A clássica, bem recheada.",{cat:"Pizzas",price:32,for:"share",style:"classic",img:"https://images.pexels.com/photos/6223198/pexels-photo-6223198.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res7","package","Kit semana","Várias marmitas para abastecer a semana.",{cat:"Kits",price:189,for:"self",style:"modern",img:"https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res8","gift","Kit variado do chef","Seleção para experimentar de tudo.",{cat:"Kits",price:219,tag:"Presente",for:"gift",style:"surprise",img:"https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"})
    ],
    team:[
      member("Chef Exemplo","Chef de cozinha","Cozinha","Cozinha autoral e menu sazonal",portrait("1577219491135-ce391730fb2c")),
      member("Rafael Exemplo","Gerente de salão","Atendimento","Reservas, eventos e atendimento ao cliente",portrait("1472099645785-5658abf4ff4e")),
      member("Camila Exemplo","Pizzaiola","Cozinha","Massas artesanais de fermentação lenta",portrait("1580489944761-15a19d654956"))
    ],
    serviceDetail:{ duration:"Preparo confirmado no pedido", priceFrom:0, prep:["Informe alergias e restrições no pedido","Confirme endereço ou retirada","Para eventos, peça com antecedência"], care:["Ingredientes frescos do dia","Embalagem para manter temperatura","Pedido confirmado pelo WhatsApp"] },
    plans:[["Combo individual",49,"Prato principal + acompanhamento + bebida"],["Combo para dois",89,"Dois pratos + entrada para compartilhar"],["Combo família",159,"Pratos para a família + acompanhamentos"]]
  },
  loja: {
    type:"loja", label:"Loja", palette:"esmeralda",
    brand:"Aroma & Alma", subtitle:"Loja · Produtos artesanais", icon:"flame",
    place:"Loja", placeGender:"a", badgeSuffix:"Envio para todo o Brasil",
    title:"Produtos que encantam e chegam na sua porta.",
    text:"Vitrine online com carrinho, kits para presente e atendimento direto no WhatsApp, sem complicação.",
    heroImage:"https://images.unsplash.com/photo-1602607203588-d6d0eda790e3?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1596568840418-5f4db2029de0?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Nossa vitrine", catalogTitle:"Nossa vitrine",
    hours:{0:null,1:H(9,18),2:H(9,18),3:H(9,18),4:H(9,18),5:H(9,18),6:H(9,14)},
    aboutTitle:"Feito à mão, com propósito em cada detalhe.",
    aboutText:"Aqui entram a história da marca, o processo artesanal e os diferenciais. O cliente monta o pedido e envia pronto para o WhatsApp.",
    checks:["Produção artesanal em pequenos lotes","Kits prontos para presentear","Mensagem personalizada no cartão","Envio para todo o Brasil"],
    items:[
      item("loj1","flame","Vela Lavanda & Alecrim","Aroma herbal para desacelerar.",{cat:"Velas",price:59.9,tag:"Mais amada",for:"self",style:"classic",img:"https://images.unsplash.com/photo-1602607203588-d6d0eda790e3?auto=format&fit=crop&w=800&q=75"}),
      item("loj2","flame","Vela Baunilha & Âmbar","Doce, quente e envolvente.",{cat:"Velas",price:64.9,for:"self",style:"classic",img:"https://images.unsplash.com/photo-1596568840418-5f4db2029de0?auto=format&fit=crop&w=800&q=75"}),
      item("loj3","citrus","Vela Limão Siciliano","Cítrica e fresca.",{cat:"Velas",price:54.9,for:"share",style:"modern",img:"https://images.unsplash.com/photo-1643122966676-29e8597257f7?auto=format&fit=crop&w=800&q=75"}),
      item("loj4","gift","Trio de velas","Três aromas em um kit lindo.",{cat:"Kits",price:169,tag:"Kit",for:"gift",style:"classic",img:"https://images.unsplash.com/photo-1643122966895-380f2a0fe570?auto=format&fit=crop&w=800&q=75"}),
      item("loj5","leaf","Difusor de varetas","Perfuma o dia todo, sem chama.",{cat:"Difusores",price:79.9,for:"gift",style:"modern",img:"https://images.unsplash.com/photo-1750433101196-604c1741a012?auto=format&fit=crop&w=800&q=75"}),
      item("loj6","flower","Difusor em vidro âmbar","Elegante em qualquer canto.",{cat:"Difusores",price:89.9,for:"self",style:"modern",img:"https://images.unsplash.com/photo-1766984702326-1340e8dd38f0?auto=format&fit=crop&w=800&q=75"}),
      item("loj7","droplets","Sabonetes artesanais","Barras aromáticas feitas à mão.",{cat:"Sabonetes",price:39.9,for:"gift",style:"classic",img:"https://images.unsplash.com/photo-1546552768-9e3a94b38a59?auto=format&fit=crop&w=800&q=75"}),
      item("loj8","gift","Kit difusor + vela","A dupla perfeita para presentear.",{cat:"Kits",price:149,tag:"Presente",for:"gift",style:"surprise",img:"https://images.unsplash.com/photo-1784028260705-34d9b65a95b2?auto=format&fit=crop&w=800&q=75"})
    ],
    team:[
      member("Exemplo Fundadora","Fundadora e artesã","Produção","Velas e difusores feitos à mão em pequenos lotes",portrait("1438761681033-6461ffad8d80")),
      member("Rafael Exemplo","Atendimento","Atendimento","Kits para presente e pedidos personalizados",portrait("1507003211169-0a1dd7228f2d")),
      member("Camila Exemplo","Produção","Produção","Sabonetes artesanais e controle de qualidade",portrait("1544005313-94ddf0286df2"))
    ],
    serviceDetail:{ duration:"Envio confirmado no pedido", priceFrom:0, prep:["Escolha aroma e tamanho no catálogo","Para presente, escreva a mensagem do cartão","Confirme CEP para prazo e frete"], care:["Produção em pequenos lotes","Embalagem protegida para envio","Troca em caso de avaria no transporte"] },
    plans:[["Kit essencial",99,"Vela + sabonete artesanal"],["Kit presente",169,"Trio de velas em embalagem para presente"],["Kit completo",249,"Difusor, vela e sabonetes"]]
  }
};



// ============================================================
// ESTADO E HELPERS
// ============================================================
let currentNiche = "medicina";
let selectedService = "";
let packageMode = false;
let catalogCategory = "Todos";
let selectedDay = new Date().getDay();
let currentPalette = "teal";
let teamCategory = "Todos";
let selectedProfessional = "";
let lastBooking = null;
const cart = {}; // id -> quantidade; só usado em restaurante/loja

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const niche = () => NICHES[currentNiche];
const isStore = () => niche().type === "loja";
const money = (v) => v.toLocaleString("pt-BR", { style:"currency", currency:"BRL", minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits:2 });
// ------------------------------------------------------------
// Origem do lead (UTM + referrer) e eventos para Analytics/pixel.
// Sem carregar scripts externos de tracking: apenas preparamos
// window.dataLayer. Exemplos de uso futuro com GTM/GA4/Meta Pixel:
//   dataLayer.push({ event:"whatsapp_click", niche:"medicina" })
//   -> GTM dispara GA4 "generate_lead" e Meta Pixel "Lead".
// Eventos emitidos: whatsapp_click, niche_change, cart_add,
// service_detail_view, team_profile_view, booking_success,
// map_load, calendar_add e copy_address.
// ------------------------------------------------------------
window.dataLayer = window.dataLayer || [];
const cleanParam = (v) => (v || "").trim().replace(/[^a-zA-Z0-9 _.\-]/g, "").slice(0, 60);
const leadParams = new URLSearchParams(location.search);
const leadOrigin = {
  source: cleanParam(leadParams.get("utm_source")),
  medium: cleanParam(leadParams.get("utm_medium")),
  campaign: cleanParam(leadParams.get("utm_campaign")),
  referrer: (() => {
    try {
      const host = document.referrer ? new URL(document.referrer).hostname : "";
      return host && host !== location.hostname ? host.slice(0, 80) : "";
    } catch { return ""; }
  })()
};
function leadOriginText(){
  const parts = [];
  if(leadOrigin.source) parts.push(leadOrigin.source);
  if(leadOrigin.medium) parts.push(leadOrigin.medium);
  if(leadOrigin.campaign) parts.push(`campanha ${leadOrigin.campaign}`);
  if(!parts.length && leadOrigin.referrer) parts.push(leadOrigin.referrer);
  return parts.length ? `Origem: ${parts.join(" / ")}` : "";
}
function trackEvent(event, params = {}){
  window.dataLayer.push({
    event,
    niche: currentNiche,
    site_type: niche().type,
    utm_source: leadOrigin.source || undefined,
    utm_medium: leadOrigin.medium || undefined,
    utm_campaign: leadOrigin.campaign || undefined,
    ...params
  });
}
// Toda mensagem de WhatsApp gerada leva a origem do lead, quando houver.
const waLink = (msg) => {
  const origin = leadOriginText();
  const full = origin && !msg.includes("Origem:") ? `${msg}\n\n${origin}` : msg;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(full)}`;
};
document.addEventListener("click", (e) => {
  const link = e.target.closest?.('a[href*="wa.me"]');
  if(link) trackEvent("whatsapp_click", {
    label: link.textContent.trim().slice(0, 60),
    section: link.closest("section")?.id || "header/footer"
  });
});
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => matchMedia("(hover:hover) and (pointer:fine)").matches;
const formatHour = (h) => {
  const minutes = Math.round((h % 1) * 60);
  const hour = Math.floor(h) % 24;
  return minutes ? `${hour}h${String(minutes).padStart(2,"0")}` : `${hour}h`;
};
const formatRange = (range) => range ? `${formatHour(range[0])} às ${formatHour(range[1])}` : "Fechado";
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

function toast(msg){
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 3000);
}
function isOpenNow(date = new Date()){
  const range = niche().hours[date.getDay()];
  if(!range) return false;
  const now = date.getHours() + date.getMinutes() / 60;
  return now >= range[0] && now < range[1];
}

// ============================================================
// PERSONALIZAR: tipo, nicho, cor e tema
// ============================================================
function applyPalette(key){
  currentPalette = key;
  const [accent, accent2, soft, , accentTextDark, softDark] = PALETTES[key];
  const root = document.documentElement.style;
  root.setProperty("--accent", accent);
  root.setProperty("--accent-2", accent2);
  root.setProperty("--accent-soft", soft);
  root.setProperty("--accent-text-dark", accentTextDark);
  root.setProperty("--accent-soft-dark", softDark);
  $$("#studioPalette button").forEach(b => { const on = b.dataset.palette === key; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
}
function renderStudio(){
  const type = niche().type;
  $$("#studioType .chip").forEach(b => { const on = b.dataset.type === type; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  $("#studioNiche").innerHTML = Object.entries(NICHES)
    .filter(([, n]) => n.type === type)
    .map(([key, n]) => `<button class="chip ${key === currentNiche ? "active" : ""}" data-niche="${key}" aria-pressed="${key === currentNiche}">${n.label}</button>`).join("");
  $$("#studioNiche .chip").forEach(btn => btn.addEventListener("click", () => renderNiche(btn.dataset.niche)));
  $("#studioPalette").innerHTML = Object.entries(PALETTES)
    .map(([key, p]) => `<button data-palette="${key}" title="${p[3]}" aria-label="Cor ${p[3]}" style="background:${p[0]}"></button>`).join("");
  $$("#studioPalette button").forEach(btn => { const on = btn.dataset.palette === currentPalette; btn.classList.toggle("active", on); btn.setAttribute("aria-pressed", String(on)); btn.addEventListener("click", () => applyPalette(btn.dataset.palette)); });
  const theme = document.documentElement.dataset.theme;
  $$("#studioTheme .chip").forEach(b => { const on = b.dataset.themeValue === theme; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
}
function setTheme(theme){
  document.documentElement.dataset.theme = theme;
  $$("#studioTheme .chip").forEach(b => { const on = b.dataset.themeValue === theme; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
}
$("#studioType").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-type]");
  if(!btn) return;
  // Ao trocar o tipo, vai para o primeiro nicho daquele tipo.
  const first = Object.keys(NICHES).find(key => NICHES[key].type === btn.dataset.type);
  renderNiche(first);
});
$("#studioTheme").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-theme-value]");
  if(btn) setTheme(btn.dataset.themeValue);
});
$("#themeBtn").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
function toggleStudio(force){
  const panel = $("#studioPanel");
  const open = typeof force === "boolean" ? force : panel.hidden;
  panel.hidden = !open;
  $("#studioBtn").setAttribute("aria-expanded", String(open));
}
$("#studioBtn").addEventListener("click", () => toggleStudio());
$("#studioClose").addEventListener("click", () => toggleStudio(false));

// ============================================================
// VISIBILIDADE POR TIPO DE SITE
// Carrinho/catálogo: somente restaurante e loja.
// ============================================================
function applyTypeVisibility(){
  const store = isStore();
  document.documentElement.dataset.type = niche().type;
  $$(".cart-ui").forEach(el => { el.hidden = !store; });
  $$(".professional-ui").forEach(el => { el.hidden = store; });
  if(!store){
    document.body.classList.remove("cart-open", "lock");
    $("#cartbar").classList.remove("show");
    document.body.classList.remove("cartbar-visible");
    $("#drawer").setAttribute("aria-hidden", "true");
  }
  $("#heroSecondary").textContent = store ? "Ver catálogo" : "Agendar horário";
  $("#heroSecondary").setAttribute("href", store ? "#catalogo" : "#agendamento");
  const navCta = $("#navCta");
  if(navCta) navCta.textContent = store ? "Pedir no WhatsApp" : "Agendar no WhatsApp";
  $("#bookingEyebrow").textContent = store ? "Reserva / encomenda" : "Agendamento";
  $("#bookingTitle").textContent = store ? "Reserve ou faça sua encomenda" : "Prefere deixar seus dados?";
  $("#formServiceLabel").textContent = store ? "Item ou reserva" : "Serviço";
}

// ============================================================
// RENDERIZAÇÃO PRINCIPAL POR NICHO
// ============================================================
function renderNiche(key){
  currentNiche = key;
  const n = niche();
  document.documentElement.dataset.niche = key;
  catalogCategory = "Todos";
  teamCategory = "Todos";
  selectedProfessional = "";
  selectedDay = new Date().getDay();
  Object.keys(cart).forEach(id => delete cart[id]);

  applyPalette(n.palette);
  $("#logoMark").innerHTML = iconSvg(n.icon, "logo-icon");
  $("#brandName").textContent = n.brand;
  $("#brandSubtitle").textContent = n.subtitle;
  $("#footerBrand").textContent = n.brand;
  $("#heroTitle").textContent = n.title;
  $("#heroText").textContent = n.text;
  $("#heroImage").style.visibility = "";
  $("#aboutImage").style.visibility = "";
  $("#heroImage").src = n.heroImage;
  $("#aboutImage").src = n.aboutImage;
  $("#experienceYears").textContent = currentNiche === "restaurante" ? "Cozinha autoral" : currentNiche === "loja" ? "Feito à mão" : "12 anos";
  $("#experienceLabel").textContent = currentNiche === "restaurante" ? "feita na hora*" : currentNiche === "loja" ? "em pequenos lotes*" : "de trajetória*";
  $("#footerText").textContent = n.type === "loja"
    ? "Pedido confirmado pelo WhatsApp, sem surpresa."
    : "Atendimento com ética, sigilo e respeito às normas da profissão.";
  $("#bookingForm").hidden = false;
  $("#bookingSuccess").hidden = true;
  ["#errName","#errPhone","#errService","#errDate","#errTime"].forEach(sel => { $(sel).textContent = ""; });
  $$("#bookingForm label.bad").forEach(label => label.classList.remove("bad"));
  $("#servicesTitle").textContent = n.servicesTitle;
  $("#catalogTitle").textContent = n.catalogTitle || n.servicesTitle;
  $("#cartTitle").textContent = currentNiche === "restaurante" ? "Meu pedido" : "Minha sacola";
  $("#aboutTitle").textContent = n.aboutTitle;
  $("#aboutText").textContent = n.aboutText;
  $("#checkList").innerHTML = n.checks.map(c => `<li>${c}</li>`).join("");

  selectedService = n.items[0].title;
  closeDetail();
  updateSeo();
  renderServices();
  renderTeam();
  updateMap();
  renderCatalog();
  renderDayPanel();
  renderPlans();
  renderFaq();
  $("#formService").innerHTML = n.items.map(i => `<option>${i.title}</option>`).join("");
  applyTypeVisibility();
  renderStudio();
  updateStatus();
  updateNextSlot();
  updateWhatsappLinks();
  updateCart(false);
  renderSlots();
  syncNicheParam();
  trackEvent("niche_change", { niche_label: n.label });
}

// SEO local demonstrável: meta, Open Graph/Twitter, canonical e
// JSON-LD LocalBusiness atualizados por nicho. Sem aggregateRating
// nem avaliações inventadas.
function updateSeo(){
  const n = niche();
  const title = `${n.brand} | ${n.subtitle} em ${CONFIG.city}`;
  const description = `${n.text} ${isStore() ? "Peça pelo WhatsApp." : "Agende pelo WhatsApp."} ${CONFIG.address}, ${CONFIG.city}.`;
  document.title = title;
  const set = (sel, attr, value) => { const el = $(sel); if(el) el.setAttribute(attr, value); };
  set("#metaDescription", "content", description);
  set("#canonicalLink", "href", CONFIG.siteUrl);
  set("#ogSiteName", "content", n.brand);
  set("#ogTitle", "content", title);
  set("#ogDescription", "content", description);
  set("#ogUrl", "content", CONFIG.siteUrl);
  set("#ogImage", "content", n.heroImage);
  set("#twitterTitle", "content", title);
  set("#twitterDescription", "content", description);
  set("#twitterImage", "content", n.heroImage);
  const schemaTypes = { medicina:"MedicalClinic", advocacia:"LegalService", odontologia:"Dentist", clinica:"MedicalClinic", studio:"ProfessionalService", restaurante:"Restaurant", loja:"Store" };
  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const clock = (h) => `${String(Math.min(23, Math.floor(h))).padStart(2,"0")}:${String(Math.round((h % 1) * 60) % 60).padStart(2,"0")}`;
  const [locality, region] = CONFIG.city.split("/");
  const schema = {
    "@context":"https://schema.org",
    "@type": schemaTypes[currentNiche] || "LocalBusiness",
    name: n.brand,
    description,
    url: CONFIG.siteUrl,
    image: n.heroImage,
    telephone: `+${CONFIG.whatsapp}`,
    address: {
      "@type":"PostalAddress",
      streetAddress: CONFIG.address,
      addressLocality: (locality || "").trim(),
      addressRegion: (region || "").trim(),
      addressCountry: "BR"
    },
    openingHoursSpecification: DAY_ORDER.filter(d => n.hours[d]).map(d => ({
      "@type":"OpeningHoursSpecification",
      dayOfWeek: dayNames[d],
      opens: clock(n.hours[d][0]),
      closes: n.hours[d][1] >= 24 ? "23:59" : clock(n.hours[d][1])
    }))
  };
  $("#localBusinessSchema").textContent = JSON.stringify(schema);
}

function renderServices(){
  const n = niche();
  $("#servicesGrid").innerHTML = n.items.map(i => `
    <button class="service-card tilt ${i.title === selectedService ? "selected" : ""}" data-service="${i.title}">
      <span class="service-icon" aria-hidden="true">${iconSvg(i.icon)}</span>
      <span class="service-title">${i.title}</span><p>${i.desc}</p>
      <strong>Ver detalhes →</strong>
    </button>`).join("");
  $$(".service-card").forEach(card => card.addEventListener("click", () => {
    selectService(card.dataset.service);
    openServiceDetail(card.dataset.service);
  }));
}
function selectService(service){
  selectedService = service;
  $$(".service-card").forEach(c => c.classList.toggle("selected", c.dataset.service === service));
  if($("#formService")) $("#formService").value = service;
}

function renderPlans(){
  const n = niche();
  const store = isStore();
  $("#plansEyebrow").textContent = store ? (currentNiche === "restaurante" ? "Combos" : "Kits e combos") : "Investimento";
  $("#plansTitle").textContent = store ? "Combos para pedir sem pensar muito" : "Opções claras, sem surpresa";
  $("#plansText").textContent = store ? "Combos e kits ilustrativos. Peça pelo WhatsApp ou monte no catálogo." : "Valores ilustrativos para demonstração.";
  $("#plansGrid").innerHTML = n.plans.map(([name, price, desc], i) => {
    const finalPrice = packageMode ? Math.round(price * 0.85) : price;
    return `<article class="plan-card tilt ${i === 1 ? "featured" : ""}">
      <span class="plan-tag">${i === 1 ? "Mais procurado" : "Opção"}</span>
      <h3>${name}</h3>
      <div class="price">${money(finalPrice)} <small>${store ? "o combo" : packageMode ? "no pacote" : "avulso"}</small></div>
      <p>${desc}</p>
      <ul><li>Atendimento personalizado</li><li>Suporte pelo WhatsApp</li><li>Pagamento facilitado</li></ul>
      <a class="btn ${i === 1 ? "btn-primary" : "btn-ghost"}" target="_blank" rel="noopener"
         href="${waLink(`Olá! Vi a página de ${n.brand} e quero saber mais sobre: ${name} (${money(finalPrice)}). Pode me passar os próximos passos?`)}">${store ? "Quero este combo" : "Quero este plano"}</a>
    </article>`;
  }).join("");
}
$("#billingToggle").addEventListener("click", (e) => {
  packageMode = !packageMode;
  e.currentTarget.classList.toggle("on", packageMode);
  e.currentTarget.setAttribute("aria-pressed", String(packageMode));
  renderPlans();
});

function renderFaq(){
  const store = isStore();
  const faqs = store ? [
    ["Como faço meu pedido?","Monte o pedido no catálogo e envie pelo WhatsApp, ou chame direto e conte o que você procura."],
    ["Vocês entregam?","Sim. Informe endereço ou cidade/CEP no pedido e confirmamos prazo e valor da entrega pelo WhatsApp."],
    ["Posso pedir para presente?","Sim. Marque a opção de presente no carrinho e escreva a mensagem do cartão."],
    ["Quais formas de pagamento são aceitas?","Pix e cartão. Tudo é confirmado antes do envio, sem surpresa."]
  ] : [
    ["Como faço para agendar?","Toque em qualquer botão de WhatsApp, escolha o serviço e o melhor período. A equipe confirma o horário com você."],
    ["Vocês atendem online?","Depende do serviço. Na primeira conversa a equipe confirma se o seu caso pode começar online ou se o ideal é presencial."],
    ["Quais formas de pagamento são aceitas?","Pix, cartão de crédito com parcelamento e, em alguns casos, convênios ou planos. Tudo combinado antes."],
    ["Onde fica o atendimento?","O endereço completo e o link de como chegar são enviados na confirmação pelo WhatsApp."],
    ["Preciso levar algum documento ou exame?","A equipe orienta você na confirmação. Documento com foto e exames recentes já ajudam bastante."]
  ];
  $("#faqList").innerHTML = faqs.map(([q, a]) => `
    <div class="faq-item">
      <button class="faq-question" aria-expanded="false">${q}<span class="faq-icon" aria-hidden="true">+</span></button>
      <div class="faq-answer"><p>${a}</p></div>
    </div>`).join("");
  $$(".faq-question").forEach(btn => btn.addEventListener("click", () => {
    const itemEl = btn.parentElement;
    const wasOpen = itemEl.classList.contains("open");
    $$(".faq-item").forEach(i => { i.classList.remove("open"); i.querySelector(".faq-question").setAttribute("aria-expanded", "false"); });
    if(!wasOpen){ itemEl.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
  }));
}


// ============================================================
// EQUIPE COM FILTRO E PERFIL CLICÁVEL
// ============================================================
function renderTeam(){
  const n = niche();
  $("#teamTitle").textContent = isStore()
    ? (currentNiche === "restaurante" ? "Conheça nossa cozinha e equipe" : "Conheça quem faz e atende")
    : "Conheça quem vai atender você";
  const categories = ["Todos", ...new Set(n.team.map(m => m.cat))];
  $("#teamFilters").innerHTML = categories.map(c =>
    `<button class="chip ${c === teamCategory ? "active" : ""}" data-team-category="${c}" aria-pressed="${c === teamCategory}">${c}</button>`).join("");
  $$("#teamFilters .chip").forEach(chip => chip.addEventListener("click", () => {
    teamCategory = chip.dataset.teamCategory;
    renderTeam();
  }));
  $("#teamGrid").innerHTML = n.team
    .filter(m => teamCategory === "Todos" || m.cat === teamCategory)
    .map(m => `<article class="team-card">
      <button type="button" class="team-photo" data-team-profile="${m.name}" aria-label="Ver perfil de ${m.name}">
        <img src="${m.img}" alt="Foto ilustrativa de ${m.name}" loading="lazy" />
      </button>
      <div class="team-body">
        <span class="team-role">${m.role} · ${m.cat}</span>
        <h3>${m.name}</h3>
        <p>${m.credentials}*</p>
        <div class="team-actions">
          <button type="button" class="btn btn-ghost" data-team-profile="${m.name}">Ver perfil</button>
          ${isStore()
            ? `<a class="btn btn-primary" target="_blank" rel="noopener" href="${waLink(`Olá! Vi a página de ${n.brand} e quero falar com ${m.name} (${m.role}). Pode me ajudar?`)}">Falar comigo</a>`
            : `<button type="button" class="btn btn-primary" data-book-with="${m.name}">Agendar comigo</button>`}
        </div>
      </div>
    </article>`).join("") +
    `<p class="illustrative-note">* Equipe, credenciais e fotos ilustrativas desta demonstração.</p>`;
  $$("[data-team-profile]").forEach(el => el.addEventListener("click", () => openTeamDetail(el.dataset.teamProfile)));
  $$("[data-book-with]").forEach(el => el.addEventListener("click", () => bookWith(el.dataset.bookWith)));
}
function bookWith(name){
  selectedProfessional = name;
  $("#agendamento").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  toast(`Profissional selecionado: ${name}`);
  trackEvent("book_with_professional", { professional: name });
}


// ============================================================
// DETALHE (modal / folha inferior): serviço, item e perfil
// ============================================================
let detailReturnFocus = null;
function openDetail(html){
  detailReturnFocus = document.activeElement;
  $("#detailContent").innerHTML = html;
  $("#detailModal").hidden = false;
  document.body.classList.add("lock");
  $("#detailClose").focus();
}
function closeDetail(){
  if($("#detailModal").hidden) return;
  $("#detailModal").hidden = true;
  if(!document.body.classList.contains("cart-open")) document.body.classList.remove("lock");
  if(detailReturnFocus?.focus) detailReturnFocus.focus();
}
$("#detailClose").addEventListener("click", closeDetail);
$("#detailModal").addEventListener("click", (e) => { if(e.target.id === "detailModal") closeDetail(); });

function openServiceDetail(serviceTitle){
  const n = niche();
  const found = n.items.find(i => i.title === serviceTitle);
  if(!found) return;
  const d = n.serviceDetail;
  trackEvent("service_detail_view", { service: found.title });
  openDetail(`
    <span class="eyebrow">${n.label}</span>
    <h2 id="detailTitle"><span class="detail-title-icon" aria-hidden="true">${iconSvg(found.icon)}</span> ${found.title}</h2>
    <p>${found.desc}</p>
    <div class="detail-meta">
      <div><small>Duração</small><strong>${d.duration}</strong></div>
      <div><small>Investimento</small><strong>A partir de ${money(d.priceFrom)}*</strong></div>
    </div>
    <h3>Preparo / documentos</h3>
    <ul class="detail-list">${d.prep.map(x => `<li>${x}</li>`).join("")}</ul>
    <h3>Cuidados e diferenciais</h3>
    <ul class="detail-list">${d.care.map(x => `<li>${x}</li>`).join("")}</ul>
    <div class="detail-actions">
      <button type="button" class="btn btn-primary" id="detailBookBtn">Agendar este serviço</button>
      <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="${waLink(`Olá! Vi a página de ${n.brand} e quero saber mais sobre: ${found.title}. Pode me passar horários e valores?`)}">Perguntar no WhatsApp</a>
    </div>
    <p class="illustrative-note">* Valor ilustrativo desta demonstração. Valor final confirmado no atendimento.</p>`);
  $("#detailBookBtn").addEventListener("click", () => {
    selectService(found.title);
    closeDetail();
    $("#agendamento").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  });
}
function openItemDetail(id){
  const n = niche();
  const found = n.items.find(i => i.id === id);
  if(!found) return;
  const d = n.serviceDetail;
  trackEvent("service_detail_view", { service: found.title });
  openDetail(`
    ${found.img ? `<img class="detail-photo" src="${found.img}" alt="${found.title}" />` : ""}
    <span class="eyebrow">${found.cat}</span>
    <h2 id="detailTitle">${found.title}</h2>
    <p>${found.desc}</p>
    <div class="detail-meta">
      <div><small>Preço</small><strong>${money(found.price)}*</strong></div>
      <div><small>Prazo</small><strong>${d.duration}</strong></div>
    </div>
    <h3>Antes de pedir</h3>
    <ul class="detail-list">${d.prep.map(x => `<li>${x}</li>`).join("")}</ul>
    <h3>Cuidados</h3>
    <ul class="detail-list">${d.care.map(x => `<li>${x}</li>`).join("")}</ul>
    <div class="detail-actions">
      <span data-cart-control="${found.id}"></span>
      <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="${waLink(`Olá! Vi a página de ${n.brand} e quero saber mais sobre: ${found.title} (${money(found.price)}).`)}">Perguntar no WhatsApp</a>
    </div>
    <p class="illustrative-note">* Item e preço ilustrativos desta demonstração.</p>`);
  drawCartControls();
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest?.("[data-item-detail]");
  if(btn && isStore()) openItemDetail(btn.dataset.itemDetail);
});
function openTeamDetail(name){
  const n = niche();
  const m = n.team.find(x => x.name === name);
  if(!m) return;
  trackEvent("team_profile_view", { professional: m.name });
  openDetail(`
    <img class="detail-photo" src="${m.img}" alt="Foto ilustrativa de ${m.name}" />
    <span class="eyebrow">${m.role} · ${m.cat}</span>
    <h2 id="detailTitle">${m.name}</h2>
    <p>${m.credentials}*</p>
    <p>Atendimento humanizado, explicação clara de cada etapa e acompanhamento próximo do início ao fim. Perfil ilustrativo para demonstração do formato.</p>
    <div class="detail-actions">
      ${isStore()
        ? `<a class="btn btn-whatsapp" target="_blank" rel="noopener" href="${waLink(`Olá! Vi a página de ${n.brand} e quero falar com ${m.name} (${m.role}). Pode me ajudar?`)}">Falar no WhatsApp</a>`
        : `<button type="button" class="btn btn-primary" id="detailBookWithBtn">Agendar comigo</button>
           <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="${waLink(`Olá! Vi a página de ${n.brand} e quero agendar com ${m.name}. Pode me passar os horários?`)}">Chamar no WhatsApp</a>`}
    </div>
    <p class="illustrative-note">* Nome, foto e credenciais ilustrativos desta demonstração.</p>`);
  const bookBtn = $("#detailBookWithBtn");
  if(bookBtn) bookBtn.addEventListener("click", () => { closeDetail(); bookWith(m.name); });
}

// ============================================================
// GOOGLE MAPS INCORPORADO + COMO CHEGAR (iframe lazy visível)
// ============================================================
function mapQuery(){ return `${niche().brand}, ${CONFIG.address}, ${CONFIG.city}`; }
function updateMap(){
  const query = encodeURIComponent(mapQuery());
  $("#mapBrand").textContent = niche().brand;
  $("#mapAddress").textContent = `${CONFIG.address} · ${CONFIG.city}`;
  $("#googleRouteLink").href = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  $("#wazeRouteLink").href = `https://waze.com/ul?q=${query}&navigate=yes`;
  const frame = $("#googleMapFrame");
  const embedSrc = `https://www.google.com/maps?q=${query}&output=embed`;
  if(frame){
    frame.title = `Mapa de ${niche().brand} no Google Maps`;
    if(frame.getAttribute("src") !== embedSrc) frame.src = embedSrc;
  }
}
async function copyText(text, successMsg){
  try {
    await navigator.clipboard.writeText(text);
    toast(successMsg);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    area.remove();
    toast(ok ? successMsg : "Não consegui copiar. Copie manualmente: " + text);
    return ok;
  }
}
$("#copyAddressBtn").addEventListener("click", () => {
  copyText(`${niche().brand} — ${CONFIG.address}, ${CONFIG.city}`, "Endereço copiado ✓");
  trackEvent("copy_address");
});
const googleMapFrame = $("#googleMapFrame");
if(googleMapFrame) googleMapFrame.addEventListener("load", () => trackEvent("map_load"));

// ============================================================
// CATÁLOGO + CARRINHO (somente restaurante/loja)
// ============================================================
function cartControlHTML(id){
  const qty = cart[id] || 0;
  return qty
    ? `<span class="qty-control"><button type="button" data-cart-delta="-1" data-id="${id}" aria-label="Remover um">−</button><b>${qty}</b><button type="button" data-cart-delta="1" data-id="${id}" aria-label="Adicionar um">+</button></span>`
    : `<button type="button" class="add-btn" data-cart-delta="1" data-id="${id}">Adicionar</button>`;
}
function drawCartControls(){
  $$("[data-cart-control]").forEach(el => { el.innerHTML = cartControlHTML(el.dataset.cartControl); });
}
function renderCatalog(){
  const n = niche();
  const categories = ["Todos", ...new Set(n.items.map(i => i.cat))];
  $("#catalogTabs").innerHTML = categories.map(c =>
    `<button class="chip ${c === catalogCategory ? "active" : ""}" data-category="${c}" aria-pressed="${c === catalogCategory}">${c}</button>`).join("");
  $$("#catalogTabs .chip").forEach(chip => chip.addEventListener("click", () => {
    catalogCategory = chip.dataset.category;
    renderCatalog();
  }));
  $("#catalogGrid").innerHTML = n.items
    .filter(i => catalogCategory === "Todos" || i.cat === catalogCategory)
    .map(i => `<article class="catalog-card tilt">
      <button type="button" class="catalog-photo" data-item-detail="${i.id}" aria-label="Ver detalhes de ${i.title}">
        ${i.img ? `<img src="${i.img}" alt="${i.title}" loading="lazy" />` : `<span class="highlight-icon" aria-hidden="true">${iconSvg(i.icon)}</span>`}
        ${i.tag ? `<span class="catalog-tag">${i.tag}</span>` : ""}
      </button>
      <div class="catalog-body">
        <span class="catalog-cat">${i.cat}</span>
        <h3>${i.title}</h3><p>${i.desc}</p>
        <button type="button" class="catalog-details-btn" data-item-detail="${i.id}">Ver detalhes</button>
        <div class="catalog-row"><b>${money(i.price)}</b><span data-cart-control="${i.id}"></span></div>
      </div>
    </article>`).join("");
  drawCartControls();
}
function cartItems(){ return niche().items.filter(i => cart[i.id]); }
function updateCart(bump = true){
  const items = cartItems();
  const count = items.reduce((sum, i) => sum + cart[i.id], 0);
  const total = items.reduce((sum, i) => sum + cart[i.id] * i.price, 0);
  $("#cartCount").textContent = count;
  $("#barCount").textContent = count;
  $("#barUnit").textContent = count === 1 ? "item" : "itens";
  const showCartbar = isStore() && count > 0;
  $("#cartbar").classList.toggle("show", showCartbar);
  document.body.classList.toggle("cartbar-visible", showCartbar);
  if(bump) ["#cartCount", "#barCount"].forEach(sel => {
    const el = $(sel); el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
  });
  drawCartControls();
  $("#cartList").innerHTML = items.length ? items.map(i => `<li>
      ${i.img ? `<img src="${i.img}" alt="" />` : `<span class="drawer-icon" aria-hidden="true">${iconSvg(i.icon)}</span>`}
      <span class="drawer-name">${i.title}<small>${money(i.price)}</small></span>
      <span data-cart-control="${i.id}"></span>
    </li>`).join("") : `<li class="drawer-empty">Ainda está vazio. Escolha algo no catálogo.</li>`;
  drawCartControls();
  $("#cartTotal").textContent = money(total);
  const mode = document.querySelector("input[name=modo]:checked")?.value || "Entrega";
  const name = $("#cartName").value.trim();
  const address = $("#cartAddress").value.trim();
  const gift = $("#cartGift").checked;
  const giftMessage = $("#cartGiftMessage").value.trim();
  const intro = `Olá! Quero fazer um pedido em ${niche().brand}:`;
  $("#sendOrder").href = waLink(items.length
    ? `${intro}\n\n${items.map(i => `• ${cart[i.id]}x ${i.title}`).join("\n")}\n\nTotal: ${money(total)}\n${mode}${mode === "Entrega" && address ? ": " + address : ""}${gift ? `\nÉ para presente${giftMessage ? `: "${giftMessage}"` : ""}` : ""}${name ? "\nNome: " + name : ""}`
    : intro);
}
function flyToCart(sourceEl){
  // Animação pesada: somente desktop com mouse fino e sem reduced-motion.
  if(!finePointer() || reducedMotion() || !isStore()) return;
  const card = sourceEl.closest(".catalog-card, .highlight-item, li");
  const img = card?.querySelector("img");
  const target = $("#openCart");
  if(!img || img.style.visibility === "hidden" || !target || target.hidden) return;
  const a = img.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const size = Math.min(84, Math.max(54, a.width * 0.55));
  const fly = document.createElement("div");
  fly.className = "fly-item";
  fly.style.width = fly.style.height = `${size}px`;
  fly.style.backgroundImage = `url("${img.src}")`;
  document.body.appendChild(fly);
  const sx = a.left + a.width / 2 - size / 2, sy = a.top + a.height / 2 - size / 2;
  const tx = t.left + t.width / 2 - size / 2, ty = t.top + t.height / 2 - size / 2;
  const mx = (sx + tx) / 2, my = Math.min(sy, ty) - 90;
  fly.animate([
    { transform:`translate(${sx}px,${sy}px) scale(1)`, opacity:1 },
    { transform:`translate(${mx}px,${my}px) scale(.8)`, opacity:1, offset:.5 },
    { transform:`translate(${tx}px,${ty}px) scale(.16)`, opacity:.45 }
  ], { duration:720, easing:"cubic-bezier(.45,.05,.3,1)" }).onfinish = () => {
    fly.remove();
    target.classList.remove("hit"); void target.offsetWidth; target.classList.add("hit");
  };
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cart-delta]");
  if(!btn || !isStore()) return;
  const id = btn.dataset.id;
  const delta = Number(btn.dataset.cartDelta);
  const found = niche().items.find(i => i.id === id);
  if(delta > 0){
    flyToCart(btn);
    if(navigator.vibrate) navigator.vibrate(10);
    toast(`Adicionado ✓ ${found.title}`);
    trackEvent("cart_add", { item: found.title, price: found.price });
  }
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  if(!cart[id]) delete cart[id];
  updateCart(true);
  $$(`[data-cart-control="${id}"] .qty-control`).forEach(el => el.classList.add("pop"));
});
let drawerReturnFocus = null;
function setDrawer(open){
  if(!isStore()) return;
  const wasOpen = document.body.classList.contains("cart-open");
  if(open && !wasOpen) drawerReturnFocus = document.activeElement;
  document.body.classList.toggle("cart-open", open);
  document.body.classList.toggle("lock", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
  if(open && !wasOpen) $("#closeCart").focus();
  if(!open && wasOpen && drawerReturnFocus?.focus) drawerReturnFocus.focus();
}
$("#openCart").addEventListener("click", () => setDrawer(true));
$("#cartbar").addEventListener("click", () => setDrawer(true));
$("#closeCart").addEventListener("click", () => setDrawer(false));
$("#scrim").addEventListener("click", () => setDrawer(false));
$("#clearCart").addEventListener("click", () => { Object.keys(cart).forEach(id => delete cart[id]); updateCart(false); });
$$("input[name=modo]").forEach(radio => radio.addEventListener("change", () => {
  $("#cartAddressWrap").hidden = document.querySelector("input[name=modo]:checked").value === "Retirada";
  updateCart(false);
}));
["#cartName", "#cartAddress", "#cartGiftMessage"].forEach(sel => $(sel).addEventListener("input", () => updateCart(false)));
$("#cartGift").addEventListener("change", (e) => { $("#cartGiftWrap").hidden = !e.target.checked; updateCart(false); });

// ============================================================
// PAINEL DO DIA + STATUS ABERTO AGORA
// ============================================================
function dayHighlights(day){
  const items = niche().items;
  return [0, 1, 2].map(k => items[(day * 2 + k) % items.length]);
}
function renderDayPanel(){
  const today = new Date().getDay();
  $("#daysList").innerHTML = DAY_ORDER.map(day => `
    <button class="day-btn ${day === today ? "is-today" : ""} ${day === selectedDay ? "selected" : ""}" data-day="${day}" aria-pressed="${day === selectedDay}"${day === today ? ' aria-current="date"' : ""}>
      <span>${WEEKDAYS[day]}${day === today ? "<em>hoje</em>" : ""}</span>
      <small>${formatRange(niche().hours[day])}</small>
    </button>`).join("");
  $$("#daysList .day-btn").forEach(btn => btn.addEventListener("click", () => {
    selectedDay = Number(btn.dataset.day);
    renderDayPanel();
  }));
  const range = niche().hours[selectedDay];
  const open = selectedDay === today && isOpenNow();
  $("#dayDetail").innerHTML = `
    <h3>${selectedDay === today ? "Hoje" : WEEKDAYS[selectedDay]} <small>· ${WEEKDAYS[selectedDay]}</small></h3>
    <p class="day-hours">${range ? `Atendimento: ${formatRange(range)}` : "Sem atendimento neste dia"}
      ${selectedDay === today ? ` · <span class="${open ? "open" : "closed"}">${open ? "Aberto agora" : "Fechado agora"}</span>` : ""}</p>
    <div class="highlight-list">
      ${dayHighlights(selectedDay).map(i => `<div class="highlight-item">
        ${i.img ? `<img src="${i.img}" alt="" loading="lazy" />` : `<span class="highlight-icon" aria-hidden="true">${iconSvg(i.icon)}</span>`}
        <div><strong>${i.title}</strong><span>${i.desc}</span>${isStore() ? `<span> · ${money(i.price)}</span>` : ""}</div>
        ${isStore() ? `<span data-cart-control="${i.id}"></span>` : `<button class="chip" data-highlight-service="${i.title}">Quero este</button>`}
      </div>`).join("")}
    </div>`;
  drawCartControls();
  $$("[data-highlight-service]").forEach(btn => btn.addEventListener("click", () => {
    selectService(btn.dataset.highlightService);
    $("#agendamento").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }));
  const list = $("#daysList");
  const selected = $(".day-btn.selected", list);
  if(selected && list.scrollWidth > list.clientWidth){
    list.scrollTo({ left: selected.offsetLeft - (list.clientWidth - selected.offsetWidth) / 2, behavior: reducedMotion() ? "auto" : "smooth" });
  }
}
function nextOpeningText(date = new Date()){
  const now = date.getHours() + date.getMinutes() / 60;
  for(let offset = 0; offset <= 7; offset++){
    const day = (date.getDay() + offset) % 7;
    const range = niche().hours[day];
    if(!range) continue;
    if(offset === 0 && now >= range[0]) continue;
    const when = offset === 0 ? "hoje" : offset === 1 ? "amanhã" : WEEKDAYS[day].toLowerCase();
    return `Abre ${when} às ${formatHour(range[0])}`;
  }
  return "Veja os horários da semana";
}
function updateStatus(){
  const now = new Date();
  const open = isOpenNow(now);
  const n = niche();
  const placeStatus = `${n.place} ${open ? `abert${n.placeGender}` : `fechad${n.placeGender}`} agora`;
  $("#statusPill").classList.toggle("off", !open);
  $("#statusText").textContent = open ? "Aberto agora" : "Fechado agora";
  const heroBadge = $("#heroBadge");
  heroBadge.classList.toggle("is-open", open);
  heroBadge.classList.toggle("is-closed", !open);
  $("#heroBadgeText").textContent = open
    ? `${placeStatus} · ${n.badgeSuffix}`
    : `${placeStatus} · ${nextOpeningText(now)}`;
  const range = n.hours[now.getDay()];
  $("#hoursText").textContent = range ? `Hoje: ${formatRange(range)}` : "Hoje: fechado";
}
function updateNextSlot(){
  const now = new Date();
  const range = niche().hours[now.getDay()];
  const label = isStore() ? "Pedido pelo WhatsApp" : "Próximo horário";
  $("#nextSlotLabel").textContent = label;
  if(!range){ $("#nextSlot").textContent = "Veja os horários da semana"; return; }
  const current = now.getHours() + now.getMinutes() / 60;
  const slots = [];
  for(let t = range[0]; t < range[1]; t += 0.5) slots.push(t);
  const next = slots.find(t => t > current);
  $("#nextSlot").textContent = next ? `Hoje · ${formatHour(next)}` : "Amanhã · veja a agenda";
}

// Links gerais de WhatsApp
function updateWhatsappLinks(){
  const msg = isStore()
    ? `Olá! Vi a página de ${niche().brand} e quero fazer um pedido. Pode me ajudar?`
    : `Olá! Vi a página de ${niche().brand} e quero agendar um atendimento. Pode me passar os horários disponíveis?`;
  $$(".whatsapp-link").forEach(a => a.href = waLink(msg));
}

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape"){
    closeDetail();
    setDrawer(false);
    toggleStudio(false);
    if($("#nav").classList.contains("open")) setMenu(false, true);
  }
  if(e.key === "Tab"){
    const trap = !$("#detailModal").hidden ? $("#detailModal")
      : document.body.classList.contains("cart-open") ? $("#drawer") : null;
    if(trap){
      const focusables = $$("button, a[href], input, select, textarea, [tabindex]", trap)
        .filter(el => !el.hidden && el.offsetParent !== null);
      if(focusables.length){
        const first = focusables[0], last = focusables[focusables.length - 1];
        if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
        else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
      }
    }
  }
});

// ============================================================
// RESERVA / AGENDAMENTO APRIMORADO
// ============================================================
$("#formPeople").innerHTML = [1,2,3,4,5,6,7,8]
  .map(n => `<option value="${n}">${n} ${n === 1 ? "pessoa" : "pessoas"}</option>`).join("");
$("#formDate").min = isoDate(new Date());
$("#formDate").value = isoDate(new Date());

function renderSlots(){
  const value = $("#formDate").value || isoDate(new Date());
  const date = new Date(`${value}T12:00:00`);
  const range = niche().hours[date.getDay()];
  const select = $("#formTime");
  if(!range){
    select.innerHTML = `<option value="">Fechado neste dia</option>`;
    return;
  }
  const now = new Date();
  const isToday = value === isoDate(now);
  const current = now.getHours() + now.getMinutes() / 60;
  const options = [];
  for(let t = range[0]; t < range[1]; t += 0.5){
    const disabled = isToday && t <= current;
    options.push(`<option value="${formatHour(t)}" ${disabled ? "disabled" : ""}>${formatHour(t)}</option>`);
  }
  select.innerHTML = options.join("");
  const firstAvailable = [...select.options].find(o => !o.disabled);
  if(firstAvailable) select.value = firstAvailable.value;
  else select.innerHTML = `<option value="">Sem horários hoje</option>`;
}
$("#formDate").addEventListener("change", () => { renderSlots(); setFieldError("#formDate", "#errDate", ""); setFieldError("#formTime", "#errTime", ""); });
[["#formName","#errName"],["#formPhone","#errPhone"],["#formService","#errService"],["#formTime","#errTime"]]
  .forEach(([input, error]) => $(input).addEventListener("input", () => setFieldError(input, error, "")));

$("#formPhone").addEventListener("input", (e) => {
  let v = e.target.value.replace(/\D/g, "").slice(0, 11);
  if(v.length > 10) v = v.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  else if(v.length > 6) v = v.replace(/(\d{2})(\d{4})(\d*)/, "($1) $2-$3");
  else if(v.length > 2) v = v.replace(/(\d{2})(\d*)/, "($1) $2");
  e.target.value = v;
});
function setFieldError(inputId, errorId, message){
  const input = $(inputId);
  $(errorId).textContent = message || "";
  input.closest("label")?.classList.toggle("bad", Boolean(message));
  if(message) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
  return !message;
}
function confetti(){
  if(reducedMotion()) return;
  const panel = $("#bookingSuccess");
  for(let i = 0; i < 26; i++){
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.setProperty("--x", `${(Math.random() - .5) * 340}px`);
    piece.style.setProperty("--y", `${-70 - Math.random() * 150}px`);
    piece.style.setProperty("--r", `${Math.random() * 520}deg`);
    piece.style.background = ["var(--accent)", "var(--accent-soft)", "var(--whatsapp)"][i % 3];
    panel.appendChild(piece);
    setTimeout(() => piece.remove(), 1250);
  }
}
$("#bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#formName").value.trim();
  const phoneDigits = $("#formPhone").value.replace(/\D/g, "");
  const service = $("#formService").value;
  const date = $("#formDate").value;
  const time = $("#formTime").value;
  const people = $("#formPeople").value;
  const message = $("#formMessage").value.trim();
  const phoneValid = /^[1-9]{2}(9\d{8}|\d{8})$/.test(phoneDigits);
  const todayIso = isoDate(new Date());
  let timeError = !time ? "Sem horário disponível neste dia." : "";
  if(time && date === todayIso){
    const [hourPart, minutePart] = time.split("h");
    const chosen = Number(hourPart) + Number(minutePart || 0) / 60;
    const now = new Date();
    if(chosen <= now.getHours() + now.getMinutes() / 60){
      timeError = "Esse horário já passou. Escolha outro.";
      renderSlots();
    }
  }
  const valid = [
    setFieldError("#formName", "#errName", name.length < 2 ? "Informe seu nome." : ""),
    setFieldError("#formPhone", "#errPhone", !phoneValid ? "Informe um WhatsApp válido com DDD." : ""),
    setFieldError("#formService", "#errService", !service ? "Escolha uma opção." : ""),
    setFieldError("#formDate", "#errDate", !date ? "Escolha uma data." : date < todayIso ? "Escolha uma data de hoje em diante." : ""),
    setFieldError("#formTime", "#errTime", timeError)
  ].every(Boolean);
  if(!valid){ toast("Confira os campos destacados."); return; }

  const dateText = new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR", { weekday:"long", day:"2-digit", month:"2-digit" });
  const action = isStore() ? "fazer uma reserva/encomenda" : "agendar";
  const code = "CONF-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const msg = `Olá! Meu nome é ${name}. Quero ${action} em ${niche().brand}:\n` +
    `• Opção: ${service}\n` +
    (selectedProfessional && !isStore() ? `• Profissional: ${selectedProfessional}\n` : "") +
    `• Data: ${dateText}\n• Horário: ${time}\n• Pessoas: ${people}\n• Meu WhatsApp: ${$("#formPhone").value}\n• Código: ${code}` +
    (message ? `\n• Obs.: ${message}` : "");
  lastBooking = { name, service, date, dateText, time, people, code, professional: selectedProfessional };
  $("#successText").textContent = `${dateText} às ${time}, para ${people} pessoa(s)${selectedProfessional && !isStore() ? `, com ${selectedProfessional}` : ""}. Falta só confirmar pelo WhatsApp.`;
  $("#confirmationCode").textContent = code;
  $("#successLink").href = waLink(msg);
  updateCalendarLinks();
  trackEvent("booking_success", { service, code });
  $("#bookingForm").hidden = true;
  $("#bookingSuccess").hidden = false;
  confetti();
});
$("#successBack").addEventListener("click", () => {
  $("#bookingSuccess").hidden = true;
  $("#bookingForm").hidden = false;
});

// Adicionar à agenda: Google Calendar + .ics gerado no navegador.
function bookingDates(){
  if(!lastBooking) return null;
  const [hourPart, minutePart] = lastBooking.time.split("h");
  const start = new Date(`${lastBooking.date}T${String(Number(hourPart)).padStart(2,"0")}:${String(Number(minutePart || 0)).padStart(2,"0")}:00`);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  return { start, end };
}
const calendarStamp = (d) =>
  `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}T${String(d.getHours()).padStart(2,"0")}${String(d.getMinutes()).padStart(2,"0")}00`;
function bookingSummary(){
  if(!lastBooking) return "";
  return `${niche().brand} — ${lastBooking.service}` +
    `${lastBooking.professional && !isStore() ? ` com ${lastBooking.professional}` : ""}\n` +
    `${lastBooking.dateText} às ${lastBooking.time} · ${lastBooking.people} pessoa(s)\n` +
    `${CONFIG.address}, ${CONFIG.city}\nCódigo de confirmação: ${lastBooking.code}`;
}
function updateCalendarLinks(){
  const dates = bookingDates();
  if(!dates) return;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${niche().brand} — ${lastBooking.service}`,
    dates: `${calendarStamp(dates.start)}/${calendarStamp(dates.end)}`,
    details: bookingSummary(),
    location: `${CONFIG.address}, ${CONFIG.city}`
  });
  $("#googleCalendarLink").href = `https://calendar.google.com/calendar/render?${params.toString()}`;
}
$("#googleCalendarLink").addEventListener("click", () => trackEvent("calendar_add", { provider:"google" }));
$("#downloadIcsBtn").addEventListener("click", () => {
  const dates = bookingDates();
  if(!dates) return;
  const escapeIcs = (t) => t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Landing Page Demo//PT-BR","BEGIN:VEVENT",
    `UID:${lastBooking.code}@exemplo.com.br`,
    `DTSTAMP:${calendarStamp(new Date())}`,
    `DTSTART:${calendarStamp(dates.start)}`,
    `DTEND:${calendarStamp(dates.end)}`,
    `SUMMARY:${escapeIcs(`${niche().brand} — ${lastBooking.service}`)}`,
    `DESCRIPTION:${escapeIcs(bookingSummary())}`,
    `LOCATION:${escapeIcs(`${CONFIG.address}, ${CONFIG.city}`)}`,
    "END:VEVENT","END:VCALENDAR"
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type:"text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `agendamento-${lastBooking.code}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  trackEvent("calendar_add", { provider:"ics" });
  toast("Arquivo .ics gerado ✓");
});
$("#copySummaryBtn").addEventListener("click", () => {
  if(lastBooking) copyText(bookingSummary(), "Resumo copiado ✓");
});

// ============================================================
// INTERAÇÕES GERAIS, PROGRESSO E EFEITOS DESKTOP
// ============================================================
// Menu mobile/tablet: painel agrupado em grade, com fundo
// escurecido, fechamento por X, ESC, clique fora e ao escolher
// um item. No desktop o menu continua sempre visível.
const menuMq = window.matchMedia("(max-width: 1040px)");
function setMenu(open, returnFocus = false){
  const nav = $("#nav");
  const wasOpen = nav.classList.contains("open");
  nav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open && menuMq.matches);
  $("#menuBtn").setAttribute("aria-expanded", String(open));
  $("#menuBtn").setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  const scrim = $("#navScrim");
  if(open && menuMq.matches){
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add("show"));
  } else {
    scrim.classList.remove("show");
    setTimeout(() => { if(!nav.classList.contains("open")) scrim.hidden = true; }, 260);
  }
  if(!open){
    if(returnFocus && wasOpen) $("#menuBtn").focus({ preventScroll:true });
  }
}
$("#menuBtn").addEventListener("click", (e) => {
  const open = !$("#nav").classList.contains("open");
  if(open) toggleStudio(false);
  setMenu(open);
  // Abertura por teclado: foco vai para o primeiro item visível.
  if(open && e.detail === 0){
    const first = $$("#nav a").find(a => !a.hidden);
    first?.focus({ preventScroll:true });
  }
});
$("#navClose").addEventListener("click", () => setMenu(false, true));
$("#navScrim").addEventListener("click", () => setMenu(false, true));
$("#openCart").addEventListener("click", () => setMenu(false));
document.addEventListener("click", (e) => {
  if($("#nav").classList.contains("open") && menuMq.matches && !e.target.closest(".header")){
    setMenu(false);
  }
});
$$("#nav a").forEach(a => a.addEventListener("click", () => {
  $$("#nav a").forEach(link => { link.classList.remove("active"); link.removeAttribute("aria-current"); });
  if(a.id !== "navCta"){ a.classList.add("active"); a.setAttribute("aria-current", "true"); }
  setMenu(false);
}));
// Gaveta mobile: Tab circula dentro do menu enquanto ele está aberto.
document.addEventListener("keydown", (e) => {
  if(e.key !== "Tab" || !menuMq.matches || !$("#nav").classList.contains("open")) return;
  const focusables = [$("#menuBtn"), ...$$("#nav a, #nav button")]
    .filter(el => el && !el.hidden && !el.disabled && el.offsetParent !== null);
  if(!focusables.length) return;
  const first = focusables[0], last = focusables[focusables.length - 1];
  if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});
function syncMenuMode(){
  if(!menuMq.matches) setMenu(false);
}
if(menuMq.addEventListener) menuMq.addEventListener("change", syncMenuMode);
else if(menuMq.addListener) menuMq.addListener(syncMenuMode);

window.addEventListener("scroll", () => {
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  $("#progressBar").style.transform = `scaleX(${Math.min(1, scrollY / max)})`;
  $("#backTop").classList.toggle("show", scrollY > 700);
}, { passive:true });
$("#backTop").addEventListener("click", () => window.scrollTo({ top:0, behavior: reducedMotion() ? "auto" : "smooth" }));

// Fallback: imagem quebrada não deixa ícone feio na página.
document.addEventListener("error", (e) => {
  if(e.target.tagName === "IMG") e.target.style.visibility = "hidden";
}, true);
document.addEventListener("load", (e) => {
  if(e.target.tagName === "IMG") e.target.style.visibility = "";
}, true);

// Reveal ao rolar.
const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, { threshold:.14 }) : null;
if(observer) $$(".reveal").forEach(el => observer.observe(el));
else $$(".reveal").forEach(el => el.classList.add("visible"));

// Tilt leve em cards: SOMENTE desktop com hover e ponteiro fino.
// Botões usam hover padrão de cor/sombra, sem seguir o cursor.
if(finePointer() && !reducedMotion()){
  document.addEventListener("pointermove", (e) => {
    const tilt = e.target.closest?.(".tilt");
    $$(".tilt.tilt-active").forEach(el => {
      if(el !== tilt){ el.classList.remove("tilt-active"); el.style.transform = ""; }
    });
    if(tilt){
      const r = tilt.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      tilt.classList.add("tilt-active");
      tilt.style.transform = `perspective(750px) rotateX(${-py * 5}deg) rotateY(${px * 7}deg) translateY(-4px)`;
    }
  });
}


// ============================================================
// Abertura já no nicho (?nicho=advocacia) e sincronização da URL.
// ============================================================
const normalizeText = (v) => (v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

// Abertura já no nicho do prospect: ?nicho=advocacia, ?nicho=clínica,
// ?nicho=medico, ?nicho=dentista etc. Fallback seguro: medicina.
function initialNicheFromUrl(){
  const raw = normalizeText(new URLSearchParams(location.search).get("nicho"));
  const aliases = {
    medicina:"medicina", medico:"medicina", medica:"medicina", saude:"medicina",
    advocacia:"advocacia", advogado:"advocacia", advogada:"advocacia", direito:"advocacia",
    odontologia:"odontologia", dentista:"odontologia", odonto:"odontologia",
    clinica:"clinica", studio:"studio", arquitetura:"studio", arquiteto:"studio",
    restaurante:"restaurante", delivery:"restaurante", loja:"loja", ecommerce:"loja"
  };
  return aliases[raw] && NICHES[aliases[raw]] ? aliases[raw] : "medicina";
}
function syncNicheParam(){
  try {
    const url = new URL(location.href);
    if(url.protocol === "file:") return;
    if(url.searchParams.get("nicho") !== currentNiche){
      url.searchParams.set("nicho", currentNiche);
      history.replaceState(null, "", url.toString());
    }
  } catch { /* arquivo local: sem sincronizar URL */ }
}

// Inicialização
$("#addressText").textContent = `${CONFIG.address} · ${CONFIG.city}`;
$("#year").textContent = new Date().getFullYear();
renderNiche(initialNicheFromUrl());
setInterval(() => { updateStatus(); updateNextSlot(); }, 60000);
