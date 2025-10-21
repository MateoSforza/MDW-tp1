# 📚 DOCUMENTACIÓN DE API - BACKEND NODE.JS + TYPESCRIPT

## 🌐 URL Base

**Desarrollo:** `http://localhost:3000/api`  
**Producción:** `https://tu-proyecto.onrender.com/api`

---

## 🔐 AUTENTICACIÓN

Todos los endpoints de productos y carrito requieren autenticación mediante cookies (accessToken).

### Registro de Usuario

**Endpoint:** `POST /users`  
**Descripción:** Registra un nuevo usuario en el sistema  
**Autenticación:** No requerida

**Request Body:**
```json
{
  "name": "Juan",
  "lastName": "Pérez",
  "email": "juan@example.com",
  "password": "123456",
  "age": 25
}
```

**Response 201 - Éxito:**
```json
{
  "message": "Usuario creado correctamente."
}
```

**Response 400 - Email ya registrado:**
```json
{
  "message": "El email ya está registrado."
}
```

---

### Login

**Endpoint:** `POST /users/login`  
**Descripción:** Inicia sesión y devuelve tokens en cookies httpOnly  
**Autenticación:** No requerida

**Request Body:**
```json
{
  "email": "juan@example.com",
  "password": "123456"
}
```

**Response 200 - Éxito:**
```json
{
  "message": "Login exitoso",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com"
  }
}
```

**Cookies establecidas:**
- `accessToken` (httpOnly, 10 minutos de duración)
- `refreshToken` (httpOnly, 7 días de duración)

**Response 400 - Credenciales incorrectas:**
```json
{
  "message": "Usuario o contraseña incorrectos."
}
```

---

### Refresh Token

**Endpoint:** `POST /users/refresh-token`  
**Descripción:** Renueva el accessToken usando el refreshToken almacenado en cookies  
**Autenticación:** Requiere refreshToken en cookies

**Request Body:** Ninguno (lee el refreshToken desde cookies)

**Response 200 - Éxito:**
```json
{
  "message": "Token actualizado correctamente"
}
```

**Cookies actualizadas:**
- `accessToken` (nuevo token de 10 minutos)

**Response 401 - Token inválido:**
```json
{
  "message": "Refresh token inválido."
}
```

---

### Logout

**Endpoint:** `POST /users/logout`  
**Descripción:** Cierra sesión y limpia las cookies de autenticación  
**Autenticación:** Recomendada (pero no estrictamente requerida)

**Request Body:** Ninguno

**Response 200 - Éxito:**
```json
{
  "message": "Logout exitoso"
}
```

---

### Listar Usuarios

**Endpoint:** `GET /users`  
**Descripción:** Obtiene la lista de todos los usuarios  
**Autenticación:** No requerida (puedes protegerla si deseas)

**Response 200 - Éxito:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com",
    "age": 25
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "María",
    "lastName": "García",
    "email": "maria@example.com",
    "age": 30
  }
]
```

---

### Obtener Usuario por ID

**Endpoint:** `GET /users/:id`  
**Descripción:** Obtiene los datos de un usuario específico  
**Autenticación:** No requerida

**Response 200 - Éxito:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Juan",
  "lastName": "Pérez",
  "email": "juan@example.com",
  "age": 25
}
```

---

### Actualizar Usuario

**Endpoint:** `PUT /users/:id`  
**Descripción:** Actualiza los datos de un usuario  
**Autenticación:** No requerida (pero debería estarlo en producción)

**Request Body:**
```json
{
  "name": "Juan Carlos",
  "age": 26
}
```

