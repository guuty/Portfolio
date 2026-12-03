# Aprendizajes

Lo que fui aprendiendo mientras construía este portfolio.

## 2026-12-02

- 2026-12-02 — Tipos en TypeScript: `type` define la forma de los datos (como una clase de C# o un modelo de Django) y el editor marca errores antes de ejecutar.
- 2026-12-02 — JSX y .map: las llaves `{}` insertan valores y `.map()` recorre listas, como `{{ }}` y `{% for %}` en Django.
- 2026-12-02 — next/font: descarga la fuente al compilar, así el visitante no se conecta a Google (privacidad).
- 2026-12-02 — "use client": marca un componente que también corre en el navegador, necesario para usar scroll, eventos o `window`.
- 2026-12-02 — useEffect + limpieza: código que corre cuando el componente aparece; el `return` desengancha los eventos, como el `-=` de C#.
- 2026-12-02 — sizes en next/image: le dice al navegador cuánto va a medir la imagen en pantalla para que descargue la versión adecuada; si se queda corto, la foto se estira y se pixela.
- 2026-12-02 — layout.tsx: como el `base.html` de Django; lo que va ahí aparece en todas las páginas y `{children}` es el bloque donde entra cada una.
- 2026-12-02 — Server Component por defecto: si un componente no necesita eventos ni estado, no lleva "use client" y no manda JavaScript al navegador.
- 2026-12-02 — Mayúsculas en nombres de archivo: el import tiene que coincidir exacto con el nombre (`Nav` ≠ `nav`); Windows lo perdona pero Linux/Vercel no.
- 2026-12-02 — IntersectionObserver: el navegador te avisa cuando un elemento entra o sale de pantalla, sin calcular posiciones en cada scroll.
- 2026-12-02 — Server que contiene Client: una sección puede ser Server Component y usar adentro piezas "use client"; solo esas mandan JavaScript.
- 2026-12-02 — key en listas: React necesita una `key` única por elemento de un `.map` para saber cuál cambió, como una clave primaria.
- 2026-12-02 — overflow: hidden como máscara: un contenedor que esconde lo que se sale permite animar texto "saliendo de una ranura".
- 2026-12-02 — Variables CSS por elemento (`--i`): pasar un número desde React al CSS permite calcular retrasos en cascada con `calc()`.
- 2026-12-02 — Capas de CSS: las clases de Tailwind tienen menos prioridad que el CSS escrito a mano en `globals.css`; si se pisan, gana el manual.

## 2026-12-03

- 2026-12-03 — children en un Client Component: un componente "use client" puede recibir contenido armado en el servidor; el motor queda reutilizable.
- 2026-12-03 — rel="noopener noreferrer": obligatorio en links con `target="_blank"` para evitar tabnabbing (la pestaña nueva manipulando la tuya).
- 2026-12-03 — SVG es código: puede llevar scripts; Next.js no lo optimiza y nunca hay que activar `dangerouslyAllowSVG` sin motivo.
- 2026-12-03 — Record<Clave, Valor>: diccionario tipado; si las claves son una unión de textos, TypeScript obliga a cubrir todos los casos.
- 2026-12-03 — Tipo indexado (`Tipo["prop"]`): toma el tipo de una propiedad de otro tipo, así no se repite y hay una sola fuente de verdad.
- 2026-12-03 — Headers de seguridad: instrucciones que el servidor manda al navegador para bloquear ataques (CSP, X-Frame-Options, HSTS…); como el `SecurityMiddleware` de Django.
- 2026-12-03 — CSP con o sin nonces: con nonces es más estricta pero obliga a generar la página en cada visita; para un sitio sin formularios alcanza `'unsafe-inline'`.
- 2026-12-03 — new Date() con cacheComponents: la página se genera al compilar, así que usar la hora actual en un Server Component rompe el build.
- 2026-12-03 — Variables de entorno (`process.env`): valores que cambian según dónde corre el código, como `DEBUG` en Django.
- 2026-12-03 — git add con rutas: agregar archivos por nombre (y no `git add .`) evita subir por error archivos que no corresponden.
- 2026-12-03 — Diseño responsive: `max-md:` aplica una clase solo en pantallas chicas, útil para ocultar o achicar lo que no entra en celular.
