
const perguntas = [
  {
    titulo: "Qual dessas atividades você teria mais interesse em realizar?",
    alternativas: [
      "Criar a lógica que faz um sistema funcionar",
      "Montar as telas e páginas que as pessoas usam",
      "Construir um sistema completo, do início ao fim",
      "Desenvolver aplicativos para celular",
      "Organizar e guardar grandes volumes de informação",
    ],
  },
  {
    titulo: "Em qual atividade você acredita ter mais facilidade?",
    alternativas: [
      "Entender como as partes de um sistema se conectam",
      "Pensar em como um app se comporta no celular",
      "Manter dados organizados e sem erros",
      "Analisar números e encontrar padrões",
      "Cuidar do visual e da organização de uma página",
    ],
  },
  {
    titulo: "Qual ambiente de trabalho você prefere?",
    alternativas: [
      "Um setor que cuida dos dados da empresa",
      "Um laboratório ou ambiente de pesquisa",
      "Um time que testa ideias com inteligência artificial",
      "Um time que entrega produtos completos",
      "Uma equipe focada em aplicativos do dia a dia",
    ],
  },
  {
    titulo: "O que mais chama a sua atenção na tecnologia?",
    alternativas: [
      "Máquinas que aprendem e tomam decisões",
      "Proteger pessoas e empresas contra ataques",
      "Ter um app no bolso que resolve problemas",
      "Guardar e consultar informações rapidamente",
      "Descobrir respostas escondidas nos dados",
    ],
  },
  {
    titulo: "Que tipo de desafio você gostaria de resolver?",
    alternativas: [
      "Garantir que redes e servidores nunca saiam do ar",
      "Fazer uma consulta de dados rodar mais rápido",
      "Prever o que vai acontecer a partir de dados passados",
      "Ensinar um computador a reconhecer imagens ou textos",
      "Descobrir como um invasor entraria em um sistema",
    ],
  },
  {
    titulo: "Como você prefere trabalhar com informações?",
    alternativas: [
      "Estudando dados para chegar a conclusões",
      "Treinando modelos para automatizar tarefas",
      "Investigando falhas e riscos de segurança",
      "Configurando e monitorando redes e equipamentos",
      "Levantando requisitos e planejando o software",
    ],
  },
  {
    titulo: "Qual projeto você toparia começar amanhã?",
    alternativas: [
      "Um sistema de proteção de contas e senhas",
      "Uma rede de computadores para uma escola",
      "Um plano de testes e melhorias para um software",
      "Uma API que conecta diferentes serviços",
      "Um assistente que conversa e responde perguntas",
    ],
  },
  {
    titulo: "O que te daria mais orgulho?",
    alternativas: [
      "Entregar um software bem planejado e sem falhas",
      "Ver um serviço rodando rápido e seguro nos bastidores",
      "Ver uma tela que você criou sendo usada por todos",
      "Impedir uma tentativa de invasão",
      "Deixar tudo funcionando para milhares de pessoas",
    ],
  },
  {
    titulo: "Em um projeto em grupo, qual papel você assumiria?",
    alternativas: [
      "Cuidar da aparência e da facilidade de uso",
      "Fazer um pouco de tudo, do visual à lógica",
      "Cuidar dos servidores, redes e acessos",
      "Organizar as etapas e documentar o que será feito",
      "Programar as regras e a lógica do sistema",
    ],
  },
  {
    titulo: "Qual frase mais combina com você?",
    alternativas: [
      "Gosto de ver meu trabalho funcionando no celular das pessoas",
      "Gosto de entender bem o problema antes de começar",
      "Gosto de resolver problemas lógicos e complexos",
      "Gosto de ver o resultado do meu trabalho na tela",
      "Gosto de dominar várias partes de um projeto",
    ],
  },
];

const pontos = { backend: 0, frontend: 0, fullstack: 0, mobile: 0, banco: 0, ciencia: 0, ia: 0, ciber: 0, infra: 0, analise: 0 };

