//HACER CLICK DENTRO DE UN PROYECTO

const botonVerProyectos = document.getElementById('ver-misproyectos');
const tarjetas = document.querySelectorAll('.proyecto-card');
botonVerProyectos.addEventListener('click', () => {
    tarjetas.forEach(tarjeta => {
        tarjeta.style.backgroundColor = 'gray'; 
    });
    
});
const UI = {
    cuerpo: document.body,
    changecolor: function() {
        const isgray = this.cuerpo.style.backgroundColor === 'gray';
        this.cuerpo.style.backgroundColor = isgray ? 'gray' : 'white';
        this.cuerpo.style.color = isgray ? 'white' : 'black';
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
    try {
        const response = await fetch('https://api.github.com/users/perezcarlosalberto-dotcom/repos');

        if (!response.ok) {
            throw new Error('No se pudieron cargar los repositorios');
        }

        const proyectos = await response.json();
        const contenedor = document.getElementById('proyectos');

        contenedor.innerHTML = '';

        proyectos.forEach(proyecto => {
            const tarjeta = document.createElement('div');
            tarjeta.classList.add('proyecto-card');
            tarjeta.innerHTML = `
                <h3>${proyecto.name}</h3>
                <p>${proyecto.description || 'Sin descripción'}</p>
                <a href="${proyecto.html_url}" target="_blank" rel="noopener noreferrer">Ver repositorio</a>
            `;
            contenedor.appendChild(tarjeta);
        });
    } catch (error) {
        console.error('Error al cargar proyectos:', error);
    }
}

        