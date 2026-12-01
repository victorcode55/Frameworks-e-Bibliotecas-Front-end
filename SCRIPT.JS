
function cadastrarPessoa() {

    const nome = document.querySelector('#nome').value.trim();
    const email = document.querySelector('#email').value.trim();
    const senha = document.querySelector('#senha').value;

    if (nome === '' || email === '' || senha === '') {
        alert('Preencha todos os campos!');
        return;
    }

    const pessoa = {
        nome: nome,
        email: email
    };

    const dadosSalvos = JSON.parse(localStorage.getItem('cadastros')) || [];

    dadosSalvos.push(pessoa);

    localStorage.setItem('cadastros', JSON.stringify(dadosSalvos));

    document.querySelector('#mensagem').textContent = 'Cadastro realizado com sucesso!';

    limparCadastro();
    mostrarCadastros();
}


function mostrarCadastros() {

    const dadosCadastrados = JSON.parse(localStorage.getItem('cadastros')) || [];

    const lista = document.querySelector('#listaCadastros');

    lista.innerHTML = '';

    dadosCadastrados.forEach((dado, index) => {

        lista.insertAdjacentHTML('beforeend', `
            <li>
                ${dado.nome} - ${dado.email}
                <button type="button" onclick="excluirDado(${index})">Excluir</button>
            </li>
        `);

    });

}


function limparCadastro() {

    document.querySelector('#nome').value = '';
    document.querySelector('#email').value = '';
    document.querySelector('#senha').value = '';

}


function excluirDado(index) {

    const dadosSalvos = JSON.parse(localStorage.getItem('cadastros')) || [];

    dadosSalvos.splice(index, 1);

    localStorage.setItem('cadastros', JSON.stringify(dadosSalvos));

    mostrarCadastros();

}


document.querySelector('#formCadastro').addEventListener('submit', function(event) {

    event.preventDefault();

    cadastrarPessoa();

});


window.addEventListener('DOMContentLoaded', mostrarCadastros);