**Response 200 - Éxito:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Juan Carlos",
  "lastName": "Pérez",
  "email": "juan@example.com",
  "age": 26
}
```

---

### Eliminar Usuario

**Endpoint:** `DELETE /users/:id`  
**Descripción:** Elimina un usuario del sistema  
**Autenticación:** No requerida (pero debería estarlo en producción)

**Response 200 - Éxito:**
```json
{
  "message": "Usuario eliminado correctamente"
}
```

---

## 📦 PRODUCTOS

Todos los endpoints de productos requieren autenticación (accessToken en cookies).

### Crear Producto

**Endpoint:** `POST /products`  
**Descripción:** Crea un nuevo producto en el catálogo  
**Autenticación:** ✅ Requerida

**Request Body:**
```json
{
  "name": "Laptop Dell XPS 15",
  "description": "Laptop de alto rendimiento con procesador Intel Core i7",
  "price": 1299.99,
  "category": "Electrónica",
  "stock": 15,
  "imageUrl": "https://example.com/laptop.jpg"
}
```

**Response 201 - Éxito:**
```json
{
  "message": "Producto creado correctamente",
  "product": {
    "_id": "507f1f77bcf86cd799439020",
    "name": "Laptop Dell XPS 15",
    "description": "Laptop de alto rendimiento con procesador Intel Core i7",
    "price": 1299.99,
    "category": "Electrónica",
    "stock": 15,
    "imageUrl": "https://example.com/laptop.jpg",
    "createdAt": "2025-10-21T10:30:00.000Z"
  }
}
```

**Validaciones:**
- `name`: String, requerido, no vacío
- `description`: String, requerido, no vacío
- `price`: Number, requerido, mínimo 0
- `category`: String, requerido, no vacío
- `stock`: Number, requerido, mínimo 0
- `imageUrl`: String, opcional

---

### Listar Productos

**Endpoint:** `GET /products`  
**Descripción:** Obtiene la lista de productos con filtros opcionales  
**Autenticación:** ✅ Requerida

**Query Parameters (opcionales):**
- `category` - Filtrar por categoría
- `minPrice` - Precio mínimo
- `maxPrice` - Precio máximo

**Ejemplo:** `GET /products?category=Electrónica&minPrice=500&maxPrice=2000`

**Response 200 - Éxito:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439020",
    "name": "Laptop Dell XPS 15",
    "description": "Laptop de alto rendimiento con procesador Intel Core i7",
    "price": 1299.99,
    "category": "Electrónica",
    "stock": 15,
    "imageUrl": "https://example.com/laptop.jpg",
    "createdAt": "2025-10-21T10:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439021",
    "name": "Mouse Logitech MX Master",
    "description": "Mouse inalámbrico ergonómico",
    "price": 99.99,
    "category": "Electrónica",
    "stock": 50,
    "imageUrl": "https://example.com/mouse.jpg",
    "createdAt": "2025-10-21T11:00:00.000Z"
  }
]
```

---

### Obtener Producto por ID

**Endpoint:** `GET /products/:id`  
**Descripción:** Obtiene los detalles de un producto específico  
**Autenticación:** ✅ Requerida

**Response 200 - Éxito:**
```json
{
  "_id": "507f1f77bcf86cd799439020",
  "name": "Laptop Dell XPS 15",
  "description": "Laptop de alto rendimiento con procesador Intel Core i7",
  "price": 1299.99,
  "category": "Electrónica",
  "stock": 15,
  "imageUrl": "https://example.com/laptop.jpg",
  "createdAt": "2025-10-21T10:30:00.000Z"
}
```

**Response 404 - No encontrado:**
```json
{
  "message": "Producto no encontrado"
}
```

---

### Actualizar Producto

**Endpoint:** `PUT /products/:id`  
**Descripción:** Actualiza los datos de un producto  
**Autenticación:** ✅ Requerida

**Request Body (todos los campos opcionales):**
```json
{
  "price": 1199.99,
  "stock": 20
}
```

**Response 200 - Éxito:**
```json
{
  "message": "Producto actualizado correctamente",
  "product": {
    "_id": "507f1f77bcf86cd799439020",
    "name": "Laptop Dell XPS 15",
    "description": "Laptop de alto rendimiento con procesador Intel Core i7",
    "price": 1199.99,
    "category": "Electrónica",
    "stock": 20,
    "imageUrl": "https://example.com/laptop.jpg",
    "createdAt": "2025-10-21T10:30:00.000Z"
  }
}
```

---

### Eliminar Producto

**Endpoint:** `DELETE /products/:id`  
**Descripción:** Elimina un producto del catálogo  
**Autenticación:** ✅ Requerida

**Response 200 - Éxito:**
```json
{
  "message": "Producto eliminado correctamente"
}
```

**Response 404 - No encontrado:**
```json
{
  "message": "Producto no encontrado"
}
```

---

## 🛒 CARRITO DE COMPRAS

Todos los endpoints del carrito requieren autenticación. El carrito es único por usuario.

### Obtener Carrito

