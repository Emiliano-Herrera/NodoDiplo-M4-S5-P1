# NodoDiplo-M4-S5-P1
aplicación completa con React + Vite + TailwindCSS que implemente un CRUD completo sobre una colección de recursos

##  Tecnologías utilizadas

- **React 18** - Biblioteca principal
- **Vite** - Bundler y entorno de desarrollo
- **TailwindCSS** - Framework de estilos utilitarios

---

## Librerías

| Librería | Versión | Uso |
|----------|---------|-----|
| `react-router-dom` | ^6.x | Enrutamiento y navegación entre páginas |
| `axios` | ^1.x | Cliente HTTP para consumir la API REST |
| `react-hook-form` | ^7.x | Manejo de formularios con rendimiento optimizado |
| `zod` | ^3.x | Validación de esquemas en formularios |
| `@hookform/resolvers` | ^3.x | Integración entre React Hook Form y Zod |
| `sweetalert2` | ^11.x | Diálogos de confirmación (eliminar personajes) |
| `react-toastify` | ^9.x | Notificaciones toast para feedback al usuario |
| `atropos` | ^2.x | Efecto 3D parallax en imágenes de detalle |

---

## Estructura del proyecto

src/
├── components/
│   ├── Navbar.jsx
│   ├── ItemCard.jsx
│   ├── TransformationCard.jsx
│   └── pages/
│       ├── Home.jsx
│       ├── ItemList.jsx
│       ├── ItemDetail.jsx
│       ├── ItemCreate.jsx
│       ├── ItemEdit.jsx
│       └── NotFound.jsx
├── context/
│   └── ItemContext.jsx
├── router/
│   └── AppRouter.jsx
├── App.jsx
├── main.jsx
└── index.css

---