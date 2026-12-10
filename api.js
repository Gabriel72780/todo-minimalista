var API_URL = "https://todo-api-0hhb.onrender.com/api";


function pegarToken() {
  return localStorage.getItem("token");
}


function salvarLogin(token, usuario) {
  localStorage.setItem("token", token);
  localStorage.setItem("usuario", usuario);
}


function sair() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  window.location.href = "index.html";
}


function montarCabecalhos() {
  var cabecalhos = {
    "Content-Type": "application/json"
  };

  var token = pegarToken();
  if (token) {
    cabecalhos["Authorization"] = "Bearer " + token;
  }

  return cabecalhos;
}


async function chamarApi(caminho, metodo, dados) {
  var opcoes = {
    method: metodo,
    headers: montarCabecalhos()
  };

  
  if (dados) {
    opcoes.body = JSON.stringify(dados);
  }

  var resposta = await fetch(API_URL + caminho, opcoes);

  
  if (resposta.status == 204) {
    return null;
  }

  var texto = await resposta.text();
  var resultado = null;
  if (texto) {
    try {
      resultado = JSON.parse(texto);
    } catch (e) {
      
      resultado = null;
    }
  }

  if (!resposta.ok) {
    throw new Error(pegarMensagemDeErro(resultado, resposta.status));
  }

  return resultado;
}


function pegarMensagemDeErro(resultado, status) {
  if (resultado && resultado.detail) {
    return resultado.detail;
  }
  if (resultado && resultado.error) {
    return resultado.error;
  }
  if (resultado && typeof resultado == "object") {
    
    var mensagens = [];
    for (var campo in resultado) {
      mensagens.push(campo + ": " + resultado[campo]);
    }
    if (mensagens.length > 0) {
      return mensagens.join(" | ");
    }
  }
  return "Erro " + status + " ao falar com a API.";
}


function cadastrar(usuario, email, senha) {
  return chamarApi("/register/", "POST", {
    username: usuario,
    email: email,
    password: senha
  });
}

function entrar(usuario, senha) {
  return chamarApi("/login/", "POST", {
    username: usuario,
    password: senha
  });
}


function listarTarefas() {
  return chamarApi("/tasks/", "GET");
}

function criarTarefa(titulo) {
  return chamarApi("/tasks/", "POST", {
    title: titulo,
    description: "",
    done: false
  });
}

function marcarTarefa(id, feita) {
  return chamarApi("/tasks/" + id + "/", "PATCH", {
    done: feita
  });
}

function editarTarefa(id, novoTitulo) {
  return chamarApi("/tasks/" + id + "/", "PATCH", {
    title: novoTitulo
  });
}

function excluirTarefa(id) {
  return chamarApi("/tasks/" + id + "/", "DELETE");
}
