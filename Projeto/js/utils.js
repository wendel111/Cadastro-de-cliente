const API_URL = "https://crudcrud.com/api/5241637d435043e7899462bfa2068165/clientes";

export async function getClientes() {
    const res = await fetch(API_URL);
    return await res.json();
}

export async function addCliente(cliente) {
    return fetch(API_URL, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(cliente)
    });
}

export async function deleteCliente(id) {
    return fetch(`${API_URL}/${id}`, {
    method: "DELETE"
    });
}