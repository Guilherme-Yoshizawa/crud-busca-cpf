
const listaContainer = document.getElementById('lista-usuarios');

async function carregarTodos() {
    const res = await fetch('/api/clientes');
    const clientes = await res.json();
    renderizar(clientes);
}


async function buscarPorId() {
    const id = document.getElementById('inputId').value;
    if (!id) return carregarTodos();
    
    const res = await fetch(`/api/clientes/${id}`);
    const usuario = await res.json();
    
    
    renderizar(usuario.id ? [usuario] : []);
}


async function buscarDados() {
    const cpf = document.getElementById('inputCpf').value;
    const res = await fetch(`/api/clientes?cpf=${cpf}`);
    const clientes = await res.json();
    renderizar(clientes);
}

function renderizar(clientes) {
    if(clientes.length === 0) {
        listaContainer.innerHTML = '<p>Nenhum registro encontrado.</p>';
        return;
    }

    
    listaContainer.innerHTML = clientes.map(c => `
        <div class="item-card">
            <strong>${c.nome} ${c.sobrenome} (ID: ${c.id})</strong><br>
            <small>CPF: ${c.cpf} | ${c.email}</small>
            
            <div style="margin-top: 10px;">
                <a href="../view/index.html?id=${c.id}">Visualizar</a> | 
                <a href="../put/index.html?id=${c.id}">Editar</a> | 
                <a href="../delete/index.html?id=${c.id}" style="color:red">Apagar</a>
            </div>
        </div>
    `).join('');
}

carregarTodos();