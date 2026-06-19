let tareas = [];

const txtTarea = document.getElementById("txtTarea");
const cmbPrioridad = document.getElementById("cmbPrioridad");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const contadorTareas = document.getElementById("contadorTareas");

btnAgregar.addEventListener("click", agregarTarea);

function agregarTarea() {
    let nombreTarea = txtTarea.value;
    let prioridadTarea = cmbPrioridad.value;

    if (nombreTarea == "" || prioridadTarea == "") {
        Swal.fire({
            icon: "warning",
            title: "Campos incompletos",
            text: "Debes escribir una tarea y seleccionar una prioridad.",
            confirmButtonText: "Aceptar"
        });
        return;
    }

    let tarea = {
        nombre: nombreTarea,
        prioridad: prioridadTarea
    };

    tareas.push(tarea);
    mostrarTareas();
    limpiarFormulario();
    actualizarContador();

    Swal.fire({
        icon: "success",
        title: "Tarea agregada",
        text: "La tarea se agregó correctamente.",
        confirmButtonText: "Aceptar"
    });
}

function mostrarTareas() {
    listaTareas.innerHTML = "";
    
    tareas.forEach(function(tarea, index) {
        listaTareas.innerHTML += `
        <article class="bg-light rounded-3 p-3 d-flex justify-content-between align-items-center mb-2">
            <div>
                <h5 class="mb-1">${tarea.nombre}</h5>
                <p class="mb-0 text-muted">Prioridad: ${tarea.prioridad}</p>
            </div>
            <div>
                <button class="btn btn-danger" onclick="eliminarTarea(${index})">Eliminar</button>
            </div>
        </article>
        `;
    });
}

function eliminarTarea(index) {
    tareas.splice(index, 1);
    mostrarTareas();
    actualizarContador();

    Swal.fire({
        icon: "success",
        title: "Tarea eliminada",
        text: "La tarea se eliminó correctamente.",
        confirmButtonText: "Aceptar"
    });
}

function limpiarFormulario() {
    txtTarea.value = "";
    cmbPrioridad.value = "";
    txtTarea.focus();
}

function actualizarContador() {
    contadorTareas.textContent = `Total de tareas: ${tareas.length}`;
}
