const formulario = document.getElementById("formCadastro");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const senha = document.getElementById("senha");

const mensagem = document.getElementById("mensagem");
const listaCadastros = document.getElementById("listaCadastros");

// Recupera os cadastros salvos
let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

// Mostra os cadastros na tela
function mostrarCadastros() {

    listaCadastros.innerHTML = "";

    cadastros.forEach(function(cadastro) {

        const item = document.createElement("li");

        item.textContent = cadastro.nome + " - " + cadastro.email;

        listaCadastros.appendChild(item);

    });

}

// Realiza o cadastro
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Verifica se todos os campos foram preenchidos
    if (
        nome.value.trim() === "" ||
        email.value.trim() === "" ||
        senha.value === ""
    ) {

        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";

        return;
    }

    // Verifica se o e-mail é válido
    if (!email.checkValidity()) {

        mensagem.textContent = "Digite um e-mail válido!";
        mensagem.style.color = "red";

        return;
    }

    // Verifica o tamanho da senha
    if (senha.value.length < 8) {

        mensagem.textContent = "A senha deve ter pelo menos 8 caracteres!";
        mensagem.style.color = "red";

        return;
    }

    // Verifica se o e-mail já foi cadastrado
    const emailExistente = cadastros.some(function(cadastro) {
        return cadastro.email.toLowerCase() === email.value.trim().toLowerCase();
    });

    if (emailExistente) {

        mensagem.textContent = "Este e-mail já está cadastrado!";
        mensagem.style.color = "red";

        return;
    }

    // Cria um novo cadastro
    const novoCadastro = {
        nome: nome.value.trim(),
        email: email.value.trim()
    };

    // Adiciona à lista
    cadastros.push(novoCadastro);

    // Salva no LocalStorage
    localStorage.setItem("cadastros", JSON.stringify(cadastros));

    // Exibe mensagem de sucesso
    mensagem.textContent = "Cadastro realizado com sucesso!";
    mensagem.style.color = "green";

    // Limpa os campos
    formulario.reset();

    // Atualiza a lista de cadastros
    mostrarCadastros();

});

// Exibe os cadastros ao abrir a página
mostrarCadastros();