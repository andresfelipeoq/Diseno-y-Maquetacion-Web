<div align="center">

# Diseño y Maquetación Web

**Sitio web interactivo sobre diseño de interfaces, experiencia de usuario, diseño responsivo, HTML, CSS y frameworks, con ejemplos que se pueden manipular.**

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero

[Visita mis cursos completos en YouTube](https://www.youtube.com/@TecnicosUdeCaldas)

</div>

---

## Descripción

Página web dinámica y responsive, en azul claro y blanco, donde cada módulo es un botón desplegable. Cada tema incluye una explicación, cómo se aplica y por qué seguirá siendo importante hacia el futuro. Varios temas incorporan ejemplos interactivos.

## Módulos

| N.º | Módulo | Ejemplos interactivos |
|---|---|---|
| 1 | Fundamentos del diseño de interfaces web y principios de usabilidad | Laboratorio de tipografía y color, verificador de contraste |
| 2 | Experiencia de Usuario (UX) y creación de prototipos interactivos | Creador de personas, prototipo navegable, calculadora SUS |
| 3 | Diseño y adaptabilidad para dispositivos móviles y pantallas variadas | Simulador de consultas de contenedor, comparador mobile-first, simulador de Flexbox |
| 4 | Implementación práctica de diseños web con HTML, CSS y frameworks | Editor en vivo de HTML y CSS |

## Tecnologías utilizadas

Proyecto construido con **HTML5**, **CSS3** y **JavaScript** puro, sin librerías ni frameworks.

### HTML

| Elemento | Uso |
|---|---|
| `<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>` | Estructura base del documento |
| `<meta charset>` y `<meta name="viewport">` | Codificación y diseño responsive |
| `<title>`, `<link>`, `<script src>` | Título, hoja de estilos, fuentes y script |
| `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | Etiquetas semánticas |
| `<h1>`, `<h2>`, `<h3>`, `<p>`, `<span>`, `<b>`, `<pre>`, `<code>` | Títulos, texto y código |
| `<a>`, `<button>`, `<input>`, `<select>`, `<textarea>`, `<label>`, `<output>` | Enlaces, botones y controles de formulario |
| `<canvas>` e `<iframe>` | Fondo animado y vista previa del editor en vivo |
| Atributos `aria-expanded`, `aria-controls`, `aria-label`, `aria-live`, `aria-hidden`, `sandbox`, `srcdoc` | Accesibilidad y aislamiento del código de ejemplo |
| Atributos `data-*`, `id`, `class`, `type`, `min`, `max`, `step` | Datos personalizados, identificación y controles |

### CSS

- **Selectores:** de elemento, de clase, de id, de atributo (`[aria-expanded=true]`), descendiente, hijo y `:not()`, y pseudoclases como `:hover`, `:focus-visible` y `:first-child`.
- **Pseudoelementos:** `::before` y `::after` para fondos y efectos de foco.
- **Variables personalizadas** en `:root` (`--bg`, `--ink`, `--a`, `--b`, `--d`, `--soft`, `--line`) usadas con `var()`.
- **Diseño:** Flexbox, CSS Grid (`repeat`, `auto-fill`, `minmax`), `position` (`sticky`, `relative`, `absolute`) y `overflow`.
- **Responsive:** `@media (max-width)`, consultas de contenedor (`container-type` y `@container`) y la función `clamp()`.
- **Efectos:** `transition`, `transform`, `linear-gradient`, `radial-gradient`, `color-mix()`, `backdrop-filter`, `box-shadow`, `border-radius`, texto con degradado (`background-clip: text`), animaciones con `@keyframes` y `grid-template-rows` animado para el despliegue.
- **Accesibilidad:** `@media (prefers-reduced-motion)` y `accent-color` en controles.
- **Fuentes:** Google Fonts con tipografías alternativas.

### JavaScript

- **Variables y constantes:** `const` y `let`.
- **Estructuras de datos:** objetos y arreglos anidados en la constante `C` y un objeto `DEMOS` con una función por cada ejemplo interactivo.
- **Funciones:** funciones flecha y funciones declaradas.
- **Cadenas:** plantillas literales (template literals) y expresiones regulares.
- **Arreglos:** `map`, `forEach`, `join`, `includes`, `Array.from`.
- **DOM:** `getElementById`, `querySelector`, `querySelectorAll`, `closest`, `classList.toggle`, `dataset`, `setAttribute`, `innerHTML`, `textContent`, `style.setProperty`, `srcdoc` y `scrollIntoView`.
- **Eventos:** `addEventListener` (`click`, `input`, `change`, `mousemove`, `resize`) con delegación de eventos.
- **Observadores:** `IntersectionObserver` para revelar elementos al aparecer en pantalla.
- **Canvas API:** `getContext("2d")`, `clearRect`, `arc`, `moveTo`, `lineTo` y `requestAnimationFrame`.
- **Cálculo:** `Math.max`, `Math.min`, `Math.hypot`, `parseInt`, `toFixed` y el operador de potencia `**` para la relación de contraste y el puntaje SUS.
- **Otros:** `setInterval`, `clearInterval`, `matchMedia` y una función `esc` que escapa caracteres especiales antes de insertar texto.

## Estructura

```text
diseno-maquetacion-web/
├── index.html     Estructura de la página
├── styles.css     Estilos, variables y diseño responsive
├── script.js      Contenido de los módulos y ejemplos interactivos
└── README.md      Documentación
```

## Editar el contenido

El texto está en la constante `C` de `script.js`. Cada tema tiene esta forma, y el último valor, opcional, es el nombre de un ejemplo interactivo definido en `DEMOS`:

```js
L("Nombre del tema", "Qué es", "Cómo se aplica", "Por qué importa hacia el futuro", "nombreDelEjemplo")
```

---

<div align="center">

*Un buen diseño no se nota; un mal diseño no se olvida.*

</div>
