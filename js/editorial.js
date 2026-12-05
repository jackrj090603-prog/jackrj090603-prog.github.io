// Portfólio Editorial 2026 — Jack Gregori Rodriguez
// Traduções completas (PT · EN · ES), modal de cases e navegação ativa.

const TRANSLATIONS = {
  pt: {
    'nav.profile': '//Perfil',
    'nav.content': '//Conteúdo',
    'nav.projects': '//Projetos',
    'nav.media': '//Mídia',
    'nav.mentorships': '//Mentorias',
    'nav.contact': '//Contato',
    'nav.cv': 'CV ↗',

    'hero.origin': 'LIMA, PERU → FORTALEZA, BRASIL',
    'hero.meta': 'COMERCIAL · NEGÓCIOS · DADOS // 2026',
    'hero.status': 'Foco em Área Comercial · Gestão de Clientes, CRM & Dados',
    'hero.sub': '// Ciências Econômicas · UFC · SEBRAE CE',
    'hero.cvBtn': 'Ver Currículo ↗',

    'bio.kicker': '//SOBRE MIM',
    'bio.text': 'Olá! Sou <strong>Jack Gregori Rodriguez</strong>, natural de Lima (Peru) e residente em Fortaleza (Brasil). Comecei praticamente do zero no país, estudei no Cursinho Popular da FEA-USP, alcancei <strong>940 na Redação do ENEM</strong> e hoje curso Ciências Econômicas na <strong>UFC</strong>. Meu foco é construir carreira na <strong>Área Comercial e de Negócios</strong> — unindo comunicação consultiva, CRM e gestão de clientes no <strong>SEBRAE CE</strong> à execução prática em Dados, Automação e visão econômica.',
    'bio.origin': 'PERUANO DE ORIGEM · BRASILEIRO DE CORAÇÃO',

    'cv.exp': '//EXPERIÊNCIA',
    'cv.edu': '//FORMAÇÃO',
    'cv.focus': '//ENFOQUE',
    'cv.tools': '//FERRAMENTAS',
    'cv.lang': '//IDIOMAS',

    'job1.role': 'Estagiário de Gestão de Clientes',
    'job1.date': 'Jun/2026 – Atual',
    'job1.desc': 'Indicadores de NPS e CSAT, dashboards gerenciais no Power BI, CRM (SalesFOCO, Índecx, Adobe Commerce), automação com Power Automate e n8n, apoio comercial e eventos como o Siará Tech Summit.',
    'job2.role': 'Redator de Mercado Financeiro',
    'job2.date': 'Jun/2026 – Atual',
    'job2.desc': 'Análises sobre empresas, indicadores econômicos, cenários macroeconômicos, política monetária e tendências de mercado.',
    'job3.role': 'Analista Tech & Org. CF Summit',
    'job3.desc': 'Projetos de dados e tecnologia para mercado de capitais e co-organização do CF Summit 2026 (planejamento, comunicação e relacionamento com parceiros).',
    'job4.role': 'Estagiário de Auditoria Financeira',
    'job4.date': 'Ago – Out/2025',
    'job4.desc': 'Avaliação de controles internos, rotinas de contas a pagar, análise de processos financeiros e identificação de riscos operacionais.',
    'job5.role': 'Voluntário Global & Secretaria',
    'job5.desc': 'Atendimento consultivo, negociação e habilidades comerciais em ambiente multicultural na AIESEC (Ago–Out/2025) e apoio administrativo/projetos no CAECO (Ago/2025–Mai/2026).',

    'edu1.degree': 'Bacharelado em Ciências Econômicas',
    'edu1.date': '2025 – Atual',
    'edu1.desc': 'Ingresso via ENEM com 940 na redação (Cursinho Popular FEA-USP). Participação na Sociedade de Debates da UFC (oratória e negociação) e Desafio Quant AI Itaú Asset 2026.',
    'edu2.degree': 'Técnico em Administração',
    'edu2.status': '1 ano cursado',
    'edu2.desc': '1 ano cursado (incompleto) com base em gestão empresarial, finanças e organização administrativa durante o período em São Paulo, antes da mudança para Fortaleza para cursar Economia na UFC.',

    'focus.1': 'Comercial & Negociação <span>01</span>',
    'focus.2': 'Gestão de Clientes · NPS/CSAT <span>02</span>',
    'focus.3': 'CRM & Transformação Digital <span>03</span>',
    'focus.4': 'Business Intelligence (Power BI) <span>04</span>',
    'focus.5': 'Automação & IA Aplicada <span>05</span>',
    'focus.6': 'Economia & Mercado Financeiro <span>06</span>',

    'tool.excel': 'Excel Avançado',
    'tool.ai': 'IA Generativa',
    'spec.ai': 'IA · Gemini',

    'lang.es': 'Espanhol <span>Nativo</span>',
    'lang.pt': 'Português <span>Avançado</span>',
    'lang.en': 'Inglês <span>Intermediário</span>',
    'lang.zh': 'Mandarim <span>Básico</span>',

    'idx.title': 'CONTEÚDO',
    'pil1.title': 'Comercial & CRM<em>*</em>',
    'pil1.desc': 'Atendimento consultivo, negociação, jornada do cliente (NPS/CSAT) e operação de CRM (SalesFOCO, Índecx, Adobe Commerce).',
    'pil2.title': 'Dados & Automação<em>*</em>',
    'pil2.desc': 'Dashboards executivos em Power BI, Excel Avançado, Python e fluxos automatizados com Power Automate, n8n e IA aplicada.',
    'pil3.title': 'Mercado & Research<em>*</em>',
    'pil3.desc': 'Web app de Fatos Relevantes da CVM, estudo quantitativo de eleições na B3 (1994–2026), econometria e visão macroeconômica.',
    'pil4.title': 'Mídia & Conteúdo<em>*</em>',
    'pil4.desc': 'Comunicação clara em economia, investimentos e trajetória no Brasil via Spotify (Ceteris Paribus), YouTube e Instagram.',
    'idx.taxLabel': '//ÁREAS DE ATUAÇÃO',
    'tax.1': 'Comercial',
    'tax.2': 'Gestão de Clientes',
    'tax.3': 'CRM & BI',
    'tax.4': 'Automação & IA',
    'tax.5': 'Research',
    'tax.6': 'Comunicação',

    'sec1.kicker': '//PROJETOS EM PRODUÇÃO · MERCADO & DADOS',
    'sec1.title': 'Projetos Selecionados',
    'p_cvm.corner1': 'WEB APP · CF TECH',
    'p_cvm.corner2': 'APP AO VIVO ↗',
    'p_cvm.kicker': '01 · CF TECH · MERCADO DE CAPITAIS',
    'p_cvm.title': 'Fatos Relevantes CVM',
    'p_cvm.desc': 'Aplicação web desenvolvida na CF TECH (Ceará Finance) para consulta e síntese executiva de Fatos Relevantes da CVM com IA (Gemini) — cobrindo 36.460 documentos oficiais, 4.486 eventos relevantes e 684 empresas listadas na B3.',
    'p_b3.corner1': 'ESTUDO QUANTITATIVO',
    'p_b3.corner2': '13 SLIDES · B3 ↗',
    'p_b3.kicker': '02 · ESTUDO DE EVENTO · B3 (1994–2026)',
    'p_b3.title': 'Efeito Eleitoral na B3',
    'p_b3.desc': 'Estudo quantitativo em 13 slides analisando todos os 9 pleitos presidenciais do Plano Real (1994–2026): trajetórias do Ibovespa pós-1º e 2º turno, benchmark contra 24 outubros neutros, efeito Volatility Crush e teste estatístico de Welch.',
    'projects.openApp': 'Abrir App ↗',
    'projects.readStudy': 'Ler Estudo (13 Slides) ↗',
    'projects.caseBtn': 'Ver Detalhes',

    'sec2.kicker': '//COMUNICAÇÃO · CANAIS AUTORAIS',
    'sec2.title': 'Conteúdo & Mídia',
    'p_sp.kicker': '03 · SPOTIFY · PODCAST',
    'p_sp.cat': 'Tudo mais constante, só que não.',
    'p_sp.desc': 'Podcast autoral no Spotify dedicado a economia, investimentos, mercado financeiro e grandes nomes como Warren Buffett, conectando teoria econômica ao mundo real.',
    'p_sp.cta': 'Ouvir no Spotify',
    'p_yt.title': 'Canal Jack Rodriguez',
    'p_yt.cat': 'Cenário Econômico · SELIC & IPCA · Estrangeiro no Brasil',
    'p_yt.desc': 'Canal onde compartilho minha trajetória real como estrangeiro construindo vida acadêmica no Brasil (ENEM e UFC) junto com análises sobre SELIC, IPCA e cenário econômico.',
    'p_yt.cta': 'Ver no YouTube',
    'yt.coverSub': 'Cenário Econômico · Trajetória no Brasil',
    'p_ig.cat': 'Investimentos · Livros · ENEM & Pesquisas',
    'p_ig.desc': 'Perfil voltado à divulgação de investimentos, mercado financeiro, leituras recomendadas, pesquisas e bastidores da graduação em Ciências Econômicas na UFC.',
    'p_ig.cta': 'Abrir Instagram',
    'ig.chip1': 'Investimentos',
    'ig.chip2': 'Livros',
    'ig.chip3': 'Pesquisas',

    'cat.kicker': '//MENTORIAS, AULAS & MATERIAIS',
    'cat.sub': 'Também ofereço orientações individuais, aulas de idiomas e planilha financeira gratuita pelo WhatsApp.',
    'cat.free': 'Gratuita',
    'cat.i1': 'Planilha Financeira Pessoal',
    'cat.i2': 'Introdução à Bolsa & Investimentos',
    'cat.i3': 'Planejamento p/ Vestibulares & ENEM',
    'cat.i4': 'Guia Universitário no Brasil',
    'cat.i5': 'Orientação: Morar no Brasil',
    'cat.i6': 'Português p/ Estrangeiros',
    'cat.i7': 'Espanhol com Nativo',

    'closing.right': 'COMERCIAL, NEGÓCIOS & DADOS',
    'closing.thanks': 'Obrigado.',
    'contact.motto': '“Meu objetivo não é simplesmente chegar longe — é construir uma trajetória da qual eu possa me orgulhar, sem esquecer de onde comecei.”',
    'closing.contact': '//CONTATO',
    'contact.city': 'Fortaleza – CE, Brasil',
    'contact.cv': 'Currículo Executivo (PDF / Web) ↗',

    'case.context': '//Contexto & Desafio',
    'case.action': '//Atuação & Metodologia',
    'case.deliverables': '//Entregáveis & Competências',
  },

  en: {
    'nav.profile': '//Profile',
    'nav.content': '//Index',
    'nav.projects': '//Projects',
    'nav.media': '//Media',
    'nav.mentorships': '//Mentorships',
    'nav.contact': '//Contact',
    'nav.cv': 'CV ↗',

    'hero.origin': 'LIMA, PERU → FORTALEZA, BRAZIL',
    'hero.meta': 'COMMERCIAL · BUSINESS · DATA // 2026',
    'hero.status': 'Focused on Commercial · Client Management, CRM & Data',
    'hero.sub': '// B.A. in Economics · UFC · SEBRAE CE',
    'hero.cvBtn': 'View Resume ↗',

    'bio.kicker': '//ABOUT ME',
    'bio.text': 'Hello! I am <strong>Jack Gregori Rodriguez</strong>, originally from Lima (Peru) and based in Fortaleza (Brazil). I started practically from scratch in Brazil, studied at FEA-USP’s community prep course, scored <strong>940/1000 on the ENEM Essay</strong>, and now pursue Economics at <strong>UFC</strong>. My career focus is <strong>Commercial & Business Development</strong> — combining consultative communication, CRM, and client management at <strong>SEBRAE CE</strong> with hands-on Data, Automation, and economic fluency.',
    'bio.origin': 'PERUVIAN BY ROOTS · BRAZILIAN AT HEART',

    'cv.exp': '//EXPERIENCE',
    'cv.edu': '//EDUCATION',
    'cv.focus': '//FOCUS',
    'cv.tools': '//TOOLS',
    'cv.lang': '//LANGUAGES',

    'job1.role': 'Client Management Intern',
    'job1.date': 'Jun/2026 – Present',
    'job1.desc': 'NPS & CSAT experience metrics, executive Power BI dashboards, CRM operations (SalesFOCO, Índecx, Adobe Commerce), Power Automate & n8n workflows, commercial support and Siará Tech Summit.',
    'job2.role': 'Financial Markets Writer',
    'job2.date': 'Jun/2026 – Present',
    'job2.desc': 'Research and articles on listed companies, economic indicators, macroeconomic scenarios, monetary policy and market trends.',
    'job3.role': 'Tech Analyst & CF Summit Org.',
    'job3.desc': 'Data & technology initiatives for capital markets and co-organization of CF Summit 2026 (planning, communication and partner relations).',
    'job4.role': 'Financial Audit Intern',
    'job4.date': 'Aug – Oct/2025',
    'job4.desc': 'Internal controls review, accounts payable routines, financial process analysis and operational risk identification.',
    'job5.role': 'Global Volunteer & Secretariat',
    'job5.desc': 'Consultative service, negotiation and commercial skills in a multicultural team at AIESEC (Aug–Oct/2025), plus project support at CAECO UFC (Aug/2025–May/2026).',

    'edu1.degree': "Bachelor's in Economics",
    'edu1.date': '2025 – Present',
    'edu1.desc': 'Admitted via ENEM with a 940/1000 essay score (FEA-USP Prep). Active in the UFC Debate Society (public speaking & negotiation) and Itaú Asset Quant AI Challenge 2026.',
    'edu2.degree': 'Technical Course in Administration',
    'edu2.status': '1 year (Incomplete)',
    'edu2.desc': 'Completed 1 year of coursework in business management, finance and administrative processes while living in São Paulo before relocating to Fortaleza to pursue Economics at UFC.',

    'focus.1': 'Commercial & Negotiation <span>01</span>',
    'focus.2': 'Client Management · NPS/CSAT <span>02</span>',
    'focus.3': 'CRM & Digital Transformation <span>03</span>',
    'focus.4': 'Business Intelligence (Power BI) <span>04</span>',
    'focus.5': 'Automation & Applied AI <span>05</span>',
    'focus.6': 'Economics & Financial Markets <span>06</span>',

    'tool.excel': 'Advanced Excel',
    'tool.ai': 'Generative AI',
    'spec.ai': 'AI · Gemini',

    'lang.es': 'Spanish <span>Native</span>',
    'lang.pt': 'Portuguese <span>Advanced</span>',
    'lang.en': 'English <span>Intermediate</span>',
    'lang.zh': 'Mandarin <span>Basic</span>',

    'idx.title': 'CONTENTS',
    'pil1.title': 'Commercial & CRM<em>*</em>',
    'pil1.desc': 'Consultative client service, negotiation, customer journey KPIs (NPS/CSAT) and corporate CRM operations (SalesFOCO, Índecx, Adobe Commerce).',
    'pil2.title': 'Data & Automation<em>*</em>',
    'pil2.desc': 'Executive Power BI dashboards, Advanced Excel, Python and automated workflows with Power Automate, n8n and applied AI.',
    'pil3.title': 'Markets & Research<em>*</em>',
    'pil3.desc': 'CVM Material Facts web app, B3 Presidential Elections quantitative study (1994–2026), econometrics and macroeconomic analysis.',
    'pil4.title': 'Media & Content<em>*</em>',
    'pil4.desc': 'Clear communication on economics, investing and international life in Brazil across Spotify (Ceteris Paribus), YouTube and Instagram.',
    'idx.taxLabel': '//CORE PILLARS',
    'tax.1': 'Commercial',
    'tax.2': 'Client Management',
    'tax.3': 'CRM & BI',
    'tax.4': 'Automation & AI',
    'tax.5': 'Research',
    'tax.6': 'Communication',

    'sec1.kicker': '//LIVE PROJECTS · MARKETS & DATA',
    'sec1.title': 'Selected Projects',
    'p_cvm.corner1': 'WEB APP · CF TECH',
    'p_cvm.corner2': 'LIVE APP ↗',
    'p_cvm.kicker': '01 · CF TECH · CAPITAL MARKETS',
    'p_cvm.title': 'CVM Material Facts',
    'p_cvm.desc': 'Web application built at CF TECH (Ceará Finance) to search and synthesize official CVM corporate disclosures with AI (Gemini) — covering 36,460 official filings, 4,486 material facts and 684 B3-listed companies.',
    'p_b3.corner1': 'QUANTITATIVE STUDY',
    'p_b3.corner2': '13 SLIDES · B3 ↗',
    'p_b3.kicker': '02 · EVENT STUDY · B3 (1994–2026)',
    'p_b3.title': 'Electoral Effect on B3',
    'p_b3.desc': '13-slide quantitative study across all 9 Brazilian presidential elections since 1994: post-1st and 2nd round Ibovespa trajectories, benchmark against 24 neutral Octobers, Volatility Crush and Welch’s t-test.',
    'projects.openApp': 'Open App ↗',
    'projects.readStudy': 'Read Study (13 Slides) ↗',
    'projects.caseBtn': 'View Details',

    'sec2.kicker': '//COMMUNICATION · OFFICIAL CHANNELS',
    'sec2.title': 'Content & Media',
    'p_sp.kicker': '03 · SPOTIFY · PODCAST',
    'p_sp.cat': 'All else equal — except it never is.',
    'p_sp.desc': 'Original Spotify podcast exploring economics, investing, capital markets and iconic thinkers like Warren Buffett, connecting theory to real-world events.',
    'p_sp.cta': 'Listen on Spotify',
    'p_yt.title': 'Jack Rodriguez Channel',
    'p_yt.cat': 'Macro Outlook · SELIC & IPCA · Foreigner in Brazil',
    'p_yt.desc': 'YouTube channel sharing my real journey as a Peruvian student building an academic career in Brazil (ENEM & UFC) alongside analyses on SELIC, inflation and macro trends.',
    'p_yt.cta': 'Watch on YouTube',
    'yt.coverSub': 'Macro Outlook · Life in Brazil',
    'p_ig.cat': 'Investing · Books · ENEM & Research',
    'p_ig.desc': 'Instagram profile sharing investing insights, financial markets, book recommendations, research highlights and Economics life at UFC.',
    'p_ig.cta': 'Open Instagram',
    'ig.chip1': 'Investing',
    'ig.chip2': 'Books',
    'ig.chip3': 'Research',

    'cat.kicker': '//MENTORSHIPS, CLASSES & RESOURCES',
    'cat.sub': 'I also offer 1:1 guidance, language classes and a free personal finance spreadsheet via WhatsApp.',
    'cat.free': 'Free',
    'cat.i1': 'Personal Finance Spreadsheet',
    'cat.i2': 'Intro to Stock Market & Investing',
    'cat.i3': 'ENEM & University Study Plan',
    'cat.i4': 'University Life Guide in Brazil',
    'cat.i5': 'Relocation Guidance: Living in Brazil',
    'cat.i6': 'Portuguese for Foreigners',
    'cat.i7': 'Spanish with a Native Speaker',

    'closing.right': 'COMMERCIAL, BUSINESS & DATA',
    'closing.thanks': 'Thank you.',
    'contact.motto': '“My goal isn’t simply to go far — it’s to build a journey I can be proud of, without ever forgetting where I started.”',
    'closing.contact': '//CONTACT',
    'contact.city': 'Fortaleza – CE, Brazil',
    'contact.cv': 'Executive Resume (PDF / Web) ↗',

    'case.context': '//Context & Challenge',
    'case.action': '//Role & Methodology',
    'case.deliverables': '//Deliverables & Skills',
  },

  es: {
    'nav.profile': '//Perfil',
    'nav.content': '//Contenido',
    'nav.projects': '//Proyectos',
    'nav.media': '//Medios',
    'nav.mentorships': '//Mentorías',
    'nav.contact': '//Contacto',
    'nav.cv': 'CV ↗',

    'hero.origin': 'LIMA, PERÚ → FORTALEZA, BRASIL',
    'hero.meta': 'COMERCIAL · NEGOCIOS · DATOS // 2026',
    'hero.status': 'Enfoque en Área Comercial · Gestión de Clientes, CRM y Datos',
    'hero.sub': '// Ciencias Económicas · UFC · SEBRAE CE',
    'hero.cvBtn': 'Ver Currículum ↗',

    'bio.kicker': '//SOBRE MÍ',
    'bio.text': '¡Hola! Soy <strong>Jack Gregori Rodriguez</strong>, natural de Lima (Perú) y residente en Fortaleza (Brasil). Empecé prácticamente desde cero en el país, estudié en el Cursinho Popular de la FEA-USP, logré <strong>940 en Redacción del ENEM</strong> y hoy curso Ciencias Económicas en la <strong>UFC</strong>. Mi objetivo es crecer en el <strong>Área Comercial y de Negocios</strong> — uniendo comunicación consultiva, CRM y gestión de clientes en <strong>SEBRAE CE</strong> con ejecución práctica en Datos, Automatización y visión económica.',
    'bio.origin': 'PERUANO DE ORIGEN · BRASILEÑO DE CORAZÓN',

    'cv.exp': '//EXPERIENCIA',
    'cv.edu': '//FORMACIÓN',
    'cv.focus': '//ENFOQUE',
    'cv.tools': '//HERRAMIENTAS',
    'cv.lang': '//IDIOMAS',

    'job1.role': 'Practicante de Gestión de Clientes',
    'job1.date': 'Jun/2026 – Actual',
    'job1.desc': 'Indicadores de NPS y CSAT, dashboards gerenciales en Power BI, CRM (SalesFOCO, Índecx, Adobe Commerce), automatización con Power Automate y n8n, apoyo comercial y eventos como el Siará Tech Summit.',
    'job2.role': 'Redactor de Mercado Financiero',
    'job2.date': 'Jun/2026 – Actual',
    'job2.desc': 'Análisis sobre empresas, indicadores económicos, escenarios macroeconómicos, política monetaria y tendencias de mercado.',
    'job3.role': 'Analista Tech y Org. CF Summit',
    'job3.desc': 'Proyectos de datos y tecnología para el mercado de capitales y co-organización del CF Summit 2026 (planificación, comunicación y relación con aliados).',
    'job4.role': 'Practicante de Auditoría Financiera',
    'job4.date': 'Ago – Oct/2025',
    'job4.desc': 'Evaluación de controles internos, cuentas por pagar, análisis de procesos financieros e identificación de riesgos operativos.',
    'job5.role': 'Voluntario Global y Secretaría',
    'job5.desc': 'Atención consultiva, negociación y habilidades comerciales en entorno multicultural en AIESEC (Ago–Oct/2025) y apoyo a proyectos en CAECO UFC (Ago/2025–May/2026).',

    'edu1.degree': 'Licenciatura en Ciencias Económicas',
    'edu1.date': '2025 – Actual',
    'edu1.desc': 'Ingreso vía ENEM con 940 en redacción (Cursinho Popular FEA-USP). Participación en la Sociedad de Debates de la UFC (oratoria y negociación) y Desafío Quant AI Itaú Asset 2026.',
    'edu2.degree': 'Técnico en Administración',
    'edu2.status': '1 año cursado',
    'edu2.desc': '1 año cursado (incompleto) con base en gestión empresarial, finanzas y organización administrativa mientras vivía en São Paulo, antes de mudarme a Fortaleza para estudiar Economía en la UFC.',

    'focus.1': 'Comercial y Negociación <span>01</span>',
    'focus.2': 'Gestión de Clientes · NPS/CSAT <span>02</span>',
    'focus.3': 'CRM y Transformación Digital <span>03</span>',
    'focus.4': 'Business Intelligence (Power BI) <span>04</span>',
    'focus.5': 'Automatización e IA Aplicada <span>05</span>',
    'focus.6': 'Economía y Mercado Financiero <span>06</span>',

    'tool.excel': 'Excel Avanzado',
    'tool.ai': 'IA Generativa',
    'spec.ai': 'IA · Gemini',

    'lang.es': 'Español <span>Nativo</span>',
    'lang.pt': 'Portugués <span>Avanzado</span>',
    'lang.en': 'Inglés <span>Intermedio</span>',
    'lang.zh': 'Mandarín <span>Básico</span>',

    'idx.title': 'CONTENIDO',
    'pil1.title': 'Comercial y CRM<em>*</em>',
    'pil1.desc': 'Atención consultiva, negociación, experiencia del cliente (NPS/CSAT) y operación de CRM (SalesFOCO, Índecx, Adobe Commerce).',
    'pil2.title': 'Datos y Automatización<em>*</em>',
    'pil2.desc': 'Dashboards ejecutivos en Power BI, Excel Avanzado, Python y flujos automatizados con Power Automate, n8n e IA aplicada.',
    'pil3.title': 'Mercado y Research<em>*</em>',
    'pil3.desc': 'Web app de Hechos Relevantes de la CVM, estudio cuantitativo de elecciones en la B3 (1994–2026), econometría y macroeconomía.',
    'pil4.title': 'Medios y Contenido<em>*</em>',
    'pil4.desc': 'Divulgación clara sobre economía, inversiones y vida en Brasil en Spotify (Ceteris Paribus), YouTube e Instagram.',
    'idx.taxLabel': '//ÁREAS DE ENFOQUE',
    'tax.1': 'Comercial',
    'tax.2': 'Gestión de Clientes',
    'tax.3': 'CRM y BI',
    'tax.4': 'Automatización e IA',
    'tax.5': 'Research',
    'tax.6': 'Comunicación',

    'sec1.kicker': '//PROYECTOS EN PRODUCCIÓN · MERCADO Y DATOS',
    'sec1.title': 'Proyectos Seleccionados',
    'p_cvm.corner1': 'WEB APP · CF TECH',
    'p_cvm.corner2': 'APP EN VIVO ↗',
    'p_cvm.kicker': '01 · CF TECH · MERCADO DE CAPITALES',
    'p_cvm.title': 'Hechos Relevantes CVM',
    'p_cvm.desc': 'Aplicación web desarrollada en CF TECH (Ceará Finance) para consultar y sintetizar Hechos Relevantes de la CVM con IA (Gemini) — cubriendo 36.460 documentos oficiales, 4.486 eventos relevantes y 684 empresas de la B3.',
    'p_b3.corner1': 'ESTUDIO CUANTITATIVO',
    'p_b3.corner2': '13 SLIDES · B3 ↗',
    'p_b3.kicker': '02 · ESTUDIO DE EVENTO · B3 (1994–2026)',
    'p_b3.title': 'Efecto Electoral en la B3',
    'p_b3.desc': 'Estudio cuantitativo en 13 slides sobre las 9 elecciones presidenciales del Plan Real (1994–2026): trayectorias del Ibovespa tras 1ª y 2ª vuelta, benchmark contra 24 octubres neutros, Volatility Crush y prueba de Welch.',
    'projects.openApp': 'Abrir App ↗',
    'projects.readStudy': 'Leer Estudio (13 Slides) ↗',
    'projects.caseBtn': 'Ver Detalles',

    'sec2.kicker': '//COMUNICACIÓN · CANALES OFICIALES',
    'sec2.title': 'Contenido y Medios',
    'p_sp.kicker': '03 · SPOTIFY · PODCAST',
    'p_sp.cat': 'Todo lo demás constante, salvo que no.',
    'p_sp.desc': 'Podcast autoral en Spotify dedicado a economía, inversiones, mercado financiero y figuras como Warren Buffett, conectando la teoría económica con el mundo real.',
    'p_sp.cta': 'Escuchar en Spotify',
    'p_yt.title': 'Canal Jack Rodriguez',
    'p_yt.cat': 'Escenario Económico · SELIC e IPCA · Extranjero en Brasil',
    'p_yt.desc': 'Canal donde comparto mi experiencia real como extranjero construyendo mi vida académica en Brasil (ENEM y UFC) junto con análisis sobre SELIC, IPCA y coyuntura económica.',
    'p_yt.cta': 'Ver en YouTube',
    'yt.coverSub': 'Escenario Económico · Vida en Brasil',
    'p_ig.cat': 'Inversiones · Libros · ENEM e Investigaciones',
    'p_ig.desc': 'Perfil enfocado en inversiones, mercado financiero, libros recomendados, investigaciones y el día a día de la carrera de Ciencias Económicas en la UFC.',
    'p_ig.cta': 'Abrir Instagram',
    'ig.chip1': 'Inversiones',
    'ig.chip2': 'Libros',
    'ig.chip3': 'Estudios',

    'cat.kicker': '//MENTORÍAS, CLASES Y MATERIALES',
    'cat.sub': 'También ofrezco asesorías individuales, clases de idiomas y una plantilla financiera gratuita por WhatsApp.',
    'cat.free': 'Gratis',
    'cat.i1': 'Plantilla Financiera Personal',
    'cat.i2': 'Introducción a la Bolsa e Inversiones',
    'cat.i3': 'Plan de Estudios ENEM / Universidades',
    'cat.i4': 'Guía Universitaria en Brasil',
    'cat.i5': 'Orientación: Vivir en Brasil',
    'cat.i6': 'Portugués para Extranjeros',
    'cat.i7': 'Español con Hablante Nativo',

    'closing.right': 'COMERCIAL, NEGOCIOS Y DATOS',
    'closing.thanks': 'Gracias.',
    'contact.motto': '“Mi objetivo no es simplemente llegar lejos — es construir una trayectoria de la cual pueda sentirme orgulloso, sin olvidar dónde empecé.”',
    'closing.contact': '//CONTACTO',
    'contact.city': 'Fortaleza – CE, Brasil',
    'contact.cv': 'Currículum Ejecutivo (PDF / Web) ↗',

    'case.context': '//Contexto y Desafío',
    'case.action': '//Rol y Metodología',
    'case.deliverables': '//Entregables y Competencias',
  },
};

