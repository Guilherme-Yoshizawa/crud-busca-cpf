const content = document.getElementById('content');


content.innerHTML = `
    <form id="formCadastro">
        <input name="cpf" placeholder="CPF (Apenas números)" required>
        <input name="nome" placeholder="Nome" required>
        <input name="sobrenome" placeholder="Sobrenome" required>
        <input name="email" type="email" placeholder="Email" required>
        <input name="idade" type="number" placeholder="Idade">
        <input name="telefone" placeholder="Telefone">
        <input name="rua" placeholder="Rua">
        <input name="bairro" placeholder="Bairro">
        <input name="cidade" placeholder="Cidade">
        <input name="estado" placeholder="Estado">
        <input name="rg" placeholder="RG">
        <button type="submit" class="btn-save">Salvar Cliente</button>
    </form>`;

document.getElementById('formCadastro').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const dados = Object.fromEntries(formData.entries());

    try {
        const response = await fetch('/api/clientes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        if (response.ok) {
            alert('Cliente cadastrado com sucesso!');
            e.target.reset();
            
            
            window.location.href = '../get/index.html';
        } else {
            alert('Erro ao cadastrar o cliente.');
        }
    } catch (error) {
        console.error('Erro na requisição:', error);
        alert('Não foi possível conectar ao servidor.');
    }
});