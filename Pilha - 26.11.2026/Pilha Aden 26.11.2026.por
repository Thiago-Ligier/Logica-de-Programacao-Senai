programa {
  funcao inicio() {
    cadeia pilha[4]
    inteiro topo = 0

    para(topo; topo < 4; topo++){
      escreva("Digite Algo: ")
      leia(pilha[topo])
    }
    para(topo; topo > 0; topo--){
      escreva("Ordem de Retirada: \n")
      escreva(pilha[topo-1], "\n")
    }
  }
}