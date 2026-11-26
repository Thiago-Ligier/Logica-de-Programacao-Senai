programa {
  const inteiro SIZE = 4
  cadeia fila [SIZE]
  inteiro comeco = 0
  inteiro fim = 0
  caracter op

  funcao inicio() {

    faca{
      escreva("\n\n===SISTEMA DE ATENDIMENTO===\n")
      escreva("1 - Adionar Pessoa\n")
      escreva("2 - Chamar próxima pessoa\n")
      escreva("3 - Mostrar Fila\n")
      escreva("4 - Sair\n")
      escreva("Escolha uma opçao: ")
      leia(op)

      escolha(op){
        caso '1':
          adicionarPessoa()
          pare
        
        caso '2':
          chamarProximaPessoa()
          pare

        caso '3':
          mostrarFila()
          pare

        caso '4':
          escreva("Saindo...")
      }
    }enquanto(op != '4')
  }

  funcao adicionarPessoa(){
    cadeia nome
    inteiro x = 0
    se(fim < SIZE){
      escreva("Digite o nome da pessoa: ")
      leia(nome)
      fila[fim] = nome
      fim++
      escreva("\n->Numero de pessoas cadastradas: ", fim)
    }
    se(fim == SIZE){
      escreva("\nFila Cheia.\n\n-----------------------\n")
      escreva("2 - Chamar próxima pessoa\n")
      escreva("3 - Mostrar Fila\n")
      escreva("4 - Sair\n")
      escreva("Escolha uma opçao: ")
      leia(op)
    }
    verificadorEspacosVazios(fila)
  }
  //////////////////////////////////-------------------------------
  funcao verificadorEspacosVazios(cadeia fila[]){
    escreva("\nteste 01")
    para(inteiro x = 0; x < SIZE; x++){
      se(fila[x] == ""){
        para(inteiro y = 0; y < SIZE; y++){
          se(fila[y] != ""){
            se(fila[x] != "")
            fila[x] = fila[y]
            fila[y] = ""
          }
        
        }
      }
    }
    mostrarFila()
  }
  ///--------------------------------------------------------------

  funcao chamarProximaPessoa(){
    se(fila[comeco] != "")
    escreva("Pessoa atual: ", fila[comeco])
    fila[comeco] = ""
    comeco++
  }

  funcao mostrarFila(){
    escreva("\n\nFila atual:\n")
    para(inteiro i = 0; i < fim; i++){
    escreva(i, " - ",fila[i], "\n")
    }
  }
}
