const texto = document.getElementById("textoTarea");
const categoria = document.getElementById("categoria");
const otraCategoria = document.getElementById("otraCategoria");
const agregarBtn = document.getElementById("agregarBtn");
const lista = document.getElementById("listaTareas");
const totalSpan = document.getElementById("total");
const error = document.getElementById("error");
const limpiarBtn = document.getElementById("limpiar");

let total = 0;

categoria.addEventListener("change", () => {
    if (categoria.value === "otra") {
        otraCategoria.style.display = "block";
    } else {
        otraCategoria.style.display = "none";
    }
});

agregarBtn.addEventListener("click", () => {

    const textoValor = texto.value.trim();

    if (textoValor === "") {
        error.textContent = "Escribe una tarea";
        return;
    }

    error.textContent = "";

    let categoriaFinal =
        categoria.value === "otra"
            ? otraCategoria.value
            : categoria.value;

    const tarea = document.createElement("div");
    tarea.className = "tarea";

    tarea.innerHTML = `
        <span>${categoriaFinal} ${textoValor}</span>
        <div class="botones">
            <button onclick="marcarHecha(this)">✅</button>
            <button onclick="marcarUrgente(this)">⚠️</button>
            <button onclick="eliminarTarea(this)">🗑️</button>
        </div>
    `;

    lista.appendChild(tarea);

    total++;
    totalSpan.textContent = total;

    console.log("Tarea agregada:", textoValor);

    texto.value = "";
});

function marcarHecha(btn) {
    btn.closest(".tarea").classList.toggle("hecha");
}

function marcarUrgente(btn) {
    btn.closest(".tarea").classList.toggle("urgente");
}

function eliminarTarea(btn) {

    const ok = confirm("¿Eliminar tarea?");

    if (ok) {
        btn.closest(".tarea").remove();
        total--;
        totalSpan.textContent = total;
    }
}

limpiarBtn.addEventListener("click", () => {

    const tareas = document.querySelectorAll(".hecha");

    tareas.forEach(t => t.remove());

    total = lista.children.length;
    totalSpan.textContent = total;
});