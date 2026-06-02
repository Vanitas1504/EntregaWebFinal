# Mockups y UML

## Mockups

### Login
```mermaid
flowchart TB
  A[Header con branding] --> B[Formulario login]
  B --> C[Correo]
  B --> D[Contraseña]
  B --> E[Recordar sesión]
  B --> F[Recuperar contraseña]
  B --> G[Ingresar]
```

### Registro
```mermaid
flowchart TB
  A[Header con branding] --> B[Formulario registro]
  B --> C[Nombre completo]
  B --> D[Correo institucional]
  B --> E[Contraseña]
  B --> F[Confirmar contraseña]
  B --> G[Crear cuenta]
```

### Dashboard
```mermaid
flowchart TB
  A[Sidebar] --> B[KPIs]
  B --> C[Pie chart estados]
  B --> D[Bar chart tipos]
  B --> E[Line chart meses]
  E --> F[Últimos reportes]
```

### Crear incidente
```mermaid
flowchart TB
  A[Formulario] --> B[Tipo]
  A --> C[Descripción]
  A --> D[Fotografía]
  A --> E[Ubicación manual o GPS]
  A --> F[Guardar]
```

### Lista incidentes
```mermaid
flowchart TB
  A[Filtros] --> B[Tarjetas / tabla]
  B --> C[Imagen]
  B --> D[Estado]
  B --> E[Fecha]
  B --> F[Ubicación]
```

### Detalle incidente
```mermaid
flowchart TB
  A[Imagen ampliada] --> B[Información completa]
  B --> C[Coordenadas GPS]
  B --> D[Usuario reportante]
  B --> E[Estado]
```

### Panel administrador
```mermaid
flowchart TB
  A[KPI globales] --> B[Gestión de estados]
  B --> C[Agrupar incidentes]
  C --> D[Gestionar usuarios]
  D --> E[Estadísticas e impresión]
```

## UML

### Casos de uso
```mermaid
flowchart LR
  Usuario --> UC1[Registrarse]
  Usuario --> UC2[Iniciar sesión]
  Usuario --> UC3[Crear incidente]
  Usuario --> UC4[Consultar incidentes]
  Usuario --> UC5[Ver sus reportes]
  Administrador --> UC6[Ver todos los incidentes]
  Administrador --> UC7[Cambiar estado]
  Administrador --> UC8[Agrupar incidentes]
  Administrador --> UC9[Ver estadísticas]
  Administrador --> UC10[Gestionar usuarios]
```

### Diagrama de clases
```mermaid
classDiagram
  class User {
    +string id
    +string nombre
    +string correo
    +string rol
    +string fechaRegistro
  }
  class Incident {
    +string id
    +string usuarioId
    +string tipo
    +string descripcion
    +string imagenURL
    +string ubicacionTexto
    +number latitud
    +number longitud
    +string fechaCreacion
    +string estado
    +string grupoIncidente
  }
  class AuthService {
    +register()
    +login()
    +logout()
    +sendResetPassword()
  }
  class IncidentService {
    +createIncident()
    +updateIncidentState()
    +groupIncidents()
    +subscribeToIncidents()
  }
  class NotificationService {
    +success()
    +error()
    +info()
  }
  User --> AuthService
  Incident --> IncidentService
  IncidentService --> NotificationService
```

### Diagrama de componentes
```mermaid
flowchart LR
  Frontend[React Frontend] --> Auth[Firebase Authentication]
  Frontend --> Firestore[Firestore Database]
  Frontend --> Storage[Firebase Storage]
  Frontend --> Toast[React Hot Toast]
  Frontend --> Charts[Chart.js]
```
