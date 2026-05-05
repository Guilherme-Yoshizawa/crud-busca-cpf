const content = document.getElementById('content');


async function inicializarExclusao() {
    
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        content.innerHTML = '<p>Erro: Nenhum ID de usuário fornecido para exclusão.</p>';
        return;
    }

    
    const res = await fetch(`/api/clientes/${id}`);
    const usuario = await res.json();

    if (!usuario.id) {
        content.innerHTML = '<p>Usuário não encontrado.</p>';
        return;
    }

    
    renderizarConfirmacao(usuario);
}

function renderizarConfirmacao(usuario) {
    content.innerHTML = `
        <div class="item-card" style="border-left-color: #dc3545;">
            <p>Você tem certeza que deseja excluir permanentemente o seguinte registro?</p>
            <p><strong>Nome:</strong> ${usuario.nome} ${usuario.sobrenome}</p>
            <p><strong>CPF:</strong> ${usuario.cpf}</p>
            <p><strong>Email:</strong> ${usuario.email}</p>
            
            <div style="margin-top: 20px;">
                <button class="btn-delete" onclick="executarDeletar('${usuario.id}')">Sim, Excluir</button>
                <button type="button" onclick="window.location.href='../get/index.html'" style="background-color: #6c757d; color: white; margin-top: 10px;">Cancelar</button>
            </div>
        </div>
    `;
}

async function executarDeletar(id) {
    
    if (!confirm("Esta ação não poderá ser desfeita. Continuar?")) return;

    const res = await fetch(`/api/clientes/${id}`, {
        method: 'DELETE'
    });

    if (res.ok) {
        alert('Registro removido com sucesso!');
        
        window.location.href = '../get/index.html';
    } else {
        alert('Erro ao tentar excluir o registro.');
    }
}

inicializarExclusao();