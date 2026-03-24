const API_URL = "https://crudcrud.com/api/8b91b0fc203e4659872e4c5d94daa26f/clientes";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

// 🔹 LISTAR CLIENTES
async function carregarClientes() {
    try {
    const res = await fetch(API_URL);
    const clientes = await res.json();

    lista.innerHTML = "";

    clientes.forEach(cliente => {
        const li = document.createElement("li");

        li.innerHTML = `
        ${cliente.nome} - ${cliente.email}
        <button onclick="deletarCliente('${cliente._id}')">Excluir</button>
        `;

        lista.appendChild(li);
    });

    } catch (erro) {
    console.error("Erro ao carregar clientes:", erro);
    }
}

// 🔹 CADASTRAR CLIENTE
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const cliente = { nome, email };

    try {
    await fetch(API_URL, {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify(cliente)
    });

    form.reset();
    carregarClientes();

    } catch (erro) {
    console.error("Erro ao cadastrar:", erro);
    }
});

// 🔹 EXCLUIR CLIENTE
async function deletarCliente(id) {
    try {
    await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
    });

    carregarClientes();

    } catch (erro) {
    console.error("Erro ao deletar:", erro);
    }
}

// 🔹 tornar função global (importante!)
window.deletarCliente = deletarCliente;

// 🔹 INICIAR
carregarClientes();