
var cpf_cad = "123.456.789-00"
var conta_corrente_cad = "9876-5"
var senha_cad = "2026"
var saldo = 1000.00

var numeroTentativas = 3

entrarNaconta()

function entrarNaconta(){
    while(numeroTentativas > 0){
        var usuario = prompt(`Digite seu CPF ou número da Conta:`)
        var senha = prompt(`Digite sua senha`)

        if((usuario == cpf_cad || usuario == conta_corrente_cad) && senha == senha_cad && numeroTentativas > 0){
            menu()
        }
        else{
            numeroTentativas--
            alert(`Você tem ${numeroTentativas} tentativas`)
            entrarNaconta()
        }   
    }
    alert(`Você precisa ir até o banco para regularizar seu logim!`)
}

function menu(){
    var op = parseInt(prompt(`=== TERMINAL BANCÁRIO ===
    1 - Consultar Saldo
    2 - Depositar
    3 - Sacar
    4 - Transferência PIX
    0 - Sair
    Escolha uma opção:`))
    executaOpcao(op)
}

function executaOpcao(op){
    switch(parseInt(op)){
    case 1:
        consultarSaldo()
        break
    case 2:
        depositar()
        break
    case 3:
        sacar()
        break
    case 4:
        transferirPix()
        break
    case 0:
        sair()
        break
    default:
        opcaoInvalida()
        break
    }
}

function consultarSaldo(){
    alert(`Seu saldo é de ${saldo}`)
    menu()
}

function depositar(){
    var valorDoDeposito = parseFloat(prompt(`Digite o valor para depósito`))
    if(valorDoDeposito < 0){
        alert(`Valor Inválido. Digite um valor maior que R$ 0,00`)
    }
    else{
        saldo += valorDoDeposito
        alert(`Seu novo saldo é de R$ ${saldo}`)
    }
    menu()
}

function sacar(){
    var saque = parseFloat(prompt(`Digite o valor do saque:`))
    if(saldo < 0 || saque > saldo){
        alert(`Valor Inválido. Saldo Insuficiente ou o valor do saque é maior que o saldo(${saldo}) disponível`)
    }
    else{
        saldo = saldo - saque
        alert(`Seu novo saldo é de R$ ${saldo}`)
    }
    menu()
}

function transferirPix(){
    var trasnfPix = parseFloat(prompt(`Digite o valor do Pix:`))
    if(trasnfPix <= saldo){
        saldo = saldo - trasnfPix
        alert(`Seu novo saldo e de R$ ${saldo}`)
    }
    else{
        alert(`Saldo Insuficiente para esta transferencia. Seu saldo é de R$ ${saldo}`)
    }
    menu()
}

function sair(){
    alert(`Saindo do aplicativo...`)
}

function opcaoInvalida(){
    alert(`Opção inválida! Tente novamente.`)
    menu()
}






