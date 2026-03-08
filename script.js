//HACER CLICK DENTRO DE UN PROYECTO

const todaslastarjetas = document.querySelectorAll('.proyecto-card');

todaslastarjetas.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        const proyectoId = tarjeta.querySelector('h3').innerText;
        alert(`Has hecho clic en el proyecto con ID: ${proyectoId}`);
    });
});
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