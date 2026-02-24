# To-Do List - Aplicación CRUD

Aplicación CRUD completa para gestionar una lista de tareas (To-Do List) desarrollada con **React**, **Vite** y **Tailwind CSS**.

## Tecnologías

- **React 18** (hooks funcionales)
- **Vite 5** (bundler)
- **Tailwind CSS** (estilos)

## Características

### Funcionales
- ✅ Crear nueva tarea
- ✅ Listar tareas
- ✅ Editar tarea
- ✅ Eliminar tarea
- ✅ Marcar tarea como completada/pendiente
- ✅ Persistencia en `localStorage`

### Cada tarea incluye
- ID único
- Título
- Descripción (opcional)
- Estado (completada/pendiente)
- Fecha de creación

### Extras
- Filtros: Todas / Completadas / Pendientes
- Contador de tareas por categoría
- Animaciones suaves al agregar o listar
- Confirmación antes de eliminar

## Instrucciones para ejecutar

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en modo desarrollo
```bash
npm run dev
```

La aplicación se abrirá en [http://localhost:5173](http://localhost:5173)

### 3. Compilar para producción
```bash
npm run build
```

### 4. Previsualizar build de producción
```bash
npm run preview
```

## Estructura del proyecto

```
CRUD/
├── public/           # Archivos estáticos
├── src/
│   ├── components/   # Componentes React
│   │   ├── TaskForm.jsx     # Formulario crear/editar
│   │   ├── TaskItem.jsx     # Tarjeta de tarea individual
│   │   ├── TaskList.jsx     # Lista de tareas
│   │   └── TaskFilters.jsx  # Filtros (Todas/Completadas/Pendientes)
│   ├── utils/
│   │   ├── storage.js       # Persistencia localStorage
│   │   └── helpers.js       # Funciones auxiliares
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Diseño

- Interfaz moderna y minimalista
- Tarjetas con sombras suaves (`shadow-lg`)
- Bordes redondeados (`rounded-2xl`)
- Transiciones suaves
- Botones con efectos hover
- Modo claro
- Diseño responsive
