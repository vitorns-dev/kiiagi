const tituloEl = document.getElementById("pergunta-titulo");
const opcoesEl = document.getElementById("opcoes");
const contadorEl = document.getElementById("contador");
const barraEl = document.getElementById("barra-progresso");
const btnProxima = document.getElementById("btn-proxima");

let atual = 0;
const respostas = [];

function mostrarPergunta() {
  const pergunta = perguntas[atual];
  tituloEl.textContent = pergunta.titulo;
  opcoesEl.innerHTML = "";

  for (let i = 0; i < pergunta.alternativas.length; i++) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "opcao";
    botao.textContent = pergunta.alternativas[i];
    if (respostas[atual] === i) {
      botao.classList.add("selecionada");
    }
    botao.addEventListener("click", function () {
      selecionar(i);
    });
    opcoesEl.appendChild(botao);
  }

  contadorEl.textContent = "Pergunta " + (atual + 1) + " de " + perguntas.length;
  barraEl.style.width = ((atual + 1) / perguntas.length) * 100 + "%";

  if (atual === perguntas.length - 1) {
    btnProxima.textContent = "Ver resultado";
  } else {
    btnProxima.textContent = "Próxima";
  }
  btnProxima.disabled = respostas[atual] === undefined;
}

function selecionar(indice) {
  respostas[atual] = indice;
  const botoes = opcoesEl.querySelectorAll(".opcao");
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("selecionada");
  }
  botoes[indice].classList.add("selecionada");
  btnProxima.disabled = false;
}

function finalizar() {
  const areaDeCadaResposta = [];
  for (let i = 0; i < respostas.length; i++) {
    const area = adicionarPonto(i + 1, respostas[i]);
    areaDeCadaResposta.push(area);
  }

  let resultado = "backend";
  for (const area in pontos) {
    if (pontos[area] > pontos[resultado]) {
      resultado = area;
    }
  }

  const dados = {
    area: resultado,
    respostas: respostas,
    areaDeCadaResposta: areaDeCadaResposta,
  };
  localStorage.setItem("kiiagi_resultado", JSON.stringify(dados));
  window.location.href = "resultado.html";
}

btnProxima.addEventListener("click", function () {
  if (respostas[atual] === undefined) {
    return;
  }
  if (atual < perguntas.length - 1) {
    atual++;
    mostrarPergunta();
  } else {
    finalizar();
  }
});

mostrarPergunta();