const CASES = {
  cvm: {
    pt: {
      kicker: 'CF TECH · Ceará Finance · Web App',
      title: 'Fatos Relevantes CVM',
      context: 'Analistas, investidores e estudantes precisam acompanhar comunicados e Fatos Relevantes oficiais da CVM sem perder tempo garimpando portais dispersos. O app reúne 36.460 documentos oficiais, 4.486 fatos relevantes e 684 empresas listadas na B3.',
      actions: [
        'Construção e publicação do aplicativo web em produção (fatos-relevantes-cvm.onrender.com) voltado à consulta rápida por ticker ou código CVM.',
        'Integração de resumos executivos sintetizados por IA (Gemini 3.1) para leitura ágil de eventos corporativos relevantes.',
        'Atuação integrada à frente CF TECH da Ceará Finance (UFC), unindo tecnologia e mercado de capitais.',
      ],
      tags: ['Python', 'Web App', 'Gemini 3.1', 'Dados CVM', 'B3', 'CF TECH'],
    },
    en: {
      kicker: 'CF TECH · Ceará Finance · Live Web App',
      title: 'CVM Material Facts',
      context: 'Analysts, investors and students need fast access to official CVM corporate disclosures without manually scanning fragmented portals. The platform covers 36,460 official filings, 4,486 material facts and 684 B3-listed companies.',
      actions: [
        'Built and deployed a live web app (fatos-relevantes-cvm.onrender.com) enabling instant search by ticker or CVM code.',
        'Integrated executive AI summaries powered by Gemini 3.1 to distill key market-moving corporate announcements.',
        'Developed within Ceará Finance’s CF TECH division at UFC, bridging technology and capital markets.',
      ],
      tags: ['Python', 'Web App', 'Gemini 3.1', 'CVM Data', 'B3', 'CF TECH'],
    },
    es: {
      kicker: 'CF TECH · Ceará Finance · Web App en Vivo',
      title: 'Hechos Relevantes CVM',
      context: 'Analistas, inversores y estudiantes necesitan monitorear comunicados oficiales de la CVM sin perder tiempo en portales dispersos. La app cubre 36.460 documentos oficiales, 4.486 hechos relevantes y 684 empresas listadas en la B3.',
      actions: [
        'Desarrollo y publicación de la aplicación web en producción (fatos-relevantes-cvm.onrender.com) con búsqueda por ticker o código CVM.',
        'Integración de resúmenes ejecutivos generados con IA (Gemini 3.1) para una lectura ágil de eventos corporativos.',
        'Proyecto desarrollado junto al frente CF TECH de Ceará Finance (UFC).',
      ],
      tags: ['Python', 'Web App', 'Gemini 3.1', 'Datos CVM', 'B3', 'CF TECH'],
    },
  },
  eleicoes: {
    pt: {
      kicker: 'Estudo Quantitativo · 13 Slides · B3 (1994–2026)',
      title: 'Efeito Eleitoral na B3',
      context: 'As eleições presidenciais no Brasil costumam gerar forte volatilidade e narrativas intuitivas no mercado. O estudo investiga, com rigor econométrico, como o Ibovespa realmente se comportou nos 9 pleitos do Plano Real (1994–2026).',
      actions: [
        'Levantamento histórico do Ibovespa em janelas de evento (-30 a +30 pregões) após o 1º e o 2º turno de todas as eleições desde 1994.',
        'Comparação contra um benchmark de 24 outubros não-eleitorais com teste estatístico de Welch (p-valor = 0,047).',
        'Análise de assimetria de risco, efeito Volatility Crush pós-pleito e apresentação interativa completa em 13 slides.',
      ],
      tags: ['Estudo de Evento', 'Econometria', 'Python', 'RStudio', 'Ibovespa', 'Teste de Welch'],
    },
    en: {
      kicker: 'Quantitative Study · 13 Slides · B3 (1994–2026)',
      title: 'Electoral Effect on B3',
      context: 'Brazilian presidential elections trigger intense volatility and strong market narratives. This 13-slide study empirically tests how the Ibovespa actually behaved across all 9 elections since the 1994 Real Plan.',
      actions: [
        'Compiled historical Ibovespa event windows (-30 to +30 trading days) around 1st and 2nd rounds since 1994.',
        'Benchmarked election months against 24 neutral non-election Octobers using Welch’s t-test (p = 0.047).',
        'Quantified tail asymmetry and post-election Volatility Crush in a clean 13-slide interactive deck.',
      ],
      tags: ['Event Study', 'Econometrics', 'Python', 'RStudio', 'Ibovespa', 'Welch t-test'],
    },
    es: {
      kicker: 'Estudio Cuantitativo · 13 Slides · B3 (1994–2026)',
      title: 'Efecto Electoral en la B3',
      context: 'Las elecciones presidenciales en Brasil generan alta volatilidad y narrativas intuitivas. Este estudio de 13 slides evalúa empíricamente cómo reaccionó el Ibovespa en las 9 elecciones desde el Plan Real (1994–2026).',
      actions: [
        'Análisis histórico del Ibovespa en ventanas de evento (-30 a +30 sesiones) tras la 1ª y 2ª vuelta desde 1994.',
        'Benchmark frente a 24 octubres no electorales con prueba estadística de Welch (p = 0,047).',
        'Medición de asimetría de retornos y Volatility Crush post-elección en una presentación interactiva de 13 slides.',
      ],
      tags: ['Estudio de Evento', 'Econometría', 'Python', 'RStudio', 'Ibovespa', 'Prueba de Welch'],
    },
  },
};

