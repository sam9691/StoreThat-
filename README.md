# StoreThat

A cloud-based file storage and sharing platform built with Next.js 15, Appwrite, and TailwindCSS.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Appwrite (Auth, Database, Storage)
- TailwindCSS + ShadCN UI

## Features

- Email OTP authentication
- Upload documents, images, videos, audio and other files
- View, rename, share and delete files
- Dashboard with storage usage overview
- Global file search and sorting
- Fully responsive design

## Getting Started

### Prerequisites

- Node.js 18+
- An [Appwrite](https://cloud.appwrite.io) account

### Setup

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Copy the example env file and fill in your Appwrite credentials:

```bash
cp .env.example .env.local
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Environment Variables

```env
NEXT_PUBLIC_APPWRITE_ENDPOINT=
NEXT_PUBLIC_APPWRITE_PROJECT=
NEXT_PUBLIC_APPWRITE_DATABASE=
NEXT_PUBLIC_APPWRITE_USERS_COLLECTION=
NEXT_PUBLIC_APPWRITE_FILES_COLLECTION=
NEXT_PUBLIC_APPWRITE_BUCKET=
NEXT_APPWRITE_KEY=
```
