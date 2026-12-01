function salvarDados(pessoa) {
    let dados = JSON.parse(localStorage.getItem('cadastros')) || [];

    dados.push(pessoa);

    localStorage.setItem('cadastros', JSON.stringify(dados));
}

function mostrarDados() {
    let dados = JSON.parse(localStorage.getItem('cadastros')) || [];

    return dados;
}
