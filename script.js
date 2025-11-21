// Seleciona o elemento HTML com a classe "card-container" e o armazena na constante cardContainer. É aqui que os cards serão exibidos.
const cardContainer = document.querySelector(".card-container"); 
// Seleciona o primeiro elemento <input> que está dentro de um <header> e o armazena na constante inputBusca.
const inputBusca = document.querySelector("header input"); 
// Inicializa um array vazio chamado 'dados'. Este array irá armazenar os dados carregados do arquivo data.json.
let dados = []; 

// Define uma função assíncrona para carregar os dados do arquivo JSON.
async function carregarDados() { 
    try { // Inicia um bloco try...catch para tratar possíveis erros na requisição.
        // Faz uma requisição para buscar o arquivo "data.json". 'await' pausa a execução até que a promessa seja resolvida.
        const resposta = await fetch("data.json"); 
        // Converte a resposta da requisição para o formato JSON. 'await' pausa a execução até que a conversão seja concluída.
        dados = await resposta.json(); 
        // Chama a função renderizarCards, passando os dados carregados para exibir os cards na tela.
        renderizarCards(dados); 
    } catch (error) { // Se ocorrer um erro no bloco 'try', ele será capturado aqui.
        // Exibe uma mensagem de erro no console do navegador, informando sobre o problema ao carregar os dados.
        console.error("Erro ao carregar os dados:", error); 
    }
}

// Define a função que será executada quando o botão de busca for clicado.
function iniciarBuscar() { 
    // Pega o valor digitado no campo de busca, converte para letras minúsculas para uma busca não sensível a maiúsculas/minúsculas.
    const termoBusca = inputBusca.value.toLowerCase(); 
    // Filtra o array 'dados' para criar um novo array 'dadosFiltrados'.
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || // Inclui o item se o nome (em minúsculas) contiver o termo da busca.
        dado.descricao.toLowerCase().includes(termoBusca) // Ou se a descrição (em minúsculas) contiver o termo da busca.
    );
    // Chama a função renderizarCards com os dados filtrados para exibir apenas os resultados da busca.
    renderizarCards(dadosFiltrados); 
}

// Define a função responsável por criar e exibir os cards na página. Ela recebe um array de 'linguagens' como argumento.
function renderizarCards(linguagens) { 
    cardContainer.innerHTML = ""; // Limpa todo o conteúdo HTML dentro do cardContainer. Isso remove os cards antigos antes de exibir os novos.

    for (const dado of linguagens) { // Inicia um loop que percorre cada objeto 'dado' no array 'linguagens'.
        const article = document.createElement("article"); // Cria um novo elemento HTML <article>.
        article.classList.add("card"); // Adiciona a classe CSS "card" ao elemento <article> recém-criado.
        // Define o conteúdo HTML interno do <article> usando uma template string, preenchendo com os dados do objeto 'dado'.
        article.innerHTML = ` 
                <h2>${dado.nome}</h2>
                <p>${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>`

        cardContainer.appendChild(article); // Adiciona o elemento <article> (o card completo) como um filho do cardContainer na página.
    }
}

// Adiciona um "ouvinte de evento" ao documento. A função carregarDados será executada quando o evento "DOMContentLoaded" ocorrer (ou seja, quando o HTML da página estiver completamente carregado e analisado).
document.addEventListener("DOMContentLoaded", carregarDados); 