// Localized strings are ordered by locale.
const locales = ["en", "pt-br", "es"];
const copy = {
  scope: ["Scope", "Escopo", "Alcance"],
  work: ["Work", "Trabalhos", "Trabajos"],
  side: ["Side projects", "Projetos pessoais", "Proyectos personales"],
  about: ["About", "Sobre mim", "Sobre mí"],
  talk: ["Let’s talk", "Vamos conversar", "Hablemos"],
  download: ["Download CV", "Baixar CV", "Descargar CV"],
  at: ["Leading UX", "Liderando UX", "Liderando UX"],
  lead: ["I build products & teams", "Crio produtos e times", "Creo productos y equipos"],
  tail: ["from zero to", "do zero ao", "desde cero para"],
  em: ["delight", "encanto", "sorprender"],
  back: ["All work", "Todos os trabalhos", "Todos los trabajos"],
  bio: ["I’m a designer and entrepreneur based in Brazil. I lead design teams and still work hands-on, from the first sketch to launch.", "Sou designer e empreendedor no Brasil. Lidero times de design e continuo desenhando, do primeiro rascunho ao lançamento.", "Soy diseñador y emprendedor en Brasil. Lidero equipos de diseño y sigo diseñando, desde el primer boceto hasta el lanzamiento."],
  available: ["Open to Head and Director of Product Design roles", "Busco posições de Head ou Diretor de Design de Produto", "Busco puestos de Head o Director de Diseño de Producto"],
  selected: ["Selected work", "Trabalhos selecionados", "Trabajos destacados"],
  grid: ["Gallery", "Galeria", "Galería"],
  focus: ["Focus", "Foco", "Enfoque"],
  prev: ["Previously at", "Já trabalhei em", "Antes en"],
  dark: ["Dark mode", "Modo escuro", "Modo oscuro"],
  light: ["Light mode", "Modo claro", "Modo claro"],
  language: ["Language", "Idioma", "Idioma"],
  previous: ["Previous project", "Projeto anterior", "Proyecto anterior"],
  next: ["Next project", "Próximo projeto", "Proyecto siguiente"],
  preview: ["Case preview", "Prévia do case", "Avance del caso"],
  team: ["My role", "Minha atuação", "Mi función"],
  result: ["Impact", "Impacto", "Impacto"],
  contact: ["I’m open to Director, Head of Product Design and Chief Design Officer roles. Outside Brazil, I’m also considering Senior Product Designer roles and above.", "Busco posições de diretor de design de produto, Head of Product Design ou Chief Design Officer. Fora do Brasil, também considero vagas de Product Designer sênior ou acima.", "Busco puestos de Director de Diseño de Producto, Head of Product Design o Chief Design Officer. Fuera de Brasil, también considero puestos de Product Designer sénior o superiores."],
  who: ["Hi, I’m Rafa.", "Oi, sou o Rafa.", "Hola, soy Rafa."],
  interview: ["Interview", "Entrevista", "Entrevista"],
  outside: ["Away from the screen, I love starting businesses, traveling and supporting charitable causes.", "Fora das telas, gosto de empreender, viajar e apoiar causas sociais.", "Fuera de la pantalla, disfruto emprender, viajar y apoyar causas sociales."],
  proof: ["15+ years in design. I’ve led teams of up to 25 and built financial tools for small businesses at Stone, BizCapital and PicPay.", "Há mais de 15 anos trabalho com design. Liderei times de até 25 pessoas e criei produtos financeiros para pequenos negócios na Stone, na BizCapital e no PicPay.", "Llevo más de 15 años en diseño. Lideré equipos de hasta 25 personas y creé productos financieros para pequeños negocios en Stone, BizCapital y PicPay."],
  leadership: ["How I lead", "Como lidero", "Cómo lidero"],
  story: ["I stay close to the work as the team grows. At Stone, I built a team of 15 and worked with them on a design system for the app, web and card terminals. At BizCapital, I hired ten people in four months and set up the way we worked remotely.", "Mesmo quando o time cresce, continuo participando das decisões de design. Na Stone, formei um time de 15 pessoas e trabalhei com ele no sistema de design para app, web e maquininhas. Na BizCapital, contratei dez pessoas em quatro meses e organizei a rotina de trabalho remoto.", "A medida que crece el equipo, sigo participando en las decisiones de diseño. En Stone formé un equipo de 15 personas y trabajé con ellas en el sistema de diseño para la app, la web y los terminales de pago. En BizCapital contraté a diez personas en cuatro meses y organicé el trabajo remoto."],
  picpay: ["At PicPay, I led a team of 25 across design, research and UX writing, including three managers. I set quality standards and decided how to staff projects based on business priorities. Our work included payment links for online orders and printed QR codes for the counter.", "No PicPay, liderei 25 pessoas entre design, pesquisa e conteúdo, incluindo três gestores. Defini critérios de qualidade e distribuí a equipe de acordo com as prioridades do negócio. Entre as entregas estavam os links de pagamento para pedidos online e os códigos QR impressos para o balcão.", "En PicPay dirigí a 25 personas de diseño, investigación y contenido, incluidos tres gerentes. Definí criterios de calidad y distribuí el equipo según las prioridades del negocio. Entre las entregas estaban los enlaces de pago para pedidos en línea y los códigos QR impresos para el mostrador."],
  context: ["The challenge", "O desafio", "El reto"],
  research: ["What merchants told us", "O que ouvimos dos lojistas", "Lo que nos contaron los comerciantes"],
  demo: ["Finding an account activity", "Busca no histórico da conta", "Búsqueda en el historial de la cuenta"],
  play: ["Play prototype", "Ver protótipo", "Ver prototipo"],
  pause: ["Pause", "Pausar", "Pausar"],
  demoText: ["A merchant can narrow the search to security events, then pick a date. Both filters stay visible in the search bar. Removing one keeps the other in place.", "O lojista pode buscar eventos de segurança e escolher uma data. Os dois filtros aparecem na barra de busca. Ao remover um deles, o outro continua aplicado.", "El comerciante puede buscar eventos de seguridad y elegir una fecha. Los dos filtros se ven en la barra de búsqueda. Al quitar uno, el otro sigue activo."],
  demoLabel: ["Filter prototype · 14 sec", "Protótipo de filtros · 14 s", "Prototipo de filtros · 14 s"],
  labels: ["We paired each category color with a text label, so merchants could identify an event even when two colors looked alike.", "Combinamos cada cor com um rótulo de texto. Assim, mesmo quando duas cores parecem iguais, o lojista consegue identificar a atividade.", "Acompañamos cada color con una etiqueta de texto. Así, aunque dos colores se vean iguales, el comerciante puede identificar la actividad."],
  product: ["Product design", "O produto", "El producto"],
  pos: ["A separate project at Stone", "Outro projeto na Stone", "Otro proyecto en Stone"],
  receipt: ["Redesigning printed receipts for card terminals cut paper costs by 33%.", "O redesenho dos comprovantes impressos nas maquininhas reduziu os custos com papel em 33%.", "El rediseño de los comprobantes impresos en los terminales de pago redujo los costos de papel en un 33%."],
  concept: ["Interface illustration", "Ilustração da interface", "Ilustración de la interfaz"],
  checkout: ["Checkout illustration", "Ilustração do checkout", "Ilustración del pago"],
  account: ["One account, two ways to work", "Uma conta, dois modos de uso", "Una cuenta, dos formas de trabajar"],
  mobile: ["Mobile payments and support", "Pagamentos e suporte no celular", "Pagos y ayuda en el móvil"],
  approach: ["Design decisions", "Decisões de design", "Decisiones de diseño"],
  credit: ["Simulating a loan", "Simulação de crédito", "Simulación de crédito"],
  teamLabel: ["Design team", "Equipe de design", "Equipo de diseño"],
  accountView: ["Account activity", "Extrato", "Movimientos"],
  enlarge: ["Zoom", "Ampliar", "Ampliar"],
  all: ["Overview", "Visão geral", "Vista general"],
  filters: ["Filter by category and date", "Filtrar por categoria e data", "Filtrar por categoría y fecha"]
};

