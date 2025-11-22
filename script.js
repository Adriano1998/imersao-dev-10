
let cardContainer = document.querySelector(".card-container");
let caixaBusca = document.querySelector("#caixa-busca-input"); // Seleciona o campo de busca

let dados = [];

// Função que busca os dados e filtra com base no input
async function iniciarBusca() {
    // Se os dados ainda não foram carregados, carrega-os
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    const termoBusca = caixaBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `<h2>${dado.nome}</h2>
                <p>${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>`;
                cardContainer.appendChild(article);
    }
}

// Carrega todos os cards inicialmente quando a página é aberta
iniciarBusca();