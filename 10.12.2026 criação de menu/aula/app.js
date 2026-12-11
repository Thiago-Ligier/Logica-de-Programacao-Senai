const menu = document.getElementById('menu');
menu.addEventListener('click', (event)=>{//event quarda o item do menu clicado
    const itemClicado = event.target.closest('.item')
    if(!itemClicado) return //se não for um item do menu, não faz nada

    const ativoAtual = menu.querySelector(".ativo")
    if(ativoAtual){
        ativoAtual.classList.remove("ativo")
    }
    itemClicado.classList.add("ativo")
})