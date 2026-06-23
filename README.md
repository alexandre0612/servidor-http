# Products API 🛒

This project is a simple **Node.js REST API** that implements CRUD (Create, Read, Update, Delete) operations for products.  
It was built without frameworks like Express, using only Node's native HTTP module.

---

## 🚀 Features

- **GET /api/products** → List all products
- **POST /api/products** → Create a new product
- **PUT /api/products/:id** → Update an existing product
- **DELETE /api/products/:id** → Delete a product

---

## 📂 Project Structure


---

## ⚙️ Installation & Usage

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git
   cd REPOSITORY_NAME

2. install dependenses
   **npm install**

3. install server
   **node server.js**
   
## ▶️ teste server
  test the app with request/testes.rest
  
GET http://localhost:3333/api/produtos

### Endpoint POST /api/produtos
POST http://localhost:3333/api/produtos
Content-Type: application/json

{
    "nome": "Produto C",
    "preco": 45.2
}

### Endpoint GET /api/produtos/{1}
PUT http://localhost:3333/api/produtos/1
Content-Type: application/json

{
    "nome": "Produto Atualizado",
    "preco": 55.0
}

### Endpoint DELETE /api/produtos/{1}
DELETE http://localhost:3333/api/produtos/1



   