/* ---------- Idioma (PT · EN · ES) ---------- */
let activeLang = 'pt';

function applyLang(lang) {
  if (!TRANSLATIONS[lang]) lang = 'pt';
  activeLang = lang;
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[lang];
  const dict = TRANSLATIONS[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val != null) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const val = dict[el.dataset.i18nHtml];
    if (val != null) el.innerHTML = val;
  });
  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  try { localStorage.setItem('lang', lang); } catch {}
}

document.querySelectorAll('.lang-switch button').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

let savedLang = 'pt';
try { savedLang = localStorage.getItem('lang') || 'pt'; } catch {}
applyLang(savedLang);

/* ---------- Revelação sutil no scroll (sem deixar blocos ocultos em saltos rápidos) ---------- */
const revealEls = [...document.querySelectorAll('.reveal')];

function revealVisibleAndAbove() {
  const cutoff = window.innerHeight * 0.98;
  for (const el of revealEls) {
    if (!el.classList.contains('in') && el.getBoundingClientRect().top <= cutoff) {
      el.classList.add('in');
    }
  }
}

const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.02 });

revealEls.forEach((el) => revealObserver.observe(el));
window.addEventListener('scroll', revealVisibleAndAbove, { passive: true });
revealVisibleAndAbove();

/* ---------- Destaque da seção ativa na topbar ---------- */
const navLinks = [...document.querySelectorAll('.topnav a')];
const navSections = navLinks.map((a) => document.querySelector(a.getAttribute('href')));

