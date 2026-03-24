import { Cliente } from "./classes.js";
import { getClientes, addCliente, deleteCliente } from "./utils.js";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

// renderizar lista
function renderClientes(clientes) {
    lista.innerHTML = "";

    clientes.map(cliente => {
    const li = document.createElement("li");

    li.innerHTML = `
    ${cliente.nome} - ${cliente.email}
    <button data-id="${cliente._id}">Excluir</button>
    `;

    lista.appendChild(li);
    });
}

// carregar clientes
async function carregar() {
    const clientes = await getClientes();
    renderClientes(clientes);
}

// cadastrar
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nome || !email) {
    alert("Preencha todos os campos");
    return;
    }

    const cliente = new Cliente(nome, email);

    await addCliente(cliente);
    form.reset();
    carregar();
});

// deletar (sem onclick no HTML 👈 importante)
lista.addEventListener("click", async (e) => {
    if (e.target.tagName === "BUTTON") {
    const id = e.target.dataset.id;
    await deleteCliente(id);
    carregar();
    }
});

carregar();