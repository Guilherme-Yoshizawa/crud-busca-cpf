const content = document.getElementById('content');


async function inicializarEdicao() {
    
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        content.innerHTML = '<p>Erro: Nenhum ID de usuário fornecido para edição.</p>';
        return;
    }

    
    const res = await fetch(`/api/clientes/${id}`);
    const u = await res.json();

    if (!u.id) {
        content.innerHTML = '<p>Usuário não encontrado.</p>';
        return;
    }

    
    renderizarFormulario(u);
}

function renderizarFormulario(u) {
    content.innerHTML = `
        <form id="formEdit">
            <input type="hidden" name="id" value="${u.id}">
            
            <label>Nome:</label>
            <input name="nome" value="${u.nome}" required>
            
            <label>Sobrenome:</label>
            <input name="sobrenome" value="${u.sobrenome}" required>
            
            <label>Email:</label>
            <input name="email" type="email" value="${u.email}" required>
            
            <label>CPF (Apenas leitura):</label>
            <input name="cpf" value="${u.cpf}" readonly>
            
            <label>Telefone:</label>
            <input name="telefone" value="${u.telefone || ''}">
            
            <label>Cidade:</label>
            <input name="cidade" value="${u.cidade || ''}">
            
            <button type="submit" class="btn-save">Salvar Alterações</button>
            <button type="button" onclick="window.location.href='../get/index.html'">Cancelar</button>
        </form>
    `;

    
    document.getElementById('formEdit').addEventListener('submit', atualizarDados);
}

async function atualizarDados(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const id = formData.get('id');
    const dadosAtualizados = Object.fromEntries(formData.entries());

    
    const res = await fetch(`/api/clientes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosAtualizados)
    });

    if (res.ok) {
        alert('Dados atualizados com sucesso!');
        window.location.href = '../get/index.html'; // Volta para a administração
    } else {
        alert('Erro ao atualizar dados.');
    }
}


inicializarEdicao();