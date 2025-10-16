# Proyecto EcoVida - Sitio Web de Conservación Ambiental

## Descripción del Proyecto
EcoVida es una plataforma web dedicada a promover la conservación del medio ambiente a través de tres iniciativas principales: Reforestación Comunitaria, Limpieza Oceánica y Educación Ambiental.

## Estructura del Proyecto

```
pagina-web-ambiental/
│
├── index.html                          # Página principal del sitio
├── style.css                           # Estilos globales del proyecto
├── script.js                           # JavaScript centralizado para todo el proyecto
│
├── img/                                # Carpeta de imágenes generales
│   ├── logolleras.png
│   ├── imgfondo.jpg
│   ├── imgprincipal.jpeg
│   └── ... (otras imágenes)
│
├── VIDEOS/                             # Recursos multimedia organizados por proyecto
│   ├── Reforestacion/
│   │   ├── reforesta1.jpg
│   │   ├── refores2.jpg
│   │   └── ... (5 imágenes)
│   │
│   ├── Limpieza_oceano/
│   │   ├── limpiez1.jpg
│   │   ├── video1.mp4
│   │   └── ... (6 imágenes + 1 video)
│   │
│   └── Educacion_Ambiental/
│       ├── edu1.jpg
│       └── ... (5 imágenes)
│
└── nuestrosproyectos/                  # Páginas de proyectos individuales
    ├── reforescomu.html                # Proyecto de Reforestación
    ├── LimpiezaOcéa.html               # Proyecto de Limpieza Oceánica
    └── EducaciónAmbie.html             # Proyecto de Educación Ambiental
```

## Tecnologías Utilizadas

### Frontend
- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos personalizados con diseño responsive
- **JavaScript**: Interactividad y animaciones
- **Tailwind CSS**: Framework de utilidades CSS (solo en página de Reforestación)
- **Flowbite**: Componentes de carrusel (solo en página de Reforestación)
- **Font Awesome**: Iconografía

## Características Principales

### 1. Página Principal (index.html)
- Header con navegación fija
- Sección Hero con imagen de fondo animada
- Tarjetas informativas sobre la organización
- Galería de proyectos con enlaces a páginas individuales
- Formulario de contacto
- Footer con redes sociales

### 2. Página de Reforestación (reforescomu.html)
- **Diseño**: Layout de dos columnas con carrusel de imágenes
- **Componentes**: Carrusel automático con 5 imágenes
- **Navegación**: Flechas e indicadores para control manual
- **Características**: Header y footer consistentes

### 3. Página de Limpieza Oceánica (LimpiezaOcéa.html)
- **Diseño**: Layout vertical con encabezado destacado
- **Multimedia**: Reproductor de video integrado
- **Estadísticas**: Tarjetas con métricas del proyecto
- **Galería**: Grid de 6 imágenes con efectos hover
- **Características**: Overlays informativos en imágenes

### 4. Página de Educación Ambiental (EducaciónAmbie.html)
- **Diseño**: Timeline vertical con línea central
- **Layout**: Elementos alternados izquierda-derecha
- **Secciones**: Banner, introducción, timeline de 4 pasos
- **Métricas**: Sección de impacto con estadísticas
- **Animaciones**: Aparición progresiva de elementos al hacer scroll

## Convenciones de Código

### Nomenclatura de Variables y Clases
Las clases CSS y IDs utilizan nombres descriptivos en español para mejor comprensión:

- `contenedor-oceano`, `contenedor-educacion`: Contenedores principales
- `galeria-reforestacion`: Carrusel de imágenes
- `linea-tiempo`: Timeline educativa
- `tarjeta-estadistica`, `tarjeta-imagen`: Componentes reutilizables
- `encabezado-oceano`, `banner-educacion`: Secciones destacadas

### Estructura de CSS
Todo el código CSS está centralizado en un solo archivo para facilitar el mantenimiento:
- **style.css** - Archivo único que contiene todos los estilos del proyecto
  - Estilos globales (header, footer, navegación, etc.)
  - Estilos para index.html (hero, cards, formulario)
  - Estilos para Reforestación (carrusel, secciones de proyecto)
  - Estilos para Limpieza Oceánica (video, galería, estadísticas)
  - Estilos para Educación Ambiental (timeline, métricas, banner)
  - Media queries organizadas al final para todas las páginas

### Estructura de JavaScript
Todo el código JavaScript está centralizado en un solo archivo para facilitar el mantenimiento:
- **script.js** - Archivo único que contiene todas las funcionalidades del proyecto
  - Sección para index.html (navegación, animaciones de tarjetas, formulario)
  - Sección para LimpiezaOcéa.html (animaciones de galería, control de video)
  - Sección para EducaciónAmbie.html (timeline, métricas, scroll suave)
  - Las funciones detectan automáticamente qué elementos existen en la página
  - Flowbite CDN se usa solo para el carrusel en reforescomu.html

### Convenciones de JavaScript
- Nombres de variables descriptivos: `observadorTarjetas`, `observadorElementos`
- Comentarios explicativos en español
- Funciones con nombres claros: `observadorMetricas`, `reproducirVideo`

## Diseño Responsive

Todas las páginas incluyen breakpoints para diferentes dispositivos:
- Desktop: > 768px
- Tablet: 768px
- Mobile: < 768px

Los elementos se adaptan automáticamente:
- Grid layouts cambian de múltiples columnas a una sola
- Navegación se convierte en menú móvil
- Imágenes y videos ajustan su tamaño
- Timeline pasa de horizontal a vertical

## Accesibilidad

- Atributos `alt` en todas las imágenes
- Labels en formularios
- Navegación por teclado
- Contraste de colores adecuado
- Textos descriptivos en botones

## Navegación

El sitio permite navegación fluida entre páginas:
- Desde index.html a cualquier proyecto
- Desde cualquier proyecto de vuelta al index.html
- Navegación interna con anclas (#inicio, #nosotros, etc.)

## Créditos

Proyecto desarrollado como parte del curso de Desarrollo Web.
Recursos multimedia organizados en carpetas temáticas.
Diseño responsive y accesible siguiendo las mejores prácticas.

---

**Nota**: Este proyecto fue desarrollado con enfoque en código limpio, semántico y profesional, 
siguiendo estándares web modernos y buenas prácticas de desarrollo.
