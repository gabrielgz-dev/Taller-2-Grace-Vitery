# Heladería Malecón — Aplicación de Pedidos (SPA en Angular)

Aplicación de una sola página (SPA) desarrollada con **Angular** para la asignatura **Desarrollo de Aplicaciones Web (Unidad II · Actividad 2)** de la **Universidad Tecnológica Empresarial de Guayaquil (UTEG)**.

El proyecto permite explorar la carta artesanal de **Heladería Malecón** consumida desde una API simulada (`public/sabores.json`), armar un pedido en un carrito reactivo con cálculo automático del total, validar los datos del cliente y navegar entre vistas sin recargar el navegador.

---

## Integrantes

- **Gabriel García**
- *[Completar con el nombre del segundo integrante antes de entregar]*

---

## Requisitos implementados

### Parte A · Proyecto y componentes
- Proyecto generado oficialmente con Angular CLI (`ng new heladeria`).
- 4 componentes reutilizables:
  - `Encabezado` (`src/app/components/encabezado`): barra de navegación fija con enlaces SPA y contador reactivo del carrito.
  - `TarjetaSabor` (`src/app/components/tarjeta-sabor`): recibe `nombre`, `precio` e `imagen` mediante **Signal Inputs** (`input.required()`) y se renderiza con `@for` en la vista `/carta`.
  - `Carrito` (`src/app/components/carrito`): muestra los sabores seleccionados, controla cantidades (`+` / `−`), permite quitar productos o vaciar el carrito y calcula el total.
  - `PiePagina` (`src/app/components/pie-pagina`): pie de página institucional con ubicación, horario y accesos rápidos.

### Parte B · Estado y eventos
- El botón **«Agregar»** de cada `TarjetaSabor` suma el sabor al carrito gestionado con **`signal()`** en `CarritoService`.
- El total del pedido y la cantidad total de porciones se calculan de forma reactiva mediante **`computed()`**.
- Formulario controlado en `/pedido` con `ReactiveFormsModule` para **nombre** (obligatorio, mínimo 3 letras) y **teléfono** (obligatorio, 7 a 10 dígitos) con validaciones visuales antes de confirmar la orden.

### Parte C · Rutas y consumo de la API
- Enrutamiento SPA con `@angular/router` sin recarga de página:
  - `/` — **Inicio**: presentación de Heladería Malecón y sabores destacados.
  - `/carta` — **Carta**: catálogo de sabores con filtro por categoría y resumen lateral del carrito.
  - `/pedido` — **Pedido**: detalle del carrito y formulario de confirmación del cliente.
- Consumo de datos mediante **`HttpClient`** en `SaboresService` leyendo `public/sabores.json`.
- Manejo explícito de los estados **«Cargando...»** y **«No se pudo cargar la carta»** (con opción de reintento).

---

## Cómo ejecutar el proyecto

### Requisitos previos
- Node.js 20 o superior
- npm 10 o superior

### Pasos de instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
ng serve
# (o alternativamente: npm start)
```

Abrir el navegador en: **`http://localhost:4200`**

### Otros comandos útiles

```bash
# Compilar para producción
npm run build

# Ejecutar pruebas unitarias
npm test
```

---

## Capturas de pantalla

> **Nota:** Guarda las capturas de cada vista dentro de `docs/capturas/` con los nombres indicados abajo para que se visualicen automáticamente en GitHub.

### 1. Inicio (`/`)
![Página de Inicio](docs/capturas/inicio.png)

### 2. Carta de sabores y carrito (`/carta`)
![Carta de Sabores](docs/capturas/carta.png)

### 3. Pedido y formulario validado (`/pedido`)
![Página de Pedido](docs/capturas/pedido.png)

---

## Comparación técnica: Angular vs React

| Concepto | Implementación en Angular (este proyecto) | Equivalente en React |
| :--- | :--- | :--- |
| **Paso de datos al hijo (`props` vs `input`)** | En `TarjetaSabor` se declaran `nombre = input.required<string>()`, `precio = input.required<number>()` e `imagen = input.required<string>()`. Se pasan desde la plantilla con `[nombre]="sabor.nombre"`. | Se reciben como parámetro de la función del componente: `function TarjetaSabor({ nombre, precio, imagen, onAgregar })` y se pasan como atributos JSX `<TarjetaSabor nombre={sabor.nombre} ... />`. |
| **Estado reactivo (`useState` vs `signal`)** | Se utiliza `signal<ItemCarrito[]>([])` dentro de `CarritoService` (inyectado globalmente) y `computed()` para derivar `total` y `cantidadTotal` automáticamente. | Se utiliza `const [carrito, setCarrito] = useState([])` (elevado al componente padre o compartido vía `Context API`) y `carrito.reduce(...)` o `useMemo` para calcular el total. |
| **Consumo de API (`useEffect` vs servicio)** | `SaboresService` encapsula `HttpClient.get<Sabor[]>('sabores.json')` devolviendo un `Observable`, suscrito desde `ngOnInit()` en `Carta` controlando `cargando()` y `error()`. | Dentro del componente `Carta` se usa `useEffect(() => { fetch('/sabores.json')... }, [])` junto con estados locales `useState` para `sabores`, `cargando` y `error`. |
| **Renderizado de listas (`@for` vs `map`)** | Flujo de control nativo en la plantilla: `@for (sabor of saboresFiltrados(); track sabor.id) { ... }`. | Expresión JavaScript en JSX: `{sabores.map((sabor) => <TarjetaSabor key={sabor.id} ... />)}`. |
| **Enrutamiento** | `@angular/router` integrado de fábrica (`provideRouter(routes)`, `<router-outlet />` y `routerLink`). | Librería externa `react-router-dom` (`<BrowserRouter>`, `<Routes>`, `<Route>` y `<Link>`). |
| **Formularios y validación** | `ReactiveFormsModule` con `FormBuilder` y `Validators` integrados en el framework. | Inputs controlados con `useState` y validación manual, o librerías externas como React Hook Form + Zod. |

### ¿Cuál elegiríamos para un proyecto real y por qué?

Para un proyecto real de **escala media a grande con varios desarrolladores** (por ejemplo, una plataforma empresarial de pedidos con panel administrativo, inventario y facturación), elegiríamos **Angular**. Su arquitectura estandarizada ("baterías incluidas") ofrece enrutamiento, cliente HTTP, formularios reactivos, inyección de dependencias y señales (`signal`/`computed`) de forma nativa y fuertemente tipada con TypeScript, lo que reduce la fatiga de decisión y mantiene un código uniforme entre equipos.

En cambio, si el objetivo fuera un **MVP rápido, una landing interactiva o un proyecto donde se requiera máxima flexibilidad** para combinar librerías ligeras específicas, elegiríamos **React con Vite** por su curva de aprendizaje inicial más rápida y su ecosistema más amplio de componentes de terceros.
