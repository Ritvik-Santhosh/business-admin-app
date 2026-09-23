
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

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
3. Create a `.env.local` file in the root with your Firebase config:716136ebcd31bc1f15fc59a408e305c52449f9a2
