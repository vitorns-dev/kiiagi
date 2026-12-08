document.addEventListener("DOMContentLoaded", () => {
  const semAnimacao =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const comportamentoRolagem = () => (semAnimacao ? "auto" : "smooth");

  /* =========================================================
0. ALTURA REAL DO CABEÇALHO (usada no scroll-margin-top)
     A rolagem para #sobre e #contato é a nativa do navegador;
     nenhum link é interceptado.
     ========================================================= */
  const header = document.querySelector(".header");

  if (header) {
    const atualizarAltura = () => {
      document.documentElement.style.setProperty("--altura-header", `${header.offsetHeight}px`);
    };
    atualizarAltura();
    if ("ResizeObserver" in window) {
      new ResizeObserver(atualizarAltura).observe(header);
    } else {
      window.addEventListener("resize", atualizarAltura);
    }
  }

  /* =========================================================
1. MENU MOBILE (HEADER COMPARTILHADO)
     ========================================================= */
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  if (menuToggle && navMenu) {
    const definirMenu = (aberto) => {
      navMenu.classList.toggle("aberto", aberto);
      menuToggle.classList.toggle("aberto", aberto);
      menuToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
      menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    };

    menuToggle.addEventListener("click", () => {
      definirMenu(!navMenu.classList.contains("aberto"));
    });

    navLinks.forEach((link) => link.addEventListener("click", () => definirMenu(false)));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("aberto")) {
        definirMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        definirMenu(false);
      }
    });
  }

  /* =========================================================
2. ANIMAÇÃO DE ENTRADA AO ROLAR
     ========================================================= */
  const observador =
    !semAnimacao && "IntersectionObserver" in window
      ? new IntersectionObserver((itens) => {
          let ordem = 0;
          itens.forEach((item) => {
            if (!item.isIntersecting) return;
            const el = item.target;
            observador.unobserve(el);
            el.style.animationDelay = `${ordem++ * 80}ms`;
            el.classList.replace("revelar", "entrada");
            el.addEventListener("animationend", function terminar(event) {
              if (event.target !== el) return;
              el.classList.remove("entrada");
              el.style.animationDelay = "";
              el.removeEventListener("animationend", terminar);
            });
          });
        })
      : null;

  function revelarAoRolar(raiz) {
    if (!observador) return;
    raiz
      .querySelectorAll(".passo-item, .card-vantagem, .card-area, .nivel")
      .forEach((el) => {
        el.classList.add("revelar");
        observador.observe(el);
      });
  }

  revelarAoRolar(document);

  /* =========================================================
3. CARROSSEL DOS NÍVEIS DE CURSOS (.nivel > .carrossel)
     ========================================================= */
  document.querySelectorAll(".nivel").forEach((nivel) => {
    const trilho = nivel.querySelector(".carrossel");
    const setas = Array.from(nivel.querySelectorAll(".btn-seta"));
    if (!trilho || setas.length === 0) return;

    const atualizarSetas = () => {
      const semRolagem = trilho.scrollWidth - trilho.clientWidth <= 8;
      setas.forEach((seta) => (seta.disabled = semRolagem));
      setas[0].parentElement.hidden = semRolagem;
    };

    setas.forEach((seta, indice) => {
      const direcao = seta.dataset.direcao || (indice === 0 ? "anterior" : "proximo");
      seta.type = "button";

      seta.addEventListener("click", () => {
        const card = trilho.firstElementChild;
        if (!card) return;
        const espaco = parseFloat(getComputedStyle(trilho).columnGap) || 0;
        const passo = card.offsetWidth + espaco;
        const maximo = trilho.scrollWidth - trilho.clientWidth;
        const sentido = direcao === "anterior" ? -1 : 1;
        let destino = trilho.scrollLeft + sentido * passo;

        if (sentido > 0 && trilho.scrollLeft >= maximo - 8) destino = 0;
        if (sentido < 0 && trilho.scrollLeft <= 8) destino = maximo;

        trilho.scrollTo({ left: destino, behavior: comportamentoRolagem() });
      });
    });

    atualizarSetas();
    window.addEventListener("resize", atualizarSetas);
    window.addEventListener("load", atualizarSetas);
  });

  /* =========================================================
4. TESTE VOCACIONAL (GANCHOS: #quiz-box, #quiz-resultado)
     ========================================================= */
  const quizBox = document.getElementById("quiz-box");
  const quizPergunta = document.getElementById("quiz-pergunta");
  const quizOpcoes = document.getElementById("quiz-opcoes");
  const quizResultado = document.getElementById("quiz-resultado");
  const naPastaPages = window.location.pathname.includes("/pages/");
  const rotaCarreira = naPastaPages ? "carreira.html" : "pages/carreira.html";

  if (quizBox && quizPergunta && quizOpcoes && quizResultado) {
    const perguntas = [
      {
        chave: "interesse",
        rotulo: "Atividade de maior interesse",
        titulo: "Qual dessas atividades você teria mais interesse em realizar?",
        opcoes: [
          { texto: "Desenvolver programas e sistemas", area: "tech" },
          { texto: "Ajudar e cuidar de pessoas", area: "saude" },
          { texto: "Criar projetos visuais", area: "design" },
          { texto: "Administrar negócios e equipes", area: "gestao" },
          { texto: "Investigar problemas científicos", area: "ciencia" }
        ]
      },
      {
        chave: "facilidade",
        rotulo: "Atividade com mais facilidade",
        titulo: "Em qual atividade você acredita ter mais facilidade?",
        opcoes: [
          { texto: "Resolver problemas lógicos", area: "tech" },
          { texto: "Me comunicar com outras pessoas", area: "saude" },
          { texto: "Criar coisas novas", area: "design" },
          { texto: "Organizar tarefas", area: "gestao" },
          { texto: "Analisar informações", area: "ciencia" }
        ]
      },
      {
        chave: "ambiente",
        rotulo: "Ambiente de trabalho preferido",
        titulo: "Qual ambiente de trabalho você prefere?",
        opcoes: [
          { texto: "Um ambiente tecnológico", area: "tech" },
          { texto: "Um ambiente social e colaborativo", area: "saude" },
          { texto: "Um ambiente criativo", area: "design" },
          { texto: "Um ambiente corporativo", area: "gestao" },
          { texto: "Um laboratório ou ambiente de pesquisa", area: "ciencia" }
        ]
      }
    ];

    const perfis = {
      tech: {
        titulo: "Programação e Desenvolvimento de Sistemas",
        descricao:
          "Seu perfil é analítico e criativo: você gosta de entender como as coisas funcionam, resolver problemas passo a passo e transformar ideias em soluções que as pessoas usam de verdade.",
        habilidades: [
          "Raciocínio lógico",
          "Resolução de problemas",
          "Criatividade técnica",
          "Atenção a detalhes",
          "Aprendizado contínuo",
          "Trabalho em equipe"
        ],
        planoPremium: [
          "Revisar lógica de programação e Git/GitHub no Nível 1",
          "Agendar mentoria de 30–45 min com tutor dev parceiro",
          "Preparar currículo e LinkedIn focados no primeiro estágio"
        ],
        linkCursos: rotaCarreira
      },
      saude: {
        titulo: "Saúde e Bem-Estar",
        descricao:
          "Seu perfil é empático e acolhedor: você tem facilidade para ouvir, orientar e promover qualidade de vida no dia a dia das pessoas.",
        habilidades: [
          "Empatia e escuta ativa",
          "Comunicação interpessoal",
          "Trabalho colaborativo",
          "Responsabilidade",
          "Inteligência emocional",
          "Atenção ao próximo"
        ],
        planoPremium: [
          "Mapear cursos técnicos e livres na área da saúde",
          "Agendar orientação individual com tutor profissional da área",
          "Simular entrevista para programas de jovem aprendiz e estágio"
        ],
        linkCursos: rotaCarreira
      },
      design: {
        titulo: "Design e Comunicação Visual",
        descricao:
          "Seu perfil é expressivo e inovador: você enxerga soluções estéticas e funcionais para comunicar ideias com clareza e identidade.",
        habilidades: [
          "Criatividade visual",
          "Senso estético",
          "Empatia com o usuário",
          "Prototipação",
          "Comunicação visual",
          "Inovação"
        ],
        planoPremium: [
          "Montar 2 projetos práticos de interface/identidade visual para portfólio",
          "Fazer revisão de portfólio e LinkedIn com tutor parceiro de Design",
          "Realizar simulado de entrevista para vagas júnior/estágio"
        ],
        linkCursos: rotaCarreira
      },
      gestao: {
        titulo: "Gestão e Negócios",
        descricao:
          "Seu perfil é estratégico e organizado: você gosta de planejar metas, coordenar processos e liderar equipes rumo a resultados.",
        habilidades: [
          "Organização e planejamento",
          "Liderança colaborativa",
          "Visão estratégica",
          "Tomada de decisão",
          "Comunicação clara",
          "Gestão de tempo"
        ],
        planoPremium: [
          "Concluir trilha de rotinas administrativas e ferramentas de gestão",
          "Agendar mentoria ao vivo (30–45 min) com tutor da área corporativa",
          "Estruturar currículo e LinkedIn voltados ao primeiro emprego"
        ],
        linkCursos: rotaCarreira
      },
      ciencia: {
        titulo: "Ciência e Pesquisa",
        descricao:
          "Seu perfil é investigativo e detalhista: você tem curiosidade para formular hipóteses, analisar dados e descobrir respostas fundamentadas.",
        habilidades: [
          "Pensamento crítico",
          "Análise de dados",
          "Curiosidade científica",
          "Rigor metodológico",
          "Atenção a detalhes",
          "Pesquisa aplicada"
        ],
        planoPremium: [
          "Iniciar trilha de análise de dados e método científico",
          "Conversar com tutor pesquisador parceiro sobre bolsas e iniciação",
          "Preparar currículo acadêmico/profissional e entrevista"
        ],
        linkCursos: rotaCarreira
      }
    };

    const caminhos = [
      {
        icone: "{ }",
        nome: "Desenvolvimento Back-end",
        link: rotaCarreira,
        descricao: "Constrói a parte invisível dos sistemas: regras de negócio, servidores e integrações.",
        atividades: ["Criar APIs e serviços", "Modelar e consultar bancos de dados", "Garantir segurança e desempenho"]
      },
      {
        icone: "< >",
        nome: "Desenvolvimento Front-end",
        link: null,
        descricao: "Cuida do que o usuário vê e usa: telas, interações e acessibilidade.",
        atividades: ["Transformar designs em páginas e telas", "Criar interfaces responsivas e acessíveis", "Melhorar a experiência de uso"]
      },
      {
        icone: "</>",
        nome: "Desenvolvimento Full Stack",
        link: null,
        descricao: "Atua no sistema inteiro, do visual ao servidor, entregando funcionalidades completas.",
        atividades: ["Desenvolver telas e APIs", "Integrar front-end, back-end e dados", "Publicar e manter aplicações"]
      },
      {
        icone: "App",
        nome: "Aplicativos Mobile",
        link: null,
        descricao: "Desenvolve aplicativos para celulares e tablets, em Android, iOS ou multiplataforma.",
        atividades: ["Programar apps nativos ou multiplataforma", "Integrar câmera, mapas e notificações", "Publicar nas lojas de aplicativos"]
      },
      {
        icone: "%",
        nome: "Análise de Dados",
        link: null,
        descricao: "Transforma dados em informação para apoiar decisões de pessoas e empresas.",
        atividades: ["Coletar, limpar e organizar dados", "Criar dashboards e relatórios", "Encontrar padrões e insights"]
      },
      {
        icone: "!",
        nome: "Cibersegurança",
        link: null,
        descricao: "Protege sistemas, redes e dados contra ataques, falhas e vazamentos.",
        atividades: ["Identificar vulnerabilidades", "Monitorar ameaças e incidentes", "Criar políticas de segurança"]
      },
      {
        icone: "IA",
        nome: "Inteligência Artificial",
        link: null,
        descricao: "Desenvolve sistemas que aprendem com dados para prever, classificar e automatizar tarefas.",
        atividades: ["Treinar e avaliar modelos", "Preparar bases de dados", "Aplicar IA em produtos reais"]
      },
      {
        icone: "DB",
        nome: "Banco de Dados",
        link: null,
        descricao: "Projeta, organiza e mantém os dados que sustentam os sistemas.",
        atividades: ["Modelar tabelas e relacionamentos", "Escrever e otimizar consultas SQL", "Fazer backup e garantir integridade"]
      },
      {
        icone: "Jogo",
        nome: "Desenvolvimento de Jogos",
        link: null,
        descricao: "Cria jogos digitais, unindo programação, lógica, arte e design de experiência.",
        atividades: ["Programar mecânicas e fases", "Integrar gráficos, sons e animações", "Testar e publicar o jogo"]
      }
    ];

    const caminhosEstaticos = document.getElementById("caminhos");
    if (caminhosEstaticos) caminhosEstaticos.hidden = true;

    quizBox.classList.add("teste-box");
    quizOpcoes.classList.add("teste-opcoes");
    quizPergunta.setAttribute("tabindex", "-1");
    quizPergunta.setAttribute("aria-live", "polite");

    const displayOriginal = quizBox.style.display;
    let indiceAtual = 0;
    let respostasEscolhidas = [];
    let travado = false;

    function fecharDicaPremium() {
      const dica = document.getElementById("dica-premium-canto");
      if (dica) dica.remove();
    }

    function mostrarDicaPremium(premiumAtivo) {
      fecharDicaPremium();
      if (premiumAtivo) return;

      const dica = document.createElement("aside");
      dica.id = "dica-premium-canto";
      dica.className = "dica-premium-canto";
      dica.setAttribute("aria-label", "Premium da Kiiagi");
      dica.innerHTML = `
        <div class="dica-premium-topo">
          <span class="dica-premium-tag">Premium da Kiiagi</span>
          <button type="button" class="dica-premium-fechar" aria-label="Fechar">×</button>
        </div>
        <p class="dica-premium-texto">
          <strong>Quer acelerar sua entrada na área?</strong> No <strong>Kiiagi Premium (R$ 14,90/mês)</strong> você desbloqueia plano de ação passo a passo, mentoria ao vivo (30–45 min) com tutores parceiros, revisão de currículo/LinkedIn e simulado de entrevista.
        </p>
      `;

      dica.querySelector(".dica-premium-fechar").addEventListener("click", fecharDicaPremium);
      document.body.appendChild(dica);
    }

    function renderizarPergunta(moverFoco) {
      const atual = perguntas[indiceAtual];
      quizPergunta.textContent = atual.titulo;
      quizOpcoes.innerHTML = "";
      travado = false;

      atual.opcoes.forEach((opcao) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "btn-opcao-teste";
        botao.textContent = opcao.texto;
        botao.setAttribute("aria-pressed", "false");

        botao.addEventListener("click", () => {
          if (travado) return;
          travado = true;
          botao.classList.add("selecionado");
          botao.setAttribute("aria-pressed", "true");

          respostasEscolhidas.push({
            rotulo: atual.rotulo,
            resposta: opcao.texto,
            area: opcao.area
          });

          setTimeout(() => {
            indiceAtual += 1;
            if (indiceAtual < perguntas.length) {
              renderizarPergunta(true);
            } else {
              exibirResultado();
            }
          }, 260);
        });

        quizOpcoes.appendChild(botao);
      });

      quizOpcoes.classList.remove("entrando");
      void quizOpcoes.offsetWidth;
      quizOpcoes.classList.add("entrando");

      if (moverFoco) quizPergunta.focus({ preventScroll: true });
    }

    function calcularArea() {
      const pontos = {};
      respostasEscolhidas.forEach(({ area }) => (pontos[area] = (pontos[area] || 0) + 1));
      const maior = Math.max(...Object.values(pontos));
      return respostasEscolhidas.find(({ area }) => pontos[area] === maior).area;
    }

    function htmlCaminhos() {
      const cards = caminhos
        .map(
          (c) => `
          <article class="card-area">
            <div>
              <div class="card-area-topo">
                <span class="badge-circulo" aria-hidden="true">${c.icone.replace(/</g, "&lt;")}</span>
                <h3>${c.nome}</h3>
              </div>
              <p class="card-area-desc">${c.descricao}</p>
              <p class="card-area-subtitulo">Principais atividades</p>
              <ul class="card-area-lista">${c.atividades.map((a) => `<li>${a}</li>`).join("")}</ul>
            </div>
            <div class="card-area-rodape">
              ${
                c.link
                  ? `<a class="btn-card-rosa" href="${c.link}" aria-label="Conhecer área: ${c.nome}">Conhecer área</a>`
                  : `<button type="button" class="btn-card-rosa" data-sem-pagina aria-label="Conhecer área: ${c.nome}">Conhecer área</button>
                     <p class="card-area-aviso" role="status"></p>`
              }
            </div>
          </article>`
        )
        .join("");

      return `
        <section class="caminhos">
          <h2 class="caminhos-titulo">Caminhos para seguir na informática</h2>
          <p class="caminhos-sub">Programação é só o começo. Conheça especializações relacionadas ao seu perfil e escolha por onde quer seguir.</p>
          <div class="grid-3">${cards}</div>
        </section>`;
    }

    function exibirResultado() {
      const areaVencedora = calcularArea();
      const perfil = perfis[areaVencedora];
      const sessaoAtual = obterSessao();
      const premiumAtivo = Boolean(sessaoAtual && sessaoAtual.premium);

      try {
        localStorage.setItem(
          "kiiagi_resultado_teste",
          JSON.stringify({
            area: areaVencedora,
            titulo: perfil.titulo,
            planoPremium: perfil.planoPremium,
            respostas: respostasEscolhidas.map(({ rotulo, resposta }) => ({ rotulo, resposta }))
          })
        );
      } catch (e) {
        // Ignora se o navegador bloquear localStorage
      }

      const motivos = respostasEscolhidas
        .map(
          (item) => `
          <li class="motivo">
            <span class="motivo-check" aria-hidden="true">✓</span>
            <span>
              <span class="motivo-rotulo">${item.rotulo}</span>
              <span class="motivo-valor">${item.resposta}</span>
            </span>
          </li>`
        )
        .join("");

      const habilidades = perfil.habilidades
        .map((hab) => `<li class="tag-habilidade">${hab}</li>`)
        .join("");

      const blocoPremiumAtivo = premiumAtivo
        ? `
          <div class="bloco-premium-resultado">
            <strong>★ Plano de Ação Passo a Passo (Kiiagi Premium)</strong>
            <div class="lista-plano-premium">
              <a href="${perfil.linkCursos}">1. ${perfil.planoPremium[0]} →</a>
              <button type="button" data-acao-premium="Mentoria ao vivo com tutor (30–45 min)">2. ${perfil.planoPremium[1]} →</button>
              <button type="button" data-acao-premium="Revisão de Currículo e LinkedIn">3. ${perfil.planoPremium[2]} →</button>
            </div>
          </div>`
        : "";

      const mostrarCaminhos = areaVencedora === "tech";

      quizBox.style.display = "none";
      quizResultado.style.display = "block";
      quizResultado.innerHTML = `
        <div class="resultado">
          <div class="caixa-branca-grande resultado-card">
            <div>
              <h2 class="resultado-titulo" tabindex="-1">${perfil.titulo}</h2>
              <p class="resultado-descricao">${perfil.descricao}</p>
              <h3 class="resultado-subtitulo">Por que essa área combina com você</h3>
              <ul class="motivos">${motivos}</ul>
              ${blocoPremiumAtivo}
            </div>
            <div class="painel-habilidades">
              <h3>Habilidades e características</h3>
              <ul class="lista-habilidades">${habilidades}</ul>
              <p class="painel-nota">Pontos identificados a partir das suas respostas no teste.</p>
              <div class="painel-acoes">
                <a href="${perfil.linkCursos}" class="btn-pill-carmim">Ver cursos para essa área</a>
                <button type="button" id="btn-refazer-teste" class="btn-pill-outline">Refazer o teste</button>
              </div>
            </div>
          </div>
          ${mostrarCaminhos && !caminhosEstaticos ? htmlCaminhos() : ""}
        </div>`;

      if (caminhosEstaticos) caminhosEstaticos.hidden = !mostrarCaminhos;

      quizResultado.querySelectorAll("[data-sem-pagina]").forEach((botao) => {
        botao.addEventListener("click", () => {
          botao.nextElementSibling.textContent = "Os cursos desta área estarão disponíveis em breve.";
        });
      });

      quizResultado.querySelectorAll("[data-acao-premium]").forEach((btn) => {
        btn.addEventListener("click", () => abrirModalPremium(btn.dataset.acaoPremium));
      });

      document.getElementById("btn-refazer-teste").addEventListener("click", reiniciarTeste);

      mostrarDicaPremium(premiumAtivo);
      revelarAoRolar(quizResultado);
      quizResultado.querySelector(".resultado-titulo").focus({ preventScroll: true });
      quizResultado.scrollIntoView({ behavior: comportamentoRolagem(), block: "start" });
    }

    function reiniciarTeste() {
      fecharDicaPremium();
      indiceAtual = 0;
      respostasEscolhidas = [];
      quizResultado.style.display = "none";
      quizResultado.innerHTML = "";
      if (caminhosEstaticos) caminhosEstaticos.hidden = true;
      quizBox.style.display = displayOriginal === "none" ? "block" : displayOriginal;
      renderizarPergunta(true);
      quizBox.scrollIntoView({ behavior: comportamentoRolagem(), block: "center" });
    }

    renderizarPergunta(false);
  }

  /* =========================================================
5. FORMULÁRIO DE CONTATO ASSÍNCRONO (GANCHO: #form-contato)
     ========================================================= */
  const formContato = document.getElementById("form-contato");
  const btnEnviar = document.getElementById("btn-enviar");
  const statusEnvio = document.getElementById("status-envio");

  if (formContato) {
    const textoBotao = btnEnviar ? btnEnviar.textContent : "";
    if (statusEnvio) statusEnvio.setAttribute("aria-live", "polite");

    const mostrarStatus = (texto, estado) => {
      if (!statusEnvio) return;
      statusEnvio.style.display = "block";
      statusEnvio.dataset.estado = estado;
      statusEnvio.textContent = texto;
    };

    formContato.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (btnEnviar) {
        btnEnviar.disabled = true;
        btnEnviar.textContent = "Enviando...";
      }

      try {
        const response = await fetch(formContato.action, {
          method: formContato.getAttribute("method") || "POST",
          body: new FormData(formContato),
          headers: { Accept: "application/json" }
        });

        if (!response.ok) throw new Error("Erro ao enviar");

        formContato.reset();
        mostrarStatus("Mensagem enviada com sucesso! Em breve retornaremos.", "sucesso");
      } catch (error) {
        mostrarStatus("Não foi possível enviar agora. Tente novamente em instantes.", "erro");
      } finally {
        if (btnEnviar) {
          btnEnviar.disabled = false;
          btnEnviar.textContent = textoBotao;
        }
      }
    });
  }

  /* =========================================================
6. LOGIN, SESSÃO, MENTORIA ESTILO MENVO E FREEMIUM (R$ 14,90)
     ========================================================= */
  const CHAVE_SESSAO = "kiiagi_usuario_logado";
  const CHAVE_CONTAS = "kiiagi_contas";
  const CHAVE_AGENDAMENTOS = "kiiagi_agendamentos_premium";
  const rotaInicio = naPastaPages ? "../index.html" : "index.html";
  const rotaLogin = naPastaPages ? "login.html" : "pages/login.html";

  const MENTORES_KIIAGI = [
    {
      id: "m1",
      nome: "Camila Rocha",
      area: "Tecnologia e Carreira",
      foco: "Front-end, portfólio inicial e preparação para estágio",
      formato: "Sessão de 30–45 min"
    },
    {
      id: "m2",
      nome: "Rafael Mendes",
      area: "Dados e Pesquisa",
      foco: "Análise de dados, lógica e trilhas de estudo",
      formato: "Sessão de 30–45 min"
    },
    {
      id: "m3",
      nome: "Beatriz Souza",
      area: "Empregabilidade e Currículo",
      foco: "Revisão de currículo, LinkedIn e simulado de entrevista",
      formato: "Sessão de 30–45 min"
    }
  ];

  function obterSessao() {
    try {
      return JSON.parse(
        localStorage.getItem(CHAVE_SESSAO) || sessionStorage.getItem(CHAVE_SESSAO) || "null"
      );
    } catch (e) {
      return null;
    }
  }

  const salvarSessao = (dados, persistir = true) => {
    const alvo = persistir ? localStorage : sessionStorage;
    const outro = persistir ? sessionStorage : localStorage;
    outro.removeItem(CHAVE_SESSAO);
    alvo.setItem(CHAVE_SESSAO, JSON.stringify(dados));
  };

  const usuarioLogado = obterSessao();
  const ehPremium = Boolean(usuarioLogado && usuarioLogado.premium);

  document.body.classList.toggle("usuario-logado", Boolean(usuarioLogado));
  document.body.classList.toggle("usuario-premium", ehPremium);

  function renderizarListaAgendamentos() {
    const containers = Array.from(
      document.querySelectorAll("#lista-agendamentos-premium, .lista-agendamentos-premium")
    );
    if (!containers.length) return;

    let lista = [];
    try {
      lista = JSON.parse(localStorage.getItem(CHAVE_AGENDAMENTOS) || "[]");
    } catch (e) {
      lista = [];
    }

    const html = !lista.length
      ? `<p class="agendamentos-vazio">Nenhuma mentoria agendada ainda.</p>`
      : `<ul class="lista-agendamentos">
          ${lista
            .map(
              (item) =>
                `<li><strong>${item.mentor || "Tutor parceiro"}</strong> — ${item.servico} (${item.horario})</li>`
            )
            .join("")}
        </ul>`;

    containers.forEach((container) => {
      container.innerHTML = html;
    });
  }

  function abrirModalPremium(
    servicoInicial = "Mentoria ao vivo com tutor (30–45 min)",
    mentorInicial = "Tutor parceiro"
  ) {
    let modal = document.getElementById("modal-kiiagi-premium");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "modal-kiiagi-premium";
      modal.className = "modal-kiiagi-premium";
      modal.innerHTML = `
        <div class="modal-kiiagi-dialogo">
          <button type="button" id="fechar-modal-premium" class="modal-kiiagi-fechar" aria-label="Fechar">×</button>
          <span class="selo-premium">★ Kiiagi Premium • R$ 14,90/mês</span>
          <h3>Agendar Mentoria Individual</h3>
          <p id="subtitulo-modal-premium" class="modal-kiiagi-subtitulo">Escolha o atendimento com nossos tutores profissionais parceiros:</p>
          <form id="form-agendamento-premium" class="form-agendamento-premium">
            <input type="hidden" id="premium-mentor" value="Tutor parceiro">
            <select id="premium-servico" class="campo-input">
              <option value="Mentoria ao vivo com tutor (30–45 min)">Mentoria ao vivo com tutor (30–45 min)</option>
              <option value="Revisão de Currículo e LinkedIn">Revisão de Currículo e LinkedIn</option>
              <option value="Simulado de Entrevista para Primeiro Emprego">Simulado de Entrevista para Primeiro Emprego</option>
            </select>
            <input type="text" id="premium-horario" class="campo-input" placeholder="Melhor dia e turno (ex.: Quarta à tarde)" required>
            <button type="submit" class="btn-pill-carmim">Confirmar solicitação</button>
          </form>
          <p id="status-agendamento-premium" class="status-agendamento-premium" aria-live="polite"></p>
        </div>`;
      document.body.appendChild(modal);

      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("aberto");
      });
      document.getElementById("fechar-modal-premium").addEventListener("click", () => {
        modal.classList.remove("aberto");
      });
      document.getElementById("form-agendamento-premium").addEventListener("submit", (e) => {
        e.preventDefault();
        const mentor = document.getElementById("premium-mentor").value || "Tutor parceiro";
        const servico = document.getElementById("premium-servico").value;
        const horario = document.getElementById("premium-horario").value.trim();
        const status = document.getElementById("status-agendamento-premium");

        try {
          const lista = JSON.parse(localStorage.getItem(CHAVE_AGENDAMENTOS) || "[]");
          lista.push({ mentor, servico, horario, data: new Date().toLocaleDateString("pt-BR") });
          localStorage.setItem(CHAVE_AGENDAMENTOS, JSON.stringify(lista));
        } catch (err) {
          // Ignora erro de storage
        }

        renderizarListaAgendamentos();
        status.dataset.estado = "sucesso";
        status.textContent = `Solicitação confirmada com ${mentor}: ${servico} (${horario}).`;
        e.target.reset();
        document.getElementById("premium-mentor").value = mentor;
      });
    }

    const select = document.getElementById("premium-servico");
    const campoMentor = document.getElementById("premium-mentor");
    const subtitulo = document.getElementById("subtitulo-modal-premium");
    if (select) select.value = servicoInicial;
    if (campoMentor) campoMentor.value = mentorInicial;
    if (subtitulo) {
      subtitulo.textContent =
        mentorInicial && mentorInicial !== "Tutor parceiro"
          ? `Atendimento individual com ${mentorInicial}:`
          : "Escolha o atendimento com nossos tutores profissionais parceiros:";
    }
    const status = document.getElementById("status-agendamento-premium");
    if (status) {
      status.textContent = "";
      delete status.dataset.estado;
    }
    modal.classList.add("aberto");
  }

  function montarVitrineMentores() {
    const alvos = Array.from(document.querySelectorAll("#mentores-kiiagi"));
    if (!alvos.length) return;

    const cardsHtml = MENTORES_KIIAGI.map(
      (m) => `
        <article class="card-mentor">
          <div>
            <span class="tag-area-mentor">${m.area}</span>
            <h4>${m.nome}</h4>
            <p class="foco-mentor">${m.foco}</p>
            <p class="formato-mentor">${m.formato}</p>
          </div>
          <button type="button" data-mentor-nome="${m.nome}" class="btn-pill-carmim btn-agendar-mentor">
            Agendar com ${m.nome.split(" ")[0]}
          </button>
        </article>`
    ).join("");

    alvos.forEach((alvo) => {
      if (alvo.dataset.montado === "true") return;
      alvo.dataset.montado = "true";

      alvo.innerHTML = `
        <div class="vitrine-mentores-box">
          <div class="vitrine-mentores-topo">
            <h3>Tutores e Mentores Parceiros</h3>
            <p>Escolha um mentor para orientação individual, revisão de currículo/LinkedIn ou simulado de entrevista (Kiiagi Premium — R$ 14,90/mês).</p>
          </div>
          <div class="grid-mentores">
            ${cardsHtml}
          </div>
          <div class="vitrine-mentores-agendamentos">
            <strong>Seus agendamentos:</strong>
            <div class="lista-agendamentos-premium"></div>
          </div>
        </div>`;

      alvo.querySelectorAll("[data-mentor-nome]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!usuarioLogado) {
            window.location.href = rotaLogin;
            return;
          }
          abrirModalPremium("Mentoria ao vivo com tutor (30–45 min)", btn.dataset.mentorNome);
        });
      });
    });

    renderizarListaAgendamentos();
  }

  // 6.1 Atualiza cabeçalho SEM duplicar botão Premium
  if (usuarioLogado) {
    const botoesHeader = Array.from(document.querySelectorAll(".btn-header"));
    botoesHeader.forEach((botao) => {
      const planoTag = ehPremium ? " • ★ Premium" : " • Free";
      botao.textContent = `Olá, ${usuarioLogado.nome}${planoTag} (Sair)`;
      botao.href = "#";
      botao.addEventListener("click", (event) => {
        event.preventDefault();
        localStorage.removeItem(CHAVE_SESSAO);
        sessionStorage.removeItem(CHAVE_SESSAO);
        window.location.href = rotaInicio;
      });
    });

    const alvoHeader = botoesHeader[botoesHeader.length - 1];
    if (alvoHeader && !document.querySelector(".btn-toggle-premium")) {
      const btnPremium = document.createElement("button");
      btnPremium.type = "button";
      btnPremium.className = "btn-toggle-premium";
      if (ehPremium) btnPremium.classList.add("ativo");
      btnPremium.textContent = ehPremium ? "★ Premium Ativo" : "Assinar Premium (R$ 14,90)";

      btnPremium.addEventListener("click", () => {
        const persistir = Boolean(localStorage.getItem(CHAVE_SESSAO));
        salvarSessao({ ...usuarioLogado, premium: !ehPremium }, persistir);
        window.location.reload();
      });

      alvoHeader.insertAdjacentElement("afterend", btnPremium);
    }
  }

  // 6.2 Controla visibilidade de blocos exclusivos (Free vs. Logado vs. Premium)
  document.querySelectorAll("[data-requer-login]").forEach((el) => {
    if (!usuarioLogado) el.hidden = true;
  });

  document.querySelectorAll("[data-somente-visitante]").forEach((el) => {
    if (usuarioLogado) el.hidden = true;
  });

  document.querySelectorAll("[data-requer-premium]").forEach((el) => {
    if (!ehPremium) {
      el.classList.add("bloqueado-premium");
      const aviso = document.createElement("div");
      aviso.className = "aviso-requer-premium";
      aviso.innerHTML = usuarioLogado
        ? "<strong>Exclusivo Kiiagi Premium (R$ 14,90/mês):</strong> mentoria ao vivo (30–45 min) com tutores parceiros, revisão de currículo/LinkedIn e simulado de entrevista. Clique em <em>Assinar Premium</em> no topo para liberar."
        : `<strong>Exclusivo Kiiagi Premium (R$ 14,90/mês):</strong> mentoria com tutores parceiros, revisão de currículo e simulado de entrevista. <a href="${rotaLogin}">Entrar na conta</a>`;
      el.appendChild(aviso);

      el.querySelectorAll("a, button").forEach((acao) => {
        if (!aviso.contains(acao)) {
          acao.addEventListener("click", (e) => {
            e.preventDefault();
            if (!usuarioLogado) window.location.href = rotaLogin;
          });
        }
      });
    }
  });

  // 6.3 Painel do usuário logado (#resultado-salvo-usuario) + vitrine de mentores
  const painelSalvo = document.getElementById("resultado-salvo-usuario");
  if (painelSalvo && usuarioLogado) {
    try {
      const salvo = JSON.parse(localStorage.getItem("kiiagi_resultado_teste") || "null");
      painelSalvo.hidden = false;

      if (ehPremium) {
        painelSalvo.innerHTML = `
          <div class="painel-usuario-premium">
            <strong>★ Painel Kiiagi Premium — ${usuarioLogado.nome}</strong>
            ${salvo ? `<p class="area-recomendada-salva"><strong>Área recomendada:</strong> ${salvo.titulo}</p>` : ""}
            <div class="acoes-painel-premium">
              <a href="${rotaCarreira}" class="btn-pill-carmim btn-acao-compacta">1. Abrir trilha de cursos</a>
              <button type="button" data-abrir-premium="Mentoria ao vivo com tutor (30–45 min)" class="btn-pill-outline btn-acao-compacta">2. Agendar tutor parceiro</button>
              <button type="button" data-abrir-premium="Revisão de Currículo e LinkedIn" class="btn-pill-outline btn-acao-compacta">3. Revisão de currículo / entrevista</button>
            </div>
            <div id="mentores-kiiagi"></div>
          </div>`;

        painelSalvo.querySelectorAll("[data-abrir-premium]").forEach((btn) => {
          btn.addEventListener("click", () => abrirModalPremium(btn.dataset.abrirPremium));
        });
      } else if (salvo) {
        painelSalvo.innerHTML = `
          <div class="painel-usuario-free">
            <strong>Perfil salvo (Kiiagi Free) — ${usuarioLogado.nome}:</strong> ${salvo.titulo}.
            <span>Ative o <strong>Kiiagi Premium (R$ 14,90/mês)</strong> no topo para liberar mentoria ao vivo com tutores parceiros, revisão de currículo/LinkedIn e simulado de entrevista.</span>
          </div>`;
      }
    } catch (e) {
      // Ignora erro de leitura
    }
  }

  montarVitrineMentores();

  // 6.4 Formulário de Login (.login-form) + Botões Sociais
  const formLogin = document.querySelector(".login-form");
  if (formLogin) {
    const inputEmail = formLogin.querySelector('input[type="email"]');
    const inputSenha = formLogin.querySelector('input[type="password"]');
    const checkManter = formLogin.querySelector('input[type="checkbox"]');
    const linkCadastro = formLogin.querySelector(".login-cadastro a");
    const tituloLogin = formLogin.querySelector("h1, h2");
    const botaoLogin = formLogin.querySelector(".btn-login");

    const avisoLogin = document.createElement("p");
    avisoLogin.className = "aviso-login";
    avisoLogin.setAttribute("aria-live", "polite");
    if (botaoLogin) botaoLogin.insertAdjacentElement("afterend", avisoLogin);

    const mostrarAvisoLogin = (texto, erro = false) => {
      avisoLogin.dataset.estado = erro ? "erro" : "sucesso";
      avisoLogin.textContent = texto;
    };

    const concluirLogin = (dadosSessao, mensagem) => {
      const persistir = Boolean(checkManter && checkManter.checked);
      salvarSessao(dadosSessao, persistir);
      mostrarAvisoLogin(mensagem, false);
      setTimeout(() => {
        window.location.href = rotaInicio;
      }, 600);
    };

    let modoCadastro = false;

    if (linkCadastro) {
      linkCadastro.addEventListener("click", (event) => {
        event.preventDefault();
        modoCadastro = !modoCadastro;
        avisoLogin.textContent = "";
        delete avisoLogin.dataset.estado;

        if (tituloLogin) tituloLogin.textContent = modoCadastro ? "CRIAR CONTA" : "LOGIN";
        if (botaoLogin) botaoLogin.textContent = modoCadastro ? "Cadastrar e entrar" : "Entrar";
        linkCadastro.textContent = modoCadastro ? "Já tenho conta (Entrar)" : "Inscrever-se";
      });
    }

    formLogin.addEventListener("submit", (event) => {
      event.preventDefault();

      const email = inputEmail ? inputEmail.value.trim().toLowerCase() : "";
      const senha = inputSenha ? inputSenha.value.trim() : "";

      if (!email || !email.includes("@")) {
        mostrarAvisoLogin("Digite um e-mail válido.", true);
        return;
      }

      if (senha.length < 4) {
        mostrarAvisoLogin("A senha precisa ter pelo menos 4 caracteres.", true);
        return;
      }

      let contas = {};
      try {
        contas = JSON.parse(localStorage.getItem(CHAVE_CONTAS) || "{}");
      } catch (e) {
        contas = {};
      }

      if (modoCadastro) {
        contas[email] = senha;
        localStorage.setItem(CHAVE_CONTAS, JSON.stringify(contas));
      } else if (contas[email] && contas[email] !== senha) {
        mostrarAvisoLogin("Senha incorreta para este e-mail.", true);
        return;
      }

      const nome = email.split("@")[0];
      const premium = email.includes("premium");
      concluirLogin({ email, nome, premium }, "Login realizado! Redirecionando...");
    });

    const botoesSociais = formLogin.querySelectorAll(".login-social-icones > *");
    botoesSociais.forEach((botao, indice) => {
      botao.addEventListener("click", (event) => {
        event.preventDefault();
        const rotulo = (botao.getAttribute("aria-label") || botao.textContent || "").toLowerCase();
        const provedor = rotulo.includes("google")
          ? "Google"
          : rotulo.includes("facebook")
            ? "Facebook"
            : indice === 0
              ? "Facebook"
              : "Google";

        concluirLogin(
          {
            email: `demo.${provedor.toLowerCase()}@kiiagi.local`,
            nome: `Conta ${provedor}`,
            provedor,
            premium: false
          },
          `Entrando com ${provedor}...`
        );
      });
    });
  }

  /* =========================================================
7. FILTRO RÁPIDO POR INSTITUIÇÃO (#parceiros-instituicoes)
     ========================================================= */
  const secaoInstituicoes = document.getElementById("parceiros-instituicoes");
  if (secaoInstituicoes) {
    const intro = secaoInstituicoes.querySelector(".trilha-intro");
    const blocos = Array.from(secaoInstituicoes.querySelectorAll(".nivel"));

    if (intro && blocos.length && !intro.querySelector("[data-filtro-instituicao]")) {
      const filtros = [
        { id: "todos", label: "Todas" },
        { id: "bloco-serasa", label: "Serasa Experian" },
        { id: "bloco-proa", label: "Instituto PROA" },
        { id: "bloco-senac", label: "Senac" },
        { id: "bloco-outras-empresas", label: "Outras" }
      ];

      const barraFiltro = document.createElement("div");
      barraFiltro.className = "atalhos-trilhas";
      barraFiltro.setAttribute("role", "group");
      barraFiltro.setAttribute("aria-label", "Filtrar cursos por instituição");

      filtros.forEach((item, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = item.label;
        btn.dataset.filtroInstituicao = item.id;

        if (index === 0) {
          btn.classList.add("ativo");
          btn.setAttribute("aria-pressed", "true");
        } else {
          btn.setAttribute("aria-pressed", "false");
        }

        btn.addEventListener("click", () => {
          barraFiltro.querySelectorAll("button").forEach((b) => {
            b.classList.remove("ativo");
            b.setAttribute("aria-pressed", "false");
          });

          btn.classList.add("ativo");
          btn.setAttribute("aria-pressed", "true");

          blocos.forEach((bloco) => {
            const mostrar = item.id === "todos" || bloco.id === item.id;
            bloco.hidden = !mostrar;

            if (mostrar) {
              const trilho = bloco.querySelector(".carrossel");
              if (trilho) trilho.scrollLeft = 0;

              bloco.querySelectorAll(".carrossel").forEach((c) => {
                const setas = Array.from(c.closest(".nivel")?.querySelectorAll(".btn-seta") || []);
                if (setas.length) {
                  const semRolagem = c.scrollWidth - c.clientWidth <= 8;
                  setas.forEach((seta) => (seta.disabled = semRolagem));
                  setas[0].parentElement.hidden = semRolagem;
                }
              });
            }
          });
        });

        barraFiltro.appendChild(btn);
      });

      intro.appendChild(barraFiltro);
    }
  }

  /* =========================================================
8. ÍCONES REAIS DE LINKEDIN E INSTAGRAM NO RODAPÉ (SEM SIGLAS)
     ========================================================= */
  const redesRodape = [
    {
      chaves: ["in", "linkedin"],
      nome: "LinkedIn",
      url: "https://www.linkedin.com/in/seu-usuario/",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      `
    },
    {
      chaves: ["ig", "instagram"],
      nome: "Instagram",
      url: "https://www.instagram.com/seu-usuario/",
      svg: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
        </svg>
      `
    }
  ];

  const linksRodape = Array.from(document.querySelectorAll(".footer-social a"));
  let substituiuRodape = false;

  linksRodape.forEach((link) => {
    const texto = (link.getAttribute("aria-label") || link.textContent || "").trim().toLowerCase();
    const rede = redesRodape.find((item) => item.chaves.includes(texto));
    if (rede) {
      link.innerHTML = rede.svg;
      link.setAttribute("aria-label", rede.nome);
      substituiuRodape = true;
    }
  });

  if (!substituiuRodape) {
    let caixaSocial = document.querySelector(".footer-social");
    const containerFooter = document.querySelector(".footer-container");

    if (!caixaSocial && containerFooter) {
      caixaSocial = document.createElement("div");
      caixaSocial.className = "footer-social";
      containerFooter.appendChild(caixaSocial);
    }

    if (caixaSocial) {
      caixaSocial.innerHTML = redesRodape
        .map(
          (rede) => `
          <a href="${rede.url}" target="_blank" rel="noopener noreferrer" aria-label="${rede.nome}">
            ${rede.svg}
          </a>
        `
        )
        .join("");
    }
  }
});