# Sistema de Gestión de Incidentes Universitarios

Aplicación web profesional para registrar, consultar y administrar incidentes dentro de la Universidad de la Amazonia. Está construida con React, Vite, Tailwind CSS y Firebase Authentication / Firestore / Storage.

## Características

- Registro e inicio de sesión con correo institucional.
- Recuperación de contraseña y cierre de sesión.
- Roles: `usuario` y `admin`.
- Registro de incidentes con fotografía obligatoria y geolocalización opcional.
- Consulta con filtros, búsqueda y vista detallada.
- Gestión administrativa de estados y agrupación de incidentes.
- Dashboard con KPIs, pie chart, bar chart y line chart.
- Impresión optimizada de estadísticas.
- Responsive design para móvil, tablet y escritorio.

## Tecnologías

- React JS
- React Router DOM
- Context API
- Hooks
- Tailwind CSS
- React Icons
- React Hot Toast
- Chart.js
- React ChartJS 2
- Firebase Authentication
- Firestore Database
- Firebase Storage

## Estructura principal

```text
src/
├── assets/
├── charts/
├── components/
├── context/
├── firebase/
├── hooks/
├── layouts/
├── modals/
├── pages/
├── routes/
├── services/
├── styles/
├── utils/
└── App.jsx
```

## Instalación

1. Instala dependencias:

```bash
npm install
```

2. Copia el archivo de ejemplo de variables de entorno:

```bash
cp .env.example .env
```

En Windows, copia manualmente el contenido de `.env.example` en `.env`.

3. Completa las variables de Firebase.

## Variables de entorno

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
VITE_ENABLE_STORAGE_UPLOAD=false
```

Por defecto, las fotos se guardan como `data URL` para evitar bloqueos de CORS en Firebase Storage mientras no configures el bucket. Si luego quieres volver a subir archivos al bucket, cambia `VITE_ENABLE_STORAGE_UPLOAD=true` y asegúrate de configurar CORS en Storage.

## Configuración de Firebase

### Crear el proyecto

1. Ve a [Firebase Console](https://console.firebase.google.com/).
2. Crea un proyecto nuevo y habilita Google Analytics solo si lo necesitas.
3. En el proyecto, crea una app web (`</>`) y copia su configuración.

### Activar servicios

1. En **Authentication**, activa el proveedor **Email/Password**.
2. En **Firestore Database**, crea la base de datos en modo producción o prueba.
3. En **Storage**, habilita el bucket por defecto.

### Completar `.env`

1. Copia `.env.example` a `.env`.
2. Pega los valores reales del SDK web en estas variables:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### Publicar reglas

1. Sube `firestore.rules` a Firestore.
2. Sube `storage.rules` a Storage.
3. Verifica que solo usuarios autenticados y dueños puedan editar sus incidentes.

### Crear el admin inicial

1. Regístrate con una cuenta normal.
2. En Firestore, abre la colección `users`.
3. Cambia el campo `rol` a `admin` para ese usuario.

## Ejecución local

```bash
npm run dev
```

## Compilación

```bash
npm run build
```

## Despliegue en Vercel

1. Sube el proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. Define las variables de entorno.
4. Usa el comando `npm run build`.
5. El directorio de salida es `dist`.

## Despliegue en Firebase Hosting

1. Instala Firebase CLI.
2. Inicia sesión con `firebase login`.
3. Ejecuta `firebase init hosting firestore storage`.
4. Asegura que `firebase.json` apunte a `dist`.
5. Compila con `npm run build`.
6. Despliega con `firebase deploy`.

## Mockups y UML

Ver [`docs/diagramas.md`](docs/diagramas.md) para mockups Mermaid y diagramas UML.

## Notas importantes

- El sistema guarda perfiles de usuario en Firestore.
- Los incidentes con el mismo `grupoIncidente` se actualizan en conjunto al cambiar su estado.
- Las imágenes se almacenan en Firebase Storage.
- El proyecto está preparado para producción una vez se completen las credenciales de Firebase.
