if (!pegarToken()) {
  window.location.href = "index.html";
}

var lista = document.getElementById("lista");
var mensagem = document.getElementById("mensagem");
var formulario = document.getElementById("form-tarefa");
var campoTitulo = document.getElementById("titulo");
var contador = document.getElementById("contador");


document.getElementById("nome-usuario").textContent = localStorage.getItem("usuario");


document.getElementById("botao-sair").addEventListener("click", sair);


async function carregarTarefas() {
  mensagem.textContent = "Carregando tarefas...";

  try {
    var tarefas = await listarTarefas();
    mostrarTarefas(tarefas);
    mensagem.textContent = "";
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}


function mostrarTarefas(tarefas) {
  lista.innerHTML = "";

  if (tarefas.length == 0) {
    lista.innerHTML = '<li class="vazio">Nenhuma tarefa ainda. Escreva uma acima.</li>';
  }

  var feitas = 0;

  for (var i = 0; i < tarefas.length; i++) {
    var tarefa = tarefas[i];
    if (tarefa.done) {
      feitas++;
    }
    lista.appendChild(criarItem(tarefa));
  }

  contador.textContent = feitas + " de " + tarefas.length + " concluídas";
}


function criarItem(tarefa) {
  var item = document.createElement("li");
  item.className = "tarefa";
  if (tarefa.done) {
    item.className = "tarefa feita";
  }

  var caixa = document.createElement("input");
  caixa.type = "checkbox";
  caixa.checked = tarefa.done;
  caixa.addEventListener("change", function () {
    alternarTarefa(tarefa.id, caixa.checked);
  });

  var texto = document.createElement("span");
  texto.className = "texto";
  texto.textContent = tarefa.title;

  var botaoExcluir = document.createElement("button");
  botaoExcluir.className = "excluir";
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.addEventListener("click", function () {
    apagarTarefa(tarefa.id);
  });

  item.appendChild(caixa);
  item.appendChild(texto);
  item.appendChild(botaoExcluir);

  return item;
}


formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  var titulo = campoTitulo.value.trim();
  if (titulo == "") {
    return;
  }

  mensagem.textContent = "Salvando...";

  try {
    await criarTarefa(titulo);
    campoTitulo.value = "";
    carregarTarefas();
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
});


async function alternarTarefa(id, feita) {
  try {
    await marcarTarefa(id, feita);
    carregarTarefas();
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

async function apagarTarefa(id) {
  try {
    await excluirTarefa(id);
    carregarTarefas();
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

carregarTarefas();
