const menu = document.getElementById('menu');//pega o elemento do menu pelo id

menu.addEventListener('click', (event)=>{//adiciona um evento de click ao menu
    const itemClicado = event.target.closest('.item')//retorna o item e tudo dentro do item
    if(!itemClicado) return //se não for um item do menu, não faz nada

    const ativoAtual = menu.querySelector(".ativo")//verifica se existe algum item ativo
    if(ativoAtual){//se existir, remove a classe ativo
        ativoAtual.classList.remove("ativo")//remove a classe ativo do item que estava ativo
    }
    itemClicado.classList.add("ativo")//adiciona a classe ativo ao item clicado
})