const cartoes = document.getElementById("cartoes")
const imagens = ["https://imgcentauro-a.akamaihd.net/1500x1500/99678629A2.jpg",
    "https://www.coca-cola.com/content/dam/onexp/br/pt/brands/coca-cola/zero-cafeina-zero-azucar/card-cc-zero-cafeina.jpg/width1960.jpg",
    "https://autoentusiastas.com.br/ae/wp-content/uploads/2026/01/Tesla-X.webp",
    "https://http2.mlstatic.com/D_NQ_NP_2X_733548-MLB120019245220_112026-F-kawasaki-versys-650.webp"
]
const titulos = ["Tenis", "Coca-Cola", "Tesla", "Kavasaki"]

for(var i = 0; i < imagens.length; i++){
    cartoes.innerHTML += `<div class="card">
                                <img src= ${imagens[i]} alt=${titulos[i]}>
                                <h3>${titulos[i]}</h3>
                            </div>`
}