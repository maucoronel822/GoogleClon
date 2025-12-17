const input = document.querySelector("input") as HTMLInputElement;
const historialDiv = document.querySelector("#historial") as HTMLDivElement

input.addEventListener("keydown", (event) =>
{
    if (event.key == "Enter")
    {
        const busqueda = input.value;
        console.log("El usuario buscó:",busqueda)
        // Direccionar la busqueda a la pagina de google con la busqueda ingresada por el usuario
        window.location.href = "https://www.google.com/search?q=" + busqueda;
        historialDiv.textContent = "Ultima búsqueda: " + busqueda;
        input.value = "";
    }
    
}


);