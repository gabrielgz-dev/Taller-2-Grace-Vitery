# Heladería Malecón — Aplicación de Pedidos (SPA en Angular)

Aplicación de una sola página (SPA) desarrollada con **Angular** para la asignatura **Desarrollo de Aplicaciones Web (Unidad II · Actividad 2)** de la **Universidad Tecnológica Empresarial de Guayaquil (UTEG)**.

La aplicación permite navegar entre **Inicio**, **Carta** y **Pedido** sin recargar el navegador, cargar la carta de sabores desde un archivo JSON simulado (`public/sabores.json`), armar el pedido en un carrito con cantidades y total automático, y validar los datos del cliente antes de confirmar.

---

## Integrantes

- **Gabriel García**
- *[Completar con el nombre del segundo integrante]*

---

## Requisitos cumplidos

- **Parte A · Proyecto y componentes**
  - Creado con Angular CLI (`ng new heladeria`).
  - 4 componentes reutilizables: `Encabezado`, `TarjetaSabor`, `Carrito` y `PiePagina`.
  - `TarjetaSabor` recibe `nombre`, `precio` e `imagen` mediante `input.required()` y se renderiza con `@for`.
- **Parte B · Estado y eventos**
  - Botón «Agregar» suma sabores al carrito gestionado con `signal()` en `CarritoService`.
  - El carrito muestra cantidades (`-` / `+`), permite quitar productos y calcula el total con `computed()` y `reduce`.
  - Formulario controlado (`ReactiveFormsModule`) con validación de **nombre** y **teléfono** antes de confirmar el pedido.
- **Parte C · Rutas y consumo de la API**
  - Tres rutas SPA: `/`, `/carta` y `/pedido` con `routerLink` y `<router-outlet />`.
  - Carga de `public/sabores.json` mediante `HttpClient` en `SaboresService`.
  - Estados visibles de **«Cargando...»** y **«No se pudo cargar la carta»**.

---

## Cómo ejecutar el proyecto

```bash
npm install
npm start
# (equivalente a: ng serve)
```

Luego abrir en el navegador: `http://localhost:4200`

---

## Capturas de pantalla

### Inicio (`/`)
![Inicio](docs/capturas/inicio.png)

### Carta (`/carta`)
![Carta](docs/capturas/carta.png)

### Pedido (`/pedido`)
![Pedido](docs/capturas/pedido.png)

---

## Comparación: Angular vs React

| Para qué | React | Angular (usado en este proyecto) |
| :--- | :--- | :--- |
| Crear el proyecto | `npm create vite@latest` | `npx @angular/cli@latest new heladeria` |
| Ejecutar | `npm run dev` (puerto 5173) | `npm start` / `ng serve` (puerto 4200) |
| Pasar datos a un componente | `props` | `input()` y `[nombre]="..."` |
| Avisar al padre | función `onAgregar` | `output()` y `(agregar)="..."` |
| Guardar algo que cambia | `useState` | `signal()` |
| Calcular el total | variable con `reduce` | `computed()` con `reduce` |
| Repetir una lista | `map` | `@for` |
| Mostrar solo si... | `{cargando && ...}` | `@if (cargando()) { ... }` |
| Pedir datos a la API | `fetch` en `useEffect` | servicio con `HttpClient` |
| Varias páginas (SPA) | React Router, `NavLink` | `app.routes.ts`, `routerLink`, `<router-outlet>` |

### ¿Cuál elegiríamos para un proyecto real y por qué?

Para un proyecto real de tamaño mediano o grande en equipo, elegiríamos **Angular**, porque ya incluye de forma oficial el enrutador, `HttpClient`, formularios reactivos con validaciones, inyección de dependencias y `signal()`/`computed()` con una estructura ordenada y tipada en TypeScript. En cambio, para prototipos rápidos o interfaces pequeñas donde se prefiera armar el proyecto con pocas piezas y mayor libertad, elegiríamos **React con Vite** por su menor configuración inicial.
