const content = document.getElementById('content');

async function visualizar() {
    try {
        
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');

        if (!id) {
            content.innerHTML = '<p>Erro: Nenhum ID foi fornecido para visualização.</p>';
            return;
        }

        
        const res = await fetch(`/api/clientes/${id}`);
        
        if (!res.ok) {
            content.innerHTML = '<p>Erro: Usuário não encontrado no banco de dados.</p>';
            return;
        }

        const u = await res.json();

        
        content.innerHTML = `
            <div class="item-card">
                <h2>Ficha Completa do Usuário</h2>
                <p><strong>ID do Sistema:</strong> ${u.id}</p>
                <p><strong>Nome Completo:</strong> ${u.nome || ''} ${u.sobrenome || ''}</p>
                <p><strong>CPF:</strong> ${u.cpf || 'Não informado'}</p>
                <p><strong>RG:</strong> ${u.rg || 'Não informado'}</p>
                <p><strong>Idade:</strong> ${u.idade || 'Não informada'} anos</p>
                <p><strong>Email:</strong> ${u.email || ''}</p>
                <p><strong>Telefone:</strong> ${u.telefone || 'Não informado'}</p>
                
                <h3 style="margin-top: 15px;">Endereço</h3>
                <p><strong>Rua:</strong> ${u.rua || 'Não informada'}</p>
                <p><strong>Bairro:</strong> ${u.bairro || 'Não informado'}</p>
                <p><strong>Cidade/Estado:</strong> ${u.cidade || 'Não informada'} - ${u.estado || ''}</p>
                
                <hr style="border: 0; border-top: 1px solid #ddd; margin: 15px 0;">
                <button type="button" onclick="window.location.href='../get/index.html'" style="background-color: #0066cc;">Voltar para Administração</button>
            </div>
        `;
    } catch (error) {
        console.error("Erro ao visualizar:", error);
        content.innerHTML = '<p style="color: red;">Erro de conexão ao carregar os dados.</p>';
    }
}


visualizar();