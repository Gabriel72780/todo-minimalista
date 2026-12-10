if (pegarToken()) {
  window.location.href = "tarefas.html";
}

var formulario = document.getElementById("form-login");
var mensagem = document.getElementById("mensagem");
var botao = document.getElementById("botao-entrar");

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  var usuario = document.getElementById("usuario").value.trim();
  var senha = document.getElementById("senha").value;

  botao.disabled = true;
  botao.textContent = "Entrando...";
  mensagem.textContent = "Aguarde, o servidor pode demorar um pouco para acordar.";
  mensagem.className = "mensagem";

  try {
    var resposta = await entrar(usuario, senha);
    salvarLogin(resposta.token, usuario);
    window.location.href = "tarefas.html";
  } catch (erro) {
    mensagem.textContent = erro.message;
    mensagem.className = "mensagem erro";
  }

  botao.disabled = false;
  botao.textContent = "Entrar";
});
