const form = document.getElementById("formulario");

form.addEventListener("submit", (event) => {

    event.preventDefault;
    const formData = new FormData(form);

    const datosFinales = Object.fromEntries(formData.entries());


    datosFinales.dispositivos = formData.getAll("dispositivo");


    console.log("Datos enviados:", datosFinales);
    alert("Los datos fueron enviados correctamente");

 });