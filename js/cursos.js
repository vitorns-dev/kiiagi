let chaveDaArea = new URLSearchParams(window.location.search).get("area");

if (chaveDaArea === null) {
  const dados = JSON.parse(localStorage.getItem("kiiagi_resultado"));
  if (dados !== null) {
    chaveDaArea = dados.area;
  }
}

function criarCard(curso, numeroDoNivel) {
  return (
    '<article class="curso">' +
    '<div class="curso__topo"><span class="curso__icone">N' + numeroDoNivel + "</span><h3>" + curso.nome + "</h3></div>" +
    '<p class="curso__instituicao">' + curso.instituicao + "</p>" +
    '<dl class="curso__info">' +
    "<div><dt>Local</dt><dd>" + curso.local + "</dd></div>" +
    "<div><dt>Modalidade</dt><dd>" + curso.modalidade + "</dd></div>" +
    "<div><dt>Duração</dt><dd>" + curso.duracao + "</dd></div>" +
    "</dl>" +
    '<a class="curso__botao" href="' + curso.link + '" target="_blank" rel="noopener">Ver página oficial</a>' +
    "</article>"
  );
}

function criarNivel(numeroDoNivel, nivel, cursos) {
  let cards = "";
  for (let i = 0; i < cursos.length; i++) {
    cards += criarCard(cursos[i], numeroDoNivel);
  }
  if (cursos.length === 0) {
    cards = '<p class="cursos__vazio">Ainda estamos conferindo cursos reais desta categoria.</p>';
  }

  return (
    '<section class="nivel">' +
    '<div class="nivel__cabecalho">' +
    '<div class="nivel__titulo">' +
    '<span class="nivel__numero">' + numeroDoNivel + "</span>" +
    '<div class="nivel__textos"><span class="nivel__etiqueta">NÍVEL ' + numeroDoNivel + "</span>" +
    "<h2>" + nivel.titulo + "</h2><p>" + nivel.desc + "</p></div>" +
    "</div>" +
    '<div class="setas">' +
    '<button class="seta seta-voltar" aria-label="Cursos anteriores">‹</button>' +
    '<button class="seta seta-avancar" aria-label="Próximos cursos">›</button>' +
    "</div></div>" +
    '<div class="carrossel">' + cards + "</div>" +
    "</section>"
  );
}

function ativarCarrossel(nivel) {
  const faixa = nivel.querySelector(".carrossel");
  const botaoVoltar = nivel.querySelector(".seta-voltar");
  const botaoAvancar = nivel.querySelector(".seta-avancar");

  botaoVoltar.addEventListener("click", function () {
    faixa.scrollLeft -= 364;
  });
  botaoAvancar.addEventListener("click", function () {
    faixa.scrollLeft += 364;
  });
}

function montarTela() {
  const area = areas[chaveDaArea];
  const cursosDaArea = cursosPorArea[chaveDaArea];
  document.title = "Cursos de " + area.nome + " – Kiiagi";
  document.getElementById("cur-titulo").textContent = "Construa seu caminho na área de " + area.nome;
  document.getElementById("cur-desc").textContent = cursosDaArea.descricao;

  const lugar = document.getElementById("cur-niveis");
  for (let i = 0; i < niveisCursos.length; i++) {
    lugar.innerHTML += criarNivel(i + 1, niveisCursos[i], cursosDaArea.niveis[i]);
  }

  const niveis = lugar.querySelectorAll(".nivel");
  for (let i = 0; i < niveis.length; i++) {
    ativarCarrossel(niveis[i]);
  }
}

if (areas[chaveDaArea] === undefined) {
  window.location.href = "teste-vocacional.html";
} else {
  montarTela();
}
