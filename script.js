let tarefas = JSON.parse(localStorage.getItem('minhalista')) || [];
let filtroAtual = 'todas';

function salvarEAtualizar() {
    localStorage.setItem('minhaLista', JSON.stringify(tarefas));
    mostrarTarefas();
}

function adicionarTarefa() {
    let campo = document.getElementById('campo-tarefa');
    let texto = campo.value.trim();

    if (texto === '') return;

    tarefas.push({ texto: texto, concluida: false });
    campo.value = '';
    salvarEAtualizar();
}

function mostrarTarefas() {
    let lista = document.getElementById('lista');
    lista.innerHTML = '';

   let pendentes = 0;

    tarefas.forEach((tarefa, index) => {
        if (!tarefa.concluida) pendentes++;

        if (filtroAtual === 'pendentes' && tarefa.concluida) return;
        if (filtroAtual === 'concluidas' && !tarefa.concluida) return;

        let li = document.createElement('li');
        if (tarefa.concluida) li.className = 'concluida';

        li.innerHTML = `
            <div>
                <input type="checkbox" ${tarefa.concluida ? 'checked' : ''} onchange="marcar(${index})">
                <span>${tarefa.texto}</span>
            </div>
            <div>
                <button onclick="editar(${index})">Editar</button>
                <button onclick="excluir(${index})">X</button>
            </div>
        `;
        lista.appendChild(li);
    });

    document.getElementById('contador').innerText = pendentes + 'pendentes';
}

function editar(index) {
    let novoTexto = prompt('Novo nome do item:', tarefas[index].texto);
    if (novoTexto !== null && novoTexto.trim() !== '') {
        tarefas[index].texto = novoTexto.trim();
        salvarEAtualizar();
    }
}


function excluir(index) {
    tarefas.splice(index, 1); 
    salvarEAtualizar();
}

function limparConcluidas() {
    tarefas = tarefas.filter(tarefa => !tarefa.concluida); 
    salvarEAtualizar();
}


function filtrar(tipo) {
    filtroAtual = tipo;
    mostrarTarefas();
}


mostrarTarefas();