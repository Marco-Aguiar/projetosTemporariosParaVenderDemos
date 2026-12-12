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
// price só é usado em planos/simulador profissional e no carrinho de loja/restaurante.
const item = (id, icon, title, desc, extra = {}) => ({ id, icon, title, desc, cat:"Geral", price:0, img:"", tag:"", for:"self", style:"classic", ...extra });
// Membro de equipe ilustrativo: nome, cargo, especialidade (filtro), credenciais, foto.
const member = (name, role, cat, credentials, img) => ({ name, role, cat, credentials, img });
const portrait = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=75`;

// ============================================================
// DADOS POR NICHO
// type "profissional": apresentação, SEM carrinho.
// type "loja": restaurante/loja de itens, COM catálogo e carrinho.
// ============================================================
const NICHES = {
  medicina: {
    type:"profissional", label:"Medicina", palette:"teal",
    brand:"Dra. Exemplo", subtitle:"Medicina estética", icon:"✦",
    place:"Clínica", placeGender:"a", badgeSuffix:"Resposta rápida no WhatsApp",
    title:"Cuidado especializado para você se sentir bem, com confiança.",
    text:"Atendimento humanizado, avaliação individual e um plano claro desde o primeiro contato. Clique, escolha o melhor horário e fale direto com a equipe.",
    heroImage:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Tratamentos e consultas", hours:PROFESSIONAL_HOURS,
    aboutTitle:"Experiência, escuta e um plano feito para o seu momento.",
    aboutText:"Aqui entra a história da médica, formação, especialidades e o jeito de atender. Quem chega pelo Instagram ou pelo Google entende em segundos por que confiar e como agendar.",
    checks:["Avaliação individual, sem protocolo genérico","Explicação clara de cada etapa","Acompanhamento pós-procedimento","Ambiente acolhedor e sigiloso"],
    trust:["Atendimento humanizado","Resposta rápida","Localização fácil","Pagamento facilitado","Sigilo e ética profissional"],
    marquee:["Avaliação individual","Agendamento no WhatsApp","Resultados naturais","Acompanhamento contínuo"],
    items:[
      item("med1","✨","Avaliação estética","Análise completa do rosto e da pele para indicar o melhor caminho.",{for:"self",style:"classic"}),
      item("med2","💉","Harmonização facial","Resultados naturais, respeitando seus traços e sua identidade.",{for:"self",style:"modern"}),
      item("med3","🌿","Tratamento de melasma","Protocolo personalizado para manchas, com acompanhamento contínuo.",{for:"self",style:"classic"}),
      item("med4","🧴","Skinbooster e hidratação","Pele viçosa e hidratada de dentro para fora.",{for:"gift",style:"modern"}),
      item("med5","🔬","Dermatologia clínica","Acne, rosácea, dermatites e saúde da pele em todas as fases.",{for:"share",style:"classic"}),
      item("med6","📋","Check-up preventivo","Consulta completa com solicitação e leitura de exames.",{for:"share",style:"surprise"})
    ],
    team:[
      member("Dra. Exemplo","Médica responsável","Estética","CRM-SP 000.000 · Dermatologia e medicina estética",portrait("1559839734-2b71ea197ec2")),
      member("Dr. Rafael Exemplo","Médico","Clínica","CRM-SP 000.000 · Clínica médica e check-up preventivo",portrait("1622253692010-333f2da6031d")),
      member("Dra. Camila Exemplo","Médica","Estética","CRM-SP 000.000 · Harmonização facial natural",portrait("1594824476967-48c8b964273f"))
    ],
    serviceDetail:{ duration:"50 minutos", priceFrom:250, prep:["Traga exames recentes, se tiver","Evite maquiagem no dia da avaliação facial","Liste medicamentos em uso"], care:["Retorno de acompanhamento incluído","Orientações pós-procedimento por escrito","Suporte no WhatsApp após o atendimento"] },
    plans:[["Primeira avaliação",250,"Consulta completa e plano de tratamento"],["Tratamento essencial",890,"Protocolo inicial com retorno incluído"],["Protocolo completo",1890,"Acompanhamento por 90 dias e suporte no WhatsApp"]],
    quote:{ unit:"sessões", base:220, qty:4, extras:[["Avaliação detalhada",80],["Retorno incluído",60],["Suporte prioritário no WhatsApp",40]] }
  },
  advocacia: {
    type:"profissional", label:"Advocacia", palette:"ouro",
    brand:"Exemplo Advocacia", subtitle:"Advocacia especializada", icon:"⚖",
    place:"Escritório", placeGender:"o", badgeSuffix:"Primeira conversa sem compromisso",
    title:"Seus direitos defendidos com estratégia, clareza e proximidade.",
    text:"Você explica seu caso, entende os caminhos possíveis e recebe uma orientação honesta antes de qualquer decisão. Sem juridiquês.",
    heroImage:"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Áreas de atuação", hours:{0:null,1:H(9,18),2:H(9,18),3:H(9,18),4:H(9,18),5:H(9,18),6:null},
    aboutTitle:"Advocacia técnica, humana e transparente do início ao fim.",
    aboutText:"Aqui entram a trajetória do escritório, áreas de atuação e diferenciais. O cliente entende rapidamente se o escritório resolve o problema dele e como começar.",
    checks:["Análise honesta do caso, sem promessa vazia","Atualização em cada etapa do processo","Honorários claros antes de assinar","Atendimento presencial e online"],
    trust:["Sigilo absoluto","Primeira conversa clara","Honorários transparentes","Atendimento online","Atualização do caso"],
    marquee:["Análise do caso","Sigilo absoluto","Sem juridiquês","Atendimento online"],
    items:[
      item("adv1","👨‍👩‍👧","Família e sucessões","Divórcio, guarda, pensão, inventário e testamento com condução sensível.",{for:"share",style:"classic"}),
      item("adv2","💼","Direito trabalhista","Verbas rescisórias, horas extras, assédio e acordos.",{for:"self",style:"classic"}),
      item("adv3","🏠","Direito imobiliário","Compra e venda, locação, despejo e regularização de imóveis.",{for:"share",style:"modern"}),
      item("adv4","🛡️","Previdenciário","Aposentadoria, benefícios negados e revisão de benefício.",{for:"self",style:"classic"}),
      item("adv5","📄","Contratos","Elaboração e revisão para você assinar com segurança.",{for:"gift",style:"modern"}),
      item("adv6","⚖️","Direito do consumidor","Cobrança indevida, negativação e problemas com empresas.",{for:"self",style:"surprise"})
    ],
    team:[
      member("Dra. Exemplo","Sócia-fundadora","Família","OAB/SP 000.000 · Família e sucessões há 12 anos",portrait("1573496359142-b8d87734a5a2")),
      member("Dr. Rafael Exemplo","Sócio","Trabalhista","OAB/SP 000.000 · Direito trabalhista e acordos",portrait("1560250097-0b93528c311a")),
      member("Dra. Camila Exemplo","Advogada associada","Previdenciário","OAB/SP 000.000 · Benefícios e aposentadorias",portrait("1580489944761-15a19d654956"))
    ],
    serviceDetail:{ duration:"60 minutos", priceFrom:200, prep:["Separe documentos do caso (contratos, notificações)","Traga documento com foto","Anote prazos e datas importantes"], care:["Sigilo absoluto garantido","Atualização em cada etapa","Honorários claros antes de assinar"] },
    plans:[["Consulta inicial",200,"Análise do caso e próximos passos"],["Atuação essencial",1500,"Processo ou acordo com acompanhamento"],["Assessoria completa",2900,"Acompanhamento contínuo para você ou sua empresa"]],
    quote:{ unit:"etapas do caso", base:450, qty:3, extras:[["Análise de documentos",180],["Reunião extra",150],["Acompanhamento prioritário",200]] }
  },
  odontologia: {
    type:"profissional", label:"Odontologia", palette:"azul",
    brand:"Dr. Exemplo", subtitle:"Odontologia estética", icon:"◍",
    place:"Clínica", placeGender:"a", badgeSuffix:"Planejamento digital do sorriso",
    title:"Um sorriso bonito, saudável e do seu jeito.",
    text:"Tecnologia, conforto e planejamento visual para você enxergar o resultado antes de começar o tratamento.",
    heroImage:"https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Tratamentos odontológicos", hours:PROFESSIONAL_HOURS,
    aboutTitle:"Odontologia moderna, sem dor e sem surpresa no orçamento.",
    aboutText:"Aqui entram formação, tecnologia da clínica e diferenciais. O paciente perde o medo, entende o tratamento e agenda com confiança.",
    checks:["Planejamento digital do sorriso","Anestesia computadorizada e conforto","Orçamento fechado antes de começar","Parcelamento facilitado"],
    trust:["Sem dor","Planejamento digital","Orçamento fechado","Parcelamento","Avaliação completa"],
    marquee:["Sorriso natural","Implantes","Clareamento","Alinhadores invisíveis"],
    items:[
      item("odo1","😁","Lentes e facetas","Transformação do sorriso com naturalidade e precisão.",{for:"self",style:"modern"}),
      item("odo2","🦷","Implantes dentários","Recupere função e estética com planejamento seguro.",{for:"self",style:"classic"}),
      item("odo3","✨","Clareamento dental","Dentes mais brancos com protocolo supervisionado.",{for:"gift",style:"modern"}),
      item("odo4","🧒","Odontopediatria","Cuidado leve e divertido para as crianças.",{for:"share",style:"classic"}),
      item("odo5","📐","Ortodontia invisível","Alinhadores transparentes, sem aparelho metálico.",{for:"self",style:"surprise"}),
      item("odo6","🩺","Clínica geral","Limpeza, restaurações e prevenção para toda a família.",{for:"share",style:"classic"})
    ],
    team:[
      member("Dr. Exemplo","Dentista responsável","Estética","CRO-SP 00.000 · Lentes, facetas e reabilitação",portrait("1622253692010-333f2da6031d")),
      member("Dra. Camila Exemplo","Dentista","Implantes","CRO-SP 00.000 · Implantodontia e cirurgia",portrait("1594824476967-48c8b964273f")),
      member("Dra. Juliana Exemplo","Dentista","Infantil","CRO-SP 00.000 · Odontopediatria e ortodontia",portrait("1559839734-2b71ea197ec2"))
    ],
    serviceDetail:{ duration:"60 minutos", priceFrom:150, prep:["Traga radiografias recentes, se tiver","Informe alergias e medicamentos","Chegue 10 minutos antes"], care:["Orçamento fechado antes de começar","Retorno de revisão incluído","Orientações de higiene personalizadas"] },
    plans:[["Avaliação completa",150,"Exame, fotos e plano de tratamento"],["Clareamento",990,"Protocolo completo com moldeiras"],["Reabilitação do sorriso",4900,"Planejamento digital e acompanhamento total"]],
    quote:{ unit:"sessões", base:280, qty:4, extras:[["Planejamento digital",250],["Moldeiras personalizadas",180],["Retorno de revisão",90]] }
  },
  clinica: {
    type:"profissional", label:"Clínica", palette:"violeta",
    brand:"Clínica Exemplo", subtitle:"Saúde integrada", icon:"+",
    place:"Clínica", placeGender:"a", badgeSuffix:"Atendimento integrado",
    title:"Sua saúde cuidada por uma equipe completa, perto de você.",
    text:"Consultas, exames e acompanhamento com agendamento simples pelo WhatsApp e horários que cabem na sua rotina.",
    heroImage:"https://images.unsplash.com/photo-1666886573230-2b730505f3c3?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"Especialidades da clínica", hours:{0:null,1:H(7,20),2:H(7,20),3:H(7,20),4:H(7,20),5:H(7,20),6:H(8,13)},
    aboutTitle:"Uma equipe, um prontuário, um cuidado contínuo.",
    aboutText:"Aqui entram as especialidades, convênios atendidos e diferenciais da clínica. O paciente encontra tudo em um lugar só e agenda sem burocracia.",
    checks:["Agendamento em menos de 1 minuto","Equipe multidisciplinar integrada","Resultados de exame pelo celular","Horários estendidos para quem trabalha"],
    trust:["Equipe completa","Agendamento rápido","Exames no local","Horário estendido","Cuidado contínuo"],
    marquee:["Saúde integrada","Agendamento no WhatsApp","Exames","Equipe multidisciplinar"],
    items:[
      item("cli1","🩺","Clínica médica","Consulta completa e acompanhamento da sua saúde.",{for:"self",style:"classic"}),
      item("cli2","❤️","Cardiologia","Prevenção, exames e cuidado com o coração.",{for:"self",style:"classic"}),
      item("cli3","🧠","Psicologia","Terapia individual, casal e família.",{for:"share",style:"modern"}),
      item("cli4","🥗","Nutrição","Plano alimentar realista para o seu objetivo.",{for:"self",style:"modern"}),
      item("cli5","🦴","Fisioterapia","Reabilitação e tratamento da dor.",{for:"gift",style:"classic"}),
      item("cli6","🔬","Exames laboratoriais","Coleta no local com resultado rápido.",{for:"share",style:"surprise"})
    ],
    team:[
      member("Dra. Exemplo","Diretora clínica","Clínica médica","CRM-SP 000.000 · Clínica médica integrada",portrait("1559839734-2b71ea197ec2")),
      member("Dr. Rafael Exemplo","Cardiologista","Cardiologia","CRM-SP 000.000 · Prevenção e exames do coração",portrait("1622253692010-333f2da6031d")),
      member("Camila Exemplo","Psicóloga","Psicologia","CRP 00/000.000 · Terapia individual e de casal",portrait("1573497019940-1c28c88b4f3e"))
    ],
    serviceDetail:{ duration:"40 minutos", priceFrom:220, prep:["Traga exames recentes e lista de medicamentos","Chegue 10 minutos antes para cadastro","Informe convênio, se for usar"], care:["Resultados de exame pelo celular","Retorno orientado pela equipe","Prontuário integrado entre especialidades"] },
    plans:[["Consulta avulsa",220,"Com qualquer especialidade da clínica"],["Plano cuidado",590,"Consultas e exames de rotina inclusos"],["Plano família",990,"Cuidado completo para até 4 pessoas"]],
    quote:{ unit:"consultas", base:220, qty:4, extras:[["Exames de rotina",160],["Retorno incluído",80],["Acompanhamento no WhatsApp",50]] }
  },
  studio: {
    type:"profissional", label:"Studio", palette:"rosa",
    brand:"Studio Exemplo", subtitle:"Arquitetura e interiores", icon:"⌂",
    place:"Studio", placeGender:"o", badgeSuffix:"Projetos em todo o Brasil",
    title:"Espaços que contam a sua história, do conceito à entrega.",
    text:"Projeto autoral, orçamento transparente e acompanhamento de obra para você tirar a ideia do papel sem dor de cabeça.",
    heroImage:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    aboutImage:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    servicesTitle:"O que o studio faz", hours:{0:null,1:H(9,18),2:H(9,18),3:H(9,18),4:H(9,18),5:H(9,18),6:H(9,12)},
    aboutTitle:"Design com identidade, técnica e respeito ao seu orçamento.",
    aboutText:"Aqui entram portfólio, estilo e processo de trabalho. O cliente visualiza o resultado, entende as etapas e pede orçamento com confiança.",
    checks:["Estudo preliminar sem compromisso","Imagens 3D realistas do projeto","Lista de compras e orçamento detalhado","Acompanhamento de obra opcional"],
    trust:["Projeto autoral","Imagens 3D","Orçamento transparente","Todo o Brasil","Acompanhamento de obra"],
    marquee:["Arquitetura","Interiores","Projetos 3D","Reformas planejadas"],
    items:[
      item("stu1","🏡","Projeto residencial","Casas e apartamentos pensados para o seu jeito de viver.",{for:"share",style:"classic"}),
      item("stu2","🛋️","Design de interiores","Ambientes completos, do layout à decoração.",{for:"self",style:"modern"}),
      item("stu3","🏢","Projetos comerciais","Lojas, clínicas e escritórios que vendem mais.",{for:"share",style:"modern"}),
      item("stu4","🔨","Reformas","Reforma planejada, sem estouro de prazo e orçamento.",{for:"self",style:"classic"}),
      item("stu5","💡","Consultoria express","Soluções rápidas para um ambiente específico.",{for:"gift",style:"surprise"}),
      item("stu6","📐","Projeto executivo","Detalhamento técnico completo para a obra.",{for:"self",style:"classic"})
    ],
    team:[
      member("Arq. Exemplo","Arquiteta fundadora","Residencial","CAU/SP 000.000 · Projetos residenciais autorais",portrait("1573496359142-b8d87734a5a2")),
      member("Rafael Exemplo","Designer de interiores","Interiores","Interiores residenciais e comerciais há 9 anos",portrait("1507003211169-0a1dd7228f2d")),
      member("Camila Exemplo","Arquiteta","Comercial","CAU/SP 000.000 · Lojas, clínicas e escritórios",portrait("1438761681033-6461ffad8d80"))
    ],
    serviceDetail:{ duration:"Reunião de 60 minutos", priceFrom:490, prep:["Separe referências e fotos do espaço","Meça os ambientes, se possível","Defina uma faixa de investimento"], care:["Estudo preliminar sem compromisso","Imagens 3D realistas","Lista de compras e orçamento detalhado"] },
    plans:[["Consultoria",490,"Reunião + relatório de soluções"],["Projeto de interiores",3900,"Layout, 3D e lista de compras"],["Projeto completo",8900,"Do conceito ao acompanhamento de obra"]],
    quote:{ unit:"ambientes", base:1200, qty:3, extras:[["Imagens 3D extras",600],["Lista de compras detalhada",350],["Acompanhamento de obra",900]] }
  },

  // ----- Loja/Restaurante: únicos nichos com catálogo e carrinho -----
  restaurante: {
    type:"loja", label:"Restaurante", palette:"coral",
    brand:"Sabor & Arte", subtitle:"Restaurante · Delivery", icon:"🍽️",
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
    trust:["Delivery rápido","Retirada no balcão","Reserva online","Ingredientes frescos","Pedido no WhatsApp"],
    marquee:["Cardápio digital","Pedido no WhatsApp","Reserva de mesa","Delivery","Prato do dia"],
    items:[
      item("res1","🍽️","Filé com legumes assados","Carne macia, legumes na manteiga e molho da casa.",{cat:"Pratos",price:38.9,tag:"Mais pedido",for:"self",style:"classic",img:"https://images.pexels.com/photos/299348/pexels-photo-299348.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res2","👨‍🍳","Prato do chef","Empratamento de restaurante, sabor de casa.",{cat:"Pratos",price:46,for:"share",style:"modern",img:"https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res3","🍖","Cordeiro com polenta","Receita especial para ocasiões diferentes.",{cat:"Pratos",price:52,tag:"Especial",for:"gift",style:"surprise",img:"https://images.pexels.com/photos/3659862/pexels-photo-3659862.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res4","🥗","Marmita fit colorida","Leve, equilibrada e cheia de sabor.",{cat:"Marmitas",price:29.9,for:"self",style:"modern",img:"https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res5","🍕","Pizza individual artesanal","Massa fina, muito sabor, tamanho certo.",{cat:"Pizzas",price:34,tag:"Novo",for:"share",style:"classic",img:"https://images.pexels.com/photos/6223196/pexels-photo-6223196.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res6","🍕","Pizza de calabresa","A clássica, bem recheada.",{cat:"Pizzas",price:32,for:"share",style:"classic",img:"https://images.pexels.com/photos/6223198/pexels-photo-6223198.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res7","📦","Kit semana","Várias marmitas para abastecer a semana.",{cat:"Kits",price:189,for:"self",style:"modern",img:"https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=800"}),
      item("res8","🎁","Kit variado do chef","Seleção para experimentar de tudo.",{cat:"Kits",price:219,tag:"Presente",for:"gift",style:"surprise",img:"https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"})
    ],
    team:[
      member("Chef Exemplo","Chef de cozinha","Cozinha","Cozinha autoral e menu sazonal",portrait("1577219491135-ce391730fb2c")),
      member("Rafael Exemplo","Gerente de salão","Atendimento","Reservas, eventos e atendimento ao cliente",portrait("1472099645785-5658abf4ff4e")),
      member("Camila Exemplo","Pizzaiola","Cozinha","Massas artesanais de fermentação lenta",portrait("1580489944761-15a19d654956"))
    ],
    serviceDetail:{ duration:"Preparo confirmado no pedido", priceFrom:0, prep:["Informe alergias e restrições no pedido","Confirme endereço ou retirada","Para eventos, peça com antecedência"], care:["Ingredientes frescos do dia","Embalagem para manter temperatura","Pedido confirmado pelo WhatsApp"] },
    plans:[],
    quote:{ unit:"pessoas no evento", base:65, qty:20, extras:[["Entrega expressa",25],["Embalagem especial",15],["Personalização",20]] }
  },
  loja: {
    type:"loja", label:"Loja", palette:"esmeralda",
    brand:"Aroma & Alma", subtitle:"Loja · Produtos artesanais", icon:"🕯️",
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
    trust:["Artesanal","Kits para presente","Envio nacional","Pedido no WhatsApp","Feito à mão"],
    marquee:["Vitrine online","Kits para presente","Carrinho","Pedido no WhatsApp","Lançamentos"],
    items:[
      item("loj1","🕯️","Vela Lavanda & Alecrim","Aroma herbal para desacelerar.",{cat:"Velas",price:59.9,tag:"Mais amada",for:"self",style:"classic",img:"https://images.unsplash.com/photo-1602607203588-d6d0eda790e3?auto=format&fit=crop&w=800&q=75"}),
      item("loj2","🕯️","Vela Baunilha & Âmbar","Doce, quente e envolvente.",{cat:"Velas",price:64.9,for:"self",style:"classic",img:"https://images.unsplash.com/photo-1596568840418-5f4db2029de0?auto=format&fit=crop&w=800&q=75"}),
      item("loj3","🍋","Vela Limão Siciliano","Cítrica e fresca.",{cat:"Velas",price:54.9,for:"share",style:"modern",img:"https://images.unsplash.com/photo-1643122966676-29e8597257f7?auto=format&fit=crop&w=800&q=75"}),
      item("loj4","🎁","Trio de velas","Três aromas em um kit lindo.",{cat:"Kits",price:169,tag:"Kit",for:"gift",style:"classic",img:"https://images.unsplash.com/photo-1643122966895-380f2a0fe570?auto=format&fit=crop&w=800&q=75"}),
      item("loj5","🌿","Difusor de varetas","Perfuma o dia todo, sem chama.",{cat:"Difusores",price:79.9,for:"gift",style:"modern",img:"https://images.unsplash.com/photo-1750433101196-604c1741a012?auto=format&fit=crop&w=800&q=75"}),
      item("loj6","🏺","Difusor em vidro âmbar","Elegante em qualquer canto.",{cat:"Difusores",price:89.9,for:"self",style:"modern",img:"https://images.unsplash.com/photo-1766984702326-1340e8dd38f0?auto=format&fit=crop&w=800&q=75"}),
      item("loj7","🧼","Sabonetes artesanais","Barras aromáticas feitas à mão.",{cat:"Sabonetes",price:39.9,for:"gift",style:"classic",img:"https://images.unsplash.com/photo-1546552768-9e3a94b38a59?auto=format&fit=crop&w=800&q=75"}),
      item("loj8","🎀","Kit difusor + vela","A dupla perfeita para presentear.",{cat:"Kits",price:149,tag:"Presente",for:"gift",style:"surprise",img:"https://images.unsplash.com/photo-1784028260705-34d9b65a95b2?auto=format&fit=crop&w=800&q=75"})
    ],
    team:[
      member("Exemplo Fundadora","Fundadora e artesã","Produção","Velas e difusores feitos à mão em pequenos lotes",portrait("1438761681033-6461ffad8d80")),
      member("Rafael Exemplo","Atendimento","Atendimento","Kits para presente e pedidos personalizados",portrait("1507003211169-0a1dd7228f2d")),
      member("Camila Exemplo","Produção","Produção","Sabonetes artesanais e controle de qualidade",portrait("1544005313-94ddf0286df2"))
    ],
    serviceDetail:{ duration:"Envio confirmado no pedido", priceFrom:0, prep:["Escolha aroma e tamanho no catálogo","Para presente, escreva a mensagem do cartão","Confirme CEP para prazo e frete"], care:["Produção em pequenos lotes","Embalagem protegida para envio","Troca em caso de avaria no transporte"] },
    plans:[],
    quote:{ unit:"kits", base:149, qty:5, extras:[["Entrega expressa",25],["Embalagem de presente",15],["Cartão personalizado",10]] }
  }
};

const TESTIMONIALS = [
  ["Atendimento impecável do primeiro contato à entrega. Explicou tudo com calma e o resultado superou o que eu esperava.","Mariana S.","Depoimento ilustrativo"],
  ["Vim pelo Instagram, chamei no WhatsApp em dois minutos e fui muito bem atendida. Recomendo.","Carlos Eduardo","Depoimento ilustrativo"],
  ["Profissionalismo raro: pontualidade, clareza no orçamento e cuidado genuíno com cada detalhe.","Fernanda L.","Depoimento ilustrativo"],
  ["Depois de pesquisar vários profissionais, foi aqui que me senti segura para começar.","Juliana R.","Depoimento ilustrativo"]
];

const GALLERY = [
  ["ambiente","Recepção","https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"],
  ["equipe","Equipe","https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"],
  ["detalhes","Detalhes","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80"],
  ["ambiente","Sala de atendimento","https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"],
  ["equipe","Atendimento","https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80"],
  ["detalhes","Tecnologia","https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80"]
];

// ============================================================
// ESTADO E HELPERS
// ============================================================
let currentNiche = "medicina";
let selectedService = "";
let packageMode = false;
let catalogCategory = "Todos";
let selectedDay = new Date().getDay();
let quoteQty = 4;
let testimonialIndex = 0;
let testimonialTimer;
let quizState = { step:0, answers:[] };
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
// quiz_complete, service_detail_view, team_profile_view,
// booking_success, map_load, calendar_add, copy_address,
// case_view, convenio_search, checklist_update, share_click,
// copy_link, qr_download.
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
function tweenMoney(el, to){
  const from = el._value || 0;
  el._value = to;
  const token = (el._tweenToken || 0) + 1;
  el._tweenToken = token;
  if(reducedMotion()){ el.textContent = money(to); return; }
  const start = performance.now();
  const tick = (now) => {
    if(el._tweenToken !== token) return;
    const p = Math.min(1, (now - start) / 650);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = money(Math.round(from + (to - from) * eased));
    if(p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function isOpenNow(date = new Date()){
  const range = niche().hours[date.getDay()];
  if(!range) return false;
  const now = date.getHours() + date.getMinutes() / 60;
  return now >= range[0] && now < range[1];
}

// ============================================================
// PERSONALIZAR: tipo, nicho, cor, tema, modo apresentação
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
$("#presentationToggle").addEventListener("change", (e) => {
  document.body.classList.toggle("present", e.target.checked);
  toast(e.target.checked ? "Modo apresentação ligado" : "Modo apresentação desligado");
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
  $("#heroSecondary").textContent = store ? "Ver catálogo" : "Montar meu agendamento";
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
  checklistChecked = new Set();
  selectedDay = new Date().getDay();
  quizState = { step:0, answers:[] };
  Object.keys(cart).forEach(id => delete cart[id]);
  quoteQty = n.quote.qty;

  applyPalette(n.palette);
  $("#logoMark").textContent = n.icon;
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
  $("#trustBar").innerHTML = n.trust.map(t => `<span>${t}</span>`).join("");
  // Mockup "com site" do antes/depois acompanha o nicho escolhido.
  $("#mockLogoMark").textContent = n.icon;
  $("#mockBrand").textContent = n.brand;
  $("#mockSubtitle").textContent = n.subtitle;
  $("#mockTitle").textContent = n.title;
  $("#mockServices").innerHTML = n.items.slice(0, 3).map(i =>
    `<span><i aria-hidden="true">${i.icon}</i><strong>${i.title}</strong><small>${i.desc}</small></span>`).join("");
  $("#mockAddress").textContent = `${CONFIG.address} · ${CONFIG.city}`;
  const todayRange = n.hours[new Date().getDay()];
  $("#mockHours").textContent = todayRange ? `Hoje: ${formatRange(todayRange)}` : "Hoje: fechado";
  const marquee = n.marquee.map(t => `<span>${t}</span>`).join("");
  $("#marqueeTrack").innerHTML = marquee + marquee;

  selectedService = n.items[0].title;
  closeDetail();
  updateSeo();
  renderServices();
  renderTeam();
  renderHowItWorks();
  updateMap();
  renderCatalog();
  renderDayPanel();
  renderQuiz();
  renderQuoteControls();
  renderPlans();
  renderCases();
  renderPayment();
  renderChecklist();
  renderFaq();
  $("#formService").innerHTML = n.items.map(i => `<option>${i.title}</option>`).join("");
  applyTypeVisibility();
  renderStudio();
  updateStatus();
  updateNextSlot();
  updateWhatsappLinks();
  updateShare();
  updateBuilderMessage();
  updateCart(false);
  renderSlots();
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
      <span class="service-icon" aria-hidden="true">${i.icon}</span>
      <span class="service-title">${i.title}</span><p>${i.desc}</p>
      <strong>Ver detalhes →</strong>
    </button>`).join("");
  $("#serviceChips").innerHTML = n.items.map(i =>
    `<button class="chip ${i.title === selectedService ? "active" : ""}" data-service="${i.title}" aria-pressed="${i.title === selectedService}">${i.title}</button>`).join("");
  $$(".service-card").forEach(card => card.addEventListener("click", () => {
    selectService(card.dataset.service);
    openServiceDetail(card.dataset.service);
  }));
  $$("#serviceChips .chip").forEach(chip => chip.addEventListener("click", () => selectService(chip.dataset.service)));
}
function selectService(service){
  selectedService = service;
  $$(".service-card").forEach(c => c.classList.toggle("selected", c.dataset.service === service));
  $$("#serviceChips .chip").forEach(c => { const on = c.dataset.service === service; c.classList.toggle("active", on); c.setAttribute("aria-pressed", String(on)); });
  if($("#formService")) $("#formService").value = service;
  updateBuilderMessage();
}

