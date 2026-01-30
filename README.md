# Panel Administrativo con Angular Material

Dashboard administrativo profesional construido con Angular 19 y Angular Material.

## 🎨 Tema de Colores Personalizado

Este proyecto utiliza una paleta de colores moderna y profesional:

- **Color Primario**: Azul Cyan (#0ea5e9) 
  - Transmite confianza, profesionalismo y modernidad
  - Usado en toolbar, menú lateral y botones principales
  
- **Color Accent**: Naranja (#f97316)
  - Aporta energía y dinamismo a elementos interactivos
  - Usado en chips y elementos de énfasis
  
- **Tipografía**: Inter
  - Fuente moderna, limpia y altamente legible
  - Ideal para interfaces profesionales

**Decisión de diseño**: Se utilizaron colores sólidos sin degradados para mantener una estética limpia y profesional.

## 🚀 Instalación y Ejecución

### Requisitos previos
- Node.js (v18 o superior)
- npm (v9 o superior)
- Angular CLI (v19)

### Pasos de instalación
```bash
# Clonar el repositorio
git clone [URL-de-tu-repositorio]

# Navegar al directorio del proyecto
cd admin-dashboard

# Instalar dependencias
npm install

# Ejecutar el servidor de desarrollo
ng serve
```

Navegar a `http://localhost:4200/`

## 📋 Características Implementadas

### ✅ Navegación y Layout
- **MatSidenav**: Menú lateral completamente funcional
- **MatToolbar**: Barra de navegación superior
- **Diseño Responsivo**: Se adapta automáticamente a dispositivos móviles
- El menú lateral se convierte en overlay en pantallas pequeñas

### ✅ Formulario de Registro
- **MatFormField** y **MatInput**: Campos de entrada profesionales
- **MatSelect**: Selector de roles de usuario
- **MatDatepicker**: Selector de fecha de nacimiento
- **Validaciones completas**:
  - Campos obligatorios
  - Validación de email
  - Validación de teléfono (10 dígitos)
  - Longitud mínima de caracteres
- **Botón deshabilitado** cuando el formulario no es válido
- **Mensajes de error** personalizados

### ✅ Tabla de Datos
- **MatTable**: Visualización de usuarios
- **MatChip**: Indicadores visuales para roles y estados
- **Acciones por fila**: Ver detalles y eliminar
- **Diseño responsivo**

### ✅ Diálogos Modales
- **MatDialog**: Ventanas modales para confirmaciones
- **Paso de datos** entre componentes
- Confirmación antes de eliminar usuarios
- Vista de detalles de usuario

## 🛠️ Tecnologías Utilizadas

- Angular 19
- Angular Material 19
- TypeScript
- SCSS
- RxJS
- Reactive Forms

## 📁 Estructura del Proyecto
```
src/app/
├── app.component.ts          # Componente principal con layout
├── app.component.html         # Template del layout
├── app.component.scss         # Estilos del layout
├── app.config.ts              # Configuración
├── app.routes.ts              # Rutas
├── registro/                  # Módulo de registro
│   ├── registro.ts
│   ├── registro.html
│   └── registro.scss
├── usuarios/                  # Gestión de usuarios
│   ├── usuarios.ts
│   ├── usuarios.html
│   └── usuarios.scss
└── confirm-dialog/            # Diálogo reutilizable
    ├── confirm-dialog.ts
    ├── confirm-dialog.html
    └── confirm-dialog.scss
```

## 👤 Autor

[Tu Nombre Completo]

## 📅 Fecha

Enero 2025