const urlBase = "https://jsonplaceholder.typicode.com"

async function obtenerUsuarios() {
    try {
        const response = await fetch (`${urlBase}/users`)

        if (!response.ok) {
            throw new Error("Error al obtener usuarios")
        }
        
        const usuarios = await response.json()
        console.table(usuarios)
        renderizarUsuarios(usuarios)
    } catch (error) {
        console.error(error)
    }
}

function renderizarUsuarios(usuarios) {
    const contenedor = document.getElementById("users-container")

    let html = `
        <table> 
            <thead>
               <tr>
                    <th></th>
                    <th></th>
                    <th> Username </th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th> Email </th>
                </tr>
            </thead>
        <tbody>
    `
    usuarios.forEach(usuario => {
        html += `
            <tr>
                <td><input type"checkbox"></td>
                <td><img src="https://pics.freeicons.io/uploads/icons/png/16671574911586787867-512.png" alt="usuario" class"user-avatar"></td>
                <td class="username">${usuario.username}</td>
                <td>${usuario.name}</td>
                <td>${usuario.phone}</td>
                <td>${usuario.email}</td>
            </tr>
        `
    });

    html += `</tbody></table>`
    contenedor.innerHTML = html
}

document.querySelector("h2").addEventListener("click" , obtenerUsuarios)