# Arieswolf MERN Website Clone

This project recreates the style and structure of the Arieswolf Info Solutions website using a MERN stack setup:

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose

## Important Content Request Handled

The About section content in this project **does not include any "Akash Verma" name or photo details**.

## Project Structure

```bash
arieswolf-mern/
  client/
  server/
```

## Setup

### 1) Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend on `http://localhost:5000`.

## Environment Variables (Backend)

Add these values to `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/arieswolf_clone
CLIENT_URL=http://localhost:5173
```

