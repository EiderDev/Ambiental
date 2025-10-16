
function configurarNavegacionSuave() {
    const enlacesNavegacion = document.querySelectorAll('nav a, .btn[href^="#"], .footer-links a[href^="#"]');
    
    enlacesNavegacion.forEach(enlace => {
        enlace.addEventListener('click', function(evento) {
            evento.preventDefault();
            const idDestino = this.getAttribute('href');
            
            if (idDestino === '#') return;
            
            const elementoDestino = document.querySelector(idDestino);
            if (elementoDestino) {
                window.scrollTo({
                    top: elementoDestino.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function inicializarAnimacionTarjetas() {
    const tarjetas = document.querySelectorAll('.card');
    
    if (tarjetas.length === 0) return;
    
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = 1;
                entrada.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    tarjetas.forEach(tarjeta => {
        tarjeta.style.opacity = 0;
        tarjeta.style.transform = 'translateY(50px)';
        tarjeta.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observador.observe(tarjeta);
    });
}

function configurarFormularioContacto() {
    const formulario = document.querySelector('form');
    
    if (formulario) {
        formulario.addEventListener('submit', function(evento) {
            evento.preventDefault();
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            this.reset();
        });
    }
}


function inicializarAnimacionesOceano() {
    const observadorTarjetas = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = '1';
                entrada.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    const elementosAnimados = document.querySelectorAll('.tarjeta-imagen, .tarjeta-estadistica');
    
    if (elementosAnimados.length > 0) {
        elementosAnimados.forEach(elemento => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(30px)';
            elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observadorTarjetas.observe(elemento);
        });
    }
}

function configurarReproductorVideo() {
    const video = document.querySelector('.reproductor-video video');
    
    if (video) {
        video.addEventListener('play', function() {
            console.log('Video iniciado');
        });
        
        video.addEventListener('pause', function() {
            console.log('Video pausado');
        });
    }
}

function animarElementosTimeline() {
    const elementosTimeline = document.querySelectorAll('.elemento-timeline');
    
    if (elementosTimeline.length === 0) return;
    
    const observadorElementos = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada, indice) => {
            if (entrada.isIntersecting) {
                setTimeout(() => {
                    entrada.target.style.opacity = '1';
                    entrada.target.style.transform = 'translateX(0)';
                }, indice * 200);
            }
        });
    }, { threshold: 0.2 });
    
    elementosTimeline.forEach((elemento, indice) => {
        elemento.style.opacity = '0';
        elemento.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        if (indice % 2 === 0) {
            elemento.style.transform = 'translateX(-50px)';
        } else {
            elemento.style.transform = 'translateX(50px)';
        }
        
        observadorElementos.observe(elemento);
    });
}

function animarMetricas() {
    const metricas = document.querySelectorAll('.metrica');
    
    if (metricas.length === 0) return;
    
    const observadorMetricas = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = '1';
                entrada.target.style.transform = 'scale(1)';
            }
        });
    }, { threshold: 0.3 });
    
    metricas.forEach(metrica => {
        metrica.style.opacity = '0';
        metrica.style.transform = 'scale(0.8)';
        metrica.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observadorMetricas.observe(metrica);
    });
}

function configurarScrollSuave() {
    const enlaces = document.querySelectorAll('a[href^="#"]');
    
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', function(evento) {
            evento.preventDefault();
            const idDestino = this.getAttribute('href');
            
            if (idDestino !== '#') {
                const elementoDestino = document.querySelector(idDestino);
                if (elementoDestino) {
                    elementoDestino.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    configurarNavegacionSuave();
    configurarScrollSuave();
    configurarFormularioContacto();

    inicializarAnimacionTarjetas();

    inicializarAnimacionesOceano();
    configurarReproductorVideo();

    animarElementosTimeline();
    animarMetricas();
});

