window.onload = function (e) {


  let botao = document.getElementById("botao");

  let seuEmail = document.getElementById("seuEmail");

  let senhaUsuário = document.getElementById("senhaUsuário");

  seuEmail.focus();

  botao.addEventListener('click', function (e) {

    e.preventDefault();

    let email = seuEmail.value;

    let senha = senhaUsuário.value;

    if (email == "") {
      exibirMensagemErro("E-mail obrigatório!");
    }
    else if (senha == "") {
      exibirMensagemErro("Senha obrigatória!");
    }
    else {
      fazerLogin(email, senha);
    }
  });
  function fazerLogin(email, senha) {

    var data = JSON.stringify({
      "email": email,
      "senha": senha
    });

    var xhr = new XMLHttpRequest();
    xhr.withCredentials = true;

    xhr.addEventListener("readystatechange", function () {
      if (this.readyState === 4) {

        let Result = JSON.parse(this.responseText);

        if (Result.sucesso) {
          localStorage.setItem("usuarioGuid", Result.usuarioGuid);

          window.location.href = "home.html";
        }
        else {
          exibirMensagemErro(Result.mensagem);
        }
      }
    });

    xhr.open("POST", "https://localhost:44397/api/usuario/login");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.send(data);

  }
  function exibirMensagemErro(mensagem) {

    let spnErro = document.getElementById("spnErro");

    spnErro.innerText = mensagem;
    spnErro.style.display = "block";

    setTimeout(function () {
      spnErro.style.display = "none";
    }, 5000);
  }
}