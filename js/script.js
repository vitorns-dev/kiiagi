document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. MENU MOBILE (HEADER COMPARTILHADO)
     ========================================================= */
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const aberto = navMenu.classList.toggle("aberto");
      menuToggle.classList.toggle("aberto", aberto);
      menuToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
      menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("aberto");
        menuToggle.classList.remove("aberto");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  /* =========================================================
     2. TESTE VOCACIONAL (GANCHOS: #quiz-box, #quiz-resultado)
     ========================================================= */
  const quizBox = document.getElementById("quiz-box");
  const quizPergunta = document.getElementById("quiz-pergunta");
  const quizOpcoes = document.getElementById("quiz-opcoes");
  const quizResultado = document.getElementById("quiz-resultado");

  if (quizBox && quizPergunta && quizOpcoes && quizResultado) {
    // Perguntas e alternativas idênticas aos prints do Figma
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
        rotulo: "Atividade com maior facilidade",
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

    // Perfis de resultado baseados no Figma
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
        linkCursos: "carreira.html"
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
        linkCursos: "carreira.html"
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
        linkCursos: "carreira.html"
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
        linkCursos: "carreira.html"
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
        linkCursos: "carreira.html"
      }
    };

    let indiceAtual = 0;
    let pontuacao = { tech: 0, saude: 0, design: 0, gestao: 0, ciencia: 0 };
    let respostasEscolhidas = [];

    function renderizarPergunta() {
      const atual = perguntas[indiceAtual];
      quizPergunta.textContent = atual.titulo;
      quizOpcoes.innerHTML = "";

      atual.opcoes.forEach((opcao) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "btn-opcao-teste";
        botao.textContent = opcao.texto;

        botao.addEventListener("click", () => {
          pontuacao[opcao.area] += 1;
          respostasEscolhidas.push({
            rotulo: atual.rotulo,
            resposta: opcao.texto
          });

          indiceAtual += 1;

          if (indiceAtual < perguntas.length) {
            renderizarPergunta();
          } else {
            exibirResultado();
          }
        });

        quizOpcoes.appendChild(botao);
      });
    }

    function exibirResultado() {
      // Descobre a área com maior pontuação (em caso de empate, prioriza a 1ª escolha)
      let areaVencedora = "tech";
      let maiorNota = -1;

      for (const area in pontuacao) {
        if (pontuacao[area] > maiorNota) {
          maiorNota = pontuacao[area];
          areaVencedora = area;
        }
      }

      const perfil = perfis[areaVencedora];

      // Salva no navegador caso a página de perfil queira exibir depois
      try {
        localStorage.setItem(
          "kiiagi_resultado_teste",
          JSON.stringify({
            area: areaVencedora,
            titulo: perfil.titulo,
            respostas: respostasEscolhidas
          })
        );
      } catch (e) {
        // Ignora se o navegador bloquear localStorage
      }

      const itensMotivosHTML = respostasEscolhidas
        .map(
          (item) => `
          <div class="passo-item" style="align-items: center;">
            <span class="passo-numero" style="width: 26px; height: 26px; font-size: 0.8rem;">✓</span>
            <div class="passo-texto">
              <p style="font-size: 0.78rem; margin-bottom: 1px;">${item.rotulo}</p>
              <h3 style="font-size: 0.94rem;">${item.resposta}</h3>
            </div>
          </div>
        `
        )
        .join("");

      const tagsHabilidadesHTML = perfil.habilidades
        .map(
          (hab) => `
          <span style="
            display: inline-block;
            padding: 5px 12px;
            border: 1px solid #B82932;
            border-radius: 999px;
            font-size: 0.8rem;
            font-weight: 600;
            color: #1E1E1E;
            background: #FFFFFF;
          ">${hab}</span>
        `
        )
        .join("");

      quizBox.style.display = "none";
      quizResultado.style.display = "block";

      quizResultado.innerHTML = `
        <div class="caixa-branca-grande" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; align-items: start;">
          <div>
            <h2 style="color: #B82932; font-size: 1.75rem; font-weight: 800; line-height: 1.2; margin-bottom: 14px;">
              ${perfil.titulo}
            </h2>
            <p style="color: #4B4F56; font-size: 0.94rem; margin-bottom: 24px;">
              ${perfil.descricao}
            </p>
            <h3 style="color: #B82932; font-size: 1.02rem; font-weight: 800; margin-bottom: 14px;">
              Por que essa área combina com você
            </h3>
            <div class="lista-passos" style="gap: 14px;">
              ${itensMotivosHTML}
            </div>
          </div>

          <div style="border: 1.5px solid #B82932; border-radius: 14px; padding: 24px; background: #FFFDFD;">
            <h3 style="color: #B82932; font-size: 1rem; font-weight: 800; text-align: center; margin-bottom: 16px;">
              Habilidades e características
            </h3>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 18px;">
              ${tagsHabilidadesHTML}
            </div>
            <p style="font-size: 0.78rem; color: #545861; text-align: center; margin-bottom: 18px;">
              Perfil identificado conforme as respostas ao teste.
            </p>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <a href="${perfil.linkCursos}" class="btn-pill-carmim" style="width: 100%; text-align: center;">
                Ver cursos para essa área
              </a>
              <button type="button" id="btn-refazer-teste" class="btn-pill-outline" style="width: 100%;">
                Refazer o teste
              </button>
            </div>
          </div>
        </div>
      `;

      const btnRefazer = document.getElementById("btn-refazer-teste");
      if (btnRefazer) {
        btnRefazer.addEventListener("click", reiniciarTeste);
      }
    }

    function reiniciarTeste() {
      indiceAtual = 0;
      pontuacao = { tech: 0, saude: 0, design: 0, gestao: 0, ciencia: 0 };
      respostasEscolhidas = [];
      quizResultado.style.display = "none";
      quizResultado.innerHTML = "";
      quizBox.style.display = "block";
      renderizarPergunta();
    }

    // Inicia automaticamente na Pergunta 1
    renderizarPergunta();
  }

  /* =========================================================
     3. FORMULÁRIO DE CONTATO ASSÍNCRONO (GANCHO: #form-contato)
     ========================================================= */
  const formContato = document.getElementById("form-contato");
  const btnEnviar = document.getElementById("btn-enviar");
  const statusEnvio = document.getElementById("status-envio");

  if (formContato) {
    formContato.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (btnEnviar) {
        btnEnviar.disabled = true;
        btnEnviar.textContent = "Enviando...";
      }

      try {
        const response = await fetch(formContato.action, {
          method: formContato.method || "POST",
          body: new FormData(formContato),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          formContato.reset();
          if (statusEnvio) {
            statusEnvio.style.display = "block";
            statusEnvio.style.color = "#1B7A3E";
            statusEnvio.textContent = "Mensagem enviada com sucesso! Em breve retornaremos.";
          }
        } else {
          throw new Error("Erro ao enviar");
        }
      } catch (error) {
        if (statusEnvio) {
          statusEnvio.style.display = "block";
          statusEnvio.style.color = "#B82932";
          statusEnvio.textContent = "Não foi possível enviar agora. Tente novamente em instantes.";
        }
      } finally {
        if (btnEnviar) {
          btnEnviar.disabled = false;
          btnEnviar.textContent = "Enviar mensagem";
        }
      }
    });
  }
});