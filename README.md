# TaskBoard FrontEnd

Aplicación Angular para gestionar tareas con una interfaz funcional, formularios reactivos y soporte para integración con Python con FastAPI.

## Requisitos
- Node.js 18+ (recomendado LTS)
- npm 9+
- Angular CLI incluido en el proyecto (se usa vía scripts de npm)

## Instalación
- Clonar/abrir el repositorio
- Instalar dependencias:

```bash
npm install
```

## Desarrollo
- Ejecutar el servidor de desarrollo y abrir el navegador en http://localhost:4200/

```bash
npm start
```

- Vista principal: `/tareas`
  - Listado de tareas
  - Crear y editar (modal con Reactive Forms)
  - Marcar como completadas
  - Eliminar

## Build de producción

```bash
npm run build
```

- Salida en `dist/TaskBoard`

## Pruebas unitarias

```bash
npm test
```

## Configurar API (FastApi)
Este front está listo para consumir una API REST. El base URL se configura en:

- `src/app/app.config.ts` (proveedor `API_BASE_URL`): 

Ejemplo:

```ts
// src/app/app.config.ts
import { API_BASE_URL } from './core/tokens';

export const appConfig = {
  providers: [
    /* ... */
    { provide: API_BASE_URL, useValue: 'http://localhost:8000' }
  ]
};
```


## Estructura relevante
- Servicio de tareas: `src/app/services/tasks.service.ts`
- Componente de vista: `src/app/tasks/tasks.component.*`
- Token de configuración API: `src/app/core/tokens.ts`
- Rutas: `src/app/app.routes.ts`




This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.3.
