var filaPrioritaria = ["Senha 1 Prioritária", "Senha 2 Prioritária", "Senha 3 Prioritária", "Senha 4 Prioritária"];
var filaNormal = ["Senha 1 Normal", "Senha 2 Normal", "Senha 3 Normal", "Senha 4 Normal"];
var historicoAtendimentos = [];

var contPref = 0
var contNorm = 0
var tamanhoFila = 0

chamarProximoAtendimento();

// Lógica para chamar o próximo atendimento
function chamarProximoAtendimento(){
    if (contPref < 2 && filaPrioritaria.length > 0 && tamanhoFila < 10) {
        alert("Senha em atendimento: " + filaPrioritaria[0]);
        historicoAtendimentos.push(`Senha atendida: ${filaPrioritaria.shift()}`); 
        contPref++;
        alert(`Fila Prioritária: ${filaPrioritaria}`);
        alert(`Histórico de atendimentos: ${historicoAtendimentos}`);
        tamanhoFila++;
    }
    // else if (contNorm < 2){
    //     alert("Atendendo: " + filaNormal[0]);
    //     historicoAtendimentos.push("Atendido: " + filaNormal[contNorm]);
    //     contNorm++;
    //     alert(filaNormal);
    // }
}