**Endpoint:** `GET /cart`  
**Descripción:** Obtiene el carrito del usuario autenticado (crea uno vacío si no existe)  
**Autenticación:** ✅ Requerida

**Response 200 - Éxito:**
```json
{
  "_id": "507f1f77bcf86cd799439030",
  "user": "507f1f77bcf86cd799439011",
  "items": [
    {
      "_id": "507f1f77bcf86cd799439031",
      "product": {
        "_id": "507f1f77bcf86cd799439020",
        "name": "Laptop Dell XPS 15",
        "description": "Laptop de alto rendimiento con procesador Intel Core i7",
        "price": 1299.99,
        "category": "Electrónica",
        "stock": 15,
        "imageUrl": "https://example.com/laptop.jpg"
      },
      "quantity": 2
    },
    {
      "_id": "507f1f77bcf86cd799439032",
      "product": {
        "_id": "507f1f77bcf86cd799439021",
        "name": "Mouse Logitech MX Master",
        "description": "Mouse inalámbrico ergonómico",
        "price": 99.99,
        "category": "Electrónica",
        "stock": 50,
        "imageUrl": "https://example.com/mouse.jpg"
      },
      "quantity": 1
    }
  ],
  "updatedAt": "2025-10-21T12:00:00.000Z"
}
```

---

### Agregar Producto al Carrito

**Endpoint:** `POST /cart/add`  
**Descripción:** Agrega un producto al carrito o incrementa su cantidad si ya existe  
**Autenticación:** ✅ Requerida

**Request Body:**
```json
{
  "productId": "507f1f77bcf86cd799439020",
  "quantity": 2
}
```

**Response 200 - Éxito:**
```json
{
  "message": "Producto agregado al carrito",
  "cart": {
    "_id": "507f1f77bcf86cd799439030",
    "user": "507f1f77bcf86cd799439011",
    "items": [
      {
        "_id": "507f1f77bcf86cd799439031",
        "product": {
          "_id": "507f1f77bcf86cd799439020",
          "name": "Laptop Dell XPS 15",
          "price": 1299.99,
          "stock": 15
        },
        "quantity": 2
      }
    ],
    "updatedAt": "2025-10-21T12:05:00.000Z"
  }
}
```

**Response 404 - Producto no encontrado:**
```json
{
  "message": "Producto no encontrado"
}
```

**Response 400 - Stock insuficiente:**
```json
{
  "message": "Stock insuficiente",
  "available": 10
}
```

**Validaciones:**
- Verifica que el producto exista
- Verifica que haya stock suficiente
- Si el producto ya está en el carrito, suma las cantidades

---

### Actualizar Cantidad de Producto

**Endpoint:** `PUT /cart/item/:productId`  
**Descripción:** Actualiza la cantidad de un producto específico en el carrito  
**Autenticación:** ✅ Requerida

**Request Body:**
```json
{
  "quantity": 3
}
```

**Response 200 - Éxito:**
```json
{
  "message": "Cantidad actualizada",
  "cart": {
    "_id": "507f1f77bcf86cd799439030",
    "user": "507f1f77bcf86cd799439011",
    "items": [
      {
        "_id": "507f1f77bcf86cd799439031",
        "product": {
          "_id": "507f1f77bcf86cd799439020",
          "name": "Laptop Dell XPS 15",
          "price": 1299.99,
          "stock": 15
        },
        "quantity": 3
      }
    ],
    "updatedAt": "2025-10-21T12:10:00.000Z"
  }
}
```

**Response 404 - Producto no encontrado en el carrito:**
```json
{
  "message": "Producto no encontrado en el carrito"
}
```

**Response 400 - Stock insuficiente:**
```json
{
  "message": "Stock insuficiente",
  "available": 2
}
```

---

### Eliminar Producto del Carrito

**Endpoint:** `DELETE /cart/item/:productId`  
**Descripción:** Elimina un producto específico del carrito  
**Autenticación:** ✅ Requerida

**Response 200 - Éxito:**
```json
{
  "message": "Producto eliminado del carrito",
  "cart": {
    "_id": "507f1f77bcf86cd799439030",
    "user": "507f1f77bcf86cd799439011",
    "items": [],
    "updatedAt": "2025-10-21T12:15:00.000Z"
  }
}
```

**Response 404 - Producto no encontrado en el carrito:**
```json
{
  "message": "Producto no encontrado en el carrito"
}
```