function renderPlans(){
  const n = niche();
  $("#plansGrid").innerHTML = n.plans.map(([name, price, desc], i) => {
    const finalPrice = packageMode ? Math.round(price * 0.85) : price;
    return `<article class="plan-card tilt ${i === 1 ? "featured" : ""}">
      <span class="plan-tag">${i === 1 ? "Mais procurado" : "Opção"}</span>
      <h3>${name}</h3>
      <div class="price">${money(finalPrice)} <small>${packageMode ? "no pacote" : "avulso"}</small></div>
      <p>${desc}</p>
      <ul><li>Atendimento personalizado</li><li>Suporte pelo WhatsApp</li><li>Pagamento facilitado</li></ul>
      <a class="btn ${i === 1 ? "btn-primary" : "btn-ghost"}" target="_blank" rel="noopener"
         href="${waLink(`Olá! Vi a página de ${n.brand} e quero saber mais sobre: ${name} (${money(finalPrice)}). Pode me passar os próximos passos?`)}">Quero este plano</a>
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
  updateBuilderMessage();
  $("#agendamento").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  toast(`Profissional selecionado: ${name}`);
  trackEvent("book_with_professional", { professional: name });
}

// ============================================================
// COMO FUNCIONA (3-4 passos por nicho)
// ============================================================
const HOW_IT_WORKS = {
  profissional: [
    ["Escolha o serviço","Veja serviços, equipe e valores ilustrativos, sem compromisso."],
    ["Monte sua mensagem","Selecione serviço, urgência e período em 10 segundos."],
    ["Confirme no WhatsApp","A equipe confirma horário, endereço e preparo."],
    ["Seja atendido","Chegue com documento e exames, se orientado. Retorno combinado no atendimento."]
  ],
  restaurante: [
    ["Monte o pedido","Escolha itens no cardápio e quantidades."],
    ["Envie pelo WhatsApp","Pedido, total, entrega ou retirada já formatados."],
    ["Confirme e pague","A equipe confirma prazo e forma de pagamento."],
    ["Receba ou retire","Delivery na sua casa ou retirada no balcão."]
  ],
  loja: [
    ["Escolha os produtos","Navegue pela vitrine e monte sua sacola."],
    ["Envie pelo WhatsApp","Pedido, total e mensagem de presente prontos."],
    ["Confirme frete e prazo","A loja confirma CEP, prazo e pagamento."],
    ["Receba em casa","Envio para todo o Brasil, com embalagem protegida."]
  ]
};
function renderHowItWorks(){
  const steps = HOW_IT_WORKS[currentNiche] || HOW_IT_WORKS[niche().type] || HOW_IT_WORKS.profissional;
  $("#howTitle").textContent = isStore()
    ? "Do clique ao recebimento, sem complicação"
    : "Simples, do primeiro clique ao atendimento";
  $("#howSteps").innerHTML = steps.map(([title, text], i) => `
    <li class="step-card"><span class="step-num" aria-hidden="true">${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`).join("");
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
  if(!document.body.classList.contains("cart-open") && $("#lightbox").hidden) document.body.classList.remove("lock");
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
    <h2 id="detailTitle">${found.icon} ${found.title}</h2>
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
      <div class="catalog-photo" data-lightbox-id="${i.id}" role="button" tabindex="0" aria-label="Ampliar foto de ${i.title}">
        ${i.img ? `<img src="${i.img}" alt="${i.title}" loading="lazy" />` : `<span class="highlight-icon">${i.icon}</span>`}
        ${i.tag ? `<span class="catalog-tag">${i.tag}</span>` : ""}
      </div>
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
      ${i.img ? `<img src="${i.img}" alt="" />` : `<span class="drawer-icon" aria-hidden="true">${i.icon}</span>`}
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
    ? `${intro}\n\n${items.map(i => `• ${cart[i.id]}x ${i.title}`).join("\n")}\n\nTotal: ${money(total)}\n${mode}${mode === "Entrega" && address ? ": " + address : ""}${gift ? `\n🎁 É para presente${giftMessage ? `: "${giftMessage}"` : ""}` : ""}${name ? "\nNome: " + name : ""}`
    : intro);
}
function flyToCart(sourceEl){
  // Animação pesada: somente desktop com mouse fino e sem reduced-motion.
  if(!finePointer() || reducedMotion() || !isStore()) return;
  const card = sourceEl.closest(".catalog-card, .highlight-item, .quiz-rec, li");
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
        ${i.img ? `<img src="${i.img}" alt="" loading="lazy" />` : `<span class="highlight-icon" aria-hidden="true">${i.icon}</span>`}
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
  const mockBadge = $("#mockBadge");
  mockBadge.classList.toggle("is-open", open);
  mockBadge.classList.toggle("is-closed", !open);
  $("#mockBadgeText").textContent = placeStatus;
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

// ============================================================
// QUIZ DE RECOMENDAÇÃO
// ============================================================
const QUIZ_QUESTIONS = [
  { q:"Para quem é?", options:[["Para mim","self"],["Para presentear","gift"],["Para compartilhar","share"]] },
  { q:"Qual estilo combina mais?", options:[["Clássico","classic"],["Moderno","modern"],["Surpreenda-me","surprise"]] }
];
function renderQuiz(){
  const box = $("#quizBox");
  if(quizState.step < QUIZ_QUESTIONS.length){
    const question = QUIZ_QUESTIONS[quizState.step];
    box.innerHTML = `
      <div class="quiz-top"><span>Pergunta ${quizState.step + 1} de 2</span><div class="quiz-bar"><i style="width:${(quizState.step + 1) * 50}%"></i></div></div>
      <h2>${question.q}</h2>
      <div class="quiz-options">${question.options.map(([label, value]) => `<button data-quiz-answer="${value}">${label}</button>`).join("")}</div>`;
    return;
  }
  const recommendations = niche().items
    .map(i => ({ item:i, score:(i.for === quizState.answers[0] ? 2 : 0) + (i.style === quizState.answers[1] ? 1 : 0) }))
    .sort((a, b) => b.score - a.score).slice(0, 2).map(x => x.item);
  box.innerHTML = `
    <div class="quiz-top"><span>Sua recomendação</span><div class="quiz-bar"><i style="width:100%"></i></div></div>
    <h2>Separamos estas opções para você</h2>
    <div class="quiz-recs">${recommendations.map(i => `<div class="quiz-rec">
      ${i.img ? `<img src="${i.img}" alt="" loading="lazy" />` : `<span class="highlight-icon" aria-hidden="true">${i.icon}</span>`}
      <div><strong>${i.title}</strong><span>${i.desc}</span>${isStore() ? `<strong> ${money(i.price)}</strong>` : ""}</div>
      ${isStore() ? `<span data-cart-control="${i.id}"></span>` : `<button class="chip" data-quiz-service="${i.title}">Quero este</button>`}
    </div>`).join("")}</div>
    <button class="clear-btn" id="quizRedo" type="button">Refazer o quiz</button>`;
  drawCartControls();
}
$("#quizBox").addEventListener("click", (e) => {
  const answer = e.target.closest("[data-quiz-answer]");
  if(answer){
    quizState.answers.push(answer.dataset.quizAnswer);
    quizState.step++;
    if(quizState.step >= QUIZ_QUESTIONS.length) trackEvent("quiz_complete", { answers: quizState.answers.join(",") });
    renderQuiz();
    return;
  }
  const service = e.target.closest("[data-quiz-service]");
  if(service){
    selectService(service.dataset.quizService);
    $("#agendamento").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
    return;
  }
  if(e.target.id === "quizRedo"){ quizState = { step:0, answers:[] }; renderQuiz(); }
});

// ============================================================
// SIMULADOR DE ORÇAMENTO
// ============================================================
function renderQuoteControls(){
  const q = niche().quote;
  $("#quoteQtyLabel").textContent = `Quantidade de ${q.unit}`;
  $("#quoteQty").textContent = quoteQty;
  $("#quoteLevels").innerHTML = [["Essencial",1],["Completo",1.35],["Premium",1.8]]
    .map(([label, value], i) => `<label><input type="radio" name="quoteLevel" value="${value}" ${i === 0 ? "checked" : ""} /><span>${label}</span></label>`).join("");
  $("#quoteExtras").innerHTML = q.extras.map(([label, price]) =>
    `<label class="extra-row"><input type="checkbox" data-extra-price="${price}" data-extra-label="${label}" /> ${label} <em>+ ${money(price)}</em></label>`).join("");
  renderQuote();
}
function renderQuote(){
  const q = niche().quote;
  $("#quoteQty").textContent = quoteQty;
  const levelInput = document.querySelector("input[name=quoteLevel]:checked");
  const level = Number(levelInput?.value || 1);
  const levelName = levelInput?.closest("label")?.textContent.trim() || "Essencial";
  const extras = $$("[data-extra-price]:checked");
  const extrasTotal = extras.reduce((sum, el) => sum + Number(el.dataset.extraPrice), 0);
  const total = Math.round(q.base * quoteQty * level + extrasTotal);
  tweenMoney($("#quoteTotal"), total);
  const extrasText = extras.map(el => el.dataset.extraLabel);
  $("#quoteSend").href = waLink(
    `Olá! Quero um orçamento (${niche().brand}):\n• ${quoteQty} ${q.unit}\n• Nível: ${levelName}` +
    `${extrasText.length ? `\n• Extras: ${extrasText.join(", ")}` : ""}\n\nTotal estimado: ${money(total)}`
  );
}
$("#quoteCard").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-q]");
  if(!btn) return;
  quoteQty = Math.min(100, Math.max(1, quoteQty + Number(btn.dataset.q)));
  renderQuote();
});
$("#quoteCard").addEventListener("change", renderQuote);

// ============================================================
// MONTADOR DE AGENDAMENTO + WHATSAPP
// ============================================================
function updateWhatsappLinks(){
  const msg = isStore()
    ? `Olá! Vi a página de ${niche().brand} e quero fazer um pedido. Pode me ajudar?`
    : `Olá! Vi a página de ${niche().brand} e quero agendar um atendimento. Pode me passar os horários disponíveis?`;
  $$(".whatsapp-link").forEach(a => a.href = waLink(msg));
}
function builderSelection(group){
  return document.querySelector(`[data-group="${group}"] .chip.active`)?.dataset.value || "";
}
function updateBuilderMessage(){
  const msg = `Olá! Vi a página de ${niche().brand} e quero atendimento para: ${selectedService}` +
    `${selectedProfessional ? `, com ${selectedProfessional}` : ""}. ` +
    `Preciso ${builderSelection("urgency")} e prefiro no período da ${builderSelection("period")}. ` +
    `Quais horários vocês têm disponíveis?`;
  $("#messagePreview").textContent = msg;
  $("#builderWhatsapp").href = waLink(msg);
}
$$("[data-group] .chip").forEach(chip => chip.addEventListener("click", () => {
  chip.closest("[data-group]").querySelectorAll(".chip").forEach(c => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
  chip.classList.add("active");
  chip.setAttribute("aria-pressed", "true");
  updateBuilderMessage();
}));

// ============================================================
// ANTES E DEPOIS
// ============================================================
$("#beforeAfterRange").addEventListener("input", (e) => {
  $("#beforeAfter").style.setProperty("--pos", `${e.target.value}%`);
});

// ============================================================
// GALERIA + LIGHTBOX
// ============================================================
$("#galleryGrid").innerHTML = GALLERY.map(([cat, label, src], i) => `
  <button class="gallery-item" data-category="${cat}" data-gallery-index="${i}" aria-label="Ampliar foto: ${label}">
    <img src="${src}" alt="${label} (foto ilustrativa)" loading="lazy" />
    <span class="gallery-caption">${label}</span>
  </button>`).join("");
$$("#galleryFilters .chip").forEach(chip => chip.addEventListener("click", () => {
  $$("#galleryFilters .chip").forEach(c => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
  chip.classList.add("active");
  chip.setAttribute("aria-pressed", "true");
  const filter = chip.dataset.filter;
  $$(".gallery-item").forEach(itemEl => itemEl.classList.toggle("hidden", filter !== "todos" && itemEl.dataset.category !== filter));
}));

let lightboxItems = [];
let lightboxIndex = 0;
let lightboxReturnFocus = null;
function openLightbox(items, index){
  if(!items.length) return;
  lightboxItems = items;
  lightboxIndex = Math.min(items.length - 1, Math.max(0, index));
  lightboxReturnFocus = document.activeElement;
  showLightbox();
  $("#lightbox").hidden = false;
  document.body.classList.add("lock");
  $("#lightboxClose").focus();
}
function showLightbox(){
  const current = lightboxItems[lightboxIndex];
  if(!current) return;
  $("#lightboxImage").style.visibility = "";
  $("#lightboxImage").src = current.src;
  $("#lightboxImage").alt = current.label;
  $("#lightboxCaption").textContent = current.label;
}
function closeLightbox(){
  if($("#lightbox").hidden) return;
  $("#lightbox").hidden = true;
  if(!document.body.classList.contains("cart-open")) document.body.classList.remove("lock");
  if(lightboxReturnFocus?.focus) lightboxReturnFocus.focus();
}
function moveLightbox(step){
  if(!lightboxItems.length) return;
  lightboxIndex = (lightboxIndex + step + lightboxItems.length) % lightboxItems.length;
  showLightbox();
}
document.addEventListener("click", (e) => {
  const gallery = e.target.closest("[data-gallery-index]");
  if(gallery){
    const visible = $$(".gallery-item:not(.hidden)").map(el => {
      const data = GALLERY[Number(el.dataset.galleryIndex)];
      return { src:data[2].replace("w=900", "w=1400"), label:`${data[1]} · foto ilustrativa` };
    });
    const currentData = GALLERY[Number(gallery.dataset.galleryIndex)];
    openLightbox(visible, visible.findIndex(v => v.label.startsWith(currentData[1])));
    return;
  }
  const catalogPhoto = e.target.closest("[data-lightbox-id]");
  if(catalogPhoto && isStore()){
    const items = niche().items.filter(i => i.img && (catalogCategory === "Todos" || i.cat === catalogCategory));
    openLightbox(
      items.map(i => ({ src:i.img.replace(/w=\d+/, "w=1400"), label:`${i.title} · ${money(i.price)}` })),
      items.findIndex(i => i.id === catalogPhoto.dataset.lightboxId)
    );
  }
});
document.addEventListener("keydown", (e) => {
  if((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-lightbox-id]")){
    e.preventDefault();
    e.target.click();
  }
  if(e.key === "Escape"){
    closeDetail();
    closeLightbox();
    setDrawer(false);
    toggleStudio(false);
    closeExplore(true);
    if($("#nav").classList.contains("open")) setMenu(false, true);
  }
  if(e.key === "Tab"){
    const trap = !$("#lightbox").hidden ? $("#lightbox")
      : !$("#detailModal").hidden ? $("#detailModal")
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
  if(!$("#lightbox").hidden){
    if(e.key === "ArrowLeft") moveLightbox(-1);
    if(e.key === "ArrowRight") moveLightbox(1);
  }
});
$("#lightboxClose").addEventListener("click", closeLightbox);
$("#lightboxPrev").addEventListener("click", () => moveLightbox(-1));
$("#lightboxNext").addEventListener("click", () => moveLightbox(1));
$("#lightbox").addEventListener("click", (e) => { if(e.target.id === "lightbox") closeLightbox(); });
let touchStartX = 0;
$("#lightbox").addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive:true });
$("#lightbox").addEventListener("touchend", (e) => {
  const delta = e.changedTouches[0].clientX - touchStartX;
  if(Math.abs(delta) > 50) moveLightbox(delta > 0 ? -1 : 1);
}, { passive:true });

// ============================================================
// DEPOIMENTOS ILUSTRATIVOS
// ============================================================
function renderTestimonial(){
  const [text, name, role] = TESTIMONIALS[testimonialIndex];
  $("#testimonialText").textContent = `“${text}”`;
  $("#testimonialName").textContent = name;
  $("#testimonialRole").textContent = role;
  $("#testimonialDots").innerHTML = TESTIMONIALS.map((_, i) =>
    `<button class="dot ${i === testimonialIndex ? "active" : ""}" data-index="${i}" aria-label="Depoimento ilustrativo ${i + 1}"></button>`).join("");
  $$("#testimonialDots .dot").forEach(dot => dot.addEventListener("click", () => {
    testimonialIndex = Number(dot.dataset.index);
    renderTestimonial();
    restartTestimonials();
  }));
}
function moveTestimonial(step){
  testimonialIndex = (testimonialIndex + step + TESTIMONIALS.length) % TESTIMONIALS.length;
  renderTestimonial();
}
function restartTestimonials(){
  clearInterval(testimonialTimer);
  if(reducedMotion()) return;
  testimonialTimer = setInterval(() => { if(!document.hidden) moveTestimonial(1); }, 5500);
}
$("#depoimentos").addEventListener("pointerenter", () => clearInterval(testimonialTimer));
$("#depoimentos").addEventListener("pointerleave", restartTestimonials);
$("#depoimentos").addEventListener("focusin", () => clearInterval(testimonialTimer));
$("#depoimentos").addEventListener("focusout", restartTestimonials);
$("#prevTestimonial").addEventListener("click", () => { moveTestimonial(-1); restartTestimonials(); });
$("#nextTestimonial").addEventListener("click", () => { moveTestimonial(1); restartTestimonials(); });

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
    closeExplore(false);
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

// Dropdown "Explorar" (Hoje, Quiz, Orçamento, Pagamento).
// Desktop: abre/fecha por clique e teclado, ESC e clique fora fecham.
// Tablet/celular (<=1040px): itens sempre listados no menu suspenso,
// agrupados; o botão vira só rótulo do grupo e fica desabilitado.
function closeExplore(returnFocus){
  const dropdown = $("#exploreDropdown");
  if(!dropdown || !dropdown.classList.contains("open")) return;
  dropdown.classList.remove("open");
  $("#exploreBtn").setAttribute("aria-expanded", "false");
  if(returnFocus) $("#exploreBtn").focus();
}
function openExplore(focusIndex){
  const dropdown = $("#exploreDropdown");
  dropdown.classList.add("open");
  $("#exploreBtn").setAttribute("aria-expanded", "true");
  if(typeof focusIndex === "number"){
    const links = $$("#exploreMenu a");
    links[(focusIndex + links.length) % links.length]?.focus();
  }
}
const exploreMq = window.matchMedia("(max-width: 1040px)");
function syncExploreMode(){
  const btn = $("#exploreBtn");
  btn.disabled = exploreMq.matches;
  if(exploreMq.matches){
    $("#exploreDropdown").classList.remove("open");
    btn.setAttribute("aria-expanded", "true");
    btn.removeAttribute("aria-haspopup");
  } else {
    btn.setAttribute("aria-expanded", String($("#exploreDropdown").classList.contains("open")));
    btn.setAttribute("aria-haspopup", "true");
  }
}
syncExploreMode();
if(exploreMq.addEventListener) exploreMq.addEventListener("change", syncExploreMode);
else if(exploreMq.addListener) exploreMq.addListener(syncExploreMode);
$("#exploreBtn").addEventListener("click", () => {
  if($("#exploreDropdown").classList.contains("open")) closeExplore(false);
  else openExplore();
});
$("#exploreBtn").addEventListener("keydown", (e) => {
  if(e.key === "ArrowDown"){ e.preventDefault(); openExplore(0); }
  if(e.key === "ArrowUp"){ e.preventDefault(); openExplore(-1); }
});
$("#exploreMenu").addEventListener("keydown", (e) => {
  const links = $$("#exploreMenu a");
  const index = links.indexOf(document.activeElement);
  if(index < 0) return;
  if(e.key === "ArrowDown"){ e.preventDefault(); links[(index + 1) % links.length].focus(); }
  if(e.key === "ArrowUp"){ e.preventDefault(); links[(index - 1 + links.length) % links.length].focus(); }
  if(e.key === "Home"){ e.preventDefault(); links[0].focus(); }
  if(e.key === "End"){ e.preventDefault(); links[links.length - 1].focus(); }
});
document.addEventListener("click", (e) => {
  if(!e.target.closest("#exploreDropdown")) closeExplore(false);
});
$("#exploreDropdown").addEventListener("focusout", (e) => {
  if(!e.currentTarget.contains(e.relatedTarget)) closeExplore(false);
});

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

// Reveal ao rolar + contadores ilustrativos.
const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".counter").forEach(counter => {
      if(counter.dataset.done) return;
      counter.dataset.done = "1";
      const target = Number(counter.dataset.target);
      if(reducedMotion()){ counter.textContent = target.toLocaleString("pt-BR"); return; }
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1400);
        counter.textContent = Math.round(target * p).toLocaleString("pt-BR");
        if(p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    observer.unobserve(entry.target);
  });
}, { threshold:.14 }) : null;
if(observer){
  $$(".reveal").forEach(el => observer.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("visible"));
  $$(".counter").forEach(counter => { counter.textContent = Number(counter.dataset.target).toLocaleString("pt-BR"); });
}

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
// PACOTE: cases clicáveis, convênios/pagamento, checklist,
// compartilhar/QR e abertura já no nicho (?nicho=advocacia).
// ============================================================
let checklistChecked = new Set();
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
// URL da demo já no nicho atual, preservando UTMs de origem do lead.
function demoUrl(){
  try {
    const url = new URL(location.href);
    if(url.protocol === "file:") throw new Error("file");
    url.searchParams.set("nicho", currentNiche);
    url.hash = "";
    return url.toString();
  } catch {
    return `${CONFIG.siteUrl}?nicho=${currentNiche}`;
  }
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

// ----- Cases ilustrativos clicáveis, por nicho -----
const CASES = {
  medicina: [
    ["Avaliação estética","Pele sem viço e manchas","Paciente chegou insegura com manchas e textura da pele.","Avaliação completa, protocolo em etapas e retorno de acompanhamento.","Pele mais uniforme e rotina de cuidados simples, sem promessa de resultado igual para todos."],
    ["Harmonização natural","Medo de ficar artificial","Queria melhorar o contorno sem mudar a identidade do rosto.","Planejamento conservador, aplicação em duas sessões e revisão.","Resultado discreto, com traços preservados e retorno programado."],
    ["Check-up preventivo","Exames atrasados há anos","Rotina corrida e nenhum acompanhamento recente.","Consulta completa, solicitação de exames e leitura comentada.","Plano de prevenção claro e próximo retorno agendado."]
  ],
  advocacia: [
    ["Família e sucessões","Inventário parado","Herança travada por falta de documentos e acordo entre herdeiros.","Organização documental, mediação e condução do inventário.","Acordo fechado e partilha registrada, sem promessa de prazo igual para todos os casos."],
    ["Direito trabalhista","Verbas rescisórias","Desligamento sem pagamento completo das verbas.","Análise de documentos, cálculo e negociação com a empresa.","Acordo homologado com valores e prazos claros antes da assinatura."],
    ["Previdenciário","Benefício negado","Pedido de benefício negado sem explicação clara.","Revisão do indeferimento, novos documentos e recurso.","Benefício reavaliado com acompanhamento em cada etapa."]
  ],
  odontologia: [
    ["Lentes e facetas","Sorriso escondido nas fotos","Vergonha de sorrir por manchas e formato dos dentes.","Planejamento digital do sorriso e prova antes do definitivo.","Sorriso natural, com manutenção orientada e revisão incluída."],
    ["Implantes","Dificuldade para mastigar","Perda de dentes e prótese desconfortável.","Planejamento cirúrgico, implantes e coroa sob medida.","Mastigação recuperada e orçamento fechado desde o início."],
    ["Ortodontia invisível","Alinhar sem aparelho metálico","Rotina com reuniões e fotos, sem querer aparelho aparente.","Alinhadores transparentes com trocas programadas.","Alinhamento progressivo com revisões curtas e previsíveis."]
  ],
  clinica: [
    ["Saúde integrada","Vários sintomas, nenhum acompanhamento","Cansaço, exames atrasados e consultas espalhadas.","Equipe integrada, exames no local e plano único de cuidado.","Rotina de acompanhamento simples, com resultados pelo celular."],
    ["Cardiologia preventiva","Histórico familiar","Preocupação com coração e pressão sem acompanhamento.","Avaliação cardiológica, exames e metas de prevenção.","Plano preventivo claro e retorno agendado."],
    ["Psicologia","Ansiedade na rotina","Dificuldade para dormir e concentrar no trabalho.","Terapia individual com objetivos combinados em sessão.","Estratégias práticas para a rotina, sem promessa de cura."]
  ],
  studio: [
    ["Projeto residencial","Apartamento sem identidade","Ambientes frios e pouco aproveitamento de espaço.","Layout novo, imagens 3D e lista de compras detalhada.","Casa funcional e com a cara dos moradores, dentro do orçamento combinado."],
    ["Projeto comercial","Loja que não vendia","Vitrine confusa e circulação ruim para clientes.","Novo layout, iluminação e identidade aplicada ao espaço.","Loja mais clara para o cliente e operação mais simples para a equipe."],
    ["Reforma planejada","Medo de estourar o orçamento","Reforma adiada por medo de prazo e custo.","Projeto executivo, orçamento detalhado e acompanhamento de obra.","Obra com etapas e custos acompanhados desde o início."]
  ],
  restaurante: [
    ["Delivery","Pedido pelo telefone demorava","Clientes desistiam esperando atendimento.","Cardápio digital com pedido pronto no WhatsApp.","Pedido chega formatado, com total e endereço, sem retrabalho."],
    ["Reserva de mesa","Sexta-feira lotada sem organização","Reservas anotadas em papel e mesas duplicadas.","Reserva pelo site com horário e número de pessoas.","Salão organizado e confirmação rápida no WhatsApp."],
    ["Kits para eventos","Encomenda grande sem padrão","Pedidos de evento chegavam incompletos.","Simulador por pessoa e checklist de informações do pedido.","Encomenda completa, com prazo e pagamento combinados antes."]
  ],
  loja: [
    ["Kits para presente","Cliente sem saber o que escolher","Muitas opções e dúvida na hora de presentear.","Quiz de recomendação e kits prontos com cartão personalizado.","Escolha guiada e pedido pronto no WhatsApp."],
    ["Vitrine online","Vendas só pelo Instagram","Produtos perdidos no feed e preço perguntado no direct.","Vitrine com carrinho, preços e envio calculado no atendimento.","Pedido organizado, com total e mensagem de presente."],
    ["Recompra","Cliente esquecia de voltar","Produto acabava e a recompra não acontecia.","Link direto e QR Code na embalagem para pedir de novo.","Recompra em poucos toques, sem procurar o perfil."]
  ]
};
function renderCases(){
  const cases = CASES[currentNiche] || CASES.medicina;
  $("#casesTitle").textContent = isStore() ? "Quem já vende com a página, recomenda*" : "Resultados de quem já passou por aqui*";
  $("#casesGrid").innerHTML = cases.map(([tag, title, problem], i) => `
    <button class="case-card" data-case="${i}" aria-haspopup="dialog">
      <span class="case-visual" aria-hidden="true">${niche().icon}</span>
      <span class="case-body">
        <span class="case-tag">${tag} · ilustrativo</span>
        <h3>${title}</h3>
        <p>${problem}</p>
        <strong>Ver o case →</strong>
      </span>
    </button>`).join("");
  $$("[data-case]").forEach(card => card.addEventListener("click", () => openCaseDetail(Number(card.dataset.case))));
}
function openCaseDetail(index){
  const found = (CASES[currentNiche] || [])[index];
  if(!found) return;
  const [tag, title, problem, solution, result] = found;
  trackEvent("case_view", { case_title: title });
  openDetail(`
    <span class="eyebrow">${tag} · case ilustrativo</span>
    <h2 id="detailTitle">${title}</h2>
    <h3>O problema</h3><p>${problem}</p>
    <h3>A solução</h3><p>${solution}</p>
    <h3>O resultado</h3><p>${result}</p>
    <div class="detail-actions">
      <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="${waLink(`Olá! Vi o case "${title}" na página de ${niche().brand} e quero saber se algo parecido serve para mim.`)}">Quero algo parecido</a>
    </div>
    <p class="illustrative-note">* Case ilustrativo desta demonstração, sem promessa de resultado igual. No site do cliente, entram apenas casos reais e autorizados.</p>`);
}

// ----- Convênios e pagamento, adaptado por nicho -----
const HEALTH_NICHES = ["medicina", "odontologia", "clinica"];
const PAYMENT = {
  medicina: { title:"Convênios e formas de pagamento", text:"Confira se o seu convênio de exemplo é aceito e veja as formas de pagamento.", convenios:["Convênio Exemplo A","Convênio Exemplo B","Plano Saúde Exemplo","ExemploCare"], methods:[["💳","Cartão de crédito","Parcelamento de exemplo em até 6x, conforme o tratamento."],["⚡","Pix","Pagamento à vista com confirmação imediata."],["🏥","Convênio","Atendimento por convênios parceiros de exemplo, com autorização prévia."]], installment:"Exemplo: avaliação em até 3x e protocolos em até 6x no cartão. Condições ilustrativas." },
  odontologia: { title:"Convênios e formas de pagamento", text:"Confira se o seu convênio odontológico de exemplo é aceito e veja o parcelamento.", convenios:["Odonto Exemplo","Convênio Exemplo A","Dental Exemplo","Plano Sorriso Exemplo"], methods:[["💳","Cartão de crédito","Tratamentos parcelados de exemplo em até 10x."],["⚡","Pix","Condição à vista confirmada no orçamento."],["🦷","Convênio odontológico","Convênios de exemplo com autorização prévia do tratamento."]], installment:"Exemplo: clareamento em até 6x e reabilitação em até 10x. Condições ilustrativas." },
  clinica: { title:"Convênios e formas de pagamento", text:"Busque o convênio de exemplo e veja como pagar consultas e exames.", convenios:["Convênio Exemplo A","Convênio Exemplo B","Plano Saúde Exemplo","ExemploCare","Clínica Parceira Exemplo"], methods:[["💳","Cartão e débito","Consultas e exames no cartão, com parcelamento de exemplo."],["⚡","Pix","Pagamento rápido na recepção ou pelo link."],["🏥","Convênio","Várias especialidades por convênios de exemplo, com carteirinha."]], installment:"Exemplo: planos de cuidado mensais no cartão. Condições ilustrativas." },
  advocacia: { title:"Formas de pagamento e consulta inicial", text:"Honorários claros antes de assinar, sem surpresa no caminho.", convenios:[], methods:[["🤝","Consulta inicial","Primeira conversa com valor fechado e análise honesta do caso."],["💳","Cartão de crédito","Honorários parcelados de exemplo, combinados em contrato."],["⚡","Pix e transferência","Pagamento por etapa, conforme o andamento do caso."]], installment:"Exemplo: consulta inicial à vista e atuação parcelada por etapa. Condições ilustrativas, sempre em contrato." },
  studio: { title:"Formas de pagamento do projeto", text:"Investimento por etapa, com orçamento transparente desde o estudo preliminar.", convenios:[], methods:[["✏️","Estudo preliminar","Primeira etapa com valor fechado e sem compromisso de continuar."],["💳","Cartão de crédito","Projeto parcelado de exemplo por etapa entregue."],["⚡","Pix e transferência","Entrada e parcelas combinadas em contrato."]], installment:"Exemplo: entrada + parcelas por etapa (estudo, projeto, executivo). Condições ilustrativas." },
  restaurante: { title:"Formas de pagamento", text:"Pague do jeito mais fácil: no Pix, no cartão ou na entrega/retirada.", convenios:[], methods:[["⚡","Pix","Chave enviada na confirmação do pedido no WhatsApp."],["💳","Cartão","Crédito e débito na entrega ou na retirada."],["🛵","Na entrega","Pague ao receber, conforme a área de entrega de exemplo."]], installment:"Sem taxa escondida: total do pedido confirmado antes do preparo. Condições ilustrativas." },
  loja: { title:"Formas de pagamento", text:"Pix, cartão ou pagamento na retirada, com frete confirmado antes do envio.", convenios:[], methods:[["⚡","Pix","Confirmação rápida e prioridade na produção do pedido."],["💳","Cartão de crédito","Parcelamento de exemplo em até 3x nos kits."],["🎁","Na retirada","Pague ao retirar, se preferir buscar na loja."]], installment:"Exemplo: kits em até 3x no cartão. Frete e prazo confirmados no WhatsApp. Condições ilustrativas." }
};
function renderPayment(){
  const p = PAYMENT[currentNiche] || PAYMENT.medicina;
  const health = HEALTH_NICHES.includes(currentNiche);
  $("#paymentTitle").textContent = p.title;
  $("#paymentText").textContent = p.text;
  $("#convenioSearchWrap").hidden = !health;
  if(health){
    $("#convenioSearch").value = "";
    $("#convenioResult").textContent = "Digite ou toque em um convênio de exemplo para testar a busca.";
    $("#convenioResult").className = "convenio-result";
    $("#convenioList").innerHTML = p.convenios.map(c =>
      `<button class="chip" data-convenio="${c}">${c}*</button>`).join("");
    $$("[data-convenio]").forEach(chip => chip.addEventListener("click", () => {
      $("#convenioSearch").value = chip.dataset.convenio;
      searchConvenio();
    }));
  }
  $("#paymentMethods").innerHTML = p.methods.map(([icon, title, text]) => `
    <div class="payment-method"><span class="pm-icon" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${text}</p></div>`).join("");
  $("#paymentInstallment").textContent = p.installment;
}
function searchConvenio(){
  const p = PAYMENT[currentNiche];
  const query = normalizeText($("#convenioSearch").value);
  const result = $("#convenioResult");
  if(!query){ result.textContent = "Digite ou toque em um convênio de exemplo para testar a busca."; result.className = "convenio-result"; return; }
  const found = (p.convenios || []).find(c => normalizeText(c).includes(query) || query.includes(normalizeText(c)));
  trackEvent("convenio_search", { found: Boolean(found) });
  if(found){
    result.textContent = `✓ ${found}* está na lista ilustrativa de exemplo. No site real, a equipe confirma cobertura e autorização pelo WhatsApp.`;
    result.className = "convenio-result ok";
  } else {
    result.textContent = "Não encontramos esse nome na lista ilustrativa. Chame no WhatsApp para confirmar: no site real, a lista é a de convênios verdadeiros do cliente.";
    result.className = "convenio-result";
  }
}
$("#convenioSearch").addEventListener("input", searchConvenio);

// ----- Checklist de preparo / documentos, por nicho -----
const CHECKLISTS = {
  medicina: ["O que trazer na primeira consulta","Marque o que você já separou e envie o resumo para a equipe.",[["Documento com foto","Para cadastro na recepção"],["Carteirinha do convênio","Se for usar convênio"],["Exames recentes","Laboratoriais ou de imagem, se tiver"],["Lista de medicamentos em uso","Nome e dose, se souber"],["Sem maquiagem","Para avaliação facial, quando orientado"]]],
  odontologia: ["O que trazer na avaliação","Marque o que você já separou e envie o resumo para a equipe.",[["Documento com foto","Para cadastro na recepção"],["Carteirinha do convênio","Se for usar convênio odontológico"],["Radiografias recentes","Se tiver, traga ou envie a foto"],["Lista de alergias e medicamentos","Importante para o planejamento"],["Chegar 10 minutos antes","Para cadastro sem pressa"]]],
  clinica: ["O que trazer na consulta","Marque o que você já separou e envie o resumo para a equipe.",[["Documento com foto","Para cadastro na recepção"],["Carteirinha do convênio","Se for usar convênio"],["Exames recentes","Resultados anteriores ajudam a equipe"],["Lista de medicamentos em uso","Nome e dose, se souber"],["Jejum, se orientado","Somente quando a equipe pedir para exame"]]],
  advocacia: ["Documentos para a primeira conversa","Separe o que você já tem. Não tem tudo? Envie mesmo assim: a equipe orienta o restante.",[["Documento com foto e CPF","Para identificação e cadastro"],["Contratos e notificações do caso","Foto legível ou PDF"],["Comprovantes e conversas relevantes","Prints, e-mails e recibos"],["Prazos e datas importantes","Intimações, vencimentos e audiências"],["Resumo do que aconteceu","Em poucas linhas, com datas"]]],
  studio: ["Para a primeira reunião do projeto","Separe referências e medidas. Isso acelera o estudo preliminar.",[["Fotos do espaço","De vários ângulos, com luz natural"],["Medidas dos ambientes","Mesmo aproximadas, se conseguir"],["Referências que você gosta","Prints e links de inspiração"],["Faixa de investimento","Para projetar dentro da realidade"],["Prazo desejado","Mudança, inauguração ou evento"]]],
  restaurante: ["Informações para o seu pedido ou reserva","Marque o que já está definido e envie o resumo para a equipe.",[["Itens e quantidades","Monte no cardápio ou liste aqui no resumo"],["Endereço de entrega ou retirada","Com ponto de referência"],["Alergias e restrições","Para a cozinha preparar com segurança"],["Horário desejado","Entrega ou reserva de mesa"],["Forma de pagamento","Pix, cartão ou na entrega"]]],
  loja: ["Informações para o seu pedido","Marque o que já está definido e envie o resumo para a equipe.",[["Produtos e aromas escolhidos","Monte na vitrine ou liste no resumo"],["CEP de entrega","Para prazo e frete"],["Mensagem do cartão","Se for presente"],["Data em que precisa receber","Para priorizar a produção"],["Forma de pagamento","Pix, cartão ou na retirada"]]]
};
function checklistData(){ return CHECKLISTS[currentNiche] || CHECKLISTS.medicina; }
function renderChecklist(){
  const [title, text, items] = checklistData();
  $("#checklistTitle").textContent = title;
  $("#checklistText").textContent = text;
  $("#checklistList").innerHTML = items.map(([label, hint], i) => `
    <li><label class="checklist-item ${checklistChecked.has(i) ? "done" : ""}">
      <input type="checkbox" data-checklist="${i}" ${checklistChecked.has(i) ? "checked" : ""} />
      <span><span class="checklist-label">${label}</span><small>${hint}</small></span>
    </label></li>`).join("");
  $$("[data-checklist]").forEach(input => input.addEventListener("change", () => {
    const i = Number(input.dataset.checklist);
    if(input.checked) checklistChecked.add(i); else checklistChecked.delete(i);
    trackEvent("checklist_update", { checked: checklistChecked.size, total: items.length });
    renderChecklist();
  }));
  updateChecklistSummary();
}
function checklistSummary(){
  const [, , items] = checklistData();
  const done = items.filter((_, i) => checklistChecked.has(i)).map(([label]) => `✓ ${label}`);
  const pending = items.filter((_, i) => !checklistChecked.has(i)).map(([label]) => `• ${label}`);
  return `Olá! Estou me preparando para falar com ${niche().brand}.\n` +
    (done.length ? `\nJá separei:\n${done.join("\n")}` : "\nAinda não separei os itens.") +
    (pending.length ? `\n\nAinda falta:\n${pending.join("\n")}` : "\n\nTudo separado!") +
    `\n\nPode me orientar nos próximos passos?`;
}
function updateChecklistSummary(){
  const [, , items] = checklistData();
  const pct = items.length ? Math.round(checklistChecked.size / items.length * 100) : 0;
  $("#checklistProgressBar").style.width = `${pct}%`;
  $("#checklistProgressText").textContent = `${checklistChecked.size} de ${items.length} itens separados (${pct}%)`;
  $("#checklistWhatsapp").href = waLink(checklistSummary());
}
$("#checklistCopy").addEventListener("click", () => copyText(checklistSummary(), "Resumo do checklist copiado ✓"));

// ----- Compartilhar e QR Code -----
// QR gerado pelo serviço público api.qrserver.com (sem chave), apenas
// com a URL pública da página. Se o serviço falhar, o link copiável
// continua disponível como fallback. No site final, pode ser trocado
// por QR gerado no servidor ou imagem fixa do domínio do cliente.
function qrImageUrl(size = 440){
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=12&data=${encodeURIComponent(demoUrl())}`;
}
function updateShare(){
  syncNicheParam();
  const url = demoUrl();
  $("#shareLinkText").textContent = url;
  const img = $("#qrImage");
  img.style.visibility = "";
  img.src = qrImageUrl(440);
  img.alt = `QR Code para abrir a página de ${niche().brand}`;
}
$("#shareBtn").addEventListener("click", async () => {
  const url = demoUrl();
  const shareData = { title: `${niche().brand} | ${niche().subtitle}`, text: `Conheça a página de ${niche().brand} e fale pelo WhatsApp:`, url };
  trackEvent("share_click", { method: navigator.share ? "native" : "copy" });
  if(navigator.share){
    try { await navigator.share(shareData); return; }
    catch(err){ if(err && err.name === "AbortError") return; }
  }
  copyText(url, "Link copiado ✓ Cole onde quiser compartilhar.");
});
$("#copyLinkBtn").addEventListener("click", () => {
  trackEvent("copy_link");
  copyText(demoUrl(), "Link copiado ✓");
});
$("#downloadQrBtn").addEventListener("click", async () => {
  trackEvent("qr_download");
  try {
    const response = await fetch(qrImageUrl(880));
    if(!response.ok) throw new Error("qr");
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = `qr-code-${currentNiche}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    toast("QR Code baixado ✓");
  } catch {
    window.open(qrImageUrl(880), "_blank", "noopener");
    toast("QR aberto em nova aba: salve a imagem para imprimir.");
  }
});

// Inicialização
$("#addressText").textContent = `${CONFIG.address} · ${CONFIG.city}`;
$("#year").textContent = new Date().getFullYear();
renderNiche(initialNicheFromUrl());
renderTestimonial();
restartTestimonials();
setInterval(() => { updateStatus(); updateNextSlot(); }, 60000);
