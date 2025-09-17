let blob;
let url;

document.getElementById("crearBlob").addEventListener("click", () => {
    let texto = "Hola bro como estas?";
    blob = new Blob([texto], { type: "text/plain" });
    url = URL.createObjectURL(blob);
    document.getElementById("resultado").textContent = "Blob creado con éxito";
});

document.getElementById("descargarBlob").addEventListener("click", () => {
    if (!url) return;
    let enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "ejemplo.txt";
    enlace.click();
});

document.getElementById("sliceBlob").addEventListener("click", () => {
    if (!blob) return;
    let parte = blob.slice(0, 10);
    let lector = new FileReader();
    
    lector.onload = () => {
        document.getElementById("resultado").textContent = "Slice: " + lector.result;
    };
    
    lector.readAsText(parte);
});

document.getElementById("editarBlob").addEventListener("click", () => {
    if (!blob) return;
    let nuevoTexto = prompt("Escribe el nuevo contenido del Blob:");
    if (nuevoTexto) {
        blob = new Blob([nuevoTexto], { type: "text/plain" });
        url = URL.createObjectURL(blob);
        document.getElementById("resultado").textContent = "Blob editado con éxito";
    }
});