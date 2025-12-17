var input = document.querySelector("input");
var historialDiv = document.querySelector("#historial");
input.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        var busqueda = input.value;
        console.log("El usuario buscó:", busqueda);
        window.location.href = "https://www.google.com/search?q=" + busqueda;
        historialDiv.textContent = "Ultima búsqueda: " + busqueda;
        input.value = "";
    }
});