---

### Vaciar Carrito

**Endpoint:** `DELETE /cart/clear`  
**Descripción:** Elimina todos los productos del carrito  
**Autenticación:** ✅ Requerida

**Response 200 - Éxito:**
```json
{
  "message": "Carrito vaciado correctamente",
  "cart": {
    "_id": "507f1f77bcf86cd799439030",
    "user": "507f1f77bcf86cd799439011",
    "items": [],
    "updatedAt": "2025-10-21T12:20:00.000Z"
  }
}
```

---

## 🔒 CÓDIGOS DE ESTADO HTTP

- `200 OK` - Solicitud exitosa
- `201 Created` - Recurso creado exitosamente
- `400 Bad Request` - Error en los datos enviados
- `401 Unauthorized` - Token no válido o no proporcionado
- `404 Not Found` - Recurso no encontrado
- `500 Internal Server Error` - Error del servidor

---

## 🍪 AUTENTICACIÓN CON COOKIES

### Configuración de Cookies

Las cookies de autenticación tienen las siguientes características:

- **httpOnly**: `true` - No accesibles desde JavaScript (protección XSS)
- **secure**: `true` en producción - Solo se envían por HTTPS
- **sameSite**: `'strict'` - Protección contra CSRF
- **Duración**:
  - `accessToken`: 10 minutos
  - `refreshToken`: 7 días

### Cómo usar desde el cliente

**Para navegadores (con fetch):**
```javascript
// Login
const response = await fetch('http://localhost:3000/api/users/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include', // ¡Importante! Incluye cookies
  body: JSON.stringify({
    email: 'juan@example.com',
    password: '123456'
  })
});

// Peticiones autenticadas
const products = await fetch('http://localhost:3000/api/products', {
  credentials: 'include' // Incluye automáticamente las cookies
});
```

**Para Postman/Thunder Client:**
1. Haz login primero
2. Las cookies se guardarán automáticamente
3. Las siguientes peticiones las incluirán automáticamente

---

## 🧪 EJEMPLOS DE FLUJO COMPLETO

### Flujo 1: Registro y Login
```
1. POST /users - Registrar usuario
2. POST /users/login - Iniciar sesión (recibe cookies)
3. GET /products - Listar productos (usa cookies automáticamente)
```

### Flujo 2: Agregar al Carrito
```
1. POST /users/login - Iniciar sesión
2. GET /products - Ver productos disponibles
3. POST /cart/add - Agregar producto al carrito
4. GET /cart - Ver carrito actualizado
```

### Flujo 3: Gestión de Carrito
```
1. GET /cart - Ver carrito actual
2. PUT /cart/item/:productId - Actualizar cantidad
3. DELETE /cart/item/:productId - Eliminar un producto
4. DELETE /cart/clear - Vaciar carrito completo
```

---

## 📝 NOTAS IMPORTANTES

1. **Tokens en memoria**: Actualmente los refreshTokens se guardan en un array en memoria. En producción, deberían guardarse en MongoDB o Redis.

2. **CORS**: Configurado para permitir `credentials: true`. Ajusta el `origin` en producción.

3. **Variables de entorno**: Asegúrate de configurar:
   - `PORT` - Puerto del servidor (default: 3000)
   - `MONGO_URI` - URI de conexión a MongoDB
   - `JWT_SECRET` - Secreto para firmar tokens JWT
   - `NODE_ENV` - 'production' en Render
   - `FRONTEND_URL` - URL de tu frontend (para CORS)

4. **Stock**: El sistema valida automáticamente que haya stock suficiente antes de agregar productos al carrito.

5. **Carrito único**: Cada usuario tiene un único carrito. Si intentas crear otro, se usa el existente.

---

## 🚀 DESPLIEGUE EN RENDER

### Variables de entorno requeridas:
```
PORT=3000
MONGO_URI=mongodb+srv://...
JWT_SECRET=tu_secreto_super_seguro
NODE_ENV=production
FRONTEND_URL=https://tu-frontend.com
```

### Build Command:
```bash
npm install && npm run build
```

### Start Command:
```bash
npm start
```

---

## 📞 SOPORTE

Para reportar problemas o solicitar ayuda, contacta al equipo de desarrollo.

**Fecha de última actualización:** 21 de Octubre, 2025