function adicionarPonto(numeroPergunta, alternativa) {
  let area;
  switch (numeroPergunta) {
    case 1:
      switch (alternativa) {
        case 0: pontos.backend++; area = "backend"; break;
        case 1: pontos.frontend++; area = "frontend"; break;
        case 2: pontos.fullstack++; area = "fullstack"; break;
        case 3: pontos.mobile++; area = "mobile"; break;
        case 4: pontos.banco++; area = "banco"; break;
      }
      break;
    case 2:
      switch (alternativa) {
        case 0: pontos.fullstack++; area = "fullstack"; break;
        case 1: pontos.mobile++; area = "mobile"; break;
        case 2: pontos.banco++; area = "banco"; break;
        case 3: pontos.ciencia++; area = "ciencia"; break;
        case 4: pontos.frontend++; area = "frontend"; break;
      }
      break;
    case 3:
      switch (alternativa) {
        case 0: pontos.banco++; area = "banco"; break;
        case 1: pontos.ciencia++; area = "ciencia"; break;
        case 2: pontos.ia++; area = "ia"; break;
        case 3: pontos.fullstack++; area = "fullstack"; break;
        case 4: pontos.mobile++; area = "mobile"; break;
      }
      break;
    case 4:
      switch (alternativa) {
        case 0: pontos.ia++; area = "ia"; break;
        case 1: pontos.ciber++; area = "ciber"; break;
        case 2: pontos.mobile++; area = "mobile"; break;
        case 3: pontos.banco++; area = "banco"; break;
        case 4: pontos.ciencia++; area = "ciencia"; break;
      }
      break;
    case 5:
      switch (alternativa) {
        case 0: pontos.infra++; area = "infra"; break;
        case 1: pontos.banco++; area = "banco"; break;
        case 2: pontos.ciencia++; area = "ciencia"; break;
        case 3: pontos.ia++; area = "ia"; break;
        case 4: pontos.ciber++; area = "ciber"; break;
      }
      break;
    case 6:
      switch (alternativa) {
        case 0: pontos.ciencia++; area = "ciencia"; break;
        case 1: pontos.ia++; area = "ia"; break;
        case 2: pontos.ciber++; area = "ciber"; break;
        case 3: pontos.infra++; area = "infra"; break;
        case 4: pontos.analise++; area = "analise"; break;
      }
      break;
    case 7:
      switch (alternativa) {
        case 0: pontos.ciber++; area = "ciber"; break;
        case 1: pontos.infra++; area = "infra"; break;
        case 2: pontos.analise++; area = "analise"; break;
        case 3: pontos.backend++; area = "backend"; break;
        case 4: pontos.ia++; area = "ia"; break;
      }
      break;
    case 8:
      switch (alternativa) {
        case 0: pontos.analise++; area = "analise"; break;
        case 1: pontos.backend++; area = "backend"; break;
        case 2: pontos.frontend++; area = "frontend"; break;
        case 3: pontos.ciber++; area = "ciber"; break;
        case 4: pontos.infra++; area = "infra"; break;
      }
      break;
    case 9:
      switch (alternativa) {
        case 0: pontos.frontend++; area = "frontend"; break;
        case 1: pontos.fullstack++; area = "fullstack"; break;
        case 2: pontos.infra++; area = "infra"; break;
        case 3: pontos.analise++; area = "analise"; break;
        case 4: pontos.backend++; area = "backend"; break;
      }
      break;
    case 10:
      switch (alternativa) {
        case 0: pontos.mobile++; area = "mobile"; break;
        case 1: pontos.analise++; area = "analise"; break;
        case 2: pontos.backend++; area = "backend"; break;
        case 3: pontos.frontend++; area = "frontend"; break;
        case 4: pontos.fullstack++; area = "fullstack"; break;
      }
      break;
  }
  return area;
}
