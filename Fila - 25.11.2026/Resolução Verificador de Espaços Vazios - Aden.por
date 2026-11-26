programa {
  funcao inicio() {
    cadeia teste[4]
    teste[0] = ""
    teste[1] = "x"
    teste[2] = ""
    teste[3] = "y"

    para(inteiro i = 0; i < 4; i++) {
      se(teste[i] == "") {
        para(inteiro ix = i; ix < 4; ix++) {
          se(teste[ix] != "") {
            teste[i] = teste[ix]
            teste[ix] = ""
            pare
          }
        }
      }
    }

    para(inteiro i = 0; i < 4; i++) {
      escreva(i, " - ",teste[i], "\n")
    }
  }
}