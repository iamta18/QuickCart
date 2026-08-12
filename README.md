# QuickCart 🛒

![QuickCart Hero](https://via.placeholder.com/1200x400.png?text=QuickCart+-+Enterprise+E-Commerce+Platform)

QuickCart is an enterprise-grade, domain-driven modular monolith e-commerce platform. It features a highly responsive React frontend and a highly concurrent Node.js backend designed to handle high-traffic product discovery and secure checkouts.

## 🌟 Key Features

- **Concurrency-Safe Checkouts**: Utilizes a MongoDB Replica Set and Prisma `$transaction` to enforce atomic stock validation, ensuring zero overselling during high-traffic events.
- **High-Speed Caching**: Incorporates an ephemeral in-memory Cart Service using Redis Hashes with a 24-hour TTL, bypassing database I/O to achieve sub-millisecond cart updates.
- **Advanced Product Discovery**: Synchronizes MongoDB catalog updates to a local Elasticsearch cluster via background task queues (BullMQ), powering fuzzy, multi-field product search.
- **Secure Architecture**: Integrates Firebase Admin SDK for Role-Based Access Control (RBAC) via secure JWT validation.
- **Idempotent Payments**: Integrates Stripe Payment Intents with idempotent webhook listeners to guarantee users are never double-charged.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React.js / Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context API

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js (TypeScript)
- **Database**: MongoDB (Replica Set)
- **ORM**: Prisma
- **Cache & Message Queue**: Redis & BullMQ
- **Search Engine**: Elasticsearch
- **Auth**: Firebase Admin SDK
- **Payments**: Stripe Node SDK

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js (v18+)
- Docker Desktop
- Stripe CLI (for webhook forwarding)
- A Firebase Project (with Authentication enabled)

### 1. Start Infrastructure (Docker)
The backend relies on MongoDB, Redis, and Elasticsearch. Ensure Docker is running and spin up the containers:
```bash
cd quickcart-backend
docker-compose up -d
```
*Note: The docker-compose file includes a custom healthcheck that automatically initiates the MongoDB Replica Set required for Prisma transactions.*

### 2. Environment Variables
Create a `.env` file in the `quickcart-backend` directory:
```env
PORT=3000
DATABASE_URL="mongodb://localhost:27017/ecommerce?replicaSet=rs0"
REDIS_URL="redis://localhost:6379"
ELASTICSEARCH_NODE="http://localhost:9200"

# Stripe
STRIPE_SECRET_KEY="sk_test_your_key..."
STRIPE_WEBHOOK_SECRET="whsec_your_secret..."

# Firebase
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk@..."
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"
```

### 3. Initialize Database
Push the Prisma schema to generate the collections and indexes in MongoDB:
```bash
npx prisma db push
```

### 4. Run the Application
You can now start both the backend and frontend development servers.

**Terminal 1 (Backend):**
```bash
cd quickcart-backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd quickcart-frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173` to view the storefront!

---

## 🏗️ Architecture / System Design

QuickCart strictly follows a **Domain-Driven Modular Monolith** architecture. The codebase is separated into independent domains:
- `/admin` - Inventory & KPI management.
- `/cart` - Ephemeral Redis state management.
- `/catalog` - Product retrieval and DB interaction.
- `/order` - Transactional locking and checkout pipelines.
- `/payment` - Stripe integration and idempotent webhooks.
- `/search` - Elasticsearch querying.

By utilizing BullMQ and Redis, heavy operations (like updating search indexes and sending emails) are offloaded to background workers, ensuring the primary HTTP event loop remains blazing fast.

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is [MIT](LICENSE) licensed.
