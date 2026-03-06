# Shrinath Agro Products — Full Stack Web Application

A premium, production-ready web application for a natural jaggery startup.

---

## Project Structure

```
shrinath-agro/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx          ← Sticky navbar with auth state
│   │   │   ├── Footer.jsx          ← Footer with marquee strip
│   │   │   ├── Layout.jsx          ← Page layout wrapper
│   │   │   └── ProtectedRoute.jsx  ← Auth + Admin guards
│   │   └── products/
│   │       └── ProductCard.jsx     ← Reusable product card
│   ├── context/
│   │   ├── AuthContext.jsx         ← JWT auth state (login/logout)
│   │   └── CartContext.jsx         ← Shopping cart state
│   ├── pages/
│   │   ├── HomePage.jsx            ← Hero, featured, process, CTA
│   │   ├── ProductsPage.jsx        ← Search, filter, sort products
│   │   ├── ProductDetailPage.jsx   ← Single product + related
│   │   ├── AboutPage.jsx           ← Founders, mission, values
│   │   ├── ContactPage.jsx         ← Contact form
│   │   ├── LoginPage.jsx           ← JWT login
│   │   ├── RegisterPage.jsx        ← Registration with validation
│   │   ├── DashboardPage.jsx       ← User dashboard (orders, cart, profile)
│   │   ├── AdminPage.jsx           ← Admin CRUD (products, orders, users)
│   │   └── CartPage.jsx            ← Cart management + checkout
│   ├── services/
│   │   └── api.js                  ← Axios instance + all API calls
│   └── utils/
│       └── mockData.js             ← Mock products, testimonials, process steps
├── tailwind.config.js              ← Custom colors (jaggery, earth, cream)
├── .env.example                    ← Environment variable template
└── package.json
```

---

## Frontend Setup

```bash
cd shrinath-agro
npm install
cp .env.example .env
npm run dev
```

Open: http://localhost:3000

### Demo Login

| Role  | Email             | Password   | Redirects To   |
|-------|-------------------|------------|----------------|
| Admin | admin@test.com    | any        | /admin         |
| User  | any other email   | any        | /dashboard     |

> Note: With no backend running, the app uses mock data and mock JWT auth automatically.

---

## Pages

| Route             | Description                        | Auth Required |
|-------------------|------------------------------------|---------------|
| /                 | Home page with all sections        | No            |
| /products         | Product listing with filter/search | No            |
| /products/:id     | Product detail                     | No            |
| /about            | Founders + mission + values        | No            |
| /contact          | Contact form                       | No            |
| /cart             | Shopping cart                      | No            |
| /login            | JWT login                          | No            |
| /register         | User registration                  | No            |
| /dashboard        | User dashboard                     | Yes (USER)    |
| /admin            | Admin panel                        | Yes (ADMIN)   |

---

## Spring Boot Backend Setup

### 1. Create Spring Boot Project

Use https://start.spring.io with:
- **Group**: `com.shrinathagroproducts`
- **Artifact**: `backend`
- **Dependencies**: Spring Web, Spring Security, Spring Data MongoDB, Lombok, Validation

### 2. MongoDB Atlas Setup

1. Create free cluster at https://cloud.mongodb.com
2. Create database: `shrinath_agro`
3. Get connection string

### 3. application.properties

```properties
spring.data.mongodb.uri=mongodb+srv://<user>:<password>@cluster.mongodb.net/shrinath_agro
spring.data.mongodb.database=shrinath_agro

jwt.secret=shrinathAgroProductsSecretKey2024VeryLongSecretKeyForJWT
jwt.expiration=86400000

spring.servlet.multipart.max-file-size=10MB
server.port=8080
```

### 4. Folder Structure

```
src/main/java/com/shrinathagroproducts/backend/
├── config/
│   ├── SecurityConfig.java         ← JWT + CORS configuration
│   └── CorsConfig.java
├── controller/
│   ├── AuthController.java         ← POST /api/auth/register, /api/auth/login
│   ├── ProductController.java      ← GET /api/products, /api/products/{id}
│   ├── OrderController.java        ← POST /api/orders, GET /api/orders/user
│   └── AdminController.java        ← CRUD products, view orders/users
├── model/
│   ├── User.java                   ← @Document("users")
│   ├── Product.java                ← @Document("products")
│   └── Order.java                  ← @Document("orders")
├── repository/
│   ├── UserRepository.java
│   ├── ProductRepository.java
│   └── OrderRepository.java
├── service/
│   ├── AuthService.java
│   ├── ProductService.java
│   └── OrderService.java
├── security/
│   ├── JwtUtil.java
│   ├── JwtFilter.java
│   └── UserDetailsServiceImpl.java
└── dto/
    ├── AuthRequest.java
    ├── AuthResponse.java
    └── ProductDto.java
```

### 5. Key Model Examples

**User.java**
```java
@Document(collection = "users")
@Data
@Builder
public class User {
    @Id
    private String id;
    private String name;
    private String email;
    private String phone;
    private String password; // BCrypt hashed
    private String role; // "USER" or "ADMIN"
}
```

**Product.java**
```java
@Document(collection = "products")
@Data
@Builder
public class Product {
    @Id
    private String id;
    private String name;
    private String description;
    private Double price;
    private String weight;
    private String imageUrl;
    private Integer stockQuantity;
    private String category;
    private String badge;
}
```

**Order.java**
```java
@Document(collection = "orders")
@Data
@Builder
public class Order {
    @Id
    private String id;
    private String userId;
    private List<OrderItem> products;
    private Double totalPrice;
    private String orderStatus; // PROCESSING, SHIPPED, DELIVERED
    private LocalDateTime createdAt;
}
```

### 6. API Endpoints

```
# Auth (Public)
POST   /api/auth/register      → { name, email, phone, password }
POST   /api/auth/login         → { email, password }

# Products (Public)
GET    /api/products           → ?search=&category=&sort=
GET    /api/products/{id}

# Orders (Authenticated USER)
POST   /api/orders             → { products, totalPrice }
GET    /api/orders/user        → orders for current user

# Admin (Authenticated ADMIN)
POST   /api/admin/products
PUT    /api/admin/products/{id}
DELETE /api/admin/products/{id}
GET    /api/admin/orders
GET    /api/admin/users
```

### 7. Auth Response Format

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "...",
    "name": "User Name",
    "email": "user@example.com",
    "phone": "9876543210",
    "role": "USER"
  }
}
```

### 8. CORS Configuration

Allow `http://localhost:3000` and your production domain in `SecurityConfig.java`.

---

## Design System

| Token            | Value                   |
|------------------|-------------------------|
| Primary color    | `jaggery-600` #b86518   |
| Background       | `cream-50` #fffef9      |
| Text             | `earth-900` #4e362a     |
| Display font     | Cormorant Garamond      |
| Body font        | Jost                    |
| Accent font      | Playfair Display        |

---

## Production Deployment

### Frontend (Vercel / Netlify)
```bash
npm run build
# Deploy /dist folder
# Set VITE_API_URL=https://your-backend-url.com
```

### Backend (Railway / Render / AWS EC2)
```bash
mvn clean package
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

---

## Founders
- **Sanjay Choundkar** — Co-Founder & CEO
- **Gahininath Borkar** — Co-Founder & Operations Head
