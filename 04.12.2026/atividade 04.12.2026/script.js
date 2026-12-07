var filaPrioritaria = ["Senha 1 Prioritária", "Senha 2 Prioritária", "Senha 3 Prioritária", "Senha 4 Prioritária", "Senha 5 Prioritária"];
var filaNormal = ["Senha 1 Normal", "Senha 2 Normal", "Senha 3 Normal", "Senha 4 Normal", "Senha 5 Normal"];
var historicoAtendimentos = [];

var contPref = 0
var contNorm = 0
var tamanhoFila = 0
const MAX_TAMANHO_FILA = 10;

// Lógica para iniciar o atendimento, exibindo a tela principal e ocultando a tela inicial
function iniciarAtendimento(){
    const containerPrincipal = document.getElementById("containerPrincipal");
    const telaInicial = document.getElementById("telaInicial");
    containerPrincipal.style.display = "block";
    telaInicial.style.display = "none"; 
}

// Lógica para chamar o próxima senha, considerando a prioridade das senhas e o tamanho máximo da fila
function chamarProximaSenha(){
    // const teste = document.getElementById("teste");
    // teste.innerHTML = `<br><br><br> <strong>Histórico de atendimentos:</strong> ${historicoAtendimentos}<br><br><br>`; // Exibe a fila de atendimentos no elemento HTML
    if (contPref < 2 && filaPrioritaria.length > 0 && tamanhoFila < MAX_TAMANHO_FILA) {// Verifica se ainda não foram atendidas 2 senhas prioritárias, se há senhas na fila prioritária e se o tamanho da fila é menor que 10
        historicoAtendimentos.push(`${filaPrioritaria[0]}`); // Adiciona a senha atendida ao histórico de atendimentos
        filaPrioritaria.shift(); // Remove a senha atendida da fila prioritária 
        contPref++;// Incrementa o contador de atendimentos prioritários
        tamanhoFila++;// Incrementa o tamanho da fila
    }
    else if (contNorm < 1 && filaNormal.length > 0 && tamanhoFila < MAX_TAMANHO_FILA) {// Verifica se ainda não foram atendidas 1 senha normal, se há senhas na fila normal e se o tamanho da fila é menor que 10
        historicoAtendimentos.push(`${filaNormal[0]} `); // Adiciona a senha atendida ao histórico de atendimentos
        filaNormal.shift(); // Remove a senha atendida da fila normal
        contNorm++;// Incrementa o contador de atendimentos normais
        tamanhoFila++;// Incrementa o tamanho da fila
        contPref = 0; // Reseta o contador de atendimentos prioritários
        contNorm = 0; // Reseta o contador de atendimentos normais
    }   
    const senhaEmAtendimento = document.getElementById("senhaEmAtendimento");
    senhaEmAtendimento.innerHTML = `Senha em atendimento: ${historicoAtendimentos[historicoAtendimentos.length - 1]}`; // Exibe a senha em atendimento no elemento HTML
    mostrarRelatorioGeral();// Atualiza o relatório geral de atendimentos após chamar a próxima senha
}

// Lógica para mostrar o relatório geral de atendimentos
function desfazerAtendimento(){
    if (historicoAtendimentos.length > 0){// Verifica se há atendimentos no histórico
        const senhaDesfeita = historicoAtendimentos.pop();// Remove a última senha atendida do histórico de atendimentos
        tamanhoFila--;
        contPref = 0;
        contNorm = 0;
        alert("Último atendimento desfeito com sucesso!");// Exibe um alerta informando que o último atendimento foi desfeito com sucesso
    }
    else{// Se não houver atendimentos no histórico, exibe uma mensagem informando que não há atendimentos para desfazer
        // const senhaEmAtendimento = document.getElementById("senhaEmAtendimento");// Seleciona o elemento HTML onde será exibida a mensagem
        // senhaEmAtendimento.innerHTML = "Não há atendimentos para desfazer.";// Exibe a mensagem no elemento HTML
        alert("Não há atendimentos para desfazer.");// Exibe um alerta informando que não há atendimentos para desfazer
    }
    mostrarRelatorioGeral();// Atualiza o relatório geral de atendimentos após desfazer o último atendimento
}

// Lógica para mostrar o relatório geral de atendimentos
function mostrarRelatorioGeral(){
    const relatorioGeral = document.getElementById("mostrarrelatorioGeral");// Seleciona o elemento HTML onde será exibido o relatório geral de atendimentos
    relatorioGeral.innerHTML = `<br><br><br> <strong>Histórico de atendimentos:</strong> ${historicoAtendimentos}<br><br><br>`; // Exibe o histórico de atendimentos no elemento HTML
}   

function encerrarExpediente() {
    const containerPrincipal = document.getElementById("containerPrincipal");
    containerPrincipal.innerHTML=`<h2>Expediente Encerrado</h2>
    <p>O expediente foi encerrado. Nenhum atendimento adicional será realizado.</p>`;
}


    



