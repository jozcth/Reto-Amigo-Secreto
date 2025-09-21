// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// 1. Declarar el array para almacenar amigos
let amigos = [];

// 2. Función para agregar amigos
function agregarAmigo() {
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  // Validar que el campo no esté vacío
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Agregar al array
  amigos.push(nombre);

  // Limpiar campo
  input.value = "";

  // Mostrar lista actualizada
  mostrarLista();
}

// 3. Función para mostrar la lista de amigos
function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpiar lista antes de actualizar

  for (let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

// 4. Función para sortear amigo secreto
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos en la lista para sortear.");
    return;
  }

  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  let amigoSecreto = amigos[indiceAleatorio];

  let resultado = document.getElementById("resultado");
  resultado.innerHTML = ""; // limpiar resultado previo

  let li = document.createElement("li");
  li.innerHTML = "🎉 El amigo secreto es: <strong>" + amigoSecreto + "</strong>";
  resultado.appendChild(li);
}
