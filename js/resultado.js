const dados = JSON.parse(localStorage.getItem("kiiagi_resultado"));

function preencherLista(idDoLugar, textos, tag, classe) {
  const lugar = document.getElementById(idDoLugar);
  for (let i = 0; i < textos.length; i++) {
    const item = document.createElement(tag);
    item.className = classe;
    item.textContent = textos[i];
    lugar.appendChild(item);
  }
}

function montarResultado() {
  const area = areas[dados.area];
  document.getElementById("res-titulo").textContent = area.nome;
  document.getElementById("res-desc").textContent = area.descricao;

  const motivos = document.getElementById("res-motivos");
  let total = 0;
  for (let i = 0; i < dados.respostas.length; i++) {
    if (dados.areaDeCadaResposta[i] === dados.area && total < 3) {
      const resposta = perguntas[i].alternativas[dados.respostas[i]];
      motivos.innerHTML +=
        '<div class="motivo"><span class="motivo__check"></span><div>' +
        "<small>" + rotulosMotivos[i] + "</small><b>" + resposta + "</b></div></div>";
      total++;
    }
  }

  preencherLista("res-habilidades", area.habilidades, "span", "chip");
  preencherLista("res-tecnologias", area.tecnologias, "span", "chip");
  preencherLista("res-especializacoes", area.especializacoes, "li", "");
  document.getElementById("res-cursos").href = "cursos.html?area=" + dados.area;

  const lugarDosCards = document.getElementById("res-areas");
  for (const chave in areas) {
    if (chave === dados.area) {
      continue;
    }
    const outra = areas[chave];
    let atividades = "";
    for (let i = 0; i < outra.atividades.length; i++) {
      atividades += "<li>" + outra.atividades[i] + "</li>";
    }
    lugarDosCards.innerHTML +=
      '<article class="area-card">' +
      '<div class="area-card__topo"><span class="area-card__icone">' + outra.icone + "</span>" +
      "<h3>" + outra.nome + "</h3></div>" +
      "<p>" + outra.resumo + "</p>" +
      "<h4>Principais atividades</h4>" +
      "<ul>" + atividades + "</ul>" +
      '<a class="btn-area" href="cursos.html?area=' + chave + '">Conhecer área</a>' +
      "</article>";
  }
}

if (dados === null) {
  window.location.href = "teste-vocacional.html";
} else {
  montarResultado();
}
