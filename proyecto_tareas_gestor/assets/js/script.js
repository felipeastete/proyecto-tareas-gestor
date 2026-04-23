let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

// AGREGAR
document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    const descripcion = document.getElementById("descripcion").value.trim();
    const prioridad = document.getElementById("prioridad").value;
    const fecha = document.getElementById("fecha").value;

    if (!descripcion || !prioridad || !fecha) {
        alert("Completa todos los campos");
        return;
    }

    tareas.push({
        id: Date.now(),
        descripcion,
        prioridad,
        fecha,
        estado: "todo"
    });

    guardarDatos();
    renderizarTodo();
    this.reset();
});

// RENDER
function renderizarTodo() {
    ["todo", "doing", "done"].forEach(renderizarColumna);
}

function renderizarColumna(estado) {
    const contenedor = document.querySelector(`#${estado} .tareas-container`);
    const contador = document.querySelector(`#${estado} .contador`);

    contenedor.innerHTML = "";
    const filtradas = tareas.filter(t => t.estado === estado);
    contador.textContent = filtradas.length;

    filtradas.forEach(tarea => {
        const div = document.createElement("div");
        div.classList.add("tarea", tarea.prioridad);

        div.innerHTML = `
            <p><strong>${tarea.descripcion}</strong></p>
            <p>${tarea.prioridad} | ${tarea.fecha}</p>

            <div class="botones">
                <button onclick="moverAtras(${tarea.id})">⬅</button>
                <button onclick="moverAdelante(${tarea.id})">➡</button>
                <button onclick="eliminarTarea(${tarea.id})">🗑</button>
            </div>
        `;

        contenedor.appendChild(div);
    });
}

// MOVER
function moverAdelante(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea.estado === "todo") tarea.estado = "doing";
    else if (tarea.estado === "doing") tarea.estado = "done";

    guardarDatos();
    renderizarTodo();
}

function moverAtras(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea.estado === "done") tarea.estado = "doing";
    else if (tarea.estado === "doing") tarea.estado = "todo";

    guardarDatos();
    renderizarTodo();
}

// ELIMINAR
function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    guardarDatos();
    renderizarTodo();
}

// GUARDAR
function guardarDatos() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// INICIO
renderizarTodo();