// API endpoint
const API_URL = "https://crudcrud.com/api/f847c7b76e6f4d369873047d6751bf90/clientes";

// Carregar clientes ao iniciar a página
document.addEventListener("DOMContentLoaded", () => {
    carregarClientes();
});

// Função para cadastrar cliente
function salvarCliente() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    
    // Validar entrada
    if (!nome || !email) {
        exibirMensagem("Por favor, preencha todos os campos!", "erro");
        return;
    }
    
    // Objeto cliente
    const cliente = {
        nome: nome,
        email: email
    };
    
    // Enviar dados para API
    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cliente)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Erro ao cadastrar cliente");
        }
        return response.json();
    })
    .then(data => {
        exibirMensagem("Cliente cadastrado com sucesso!", "sucesso");
        
        // Limpar formulário
        document.getElementById("nome").value = "";
        document.getElementById("email").value = "";
        
        // Recarregar lista de clientes
        carregarClientes();
    })
    .catch(error => {
        console.error("Erro:", error);
        exibirMensagem("Erro ao cadastrar cliente. Tente novamente.", "erro");
    });
}

// Função para listar clientes
function carregarClientes() {
    fetch(API_URL)
    .then(response => {
        if (!response.ok) {
            throw new Error("Erro ao buscar clientes");
        }
        return response.json();
    })
    .then(clientes => {
        const listaElemento = document.getElementById("listaClientes");
        
        if (!clientes || clientes.length === 0) {
            listaElemento.innerHTML = '<p class="vazio">Nenhum cliente cadastrado.</p>';
            return;
        }
        
        // Gerar HTML com lista de clientes
        listaElemento.innerHTML = clientes.map(cliente => `
            <div class="cliente-item">
                <div class="cliente-info">
                    <p><strong>Nome:</strong> ${escapeHtml(cliente.nome)}</p>
                    <p><strong>E-mail:</strong> ${escapeHtml(cliente.email)}</p>
                </div>
                <button class="delete" onclick="excluirCliente('${cliente._id}')">Excluir</button>
            </div>
        `).join("");
    })
    .catch(error => {
        console.error("Erro:", error);
        document.getElementById("listaClientes").innerHTML = '<p class="vazio">Erro ao carregar clientes.</p>';
    });
}

// Função para excluir cliente
function excluirCliente(clienteId) {
    if (!confirm("Tem certeza que deseja excluir este cliente?")) {
        return;
    }
    
    fetch(`${API_URL}/${clienteId}`, {
        method: "DELETE"
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Erro ao excluir cliente");
        }
        exibirMensagem("Cliente excluído com sucesso!", "sucesso");
        carregarClientes();
    })
    .catch(error => {
        console.error("Erro:", error);
        exibirMensagem("Erro ao excluir cliente. Tente novamente.", "erro");
    });
}

// Função para escapar HTML (segurança contra XSS)
function escapeHtml(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
}