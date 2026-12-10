var formulario = document.getElementById("form-cadastro");
var mensagem = document.getElementById("mensagem");
var botao = document.getElementById("botao-cadastrar");

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  var usuario = document.getElementById("usuario").value.trim();
  var email = document.getElementById("email").value.trim();
  var senha = document.getElementById("senha").value;

  botao.disabled = true;
  botao.textContent = "Criando conta...";
  mensagem.textContent = "Aguarde, o servidor pode demorar um pouco para acordar.";
  mensagem.className = "mensagem";

  try {
    var resposta = await cadastrar(usuario, email, senha);

    
    salvarLogin(resposta.token, usuario);
    mensagem.textContent = "Conta criada! Abrindo suas tarefas...";
    mensagem.className = "mensagem sucesso";

    setTimeout(function () {
      window.location.href = "tarefas.html";
    }, 1000);
  } catch (erro) {
    mensagem.textContent = erro.message;
    mensagem.className = "mensagem erro";
    botao.disabled = false;
    botao.textContent = "Criar conta";
  }
});
