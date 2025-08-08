const form = document.getElementById('form-tarefa');
const input = document.getElementById('nova-tarefa');
const lista = document.getElementById('lista-tarefas');

let tarefas = [];

// Ao carregar a página, recuperar tarefas salvas
window.addEventListener('load', () => {
    const tarefasSalvas = localStorage.getItem('tarefas');
    if (tarefasSalvas) {
        tarefas = JSON.parse(tarefasSalvas);
        tarefas.forEach(tarefa => {
            adicionarNaTela(tarefa.texto, tarefa.concluida);
        });
    }
});

// Ao enviar o formulário, chama a função
form.addEventListener('submit', function(e) {
    e.preventDefault();
    adicionarTarefa(); // 👉 função separada
});

// Função que adiciona a tarefa
function adicionarTarefa() {
    const texto = input.value.trim(); // 🔍 Lê o valor do input

    if (texto === '') return; // ignora se estiver vazio

    const novaTarefa = {
        texto: texto,
        concluida: false
    };

    tarefas.push(novaTarefa); // 🧠 Armazena na lista
    salvarNoLocalStorage();   // 💾 Salva

    adicionarNaTela(texto, false); // 🖥️ Mostra na tela
    input.value = ''; // limpa o campo
}

// Função para mostrar a tarefa na tela
function adicionarNaTela(texto, concluida) {
    const li = document.createElement('li');
    li.textContent = texto;
    if (concluida) li.classList.add('completed');

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
        const index = Array.from(lista.children).indexOf(li);
        tarefas[index].concluida = !tarefas[index].concluida;
        salvarNoLocalStorage();
    });

    const botaoRemover = document.createElement('button');
    botaoRemover.textContent = 'Remover';
    botaoRemover.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = Array.from(lista.children).indexOf(li);
        tarefas.splice(index, 1);
        li.remove();
        salvarNoLocalStorage();
    });

    li.appendChild(botaoRemover);
    lista.appendChild(li);
}

// Função para salvar no localStorage
function salvarNoLocalStorage() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}