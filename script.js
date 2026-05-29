function criarBotaoMenu(texto, link){
    return` 
        <a href="${link}" class="botao-menu" >
            ${texto}
        </a>
    `;
}

const menu = document.getElementById("menu");

menu.innerHTML += criarBotaoMenu("Início","index.html");
menu.innerHTML += criarBotaoMenu("Contatos","contatos.html");
menu.innerHTML += criarBotaoMenu("Produtos","produtos.html");

function criarCard(titulo, texto){
    return`
        <div class="card">
            <h2>${titulo}</h2>
            <p>${texto}</p>
        </div>
    `;
}
const conteudo = document.getElementById("conteudo");