const employers = [
  {
    name: "Transfero",
    logo: "transfero-logo.svg",
    width: 102,
    sector: ["Cross-border payments and digital assets", "Pagamentos internacionais e ativos digitais", "Pagos internacionales y activos digitales"],
    role: ["Director of Product Design", "Diretor de Design de Produto", "Director de Diseño de Producto"]
  },
  {
    name: "PicPay",
    logo: "picpay-logo.svg",
    width: 74,
    sector: ["Digital banking and payments", "Banco digital e pagamentos", "Banca digital y pagos"],
    role: ["Head of Product Design", "Head de Design de Produto", "Director de Diseño de Producto"]
  },
  {
    name: "Stone",
    logo: "stone-logo.png",
    width: 74,
    sector: ["Banking and payments for businesses", "Serviços bancários e pagamentos para empresas", "Banca y pagos para empresas"],
    role: ["Head of UX & Product Design", "Head de UX e Design de Produto", "Director de UX y Diseño de Producto"]
  },
  {
    name: "Antler",
    logo: "antler-logo.svg",
    width: 84,
    sector: ["Venture capital for early-stage startups", "Investimento em startups em fase inicial", "Inversión en startups en fase inicial"],
    role: ["Entrepreneur in Residence", "Empreendedor residente", "Emprendedor en residencia"]
  },
  {
    name: "Paybyrd",
    logo: "paybyrd-logo.svg",
    width: 89,
    sector: ["Online and in-store payments", "Pagamentos online e em lojas físicas", "Pagos en línea y en tiendas físicas"],
    role: ["Product Design Manager", "Gerente de Design de Produto", "Gerente de Diseño de Producto"]
  },
  {
    name: "Mevo",
    logo: "mevo-logo.svg",
    width: 75,
    sector: ["Digital health and e-prescriptions", "Saúde digital e receitas eletrônicas", "Salud digital y recetas electrónicas"],
    role: ["Product Design · Digital prescriptions", "Design de Produto · Prescrição digital", "Diseño de Producto · Recetas digitales"]
  },
  {
    name: "StationZero",
    logo: "station-logo.svg",
    width: 119,
    sector: ["AI for retail and e-commerce", "IA para varejo e comércio eletrônico", "IA para tiendas y comercio electrónico"],
    role: ["Founding Designer", "Designer fundador", "Diseñador fundador"]
  },
  {
    name: "BizCapital",
    logo: "biz-logo.png",
    width: 34,
    sector: ["Small business lending", "Crédito para pequenas empresas", "Crédito para pequeñas empresas"],
    role: ["Head of Product Design", "Head de Design de Produto", "Director de Diseño de Producto"]
  },
  {
    name: "Pagar.me",
    logo: "pagar-logo.svg",
    width: 96,
    sector: ["Payment processing for online stores", "Processamento de pagamentos para lojas virtuais", "Procesamiento de pagos para tiendas en línea"],
    role: ["Product Designer", "Designer de Produto", "Diseñador de Producto"]
  }
];

