# 🧑‍💼 Sistema de Recursos Humanos

Este proyecto es una aplicación **CRUD Full Stack** desarrollada con **React (frontend)**, **Spring Boot (backend)** y **MySQL (base de datos)**.  
Permite gestionar la información de empleados dentro de una organización, incluyendo registro, actualización, listado y eliminación de empleados.

---

## 🚀 Tecnologías utilizadas

### 🔹 Backend
- **Spring Boot 3**
- **Spring Data JPA**
- **Spring Web (controladores tipo REST)**
- **MySQL** como base de datos relacional
- **Maven** para la gestión de dependencias

### 🔹 Frontend
- **React JS (Vite o Create React App)**
- **Axios** para las peticiones HTTP
- **Bootstrap / Tailwind** para el diseño visual

---

## ⚙️ Funcionalidades principales

✅ Listar empleados  
✅ Registrar un nuevo empleado  
✅ Editar información existente  
✅ Eliminar empleados  
✅ Comunicación entre frontend y backend a través de una **API REST**

---

## 🗂️ Estructura del proyecto


sistema-recursos-humanos/
│
├── backend-srh/ # Proyecto Spring Boot
│ ├── src/main/java/gm/rh/
│ │ ├── modelo/ # Entidades JPA
│ │ ├── repositorio/ # Repositorios JPA
│ │ ├── servicio/ # Lógica de negocio
│ │ └── controlador/ # Controladores tipo REST
│ ├── src/main/resources/
│ │ └── application.properties
│ └── pom.xml
│
└── frontend-srh/ # Proyecto React
├── src/
│ ├── components/ # Componentes (formularios, tablas, etc.)
│ ├── services/ # Axios y conexión al backend
│ └── App.jsx
├── package.json
└── vite.config.js

## ⚙️ Configuración del backend

1. Crea una base de datos en MySQL llamada:
   ```sql
   CREATE DATABASE sistema_recursos_humanos;

## Configura el archivo application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/sistema_recursos_humanos
spring.datasource.username=root
spring.datasource.password=tu_contraseña
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=8080

## Ejecuta el backend desde tu IDE o con el siguiente comando:

mvn spring-boot:run

## 💻 Configuración del frontend

Entra a la carpeta del frontend:

cd frontend-srh


Instala las dependencias:

npm install


Ejecuta el proyecto React:

npm run dev


El frontend se ejecutará normalmente en:

http://localhost:5173/


y se comunica con el backend en:

http://localhost:8080/


## 🔗 Endpoints principales del backend
Método	Endpoint	Descripción
GET	/api/empleados	Listar empleados
GET	/api/empleados/{id}	Obtener un empleado
POST	/api/empleados	Registrar empleado
PUT	/api/empleados/{id}	Actualizar empleado
DELETE	/api/empleados/{id}	Eliminar empleado

🧠 Autor

👤 Edwin Alejandro Urbano Suárez
Desarrollador en formación | Tecnólogo en Sistemas Informáticos
💻 Especializado en desarrollo con Spring Boot, React y MySQL

📧 Contacto: [alejandrourbanosuarez2025@gmail.com]