function updateActiveNav() {
  const offset = window.innerHeight * 0.35;
  let idx = -1;
  navSections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top <= offset) idx = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle('active', i === idx));
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* ---------- Modal de Detalhes dos Cases ---------- */
const modal = document.getElementById('caseModal');
const caseKicker = document.getElementById('caseKicker');
const caseTitle = document.getElementById('caseTitle');
const caseContext = document.getElementById('caseContext');
const caseActions = document.getElementById('caseActions');
const caseTags = document.getElementById('caseTags');

function openCase(id) {
  const entry = CASES[id]?.[activeLang] || CASES[id]?.pt;
  if (!entry || !modal) return;
  caseKicker.textContent = entry.kicker;
  caseTitle.textContent = entry.title;
  caseContext.textContent = entry.context;
  caseActions.innerHTML = entry.actions.map((item) => `<li>${item}</li>`).join('');
  caseTags.innerHTML = entry.tags.map((tag) => `<li>${tag}</li>`).join('');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCase() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-case]').forEach((btn) => {
  btn.addEventListener('click', () => openCase(btn.dataset.case));
});

document.querySelectorAll('[data-close-case]').forEach((el) => {
  el.addEventListener('click', closeCase);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCase();
    closeMobileMenu();
  }
});

/* ---------- Menu Mobile Retrátil ---------- */
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

function closeMobileMenu() {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileNav.hidden = true;
}

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const opening = mobileNav.hidden;
    mobileNav.hidden = !opening;
    menuToggle.setAttribute('aria-expanded', String(opening));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 780) closeMobileMenu();
  });
}