const interview = {
  title: ["Designing clearer crypto interfaces", "Como simplificar interfaces de cripto", "Cómo simplificar interfaces de criptomonedas"],
  url: "https://panoramacrypto.transfero.com/experiencia-do-usuario-blockchain-e-mercado-cripto/",
  format: "interview",
  credit: "PanoramaCrypto · 2024 · PT-BR"
};

const projects = [
  {
    slug: "stone",
    brand: "Stone",
    cover: "abc-overview.png",
    years: "2018–2020",
    role: "Head of UX & Product Design",
    title: ["One account for card sales, banking and credit", "Vendas, conta e crédito em um só lugar", "Ventas, cuenta y crédito en un solo lugar"],
    results: [
      ["15", "people on the design team I built at Stone", "pessoas no time de design que formei na Stone", "personas en el equipo de diseño que formé en Stone"],
      ["3", "platforms shared a design system across mobile, web and card terminals", "plataformas com um sistema de design comum ao app, à web e à maquininha", "plataformas con un sistema de diseño común a la app, la web y el terminal de pago"]
    ],
    roleText: ["I joined Stone in 2018 as a Product Design Manager and became Head of UX & Product Design in 2020. I led design for Stone ABC on mobile and web, from strategy workshops and field interviews to testing prototypes and building a shared design system.", "Entrei na Stone em 2018 como Product Design Manager e assumi como Head de UX e Design de Produto em 2020. Liderei o design do Stone ABC no app e na web, das oficinas de estratégia e entrevistas em campo aos testes de protótipos e à criação do sistema de design.", "Entré en Stone en 2018 como Product Design Manager y asumí la dirección de UX y Diseño de Producto en 2020. Lideré el diseño de Stone ABC en la app y en la web, desde los talleres de estrategia y entrevistas de campo hasta las pruebas de prototipos y el sistema de diseño."],
    team: "Antonio Lapa · Antonio Pires · Carol Mender · Flavia Moreira · Julia Kattelmann · Matheus Ferre",
    context: ["Stone was known for its customer service. Using its products, though, felt different from one service to the next. That inconsistency frustrated merchants and made the products more expensive to maintain.", "A Stone era conhecida pelo atendimento. Mas, ao trocar de produto, o lojista encontrava experiências diferentes. Essa inconsistência gerava frustração e aumentava o custo de manutenção.", "Stone era conocida por su atención al cliente. Sin embargo, cada servicio funcionaba de manera distinta. Eso frustraba a los comercios y elevaba el coste de mantenimiento."],
    research: ["More than 120 people across Brazil took part in our research. We visited businesses, ran remote interviews and compared what we heard with usage data. Owners wanted to see their balance in real time, understand fees and spend less time on routine tasks.", "Mais de 120 pessoas participaram da pesquisa pelo Brasil. Visitamos negócios, fizemos entrevistas remotas e cruzamos os relatos com dados de uso. Os empreendedores queriam ver o saldo em tempo real, entender as tarifas e gastar menos tempo em tarefas de rotina.", "Más de 120 personas participaron en la investigación en Brasil. Visitamos comercios, hicimos entrevistas a distancia y contrastamos los relatos con datos de uso. Los dueños querían ver su saldo en tiempo real, entender las tarifas y dedicar menos tiempo a las tareas rutinarias."],
    problem: ["How could we bring card payments, banking and credit together while preserving the personal support merchants valued?", "Como reunir adquirência, conta e crédito sem perder o atendimento humano que os lojistas valorizavam?", "¿Cómo reunir los pagos con tarjeta, la cuenta y el crédito sin perder la atención personal que valoraban los comercios?"],
    heroAlt: ["Stone account balance, statement and card", "Saldo, extrato e cartão Stone", "Saldo, movimientos y tarjeta Stone"],
    workshop: ["Stone team workshop", "Workshop do time da Stone", "Taller del equipo de Stone"],
    projectYears: "2019–2020",
    stat: ["120+ research participants across Brazil", "Mais de 120 participantes na pesquisa pelo Brasil", "Más de 120 participantes en la investigación en Brasil"],
    decision: ["We split tasks by where the merchant did the work. On a phone, the camera could scan a bill at the counter. On the web, a larger screen gave merchants room to review transactions in batches. A direct link to a person in support kept Stone’s 24-hour service within reach.", "Dividimos as tarefas conforme o contexto de uso. No balcão, o lojista podia ler o boleto com a câmera do celular. Na web, o espaço da tela permitia revisar operações em lote. Um atalho para conversar com uma pessoa preservou o atendimento 24 horas da Stone.", "Distribuimos las tareas según el contexto de uso. En el mostrador se podía escanear una factura con el móvil. En la web había espacio para revisar operaciones por lotes. Un acceso directo al chat con una persona mantuvo la atención de Stone las 24 horas."]
  },
  {
    slug: "bizcapital",
    brand: "BizCapital",
    cover: "biz-screens.svg",
    years: "2020–2021",
    role: "Head of Product Design",
    title: ["A business account in under six months", "Uma conta PJ em menos de seis meses", "Una cuenta para empresas en menos de seis meses"],
    screens: ["Credit simulation, account activity and the BizConta welcome screen", "Simulação de crédito, extrato e tela de entrada da BizConta", "Simulación de crédito, movimientos y pantalla de inicio de BizConta"],
    results: [
      ["100k+", "downloads in the first year", "downloads no primeiro ano", "descargas en el primer año"],
      ["−50%", "time to open an account in the flagship product", "no tempo de abertura de conta no produto principal", "en el tiempo de apertura de cuenta del producto principal"]
    ],
    roleText: ["I built a team of ten designers in four months while helping take a new product from idea to launch.", "Montei um time de dez profissionais de design em quatro meses enquanto ajudava a levar um novo produto da ideia ao lançamento.", "Formé un equipo de diez profesionales de diseño en cuatro meses mientras ayudaba a llevar un producto de la idea al lanzamiento."],
    context: ["At BizCapital, we were building a team and a new product at the same time. Our existing customers still needed an easier way to open an account.", "Na BizCapital, estávamos criando um time e um produto ao mesmo tempo. Quem já usava o produto principal também precisava de uma abertura de conta mais simples.", "En BizCapital estábamos formando un equipo y creando un producto al mismo tiempo. Los usuarios del producto principal también necesitaban una apertura de cuenta más sencilla."],
    problem: ["How could we launch the new product quickly while making a measurable improvement to the existing one?", "Como lançar o novo produto rapidamente e ainda entregar uma melhoria mensurável no produto principal?", "¿Cómo lanzar el nuevo producto con rapidez y lograr una mejora medible en el producto principal?"],
    solution: ["We launched BizConta in under six months. Business owners could open an account, check their available balance and see incoming and outgoing transactions by day. The credit simulator showed how the loan amount affected monthly payments.", "Lançamos a BizConta em menos de seis meses. O empreendedor podia abrir a conta, conferir o saldo disponível e acompanhar entradas e saídas por dia. No simulador de crédito, podia ver como o valor do empréstimo afetava as parcelas mensais.", "Lanzamos BizConta en menos de seis meses. Los empresarios podían abrir una cuenta, consultar el saldo disponible y ver los movimientos de cada día. El simulador de crédito mostraba cómo el importe del préstamo afectaba a las cuotas mensuales."],
    stat: ["100k+ BizConta downloads in year one", "Mais de 100 mil downloads da BizConta no primeiro ano", "Más de 100 mil descargas de BizConta el primer año"],
    detail: ["The statement puts the available balance above the daily transactions. A business owner can see how much is on hand and check which payments changed it.", "O extrato mostra o saldo disponível acima dos movimentos do dia. O empreendedor consegue conferir quanto tem em conta e quais pagamentos mudaram o saldo.", "El extracto muestra el saldo disponible sobre los movimientos del día. El empresario puede consultar cuánto tiene y qué pagos modificaron su saldo."],
    decision: ["We brought registration and onboarding together across products. That let us work on opening a BizConta while simplifying account opening for existing customers.", "Unificamos o cadastro e as primeiras etapas de uso dos produtos. Assim, enquanto criávamos a BizConta, simplificamos a abertura de conta para os clientes do produto principal.", "Unificamos el registro y los primeros pasos de los productos. Así, mientras creábamos BizConta, simplificamos la apertura de cuenta para los clientes del producto principal."]
  },
  {
    slug: "transfero",
    brand: "Transfero",
    cover: "transfero.svg",
    years: "2022–2025",
    role: "Director of Product Design",
    title: ["From a payments API to a dashboard", "De uma API de pagamentos a um painel", "De una API de pagos a un panel"],
    roleText: ["I led product design and worked with engineering to bring cross-border payments to a responsive web dashboard.", "Liderei o design de produto e trabalhei com engenharia para levar pagamentos internacionais a um painel web responsivo.", "Dirigí el diseño de producto y trabajé con ingeniería para llevar los pagos internacionales a un panel web adaptable."],
    context: ["Transfero already had an API for incoming and outgoing payments. It worked for developers, but the people managing the money didn’t necessarily write code.", "A Transfero já tinha uma API para pagamentos e recebimentos. Ela atendia os desenvolvedores, mas quem cuidava da movimentação do dinheiro nem sempre sabia programar.", "Transfero ya tenía una API para cobros y pagos. Funcionaba para los desarrolladores, pero quienes gestionaban el dinero no siempre sabían programar."],
    problem: ["How could a finance team use those same services without having to work directly with the API?", "Como uma equipe financeira poderia usar os mesmos serviços sem precisar lidar diretamente com a API?", "¿Cómo podía un equipo financiero usar esos mismos servicios sin trabajar directamente con la API?"],
    outcome: ["The dashboard gave teams a visual way to manage payments. The two starting points came from their day-to-day work — money coming in and money going out.", "O painel deu às equipes uma forma visual de gerenciar pagamentos. Os dois pontos de partida vieram da rotina financeira — o que entra e o que sai.", "El panel dio a los equipos una forma visual de gestionar pagos. Los dos puntos de partida eran los movimientos de cada día — entradas y salidas."],
    solution: ["I redesigned the flow from sign-up to collecting payments, tracking revenue and making transfers. Each step had to meet the regulatory requirements for moving money across borders.", "Redesenhei o fluxo do cadastro às cobranças, ao acompanhamento de receitas e às transferências. Cada etapa precisava atender às exigências regulatórias dos pagamentos internacionais.", "Rediseñé el flujo desde el registro hasta los cobros, el seguimiento de ingresos y las transferencias. Cada paso debía cumplir los requisitos legales de los pagos internacionales."],
    stat: ["Grew the design team from 1 to 5", "Ampliei o time de design de 1 para 5 pessoas", "Amplié el equipo de diseño de 1 a 5 personas"]
  },
  {
    slug: "pagar-me",
    brand: "Pagar.me",
    cover: "#checkout",
    years: "2017–2018",
    role: "Product Designer",
    title: ["Simplifying online checkout", "Um checkout mais simples", "Un pago en línea más sencillo"],
    results: [
      ["+12%", "increase in checkout conversion", "na conversão do checkout", "en la conversión del pago"]
    ],
    roleText: ["I designed Smart Checkout and worked on the dashboard merchants use to manage payments.", "Desenhei o Smart Checkout e trabalhei no painel que os lojistas usam para gerenciar pagamentos.", "Diseñé Smart Checkout y trabajé en el panel que usan los comercios para gestionar pagos."],
    context: ["At the final step of a purchase, the shopper needs to review the total, choose a payment method and confirm the order. The merchant sees the result in their conversion rate.", "Na última etapa da compra, o cliente precisa conferir o valor, escolher como pagar e confirmar o pedido. Para o lojista, o resultado aparece na taxa de conversão.", "En el último paso de la compra, el cliente necesita revisar el total, elegir cómo pagar y confirmar el pedido. El comercio ve el resultado en su tasa de conversión."],
    problem: ["How could the checkout make the next action clear while keeping the purchase details easy to check?", "Como deixar clara a próxima ação sem dificultar a conferência dos dados da compra?", "¿Cómo dejar claro el siguiente paso sin dificultar la revisión de los datos de compra?"],
    solution: ["I redesigned the payment step around completing the purchase. On the merchant side, I also simplified the five most common dashboard tasks, cutting the time they took by more than half.", "Redesenhei a etapa de pagamento com foco na conclusão da compra. Do lado do lojista, também simplifiquei as cinco tarefas mais comuns do painel, reduzindo o tempo de execução em mais da metade.", "Rediseñé el paso de pago para facilitar la compra. También simplifiqué las cinco tareas más habituales del panel del comercio y reduje su duración en más de la mitad."],
    stat: ["+12% checkout conversion", "+12% na conversão do checkout", "+12% en la conversión del pago"]
  },
  {
    slug: "stationzero",
    brand: "StationZero",
    cover: "stationzero.svg",
    years: "2025",
    role: "Founding Designer",
    title: ["A dashboard for our first ten users", "Um painel para os dez primeiros usuários", "Un panel para los diez primeros usuarios"],
    results: [
      ["10", "early users in feedback cycles", "primeiros usuários nos ciclos de feedback", "primeros usuarios en ciclos de feedback"]
    ],
    roleText: ["As founding designer I worked with engineering and machine learning on research and prototypes. I also created the brand identity and design system.", "Como designer fundador, trabalhei com engenharia e machine learning em pesquisa e protótipos. Também criei a identidade visual e o sistema de design.", "Como diseñador fundador trabajé con ingeniería y aprendizaje automático en investigación y prototipos. También creé la identidad visual y el sistema de diseño."],
    context: ["StationZero was building AI tools for retail. We had a rare opportunity to work directly with the first people using the product.", "A StationZero desenvolvia ferramentas de IA para o varejo. Tivemos a oportunidade de trabalhar diretamente com as primeiras pessoas a usar o produto.", "StationZero desarrollaba herramientas de IA para el comercio. Pudimos trabajar directamente con las primeras personas que usaban el producto."],
    problem: ["What could we learn from ten people before committing to a dashboard layout across screen sizes?", "O que poderíamos aprender com dez pessoas antes de definir a organização do painel em telas de diferentes tamanhos?", "¿Qué podíamos aprender de diez personas antes de definir la organización del panel en pantallas de distintos tamaños?"],
    solution: ["I designed a responsive web dashboard and ran cycles of experiments with our first ten users. Their feedback informed the next prototype. I also shipped an AI chat and a web tool for building agents.", "Desenhei um painel web responsivo e conduzi ciclos de experimentação com os dez primeiros usuários. O feedback de cada rodada orientou o próximo protótipo. Também lancei um chat de IA e um construtor web de agentes.", "Diseñé un panel web adaptable y realicé ciclos de experimentación con los diez primeros usuarios. Sus comentarios orientaron el siguiente prototipo. También lancé un chat de IA y un creador web de agentes."],
    side: true,
    stat: ["10 early users in feedback sessions", "10 usuários nas primeiras rodadas de feedback", "10 usuarios en las primeras rondas de comentarios"]
  }
];
