# Allo Inventory Reservation System

A full-stack inventory reservation system built using Next.js, Prisma, PostgreSQL, and Supabase.

## Features

- Product inventory management
- Warehouse stock management
- Reserve inventory system
- Release reservation system
- Available stock calculation
- Real-time stock updates
- REST API endpoints
- Database integration with Prisma
- Next.js App Router

---

## Tech Stack

- Next.js
- TypeScript
- Prisma ORM
- PostgreSQL
- Supabase
- Tailwind CSS

---

## API Endpoints

### GET /api/products
Returns all products with warehouse inventory.

### POST /api/reserve
Reserve inventory stock.

### POST /api/release
Release reserved stock.

---

## Inventory Logic

Available Stock = Total Stock - Reserved Stock

When a user reserves inventory:
- reserved stock increases
- available stock decreases

When released:
- reserved stock decreases
- available stock increases

---

## Run Locally

```bash
npm install
npx prisma migrate dev
npm run dev
```

Open:
http://localhost:3000

---

## Database Setup

Add your PostgreSQL connection string inside `.env`

```env
DATABASE_URL="your_database_url"
```

---

## Future Improvements

- Reservation expiry timer
- Redis locking
- Reservation history
- Payment integration
- Better UI improvements
