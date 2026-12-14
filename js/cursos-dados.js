const niveisCursos = [
  { titulo: "Cursos profissionalizantes", desc: "Cursos curtos para dar os primeiros passos: aprenda lógica, uma linguagem de programação e como criar aplicações web." },
  { titulo: "Cursos técnicos", desc: "Formação técnica com certificado profissional, que prepara você para o mercado de trabalho em tecnologia." },
  { titulo: "Cursos de qualificação e especialização", desc: "Cursos para aprofundar o que você aprendeu e se especializar na área escolhida." },
  { titulo: "Ensino superior (tecnólogo)", desc: "Graduações de cerca de 3 anos, com foco prático e entrada mais rápida no mercado de trabalho." },
  { titulo: "Ensino superior (bacharelado)", desc: "Graduações mais amplas, em geral com 4 anos, para quem quer ir fundo nos fundamentos da computação." },
];

const cursosPorArea = {
  backend: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de desenvolvedor back-end: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Lógica de Programação", instituicao: "SENAI-SP", local: "Online", modalidade: "EAD (gratuito)", duracao: "14 horas", link: "https://www.sp.senai.br/cursos/cursos-livres/tecnologia-da-informacao-e-informatica?modalidade=3&gratuito=1" },
        { nome: "Python I – Fundamentos", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "36 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-python-i-fundamentos" },
        { nome: "Programador Web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "240 horas", link: "https://sp.senac.br/jsp/default.jsp?course=24214&newsID=DYNAMIC%2Coracle.br.dataservers.CourseDataServer%2CselectCourse&sub=2&template=395.dwt&testeira=1415&type=L&unit=NONE" },
        { nome: "Programação de Internet", instituicao: "SENAI-SP", local: "Unidades SENAI-SP", modalidade: "Presencial", duracao: "120 horas", link: "https://www.sp.senai.br/curso/programacao-de-internet/54609" },
        { nome: "Programação Java", instituicao: "SENAI-SP", local: "Unidades SENAI-SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senai.br/curso/programacao-java/54589" },
      ],
      [
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "Etec Dr. Emílio Hernandez Aguilar", local: "Franco da Rocha/SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas (EaD)", instituicao: "Etecs — Centro Paula Souza", local: "Online (provas presenciais em Etec polo)", modalidade: "EAD", duracao: "3 semestres", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Informática para Internet", instituicao: "Etec de Francisco Morato", local: "Francisco Morato/SP", modalidade: "Presencial (M-Tec, manhã e tarde)", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/unidades-cursos/escola.asp?c=319" },
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo e região (consulte as unidades)", modalidade: "Presencial e EAD", duracao: "1.200 horas", link: "https://www.sp.senai.br/curso/tecnico-em-desenvolvimento-de-sistemas/102655" },
      ],
      [
        { nome: "Python II – Desenvolvendo aplicações web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "60 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-python-ii-desenvolvendo-aplicacoes-web" },
        { nome: "Desenvolvedor Back-end", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-desenvolvedor-back-end" },
        { nome: "Desenvolvimento de API REST com Spring Boot", instituicao: "SENAI-SP", local: "Unidades SENAI-SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senai.br/curso/desenvolvimento-de-api-rest-com-spring-boot/102669" },
        { nome: "Banco de Dados para Web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "84 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-banco-de-dados-para-web" },
        { nome: "Desenvolvedor Web Back-end: NodeJs", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "40 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-desenvolvedor-web-back-end-nodejs" },
      ],
      [
        { nome: "Desenvolvimento de Software Multiplataforma", instituicao: "Fatec Franco da Rocha", local: "Franco da Rocha/SP", modalidade: "Presencial (matutino)", duracao: "3 anos (6 semestres)", link: "https://fatecfrancodarocha.cps.sp.gov.br/desenvolvimento-de-software-multiplataforma-dsm/" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Zona Leste", local: "São Paulo/SP", modalidade: "Presencial (tarde e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=165" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Carapicuíba", local: "Carapicuíba/SP", modalidade: "Presencial (manhã e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=143" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo/SP (Santo Amaro, Vila Leopoldina e Vila Mariana)", modalidade: "Presencial", duracao: "2.400 horas/aula", link: "https://www.sp.senai.br/curso/superior-de-tecnologia-em-analise-e-desenvolvimento-de-sistemas/110049" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
        { nome: "Engenharia de Software", instituicao: "Anhanguera", local: "Online (polo em São Paulo/SP)", modalidade: "EAD", duracao: "8 semestres (4 anos)", link: "https://www.anhanguera.com/curso/engenharia-de-software-bacharelado/" },
        { nome: "Engenharia de Software", instituicao: "FIAP", local: "São Paulo/SP", modalidade: "Consulte no site", duracao: "4 anos", link: "https://www.fiap.com.br/graduacao/bacharelado/engenharia-de-software/" },
      ],
    ],
  },
  ciber: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de cibersegurança: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Fundamentos de Segurança Cibernética", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "30 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-fundamentos-de-seguranca-cibernetica" },
        { nome: "Cibersegurança: mantenha suas informações seguras no mundo digital", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-ciberseguranca-mantenha-suas-informacoes-seguras-no-mundo-digital" },
        { nome: "Princípios de Cibersegurança (CyBR)", instituicao: "SENAI-SP (com Microsoft)", local: "Online", modalidade: "EAD (gratuito)", duracao: "8 horas", link: "https://news.microsoft.com/source/latam/press-releases/microsoft-e-senai-sp-ampliam-programa-de-capacitacao-em-seguranca-digital-com-curso-online-gratuito/?lang=pt-br" },
      ],
      [
        { nome: "Técnico em Segurança Cibernética", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-tecnicos/curso-tecnico-em-seguranca-cibernetica" },
      ],
      [
        { nome: "Assistente em Segurança da Informação", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "324 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-assistente-em-seguranca-da-informacao" },
        { nome: "Analista de Segurança e Defesa Digital", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-analista-de-seguranca-e-defesa-digital" },
        { nome: "Segurança da Informação: Defesa Cibernética e Pentest", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-seguranca-da-informacao-defesa-cibernetica-e-pentest" },
      ],
      [
        { nome: "Segurança da Informação", instituicao: "Fatec (Santana de Parnaíba, São Caetano do Sul e outras)", local: "Grande SP e interior (consulte a unidade)", modalidade: "Presencial", duracao: "3 anos", link: "https://vestibular.fatec.sp.gov.br/" },
        { nome: "Defesa Cibernética", instituicao: "Fatec Jundiaí", local: "Jundiaí/SP", modalidade: "Presencial", duracao: "3 anos", link: "https://vestibular.fatec.sp.gov.br/" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
      ],
    ],
  },
  frontend: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de desenvolvedor front-end: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Lógica de Programação", instituicao: "SENAI-SP", local: "Online", modalidade: "EAD (gratuito)", duracao: "14 horas", link: "https://www.sp.senai.br/cursos/cursos-livres/tecnologia-da-informacao-e-informatica?modalidade=3&gratuito=1" },
        { nome: "Programador Web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "240 horas", link: "https://sp.senac.br/jsp/default.jsp?course=24214&newsID=DYNAMIC%2Coracle.br.dataservers.CourseDataServer%2CselectCourse&sub=2&template=395.dwt&testeira=1415&type=L&unit=NONE" },
        { nome: "Programação de Internet", instituicao: "SENAI-SP", local: "Unidades SENAI-SP", modalidade: "Presencial", duracao: "120 horas", link: "https://www.sp.senai.br/curso/programacao-de-internet/54609" },
      ],
      [
        { nome: "Técnico em Informática para Internet", instituicao: "Etec de Francisco Morato", local: "Francisco Morato/SP", modalidade: "Presencial (M-Tec, manhã e tarde)", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/unidades-cursos/escola.asp?c=319" },
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "Etec Dr. Emílio Hernandez Aguilar", local: "Franco da Rocha/SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo e região (consulte as unidades)", modalidade: "Presencial e EAD", duracao: "1.200 horas", link: "https://www.sp.senai.br/curso/tecnico-em-desenvolvimento-de-sistemas/102655" },
      ],
      [
      ],
      [
        { nome: "Desenvolvimento de Software Multiplataforma", instituicao: "Fatec Franco da Rocha", local: "Franco da Rocha/SP", modalidade: "Presencial (matutino)", duracao: "3 anos (6 semestres)", link: "https://fatecfrancodarocha.cps.sp.gov.br/desenvolvimento-de-software-multiplataforma-dsm/" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Zona Leste", local: "São Paulo/SP", modalidade: "Presencial (tarde e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=165" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Carapicuíba", local: "Carapicuíba/SP", modalidade: "Presencial (manhã e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=143" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo/SP (Santo Amaro, Vila Leopoldina e Vila Mariana)", modalidade: "Presencial", duracao: "2.400 horas/aula", link: "https://www.sp.senai.br/curso/superior-de-tecnologia-em-analise-e-desenvolvimento-de-sistemas/110049" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
      ],
    ],
  },
  fullstack: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de desenvolvedor full stack: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Lógica de Programação", instituicao: "SENAI-SP", local: "Online", modalidade: "EAD (gratuito)", duracao: "14 horas", link: "https://www.sp.senai.br/cursos/cursos-livres/tecnologia-da-informacao-e-informatica?modalidade=3&gratuito=1" },
        { nome: "Programador Web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "240 horas", link: "https://sp.senac.br/jsp/default.jsp?course=24214&newsID=DYNAMIC%2Coracle.br.dataservers.CourseDataServer%2CselectCourse&sub=2&template=395.dwt&testeira=1415&type=L&unit=NONE" },
        { nome: "Programação de Internet", instituicao: "SENAI-SP", local: "Unidades SENAI-SP", modalidade: "Presencial", duracao: "120 horas", link: "https://www.sp.senai.br/curso/programacao-de-internet/54609" },
      ],
      [
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "Etec Dr. Emílio Hernandez Aguilar", local: "Franco da Rocha/SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas (EaD)", instituicao: "Etecs — Centro Paula Souza", local: "Online (provas presenciais em Etec polo)", modalidade: "EAD", duracao: "3 semestres", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo e região (consulte as unidades)", modalidade: "Presencial e EAD", duracao: "1.200 horas", link: "https://www.sp.senai.br/curso/tecnico-em-desenvolvimento-de-sistemas/102655" },
        { nome: "Técnico em Informática para Internet", instituicao: "Etec de Francisco Morato", local: "Francisco Morato/SP", modalidade: "Presencial (M-Tec, manhã e tarde)", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/unidades-cursos/escola.asp?c=319" },
      ],
      [
        { nome: "Python II – Desenvolvendo aplicações web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "60 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-python-ii-desenvolvendo-aplicacoes-web" },
        { nome: "Desenvolvedor Web Back-end: NodeJs", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "40 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-desenvolvedor-web-back-end-nodejs" },
        { nome: "Banco de Dados para Web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "84 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-banco-de-dados-para-web" },
      ],
      [
        { nome: "Desenvolvimento de Software Multiplataforma", instituicao: "Fatec Franco da Rocha", local: "Franco da Rocha/SP", modalidade: "Presencial (matutino)", duracao: "3 anos (6 semestres)", link: "https://fatecfrancodarocha.cps.sp.gov.br/desenvolvimento-de-software-multiplataforma-dsm/" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Zona Leste", local: "São Paulo/SP", modalidade: "Presencial (tarde e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=165" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Carapicuíba", local: "Carapicuíba/SP", modalidade: "Presencial (manhã e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=143" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo/SP (Santo Amaro, Vila Leopoldina e Vila Mariana)", modalidade: "Presencial", duracao: "2.400 horas/aula", link: "https://www.sp.senai.br/curso/superior-de-tecnologia-em-analise-e-desenvolvimento-de-sistemas/110049" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
        { nome: "Engenharia de Software", instituicao: "Anhanguera", local: "Online (polo em São Paulo/SP)", modalidade: "EAD", duracao: "8 semestres (4 anos)", link: "https://www.anhanguera.com/curso/engenharia-de-software-bacharelado/" },
        { nome: "Engenharia de Software", instituicao: "FIAP", local: "São Paulo/SP", modalidade: "Consulte no site", duracao: "4 anos", link: "https://www.fiap.com.br/graduacao/bacharelado/engenharia-de-software/" },
      ],
    ],
  },
  analise: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de análise e engenharia de software: dos primeiros cursos até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Lógica de Programação", instituicao: "SENAI-SP", local: "Online", modalidade: "EAD (gratuito)", duracao: "14 horas", link: "https://www.sp.senai.br/cursos/cursos-livres/tecnologia-da-informacao-e-informatica?modalidade=3&gratuito=1" },
      ],
      [
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "Etec Dr. Emílio Hernandez Aguilar", local: "Franco da Rocha/SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas (EaD)", instituicao: "Etecs — Centro Paula Souza", local: "Online (provas presenciais em Etec polo)", modalidade: "EAD", duracao: "3 semestres", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo e região (consulte as unidades)", modalidade: "Presencial e EAD", duracao: "1.200 horas", link: "https://www.sp.senai.br/curso/tecnico-em-desenvolvimento-de-sistemas/102655" },
      ],
      [
      ],
      [
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Zona Leste", local: "São Paulo/SP", modalidade: "Presencial (tarde e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=165" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Carapicuíba", local: "Carapicuíba/SP", modalidade: "Presencial (manhã e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=143" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo/SP (Santo Amaro, Vila Leopoldina e Vila Mariana)", modalidade: "Presencial", duracao: "2.400 horas/aula", link: "https://www.sp.senai.br/curso/superior-de-tecnologia-em-analise-e-desenvolvimento-de-sistemas/110049" },
        { nome: "Desenvolvimento de Software Multiplataforma", instituicao: "Fatec Franco da Rocha", local: "Franco da Rocha/SP", modalidade: "Presencial (matutino)", duracao: "3 anos (6 semestres)", link: "https://fatecfrancodarocha.cps.sp.gov.br/desenvolvimento-de-software-multiplataforma-dsm/" },
      ],
      [
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
        { nome: "Engenharia de Software", instituicao: "Anhanguera", local: "Online (polo em São Paulo/SP)", modalidade: "EAD", duracao: "8 semestres (4 anos)", link: "https://www.anhanguera.com/curso/engenharia-de-software-bacharelado/" },
        { nome: "Engenharia de Software", instituicao: "FIAP", local: "São Paulo/SP", modalidade: "Consulte no site", duracao: "4 anos", link: "https://www.fiap.com.br/graduacao/bacharelado/engenharia-de-software/" },
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
      ],
    ],
  },
  infra: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de infraestrutura e redes: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Assistente de Operação de Redes de Computadores", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "308 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-assistente-de-operacao-de-redes-de-computadores" },
        { nome: "Instalação e Implementação de Redes LAN", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-instalacao-e-implementacao-de-redes-lan" },
        { nome: "Manutenção e Disponibilidade de Redes LAN", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-manutencao-e-disponibilidade-de-redes-lan" },
      ],
      [
        { nome: "Técnico em Redes de Computadores", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "1.000 horas", link: "https://www.sp.senac.br/cursos-tecnicos/curso-tecnico-em-redes-de-computadores" },
      ],
      [
        { nome: "Segurança da Informação com Servidores Windows e Linux", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-seguranca-da-informacao-com-servidores-windows-e-linux" },
      ],
      [
        { nome: "Redes de Computadores", instituicao: "Senac São Paulo", local: "Unidades Senac SP (consulte)", modalidade: "Consulte no site", duracao: "2,5 anos (5 semestres)", link: "https://www.sp.senac.br/graduacao/curso/tecnologia/redes-de-computadores" },
        { nome: "Redes de Computadores", instituicao: "Fatec (Osasco, Suzano e Bauru)", local: "Grande SP e interior (consulte a unidade)", modalidade: "Presencial", duracao: "3 anos", link: "https://vestibular.fatec.sp.gov.br/" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
      ],
    ],
  },
  banco: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de banco de dados: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Banco de Dados para Web", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "84 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-banco-de-dados-para-web" },
        { nome: "Administração do MySQL", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "36 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-administracao-do-mysql" },
        { nome: "Lógica de Programação", instituicao: "SENAI-SP", local: "Online", modalidade: "EAD (gratuito)", duracao: "14 horas", link: "https://www.sp.senai.br/cursos/cursos-livres/tecnologia-da-informacao-e-informatica?modalidade=3&gratuito=1" },
      ],
      [
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "Etec Dr. Emílio Hernandez Aguilar", local: "Franco da Rocha/SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo e região (consulte as unidades)", modalidade: "Presencial e EAD", duracao: "1.200 horas", link: "https://www.sp.senai.br/curso/tecnico-em-desenvolvimento-de-sistemas/102655" },
      ],
      [
        { nome: "Administrador de Banco de Dados", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "200 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-administrador-de-banco-de-dados" },
        { nome: "Assistente em Gestão de Dados", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial + EAD", duracao: "360 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-assistente-em-gestao-de-dados-presencial-ead" },
      ],
      [
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Zona Leste", local: "São Paulo/SP", modalidade: "Presencial (tarde e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=165" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Carapicuíba", local: "Carapicuíba/SP", modalidade: "Presencial (manhã e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=143" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo/SP (Santo Amaro, Vila Leopoldina e Vila Mariana)", modalidade: "Presencial", duracao: "2.400 horas/aula", link: "https://www.sp.senai.br/curso/superior-de-tecnologia-em-analise-e-desenvolvimento-de-sistemas/110049" },
      ],
      [
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
      ],
    ],
  },
  ia: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de inteligência artificial: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Python I – Fundamentos", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "36 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-python-i-fundamentos" },
        { nome: "Lógica de Programação", instituicao: "SENAI-SP", local: "Online", modalidade: "EAD (gratuito)", duracao: "14 horas", link: "https://www.sp.senai.br/cursos/cursos-livres/tecnologia-da-informacao-e-informatica?modalidade=3&gratuito=1" },
      ],
      [
        { nome: "Técnico em Inteligência Artificial", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial + EAD", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-tecnicos/curso-tecnico-em-inteligencia-artificial-presencial-ead" },
        { nome: "Ensino Médio Técnico em Inteligência Artificial", instituicao: "Senac São Paulo", local: "Unidades Senac SP (consulte)", modalidade: "Presencial (integrado ao ensino médio)", duracao: "Consulte no site", link: "https://www.sp.senac.br/ensino-medio-tecnico/ensino-medio-tecnico-em-inteligencia-artificial" },
      ],
      [
        { nome: "Técnicas de Machine Learning", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-tecnicas-de-machine-learning" },
        { nome: "Assistente em Business Intelligence com IA", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-assistente-em-business-intelligence-com-ia" },
        { nome: "Assistente em Gestão de Dados", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial + EAD", duracao: "360 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-assistente-em-gestao-de-dados-presencial-ead" },
      ],
      [
        { nome: "Tecnologia em Inteligência Artificial", instituicao: "Senac São Paulo", local: "Unidades Senac SP (consulte)", modalidade: "Consulte no site", duracao: "2,5 anos (5 semestres)", link: "https://www.sp.senac.br/graduacao/tecnologia-em-inteligencia-artificial" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
        { nome: "Engenharia de Software", instituicao: "Senac São Paulo", local: "Unidades Senac SP (consulte)", modalidade: "Consulte no site", duracao: "Consulte no site", link: "https://www.sp.senac.br/graduacao/bacharelado-em-engenharia-de-software" },
      ],
    ],
  },
  ciencia: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de ciência de dados: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Python I – Fundamentos", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "36 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-python-i-fundamentos" },
        { nome: "Administração do MySQL", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "36 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-administracao-do-mysql" },
      ],
      [
        { nome: "Técnico em Inteligência Artificial", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial + EAD", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-tecnicos/curso-tecnico-em-inteligencia-artificial-presencial-ead" },
      ],
      [
        { nome: "Assistente em Gestão de Dados", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial + EAD", duracao: "360 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-assistente-em-gestao-de-dados-presencial-ead" },
        { nome: "Assistente em Business Intelligence com IA", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-assistente-em-business-intelligence-com-ia" },
        { nome: "Técnicas de Machine Learning", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-tecnicas-de-machine-learning" },
      ],
      [
        { nome: "Tecnologia em Inteligência Artificial", instituicao: "Senac São Paulo", local: "Unidades Senac SP (consulte)", modalidade: "Consulte no site", duracao: "2,5 anos (5 semestres)", link: "https://www.sp.senac.br/graduacao/tecnologia-em-inteligencia-artificial" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
        { nome: "Engenharia de Software", instituicao: "Senac São Paulo", local: "Unidades Senac SP (consulte)", modalidade: "Consulte no site", duracao: "Consulte no site", link: "https://www.sp.senac.br/graduacao/bacharelado-em-engenharia-de-software" },
      ],
    ],
  },
  mobile: {
    descricao: "A Kiiagi selecionou cursos para ajudar você a iniciar e evoluir na carreira de desenvolvedor mobile: dos primeiros cursos profissionalizantes até a graduação. Explore as opções reais da região metropolitana de São Paulo.",
    niveis: [
      [
        { nome: "Lógica de Programação", instituicao: "SENAI-SP", local: "Online", modalidade: "EAD (gratuito)", duracao: "14 horas", link: "https://www.sp.senai.br/cursos/cursos-livres/tecnologia-da-informacao-e-informatica?modalidade=3&gratuito=1" },
        { nome: "Programador de Dispositivos Multiplataforma", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-programador-de-dispositivos-multiplataforma" },
      ],
      [
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "Etec Dr. Emílio Hernandez Aguilar", local: "Franco da Rocha/SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://vestibulinho.etec.sp.gov.br/lp/" },
        { nome: "Técnico em Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo e região (consulte as unidades)", modalidade: "Presencial e EAD", duracao: "1.200 horas", link: "https://www.sp.senai.br/curso/tecnico-em-desenvolvimento-de-sistemas/102655" },
      ],
      [
        { nome: "Desenvolvedor Android", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "40 horas", link: "https://www.sp.senac.br/cursos-livres/curso-de-desenvolvedor-android" },
        { nome: "Desenvolvedor Front-end Mobile", instituicao: "Senac São Paulo", local: "Unidades Senac SP", modalidade: "Presencial", duracao: "Consulte no site", link: "https://www.sp.senac.br/cursos-livres/curso-de-desenvolvedor-front-end-mobile" },
      ],
      [
        { nome: "Desenvolvimento de Software Multiplataforma", instituicao: "Fatec Franco da Rocha", local: "Franco da Rocha/SP", modalidade: "Presencial (matutino)", duracao: "3 anos (6 semestres)", link: "https://fatecfrancodarocha.cps.sp.gov.br/desenvolvimento-de-software-multiplataforma-dsm/" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "Fatec Zona Leste", local: "São Paulo/SP", modalidade: "Presencial (tarde e noite)", duracao: "3 anos (6 semestres)", link: "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=165" },
        { nome: "Análise e Desenvolvimento de Sistemas", instituicao: "SENAI-SP", local: "São Paulo/SP (Santo Amaro, Vila Leopoldina e Vila Mariana)", modalidade: "Presencial", duracao: "2.400 horas/aula", link: "https://www.sp.senai.br/curso/superior-de-tecnologia-em-analise-e-desenvolvimento-de-sistemas/110049" },
      ],
      [
        { nome: "Ciência da Computação", instituicao: "USP — IME", local: "São Paulo/SP", modalidade: "Presencial (integral)", duracao: "Consulte no site", link: "https://www.ime.usp.br/dcc/vestibulando/" },
        { nome: "Sistemas de Informação", instituicao: "USP — EACH", local: "São Paulo/SP", modalidade: "Presencial (matutino e noturno)", duracao: "8 semestres", link: "https://www5.each.usp.br/bacharelado-em-sistemas-de-informacao/" },
        { nome: "Engenharia de Software", instituicao: "FIAP", local: "São Paulo/SP", modalidade: "Consulte no site", duracao: "4 anos", link: "https://www.fiap.com.br/graduacao/bacharelado/engenharia-de-software/" },
      ],
    ],
  },
};
