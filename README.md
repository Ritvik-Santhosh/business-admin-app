# Business Admin App

The business management dashboard for the Appointment Booking App platform. This app lets an administrator add, update, and manage business listings that appear in the customer-facing booking app.

## Related Apps
- **Client App** (appointment-booking-app) — where customers browse businesses and book appointments
- **Store Admin App** — where individual businesses log in to manage their own bookings and availability

## Tech Stack
- Next.js 15
- Firebase (Firestore)
- TypeScript
- Tailwind CSS
- React Hook Form
- bcryptjs (for password hashing)

## Features
- Admin login (Firestore-based authentication)
- Add new businesses with:
  - Name, category, address, phone, email
  - Coordinates (latitude/longitude) for map display
  - Multiple service listings (name + price)
  - Multiple image URLs
  - Shop rules
  - Available time slots
- Manage Businesses table — view all businesses and edit individual fields (name, category, address, phone, username, password, image) without overwriting the rest of the record

## Setup
1. Clone the repo
2. Run `pnpm install` (or `npm install`)
3. Create a `.env.local` file in the root with your Firebase config:
