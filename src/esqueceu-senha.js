window.onload = function (e) {

    let botao = document.getElementById("botao");

    let txtEmail = this.document.getElementById("txtEmail");

    botao.addEventListener('click', function (e) {

        e.preventDefault();

        let email = txtEmail.value;

        if (email == "") {
            exibirMensagemErro("Informe o email.");
          
        }
        else {
            recuperarEmail(email);
        }
    });
    function recuperarEmail(email) {

        var data = JSON.stringify({
            "email": email
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                let esqueceuSenhaResult = JSON.parse(this.responseText);

                if (esqueceuSenhaResult.sucesso) {
                    alert("Senha recuperada com sucesso");
                }
                else {
                    exibirMensagemErro(esqueceuSenhaResult.mensagem);
                }
                
            }
        });

        xhr.open("POST", "https://localhost:44397/api/usuario/esqueceuSenha");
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