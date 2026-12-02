
function cadastro() {

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmarSenha").value;

    if (nome === "" || email === "" || senha === "" || confirmar === "") {
        alert("Preencha todos os campos");
        return;
    }

    if (senha.length < 8) {
        alert("A senha precisa ter pelo menos 8 caracteres");
        return;
    }

    if (senha !== confirmar) {
        alert("As senhas não são iguais");
        return;
    }

    try {

        let dados = JSON.parse(localStorage.getItem("cadastro_floricultura")) || [];

        dados.push({
            nome: nome,
            email: email
        });

        localStorage.setItem("cadastro_floricultura", JSON.stringify(dados));

        alert("Cadastro realizado com sucesso!");

        // Limpezinha
        document.getElementById("nome").value = "";
        document.getElementById("email").value = "";
        document.getElementById("senha").value = "";
        document.getElementById("confirmarSenha").value = "";

    } catch (error) {
        alert("Não foi possível realizar o cadastro");
        console.log(error);
    }
}
