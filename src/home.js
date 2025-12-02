window.onload = function (e) {

    let usuarioGuid = localStorage.getItem("usuarioGuid");

    //se o usuario n estiver logado, tirar imediatamente, isso se chama controle de acesso
    if (usuarioGuid == null) {
        window.location.href = "login.html";
    }
    else {
        obterUsuario(usuarioGuid);
    }

    //aqui damos funcionalidade para o link ter função de sair
    var sair = document.getElementById("linkSair");

    sair.addEventListener('click', function (e){

        localStorage.removeItem("usuarioGuid");

        window.location.href = "login.html";

    });    

    //esse é as três listinhas e damos funcionalidades a elas
    var icon  = document.querySelector(".icon");

    //Evento do botão
    icon.addEventListener('click', function (e) {

        //Aqui estão todos os menus
        var menu = document.querySelector(".topnav");

        if(menu.className == "topnav") {
            //aqui estamos dando uma nova classe OPEN
            menu.className += " open";
        }
        else{
            menu.className = "topnav";
        }
    });

    function obterUsuario(usuarioGuid) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var result = JSON.parse(this.responseText);

                if (result.sucesso) {
                    //sucesso
                    var spnMensagem = document.getElementById("spnMensagem");

                    spnMensagem.innerText = "Bem-vindo ao Sistema " + result.nome
                }
                else {
                    window.location.href = "login.html";
                }
            }
        });

        xhr.open("GET", "https://localhost:44397/api/usuario/ObterUsuario?usuarioGuid=" + usuarioGuid);
        

        xhr.send();
    }
}