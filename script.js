const botonVerProyectos = document.getElementById('ver-misproyectos');

botonVerProyectos.addEventListener('click', () => {
    const tarjetas = document.querySelectorAll('.proyecto-card');
    tarjetas.forEach(tarjeta => {
        const esGris = tarjeta.style.backgroundColor === 'gray'
        if (esGris) {
            tarjeta.style.backgroundColor = 'white'
            tarjeta.style.color = 'black'
        } else {
            tarjeta.style.backgroundColor = 'gray'
            tarjeta.style.color = 'white'
        }
    });
});
const UI = {
    cuerpo: document.body,
    changecolor: function() {
        const isgray = this.cuerpo.style.backgroundColor === 'gray';
        this.cuerpo.style.backgroundColor = isgray ? 'white' : 'gray';
        this.cuerpo.style.color = isgray ? 'black' : 'white';
    }
};
const botonCambiarTema = document.getElementById('cambiar-tema');   
botonCambiarTema.addEventListener('click', () => {
    UI.changecolor();
});
const contenedor = document.getElementById('proyectos');
contenedor.addEventListener('click', (event) => {
    const tarjeta = event.target.closest('.proyecto-card');
    if (tarjeta) {
        const proyectoId = tarjeta.querySelector('h3').innerText;
        alert(`Has hecho clic en el proyecto con ID: ${proyectoId}`);
    }
});
async function cargarProyectos() {
    const contenedor = document.getElementById("contenedor-proyectos");

    try {
        const response = await fetch("https://api.github.com/users/perezcarlosalberto-dotcom/repos");
        const proyectos = await response.json();

        console.log(proyectos);

        contenedor.innerHTML = "";

        proyectos.forEach((repo) => {
            const card = document.createElement("div");
            card.classList.add("proyecto-card");

            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "Sin descripción"}</p>
                <a href="${repo.html_url}" target="_blank">Ver repositorio</a>
            `;

            contenedor.appendChild(card);
        });
    } catch (error) {
        console.error("Error al cargar repositorios:", error);
    }
}
cargarProyectos();
        