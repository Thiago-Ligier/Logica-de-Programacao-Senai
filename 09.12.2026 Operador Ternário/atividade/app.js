const menu = ["Home", "Abount", "Contact"]
const lmenu = document.getElementById("lmenu")

//cria o menu
for(i = 0; i < menu.length; i++){
    lmenu.innerHTML += `<li>${menu[i]}</li>`
}

//controla a visibilidade
const menu_icon = document.getElementById("menu-icon")
const path = document.querySelector("lmenu")
var exibir = false

const path_icon = document.getElementById("path-icon")

menu_icon = addEventListener("click", function(){
    exibir = getComputedStyle(lmenu).display == "none" 
    lmenu.style.display = exibir ? "block" : "none"

    if(lmenu.style.display == "none"){
        menu_icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#000"><path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z"/></svg>`
        // path_icon.d = `M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z`
        // 
        //alert("teste")
    }
    else if(lmenu.style.display == "block"){
        // path_icon.setAttribute("d", `M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z`)

        menu_icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#000"><path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z"/></svg>`
        path_icon.setAttribute("d", `M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z`)
        // alert("teste 02")
    }
})