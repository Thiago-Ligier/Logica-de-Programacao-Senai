const menu = ["Home", "Abount", "Contact"]
const lmenu = document.getElementById("lmenu")

//cria o menu
for(i = 0; i < menu.length; i++){
    lmenu.innerHTML += `<li>${menu[i]}</li>`
}

//controla a visibilidade
const menu_icon = document.getElementById("menu-icon")
const path = document.querySelector("#lmenu")
var exibir = false

//recebe o icone do menu
const path_icon = document.querySelector("#path-icon")

//controla a visibilidade do menu
menu_icon.addEventListener("click", function(){
    exibir = getComputedStyle(lmenu).display == "none"//verifica se o menu está visivel
    lmenu.style.display = exibir ? "block" : "none"

    //altera o icone do menu
    if(lmenu.style.display == "none"){
        path_icon.setAttribute("d", `M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z`)
    }
    //altera o icone do menu
    else if(lmenu.style.display == "block"){
        path_icon.setAttribute("d", `M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z`)
    }
})