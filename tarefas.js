if (!pegarToken()) {
  window.location.href = "index.html";
}

var lista = document.getElementById("lista");
var mensagem = document.getElementById("mensagem");
var formulario = document.getElementById("form-tarefa");
var campoTitulo = document.getElementById("titulo");
var totalAbertas = document.getElementById("total-abertas");
var totalFeitas = document.getElementById("total-feitas");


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

  
  totalFeitas.textContent = feitas;
  totalAbertas.textContent = tarefas.length - feitas;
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

  var botaoEditar = document.createElement("button");
  botaoEditar.className = "acao";
  botaoEditar.textContent = "Editar";
  botaoEditar.addEventListener("click", function () {
    comecarEdicao(item, tarefa);
  });

  var botaoExcluir = document.createElement("button");
  botaoExcluir.className = "acao excluir";
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.addEventListener("click", function () {
    apagarTarefa(tarefa.id);
  });

  item.appendChild(caixa);
  item.appendChild(texto);
  item.appendChild(botaoEditar);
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


function comecarEdicao(item, tarefa) {
  var texto = item.querySelector(".texto");

  var campo = document.createElement("input");
  campo.type = "text";
  campo.className = "campo-editar";
  campo.value = tarefa.title;

  item.replaceChild(campo, texto);
  campo.focus();

  
  campo.addEventListener("keydown", function (evento) {
    if (evento.key == "Enter") {
      salvarEdicao(tarefa.id, campo.value.trim());
    }
    if (evento.key == "Escape") {
      carregarTarefas();
    }
  });

  
  campo.addEventListener("blur", function () {
    salvarEdicao(tarefa.id, campo.value.trim());
  });
}


var salvando = false;

async function salvarEdicao(id, novoTitulo) {
  
  if (salvando) {
    return;
  }

  if (novoTitulo == "") {
    carregarTarefas();
    return;
  }

  salvando = true;
  try {
    await editarTarefa(id, novoTitulo);
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
  salvando = false;
  carregarTarefas();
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
