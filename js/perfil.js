const campos = document.querySelectorAll("#form-perfil input");
const btnEditar = document.getElementById("btn-editar");
const btnCancelar = document.getElementById("btn-cancelar");

for (let i = 0; i < campos.length; i++) {
  const salvo = localStorage.getItem("perfil_" + campos[i].name);
  if (salvo !== null) {
    campos[i].value = salvo;
  }
}

btnEditar.addEventListener("click", function () {
  for (let i = 0; i < campos.length; i++) {
    campos[i].readOnly = false;
  }
  campos[0].focus();
});

btnCancelar.addEventListener("click", function () {
  window.location.reload();
});

document.getElementById("form-perfil").addEventListener("submit", function (evento) {
  evento.preventDefault();
  for (let i = 0; i < campos.length; i++) {
    localStorage.setItem("perfil_" + campos[i].name, campos[i].value);
    campos[i].readOnly = true;
  }
});

const painel = document.getElementById("vocacional");
const dados = JSON.parse(localStorage.getItem("kiiagi_resultado"));

if (dados === null) {
  painel.innerHTML =
    '<p class="vocacional__etiqueta">RESULTADO DO TESTE VOCACIONAL</p>' +
    "<p>Você ainda não fez o teste vocacional. Faça o teste para descobrir a área de TI que mais combina com você.</p>" +
    '<a class="btn-grande btn-grande--cheio" href="teste-vocacional.html">Fazer o teste</a>';
} else {
  const area = areas[dados.area];
  let atividades = "";
  for (let i = 0; i < area.atividades.length; i++) {
    atividades += "<li>" + area.atividades[i] + "</li>";
  }
  painel.innerHTML =
    '<div class="vocacional__grupo vocacional__grupo--titulo">' +
    '<p class="vocacional__etiqueta">RESULTADO DO TESTE VOCACIONAL</p>' +
    '<p class="vocacional__grande">Programação e Desenvolvimento de Sistemas</p></div>' +
    '<div class="vocacional__divisor"></div>' +
    '<div class="vocacional__grupo"><p class="vocacional__etiqueta">ÁREA ESCOLHIDA</p>' +
    '<p class="vocacional__area">' + area.nome + "</p><p>" + area.resumo + "</p></div>" +
    '<div class="vocacional__grupo"><h3>O que você pode fazer</h3><ul>' + atividades + "</ul></div>" +
    '<div class="vocacional__grupo"><h3>Onde esse caminho pode te levar</h3>' +
    '<p class="vocacional__carreiras">' + area.carreiras + "</p></div>" +
    '<a class="btn-grande btn-grande--cheio" href="cursos.html?area=' + dados.area + '">Ver cursos para essa área</a>' +
    '<a class="btn-grande btn-grande--vazio" href="teste-vocacional.html">Refazer o teste</a>';
}
