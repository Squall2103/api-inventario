# API Inventario

API REST para gestión de inventario construida con Node.js, Express y MongoDB Atlas. Permite administrar productos, usuarios y ventas con validación automática de stock y generación de reportes en Excel.

## Tecnologías

- Node.js + Express 5
- MongoDB Atlas (base de datos NoSQL en la nube)
- excel4node (reportes .xlsx)
- http-errors + debug (logging y manejo de errores)
- CORS habilitado
- Desplegado en Render

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Menú de la API |
| GET | `/api/products` | Listar productos |
| GET | `/api/products/:id` | Obtener producto por ID |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/:id` | Actualizar producto |
| DELETE | `/api/products/:id` | Eliminar producto |
| GET | `/api/products/report` | Descargar reporte Excel |
| GET | `/api/users` | Listar usuarios |
| POST | `/api/users` | Crear usuario |
| GET | `/api/sales` | Listar ventas |
| POST | `/api/sales` | Crear venta (descuenta stock automáticamente) |

## URL de producción
https://api-inventario-cqes.onrender.com


## Instalación local

```bash
git clone https://github.com/Squall2103/api-inventario.git
cd api-inventario
npm install
# Crear archivo .env con las variables necesarias
npm run dev
```

## Variables de entorno (.env)

```
PORT=3000
MONGO_URI=tu_cadena_de_conexion
MONGO_DBNAME=inventario
```
