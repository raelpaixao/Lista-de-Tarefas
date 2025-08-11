const inputTarefa = document.querySelector('.input-tarefa');
const btnTarefa = document.querySelector('.btn-tarefa');
const tarefas = document.querySelector('.tarefas');

function criaLi() { // Função para criar um item na lista <li>
    const li = document.createElement('li');
    return li;
}

inputTarefa.addEventListener('keypress', function(e) {
    if (e.keyCode === 13) {
    if (!inputTarefa.value) return; // Não registrar se não houver valor no input
    criaTarefa(inputTarefa.value) // Recebe o texto do input e envia para a outra função
    }
});

function limpaInput() { // Função para limpar o input e colocá-lo em foco novamente
    inputTarefa.value = '';
    inputTarefa.focus();
}

function criaBotaoApagar(li) { // Função para criar o botão apagar ao lado do ítem da lista de tarefas
    li.innerText += ' ';
    const botaoApagar = document.createElement('button');
    botaoApagar.innerText = 'Apagar';
    // botaoApagar.classList.add('apagar') ou:
    botaoApagar.setAttribute('class', 'apagar'); // Adicionando atributo (classe)
    botaoApagar.setAttribute('title', 'Apagar esta tarefa');
    li.appendChild(botaoApagar);
}

function criaTarefa(textoInput) { // Função para transformar o texto do input em um item e adicioná-lo na lista de tarefas
    const li = criaLi();
    li.innerText = textoInput; //Transformando o conteúdo do input em um ítem
    tarefas.appendChild(li); //adicionando <li> na lista de tarefas <ul>
    limpaInput();
    criaBotaoApagar(li);
    salvarTarefas();
}

btnTarefa.addEventListener('click', function() {//Capturar clique
    if (!inputTarefa.value) return; // Não registrar se não houver valor no input
    criaTarefa(inputTarefa.value) // Recebe o texto do input e envia para a outra função
});

document.addEventListener('click', function(e) { //Função anônima para apagar a tarefa: ao clicar em apagar remover o elemento pai: <li>
    const el = e.target;

    if (el.classList.contains('apagar')) { // ao clicar em apagar
        el.parentElement.remove(); //remover o elemento pai: <li>
        salvarTarefas(); 
    }
});

function salvarTarefas() { 
    const liTarefas = tarefas.querySelectorAll('li'); // Selecionando as tarefas <li>, dentro da lista de tarefas <ul>
    const listaDeTarefas = [];

    for (let tarefa of liTarefas) { // Capturando o texto da lista de tarefas
        let tarefaTexto = tarefa.innerText;
        tarefaTexto = tarefaTexto.replace('Apagar', ''); // Removendo o text do botão apagar, substituíndo por "nada".
        listaDeTarefas.push(tarefaTexto); // Adicionando os textos da lista no array
    }

    const tarefasJSON = JSON.stringify(listaDeTarefas); // Convertendo o array para JSON como uma string
    localStorage.setItem('tarefas', tarefasJSON); //Salvando as tarefas na "mini base de dados" do browser
}

function addTarefasSalvas() { // Função para ler as tarefas na "mini base de dados" do browser e joga-las de volta na <ul>
    const tarefas = localStorage.getItem('tarefas'); //Obtendo ítens salvos
    const listaDeTarefas = JSON.parse(tarefas); // Convertendo as tarefas salvas novamente em array

    for(let tarefa of listaDeTarefas) {
        criaTarefa(tarefa);
    }
}
addTarefasSalvas();