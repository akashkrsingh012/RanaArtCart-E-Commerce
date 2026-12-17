# 🎨 RanaArtCart — Handmade Arts E-Commerce Platform

<div align="center">

  ![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
  ![MongoDB](https://img.shields.io/badge/MongoDB-7-green?style=for-the-badge&logo=mongodb)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
  ![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)

  <br/>

  > A full-stack, multi-role e-commerce platform dedicated to **handmade and artisan products** — connecting creative sellers with art enthusiasts across India.

</div>

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Key Highlights](#-key-highlights)
- [Tech Stack](#-tech-stack)
- [Features by Role](#-features-by-role)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Authentication Flow](#-authentication-flow)
- [Database Models](#-database-models)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🖼 About the Project

**RanaArtCart** is a modern, responsive e-commerce platform built from the ground up for handmade and artisan goods. Unlike generic e-commerce sites, RanaArtCart is purpose-built around three core user roles:

- **Buyers** — discover and purchase unique handcrafted products
- **Sellers** — list and sell their artisan creations through a dedicated business portal
- **Admins** — oversee the entire platform, approve sellers, and monitor analytics

The application features a complete authentication system with OTP-based email verification, JWT access & refresh tokens, secure password reset flows, and middleware-level route protection — making it production-ready and secure.

---

## ✨ Key Highlights

- 🔐 **JWT Authentication** — dual-token strategy (access + refresh) with `httpOnly` cookies
- 📧 **OTP Email Verification** — via Nodemailer for both signup and login
- 🏪 **Seller Approval Workflow** — admins must approve sellers before they can list products
- 🛒 **Smart Cart & Checkout** — choose preferred seller at checkout, multiple payment methods
- 📦 **Order Lifecycle** — Pending → Processing → Shipped → Delivered → Cancelled
- ❤️ **Wishlist** — save products for later
- 🔑 **Forgot / Reset Password** — secure token-based password recovery via email
- 📊 **Admin Analytics** — revenue charts, order status, user growth (powered by Recharts)
- 📱 **Fully Responsive** — mobile-first design with Tailwind CSS v4
- 🖼 **Local Image Uploads** — sellers upload product images stored in `public/uploads`

---

## 🛠 Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.0.7 | Full-stack React framework (App Router) |
| **React** | 19.2.0 | UI library |
| **TypeScript** | ^5 | Type-safe JavaScript |
| **Tailwind CSS** | ^4.1.9 | Utility-first CSS framework |
| **shadcn/ui** | latest | Pre-built accessible UI components |
| **Radix UI** | various | Headless UI primitives (dialogs, dropdowns, etc.) |
| **Lucide React** | ^0.454.0 | Icon library |
| **Recharts** | 2.15.4 | Charting library for admin analytics |
| **Embla Carousel** | 8.5.1 | Product image carousels |
| **React Hook Form** | ^7.60.0 | Performant form state management |
| **Zod** | 3.25.76 | Schema validation |
| **next-themes** | ^0.4.6 | Dark/light theme support |
| **Sonner** | ^1.7.4 | Toast notifications |
| **date-fns** | 4.1.0 | Date utilities |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| **Next.js API Routes** | 16.0.7 | Serverless backend endpoints |
| **MongoDB** | ^7.0.0 | NoSQL database |
| **Mongoose** | ^9.0.1 | MongoDB ODM / schema modeling |
| **bcryptjs** | ^3.0.3 | Password hashing |
| **jsonwebtoken** | ^9.0.3 | JWT signing and verification |
| **jose** | ^6.1.3 | JWT verification in Edge middleware |
| **Nodemailer** | ^8.0.1 | Transactional emails (OTP, password reset) |
| **Next.js Middleware** | built-in | Route protection and token refresh |

### DevOps & Tooling

| Technology | Purpose |
|---|---|
| **Vercel** | Deployment & hosting |
| **Vercel Analytics** | Production usage analytics |
| **ESLint** | Code linting |
| **PostCSS** | CSS processing |

---

## 👥 Features by Role

### 🛍 Buyer

- Register with email + OTP verification
- Browse all handmade products on the home page
- Search and filter by category
- View detailed product pages with discount pricing
- Add/remove products from **Wishlist**
- Add products to **Cart**
- **Choose Seller** at checkout
- Multiple payment options: **Cash on Delivery, UPI, Net Banking**, and more
- Track all orders with live status updates
- Cancel or return individual order items
- Forgot password → OTP/link reset flow

### 🧑‍🎨 Seller

- Register a seller account with business details (name, category, description, phone)
- Email verification via OTP
- **Pending approval** until admin approves the account
- Dedicated **Seller Dashboard** with product & order management
- Add new products with image upload, pricing, discount, stock & category
- Soft-delete products
- View all incoming orders
- Track total orders and rating

### 🛡 Admin

- Dedicated admin panel (separate from buyer/seller)
- **Approve or reject** seller registrations
- View all users, sellers, products, and orders
- Dashboard cards: Total Products, Orders, Users, Revenue
- Revenue trend chart (Recharts)
- Order status distribution chart
- Manage product categories

---

## 📁 Project Structure

```
handmade-arts-e-commerce/
│
├── app/                          # Next.js App Router
│   ├── admin/                    # Admin dashboard & sub-pages
│   │   ├── page.tsx              # Admin home / overview
│   │   ├── products/             # Product management
│   │   ├── orders/               # Order management
│   │   ├── users/                # User management
│   │   └── categories/           # Category management
│   │
│   ├── api/                      # Backend API routes (serverless)
│   │   ├── auth/
│   │   │   ├── signup/           # POST - buyer registration
│   │   │   ├── login/            # POST - buyer login + OTP login
│   │   │   ├── logout/           # POST - clear auth cookies
│   │   │   ├── me/               # GET  - current user info
│   │   │   ├── otp/              # OTP send & verify
│   │   │   ├── forgot-password/  # POST - send reset email
│   │   │   ├── reset-password/   # POST - reset with token
│   │   │   └── seller/           # Seller login & register
│   │   ├── products/             # GET all / POST create product
│   │   ├── orders/               # GET user orders / POST place order
│   │   ├── seller/               # Seller-specific APIs (me, products)
│   │   ├── sellers/              # Admin: list all sellers
│   │   ├── admin/                # Admin APIs (seller approval, etc.)
│   │   ├── wishlist/             # GET/POST wishlist
│   │   └── db/                   # DB health check
│   │
│   ├── checkout/                 # Checkout page (address + summary)
│   ├── choose-seller/            # Seller selection at checkout
│   ├── dashboard/                # Buyer dashboard (orders, profile)
│   ├── forgot-password/          # Forgot password UI
│   ├── reset-password/           # Reset password UI
│   ├── login/                    # Buyer login page
│   ├── signup/                   # Buyer signup page
│   ├── orders/                   # Order history page
│   ├── payment/                  # Payment method selection page
│   ├── products/[id]/            # Product detail page
│   ├── wishlist/                 # Wishlist page
│   ├── seller/                   # Seller portal
│   │   ├── login/                # Seller login
│   │   ├── register/             # Seller registration
│   │   ├── dashboard/            # Seller home dashboard
│   │   ├── products/             # Product listing + add new
│   │   └── orders/               # Seller order management
│   ├── layout.tsx                # Root layout (navbar, footer, providers)
│   ├── page.tsx                  # Home page (product grid)
│   └── globals.css               # Global styles
│
├── components/                   # Shared React components
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── product-card.tsx
│   ├── product-grid.tsx
│   ├── cart-sidebar.tsx
│   ├── choose-seller-modal.tsx
│   └── ui/                       # shadcn/ui base components
│
├── contexts/                     # React Context providers
│   ├── auth-context.tsx          # User auth state
│   └── cart-context.tsx          # Cart state management
│
├── hooks/                        # Custom React hooks
│
├── lib/                          # Utility helpers
│   ├── mongodb.js                # Mongoose connection singleton
│   └── utils.ts                  # Shared utilities
│
├── models/                       # Mongoose schemas
│   ├── User.js
│   ├── Seller.js
│   ├── Product.js
│   ├── Order.js
│   └── EmailVerification.js
│
├── middleware.js                  # JWT route protection (Edge runtime)
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or above
- **npm** or **pnpm**
- A **MongoDB** cluster — [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier works)
- An SMTP email account (Gmail recommended)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/akashkrsingh012/RanaArtCart-E-Commerce.git
cd RanaArtCart-E-Commerce

# 2. Install dependencies
npm install
# or
pnpm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values (see section below)

# 4. Start the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

### Build for Production

```bash
npm run build
npm run start
```

---

## 🔑 Environment Variables

Create a `.env.local` file in the root of your project:

```env
# ─── Database ─────────────────────────────────────────────
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority

# ─── JWT Secrets ──────────────────────────────────────────
# Use strong, random strings (e.g., openssl rand -base64 64)
JWT_SECRET=your_jwt_access_token_secret
JWT_REFRESH_SECRET=your_jwt_refresh_token_secret

# ─── Email (Nodemailer / Gmail SMTP) ──────────────────────
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password   # Use App Password, not your main password

# ─── App ──────────────────────────────────────────────────
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NODE_ENV=development
```

> 💡 **Gmail App Password:** Go to Google Account → Security → 2-Step Verification → App Passwords → Generate one for "Mail".

> ⚠️ **Never commit `.env.local` to Git.** It is already included in `.gitignore`.

---

## 📡 API Reference

### 🔐 Auth — Buyers

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | ❌ | Register a new buyer |
| `POST` | `/api/auth/login` | ❌ | Login with email & password |
| `POST` | `/api/auth/login/otp` | ❌ | Send OTP to email for login |
| `POST` | `/api/auth/logout` | ✅ | Clear auth cookies |
| `GET` | `/api/auth/me` | ✅ | Get logged-in user profile |
| `POST` | `/api/auth/otp/verify` | ❌ | Verify OTP code |
| `POST` | `/api/auth/forgot-password` | ❌ | Send password reset email |
| `POST` | `/api/auth/reset-password` | ❌ | Reset password via token |

### 🏪 Auth — Sellers

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/seller/register` | ❌ | Register a new seller account |
| `POST` | `/api/auth/seller/login` | ❌ | Seller login |

### 🛍 Products

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/products` | ❌ | Fetch all active products |
| `GET` | `/api/products?sellerId=<id>` | ✅ Seller | Fetch seller's own products |
| `POST` | `/api/products` | ✅ Seller | Create a new product |

### 📦 Orders

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/orders` | ✅ Buyer | Get all orders for logged-in user |
| `POST` | `/api/orders` | ✅ Buyer | Place a new order |

### ❤️ Wishlist

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/wishlist` | ✅ Buyer | Get wishlist products |
| `POST` | `/api/wishlist` | ✅ Buyer | Add/remove product from wishlist |

### 👤 Seller Portal

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/seller/me` | ✅ Seller | Get logged-in seller profile |

### 🛡 Admin

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/sellers` | ✅ Admin | List all registered sellers |
| `POST` | `/api/admin/approve-seller` | ✅ Admin | Approve a pending seller |

---

## 🔒 Authentication Flow

```
BUYER SIGNUP
  ↓
Fill Name / Email / Password
  ↓
POST /api/auth/signup → OTP sent to email
  ↓
POST /api/auth/otp/verify → Account activated
  ↓
POST /api/auth/login → JWT access + refresh tokens set as httpOnly cookies
  ↓
Access protected routes (/private/*, /dashboard, etc.)


SELLER REGISTRATION
  ↓
Fill business details → POST /api/auth/seller/register
  ↓
Email OTP verification
  ↓
Status: "Pending" (waiting for admin approval)
  ↓
Admin approves → isApproved: true
  ↓
Seller can now login and list products
```

**Token Strategy:**
- `accessToken` — short-lived, sent in `Authorization: Bearer` header
- `refreshToken` — long-lived (7 days), stored as `httpOnly` cookie, refreshed automatically by middleware

---

## 🗃 Database Models

### User
| Field | Type | Notes |
|---|---|---|
| `name` | String | Required |
| `email` | String | Unique, indexed |
| `password` | String | bcrypt hashed |
| `wishlist` | ObjectId[] | Refs to Product |
| `isVerified` | Boolean | OTP verified |
| `otp` / `otpExpires` | String / Date | Temporary OTP |
| `resetToken` / `resetTokenExpires` | String / Date | Password reset |

### Seller
| Field | Type | Notes |
|---|---|---|
| `name` | String | Required |
| `email` | String | Unique, indexed |
| `password` | String | bcrypt hashed |
| `phone` | String | Required |
| `businessName` | String | Required |
| `businessDescription` | String | Required |
| `category` | String | Art category |
| `profileImage` | String | Image URL |
| `rating` | Number | Avg rating |
| `totalOrders` | Number | Running total |
| `isApproved` | Boolean | Admin approval flag |
| `isEmailVerified` | Boolean | OTP verified |

### Product
| Field | Type | Notes |
|---|---|---|
| `name` | String | Required |
| `description` | String | Required |
| `price` | Number | Original price |
| `discountPrice` | Number | Sale price |
| `stock` | Number | Available quantity |
| `category` | String | Required |
| `image` | String | Local upload path |
| `sellerId` | ObjectId | Ref to Seller |
| `isDeleted` | Boolean | Soft delete flag |

### Order
| Field | Type | Notes |
|---|---|---|
| `userId` | ObjectId | Ref to User |
| `items` | Array | Product items with status |
| `totalAmount` | Number | Total order value |
| `shippingAddress` | Object | Full delivery address |
| `status` | Enum | Pending / Processing / Shipped / Delivered / Cancelled |
| `paymentMethod` | String | COD, UPI, etc. |

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

```bash
# 1. Fork this repository

# 2. Create a new feature branch
git checkout -b feature/your-feature-name

# 3. Make your changes and commit
git add .
git commit -m "feat: add your feature description"

# 4. Push to your fork
git push origin feature/your-feature-name

# 5. Open a Pull Request on GitHub
```

### Commit Message Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat:     New feature
fix:      Bug fix
docs:     Documentation changes
style:    Formatting, no logic change
refactor: Code restructuring
chore:    Build / config updates
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

  **Built with ❤️ by [Akash Kumar Singh](https://github.com/akashkrsingh012)**

  ⭐ If you found this project helpful, please give it a star on GitHub!

</div>
