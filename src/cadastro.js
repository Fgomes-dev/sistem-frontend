window.onload = function (e) {

    let botao = document.getElementById("botao");

    let txtNome = document.getElementById("txtNome");

    let txtSobreNome = document.getElementById("txtSobreNome");

    let txtEmail = document.getElementById("txtEmail");

    let txtTelefone = document.getElementById("txtTelefone");

    let slcgereno = document.getElementById("slcgereno");

    let txtSenha = document.getElementById("txtSenha");

    txtNome.focus();
    txtNome.value="";
    txtSobreNome.value="";
    txtEmail.value="";
    txtTelefone.value="";
    slcgereno.value="";
    txtSenha.value="";
    botao.addEventListener('click', function (e) {

        e.preventDefault();

        let nome = txtNome.value;

        let sobrenome = txtSobreNome.value;

        let email = txtEmail.value;

        let telefone = txtTelefone.value;

        let genero = slcgereno.value;

        let senha = txtSenha.value;

        if (nome == "" ||
            sobrenome == "" ||
            email == "" ||
            telefone == "" ||
            senha == "" ||
            genero == "") {

            let mensagem = "Os campos acima são obrigatórios."
            exibirMensagemErro(mensagem);
        }
        else {
            fazerCadastro(nome, sobrenome, email, telefone, genero, senha);
        }
    });
    function fazerCadastro(nome, sobrenome, email, telefone, genero, senha) {

        var data = JSON.stringify({
            "nome": nome,
            "sobrenome": sobrenome,
            "email": email,
            "telefone": telefone,
            "genero": genero,
            "senha": senha
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                let result = JSON.parse(this.responseText);

                if (result.sucesso) {
                   
                    localStorage.setItem("usuarioGuid", result.usuarioGuid);

                    window.location.href = "home.html";

                }
                else {
                    exibirMensagemErro(result.mensagem);
                }
            }
        });

        xhr.open("POST", "https://localhost:44397/api/usuario/cadastro");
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