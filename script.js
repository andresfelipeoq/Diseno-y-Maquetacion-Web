const L = (n, q, a, f, d) => [n, q, a, f, d];
const C = {
1:{n:"Diseño y Maquetación Web",yt:"https://www.youtube.com/@TecnicosUdeCaldas",code:'.boton {\n  background: #1673c9;\n  border-radius: 12px;\n  transition: transform .2s;\n}',u:[
{id:"m1",m:"Módulo 1 · Fundamentos y usabilidad",t:"Módulo 1: Fundamentos del diseño de interfaces web y principios de usabilidad",i:"Las bases para diseñar interfaces atractivas, coherentes y fáciles de usar por todas las personas.",s:[["Temas",[
L("Introducción al diseño de interfaces web","Disciplina que organiza lo que una persona ve y toca en un sitio: textos, imágenes, botones, formularios y navegación. Evolucionó de páginas de texto con tablas (años 90) a diseños con CSS, luego a sitios móviles y hoy a sistemas de diseño hechos de componentes reutilizables.","Antes de dibujar nada se define a quién sirve la interfaz y qué tarea debe lograr. El diseño centrado en el usuario parte de sus necesidades, no de los gustos del diseñador, y se valida con personas reales.","Las interfaces serán cada vez más adaptativas y asistidas por IA, pero quien entiende al usuario es quien decide qué construir y por qué."),
L("Principios de diseño visual","Tipografía, color, forma y espacio son los cuatro materiales básicos. Jerarquía, contraste, alineación, proximidad y repetición los ordenan para que la interfaz se entienda de un vistazo y se sienta coherente.","Usa una escala tipográfica corta, una paleta con un color principal y neutros, márgenes en múltiplos de 8 px y espacio en blanco para dar respiro. Cambia los controles y observa cómo se transforma la lectura.","Los tokens de diseño y los espacios de color modernos (oklch) permiten temas, modo oscuro y marca coherente en todos los productos.","tipo"),
L("Principios de usabilidad","Mide qué tan fácil, eficiente y agradable es usar una interfaz. Las 10 heurísticas de Nielsen (visibilidad del estado, coincidencia con el mundo real, control y libertad, consistencia, prevención de errores, reconocer antes que recordar, entre otras) sirven como criterios de evaluación.","Se revisa cada pantalla con las heurísticas, se anotan los problemas y se priorizan por gravedad. También se mide el éxito de las tareas, el tiempo y los errores cometidos.","Con asistentes de IA y flujos conversacionales, la usabilidad se amplía a cómo se comunican las máquinas: claridad, transparencia y control para la persona."),
L("Accesibilidad web","Diseñar para que todas las personas puedan percibir, operar y comprender el sitio, incluyendo discapacidades visuales, auditivas, motoras y cognitivas. Se guía por las pautas WCAG 2.2 y sus cuatro principios: perceptible, operable, comprensible y robusto.","Contraste mínimo de 4.5:1 en texto normal, texto alternativo en imágenes, foco visible, manejo completo con teclado, etiquetas en formularios y HTML semántico. Prueba el verificador de contraste.","Normativas como el Acta Europea de Accesibilidad, vigente desde 2025, y leyes locales convierten la accesibilidad en un requisito legal y comercial.","contraste"),
L("Práctica de diseño","Ejercicio para aplicar jerarquía, color, tipografía, espacio, usabilidad y accesibilidad en una interfaz real y evaluar el resultado.","Rediseña una pantalla: define el objetivo, haz bocetos en papel, pasa a una versión de alta fidelidad y revísala con las heurísticas y el verificador de contraste. Explica qué cambiaste y por qué.","Un portafolio con casos explicados, con el problema, el proceso y el resultado, pesa más que capturas bonitas.")]]]},
{id:"m2",m:"Módulo 2 · UX y prototipos",t:"Módulo 2: Experiencia de Usuario (UX) y creación de prototipos interactivos",i:"Entender a las personas, simular el producto antes de programarlo y probarlo con usuarios reales.",s:[["Temas",[
L("Introducción a la Experiencia de Usuario (UX)","Es todo lo que una persona piensa, siente y hace al usar un producto, desde que lo descubre hasta que logra su objetivo. Combina utilidad, usabilidad, accesibilidad y emoción.","Se define el objetivo del usuario y del negocio, se dibuja el recorrido (user journey) y se buscan los puntos de fricción donde la persona se confunde o abandona.","La UX ya no es solo pantallas: abarca voz, realidad aumentada, asistentes y productos que aprenden del uso."),
L("Investigación y análisis de usuarios","Técnicas para conocer a las personas: entrevistas, encuestas, observación, clasificación de tarjetas (card sorting), mapas de empatía y analítica de uso. Los hallazgos se resumen en personas (perfiles) y recorridos.","Entrevistar de 5 a 8 personas ya revela los problemas principales. Crea tu propia persona con la herramienta y mira cómo cambia la decisión de diseño.","La IA ayuda a analizar transcripciones y datos, pero la empatía y el criterio para interpretarlos siguen siendo humanos; además, se debe cuidar la privacidad y el consentimiento.","persona"),
L("Creación de prototipos interactivos","Un prototipo es una simulación navegable del producto antes de programarlo. Va de baja fidelidad (bocetos y wireframes) a alta fidelidad (diseño visual con interacciones), con herramientas como Figma, Penpot o Adobe XD.","Se prueba el flujo completo con pocas pantallas: inicio, detalle y confirmación. Navega el ejemplo y observa los pasos que necesita una persona para completar la tarea.","Los prototipos con datos reales, variables y generación asistida por IA acortan la distancia entre diseño y código, y los modos de desarrollo exportan estilos y medidas.","proto"),
L("Pruebas de usabilidad","Consiste en observar a personas reales intentando completar tareas con tu prototipo o sitio, sin ayudarles, para descubrir dónde se confunden. Pueden ser presenciales o remotas, moderadas o no moderadas.","Se define la tarea, se mide éxito, tiempo y errores, y se aplica el cuestionario SUS (System Usability Scale): un puntaje sobre 68 se considera por encima del promedio. Calcula uno abajo.","Las pruebas remotas y las grabaciones de sesión escalan, y la IA resume hallazgos, pero siempre deben validarse con personas diversas.","sus"),
L("Práctica de UX y prototipado","Ejercicio integral: investigar, definir un problema, prototipar y probar con compañeros para mejorar el diseño en varias vueltas.","Sigue el ciclo del design thinking: empatizar, definir, idear, prototipar y probar. Documenta cada iteración con lo que aprendiste y lo que cambiarías.","Iterar rápido con evidencia es la forma de trabajo de los equipos de producto actuales.")]]]},
{id:"m3",m:"Módulo 3 · Móvil y pantallas variadas",t:"Módulo 3: Diseño y adaptabilidad para dispositivos móviles y pantallas variadas",i:"Que una misma interfaz funcione bien en celulares, tabletas, computadores y pantallas que aún no existen.",s:[["Temas",[
L("Diseño responsivo","Técnica que hace que una misma página se adapte a cualquier tamaño de pantalla mediante rejillas flexibles, imágenes fluidas y reglas condicionales. Necesita la etiqueta meta viewport.","Usa unidades relativas (%, rem, fr, vw), Grid y Flexbox, y la función clamp() para tipografía fluida. Mueve el control: este ejemplo usa consultas de contenedor reales.","Las consultas de contenedor (container queries) permiten que cada componente se adapte a su espacio y no solo a la pantalla; ya son estándar en los navegadores modernos.","bp"),
L("Mobile-first design","Enfoque que diseña primero para pantallas pequeñas, con lo esencial, y luego amplía con min-width para tabletas y escritorios.","El CSS base sirve al móvil y se añaden mejoras con @media (min-width). Alterna los dos enfoques para comparar el código.","Gran parte del tráfico web es móvil; priorizar lo esencial mejora el rendimiento y la claridad en todos los tamaños.","mf"),
L("Media queries y técnicas de diseño flexible","Las media queries aplican estilos según condiciones como ancho, orientación, resolución o preferencias del usuario (modo oscuro, movimiento reducido). El diseño flexible combina Flexbox, Grid, minmax(), auto-fit y clamp().","Los puntos de quiebre se eligen por el contenido, cuando el diseño empieza a romperse, y no por dispositivos concretos. Prueba el simulador de Flexbox.","Cada vez se usan más las preferencias del usuario (prefers-color-scheme, prefers-reduced-motion, prefers-contrast) y las consultas de rango como (400px <= width <= 800px).","flex"),
L("Práctica de diseño responsivo","Ejercicio de diseñar y construir una interfaz que funcione bien en móvil, tableta y escritorio.","Pruébala con las herramientas del navegador y en dispositivos reales: texto legible, botones táctiles de al menos 44 px, imágenes optimizadas y ausencia de desplazamiento horizontal.","Las pantallas plegables, los relojes y los televisores multiplican los tamaños; el diseño fluido es la única forma sostenible de mantenerse al día.")]]]},
{id:"m4",m:"Módulo 4 · HTML, CSS y frameworks",t:"Módulo 4: Implementación práctica de diseños web utilizando HTML, CSS y frameworks",i:"Del diseño al código: estructura, estilos, frameworks y páginas funcionales.",s:[["Temas",[
L("Introducción a HTML y CSS","HTML estructura el contenido con etiquetas semánticas (header, nav, main, section, article, footer); CSS le da estilo con selectores, propiedades y valores, la cascada y la especificidad.","Se separa la estructura de la presentación, se usan clases reutilizables y variables CSS. Edita el código en vivo y mira el resultado al instante.","El CSS moderno incorpora anidamiento, :has(), subgrid, transiciones de vista y color-mix(), que reducen la necesidad de JavaScript y de preprocesadores.","editor"),
L("Frameworks front-end","Colecciones de estilos y componentes ya hechos: Bootstrap ofrece una rejilla de 12 columnas y componentes listos; Tailwind CSS usa clases utilitarias; Foundation tiene hoy menos actividad.","Aceleran los prototipos y dan consistencia, a cambio de personalizar y aprender sus convenciones. Conviene conocer el CSS que hay detrás de cada clase.","Los frameworks evolucionan hacia utilidades, variables CSS y componentes accesibles; entender CSS puro evita depender de ellos."),
L("Creación de páginas web","Proceso de convertir el diseño en una página funcional: estructura HTML, estilos, componentes, imágenes y pruebas, siguiendo el prototipo.","Orden recomendado: maqueta HTML semántica, base y variables CSS, componentes, adaptación responsiva, accesibilidad y rendimiento con imágenes WebP o AVIF y carga diferida.","Se mide con Core Web Vitals (LCP, INP, CLS) y herramientas como Lighthouse; el rendimiento es parte del diseño."),
L("Práctica de implementación","Ejercicio de traducir un diseño a código fiel: medidas, colores, tipografías y comportamiento.","Compara con el prototipo, revisa en varios navegadores y dispositivos, valida el HTML y publica en un repositorio. Itera con la retroalimentación recibida.","Pasar de un diseño a código limpio es la habilidad más buscada en los equipos de frontend.")]]]}
]}
};
const $ = id => document.getElementById(id), menu = $("menu"), cont = $("contenido"), q = $("buscar");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const card = t => `<div class="item${t[4]?" dm":""}" data-t="${esc((t[0]+" "+t[1]+" "+t[2]+" "+t[3]).toLowerCase())}"><b>${esc(t[0])}</b>${esc(t[1])}<span class="apl"><i>Cómo se aplica</i>${esc(t[2])}</span><span class="fut"><i>Hacia el futuro</i>${esc(t[3])}</span>${t[4]?`<div class="demo" data-demo="${t[4]}"></div>`:""}</div>`;
let cur = 1;
function set(id, open, scroll){
  document.getElementById("p-"+id).classList.toggle("abierto", open);
  menu.querySelector(`[data-id="${id}"]`).setAttribute("aria-expanded", open);
  if(open && scroll) document.getElementById("p-"+id).scrollIntoView({block:"start"});
}
const todas = f => C[cur].u.forEach(u => f(u.id));
function toggle(id){const open=!$("p-"+id).classList.contains("abierto");todas(i=>set(i,false));set(id,open,true)}
function mostrar(c){
  cur = c; const D = C[c]; document.body.dataset.c = c; q.value = "";
  document.querySelectorAll(".curso").forEach(b => b.setAttribute("aria-pressed", b.dataset.c == c));
  $("yt").href = D.yt; tipear(D.code);
  menu.innerHTML = D.u.map(u => `<button class="tab" type="button" data-id="${u.id}" aria-expanded="false" aria-controls="p-${u.id}">${u.m}</button>`).join("");
  cont.innerHTML = D.u.map(u => `<article class="panel" id="p-${u.id}"><header data-id="${u.id}"><h2>${u.t}</h2><span class="mas" aria-hidden="true">+</span></header><div class="cuerpo"><div><div class="inner"><p class="intro">${u.i}</p>${u.s.map(g=>`<h3>${g[0]}</h3><div class="grid">${g[1].map(card).join("")}</div>`).join("")}</div></div></div></article>`).join("");
  set(D.u[0].id, true); fxColor(); document.querySelectorAll(".demo").forEach(d => DEMOS[d.dataset.demo](d)); document.querySelectorAll(".item").forEach((i,k)=>{i.style.transitionDelay=(k%4)*70+"ms";io.observe(i)});
}
menu.addEventListener("click", e => {const b=e.target.closest(".tab");if(b)toggle(b.dataset.id)});
cont.addEventListener("click", e => {const h=e.target.closest("header[data-id]");if(h)toggle(h.dataset.id)});
document.querySelectorAll(".curso").forEach(b => b.onclick = () => mostrar(+b.dataset.c));
$("abrirTodo").onclick = () => todas(i => set(i, true));
$("cerrarTodo").onclick = () => todas(i => set(i, false));
q.addEventListener("input", () => {
  const v = q.value.trim().toLowerCase();
  document.querySelectorAll(".item").forEach(i => i.classList.toggle("hide", !!v && !i.dataset.t.includes(v)));
  if(v) todas(i => set(i, document.querySelectorAll(`#p-${i} .item:not(.hide)`).length > 0));
});
// Ejemplos interactivos
const DEMOS = {
tipo(el){
  el.innerHTML = `<div class="ctl"><label>Tamaño <input type="range" min="14" max="40" value="20" data-k="fs"></label><label>Interlineado <input type="range" min="1" max="2.2" step=".1" value="1.5" data-k="lh"></label><label>Espaciado <input type="range" min="-1" max="6" step=".5" value="0" data-k="ls"></label><label>Color <input type="color" value="#1673c9" data-k="co"></label></div><p class="pv">El buen diseño casi no se nota: ayuda a leer, decidir y actuar sin esfuerzo.</p><pre class="cd"></pre>`;
  const p = el.querySelector(".pv"), cd = el.querySelector(".cd"), g = k => el.querySelector(`[data-k=${k}]`).value;
  const up = () => {p.style.cssText = `font-size:${g("fs")}px;line-height:${g("lh")};letter-spacing:${g("ls")}px;color:${g("co")}`; cd.textContent = p.style.cssText.replace(/; /g, ";\n")};
  el.querySelectorAll("input").forEach(i => i.addEventListener("input", up)); up();
},
contraste(el){
  el.innerHTML = `<div class="ctl"><label>Texto <input type="color" value="#1b3a5c" data-k="f"></label><label>Fondo <input type="color" value="#ffffff" data-k="b"></label></div><div class="cm"><p class="mx">Texto de ejemplo para leer</p></div><p class="rs"></p>`;
  const lum = h => {const c = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255).map(v => v <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4); return .2126*c[0] + .7152*c[1] + .0722*c[2]};
  const up = () => {const f = el.querySelector("[data-k=f]").value, b = el.querySelector("[data-k=b]").value, l1 = lum(f), l2 = lum(b), r = (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
    const m = el.querySelector(".mx"); m.style.color = f; m.parentElement.style.background = b;
    el.querySelector(".rs").innerHTML = `Relación <b>${r.toFixed(2)}:1</b> · Texto normal AA: ${r>=4.5?"cumple":"no cumple"} · AAA: ${r>=7?"cumple":"no cumple"} · Texto grande AA: ${r>=3?"cumple":"no cumple"}`};
  el.querySelectorAll("input").forEach(i => i.addEventListener("input", up)); up();
},
persona(el){
  el.innerHTML = `<div class="ctl col"><input type="text" placeholder="Nombre" value="Laura" data-k="n" aria-label="Nombre"><input type="text" placeholder="Objetivo" value="Comprar un regalo sin perder tiempo" data-k="o" aria-label="Objetivo"><input type="text" placeholder="Frustración" value="Los formularios largos" data-k="f" aria-label="Frustración"><select data-k="d" aria-label="Dispositivo"><option>Celular</option><option>Portátil</option><option>Tableta</option></select></div><div class="pcard"><b></b><p></p></div>`;
  const g = k => el.querySelector(`[data-k=${k}]`).value, c = el.querySelector(".pcard");
  const up = () => {c.querySelector("b").textContent = g("n") || "Persona"; c.querySelector("p").textContent = `Usa principalmente ${g("d").toLowerCase()}. Quiere: ${g("o")}. Le frustra: ${g("f")}. Decisión de diseño: reducir pasos y poner esa tarea en la primera pantalla.`};
  el.addEventListener("input", up); el.addEventListener("change", up); up();
},
proto(el){
  const S = [{t:"Inicio",b:"Ver producto",n:1,h:"Tienda de plantas"},{t:"Detalle",b:"Agregar al carrito",n:2,h:"Monstera, 45.000 COP"},{t:"Confirmación",b:"Volver al inicio",n:0,h:"Producto agregado"}];
  let i = 0, c = 0;
  const d = () => {el.innerHTML = `<div class="ph"><small>Pantalla ${i+1} de 3 · ${S[i].t}</small><h4>${S[i].h}</h4><button type="button" class="go">${S[i].b}</button></div><p class="nt">Clics en el flujo: ${c}</p>`; el.querySelector(".go").onclick = () => {i = S[i].n; c++; d()}};
  d();
},
sus(el){
  const Q = ["Creo que me gustaría usar este sistema con frecuencia","Encontré el sistema innecesariamente complejo","Pensé que el sistema era fácil de usar","Creo que necesitaría ayuda técnica para usarlo","Las funciones estaban bien integradas","Hubo demasiada inconsistencia en el sistema","La mayoría aprendería a usarlo muy rápido","Me pareció muy incómodo de usar","Me sentí muy seguro al usarlo","Necesité aprender muchas cosas antes de empezar"];
  el.innerHTML = `<p class="nt">Valora de 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo).</p>` + Q.map((t,i) => `<label class="sq"><span>${i+1}. ${t}</span><input type="range" min="1" max="5" value="3"><output>3</output></label>`).join("") + `<p class="rs"></p>`;
  const up = () => {let s = 0; el.querySelectorAll(".sq input").forEach((r,i) => {r.nextElementSibling.textContent = r.value; s += i%2 === 0 ? r.value-1 : 5-r.value});
    const p = s*2.5; el.querySelector(".rs").innerHTML = `Puntaje SUS: <b>${p.toFixed(1)}</b> de 100 · ${p>=80.3?"excelente":p>=68?"por encima del promedio":p>=51?"aceptable, con mejoras por hacer":"deficiente"}`};
  el.addEventListener("input", up); up();
},
bp(el){
  el.innerHTML = `<div class="ctl"><label>Ancho del contenedor <input type="range" min="260" max="900" value="600"><output></output></label></div><div class="bpw"><div class="bpg"><div>Menú</div><div>Contenido</div><div>Aside</div></div></div><pre class="cd"></pre>`;
  const r = el.querySelector("input"), w = el.querySelector(".bpw"), o = el.querySelector("output"), cd = el.querySelector(".cd");
  const up = () => {w.style.width = r.value + "px"; o.textContent = r.value + " px"; const a = w.clientWidth - 20; cd.textContent = (a < 420 ? "1 columna (estilo base, pensado para móvil)" : a < 640 ? "2 columnas: @container (min-width: 420px)" : "3 columnas: @container (min-width: 640px)") + " · ancho real del contenedor: " + a + " px"};
  addEventListener("resize", up);
  r.addEventListener("input", up); up();
},
mf(el){
  const A = {m:"/* Mobile-first: la base es para móvil */\n.tarjetas { display: grid; grid-template-columns: 1fr; }\n\n@media (min-width: 768px) {\n  .tarjetas { grid-template-columns: repeat(2, 1fr); }\n}", d:"/* Desktop-first: se corrige hacia abajo */\n.tarjetas { display: grid; grid-template-columns: repeat(2, 1fr); }\n\n@media (max-width: 767px) {\n  .tarjetas { grid-template-columns: 1fr; }\n}"};
  el.innerHTML = `<div class="ctl"><button type="button" class="chip on" data-m="m">Mobile-first</button><button type="button" class="chip" data-m="d">Desktop-first</button></div><pre class="cd"></pre><p class="nt"></p>`;
  const pre = el.querySelector("pre"), nt = el.querySelector(".nt");
  const show = k => {pre.textContent = A[k]; nt.textContent = k === "m" ? "El móvil recibe el CSS más ligero y los equipos grandes añaden mejoras." : "El móvil debe anular reglas pensadas para pantallas grandes: más código y más riesgo de errores."; el.querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b.dataset.m === k))};
  el.querySelectorAll(".chip").forEach(b => b.onclick = () => show(b.dataset.m)); show("m");
},
flex(el){
  const sel = (k, a) => `<label>${k} <select data-k="${k}">${a.map(x => `<option>${x}</option>`).join("")}</select></label>`;
  el.innerHTML = `<div class="ctl">${sel("flex-direction",["row","column","row-reverse"])}${sel("justify-content",["flex-start","center","space-between","space-around","flex-end"])}${sel("align-items",["stretch","flex-start","center","flex-end"])}${sel("flex-wrap",["nowrap","wrap"])}</div><div class="fx">${[1,2,3,4,5].map(n => `<span>${n}</span>`).join("")}</div><pre class="cd"></pre>`;
  const f = el.querySelector(".fx"), pre = el.querySelector("pre");
  const up = () => {let t = ".contenedor {\n  display: flex;\n  gap: 8px;\n"; el.querySelectorAll("select").forEach(s => {f.style.setProperty(s.dataset.k, s.value); t += `  ${s.dataset.k}: ${s.value};\n`}); pre.textContent = t + "}"};
  el.addEventListener("change", up); up();
},
editor(el){
  el.innerHTML = `<div class="ed"><label>HTML<textarea spellcheck="false" data-k="h"></textarea></label><label>CSS<textarea spellcheck="false" data-k="c"></textarea></label></div><iframe title="Vista previa del código" sandbox></iframe>`;
  const h = el.querySelector("[data-k=h]"), c = el.querySelector("[data-k=c]"), fr = el.querySelector("iframe");
  h.value = '<section class="hero">\n  <h1>Mi primera página</h1>\n  <p>Edita este código y mira el resultado al instante.</p>\n  <a class="btn" href="#">Empezar</a>\n</section>';
  c.value = 'body { font-family: system-ui; margin: 0; }\n.hero { padding: 32px; text-align: center; background: linear-gradient(135deg, #e7f5ff, #fff); }\nh1 { color: #0d4f94; }\n.btn { display: inline-block; padding: 10px 20px; border-radius: 10px; background: #1673c9; color: #fff; text-decoration: none; }';
  const up = () => {fr.srcdoc = `<style>${c.value}</style>${h.value}`};
  el.addEventListener("input", up); up();
}
};
// Revelado al aparecer, efecto de foco con el mouse y escritura del código
const io = new IntersectionObserver(es => es.forEach(x => {if(x.isIntersecting){x.target.classList.add("vis");io.unobserve(x.target)}}), {threshold:0});
cont.addEventListener("mousemove", e => {const i=e.target.closest(".item");if(i){const r=i.getBoundingClientRect();i.style.setProperty("--mx",e.clientX-r.left+"px");i.style.setProperty("--my",e.clientY-r.top+"px")}});
let reloj; const sinMov = matchMedia("(prefers-reduced-motion:reduce)").matches;
function tipear(t){clearInterval(reloj);const pre=$("code");if(sinMov){pre.textContent=t;return}let k=0;reloj=setInterval(()=>{pre.textContent=t.slice(0,++k)+"|";if(k>=t.length){clearInterval(reloj);pre.textContent=t}},35)}
// Fondo generativo: nodos que se conectan y huyen del cursor
const cv = $("fx"), cx = cv.getContext("2d"); let W, H, P = [], mx = -999, my = -999, color = "#1766e0";
function fxColor(){color = getComputedStyle(document.body).getPropertyValue("--a").trim()}
function ajustar(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()-.5,vy:Math.random()-.5}))}
function dibujar(){
  cx.clearRect(0,0,W,H); cx.fillStyle = cx.strokeStyle = color;
  P.forEach(p => {p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<90){p.x+=dx/d*2;p.y+=dy/d*2}
    cx.beginPath();cx.arc(p.x,p.y,2.2,0,6.3);cx.fill()});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
    if(d<110){cx.globalAlpha=1-d/110;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke();cx.globalAlpha=1}}
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) requestAnimationFrame(dibujar);
}
cv.parentElement.addEventListener("mousemove", e => {const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
addEventListener("resize", ajustar);
ajustar(); mostrar(1); dibujar();
