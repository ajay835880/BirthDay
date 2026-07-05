# 🎂 Birthday Surprise Web Application

A premium, interactive birthday surprise website built with React, Node.js, Express, MySQL, and Nodemailer. Create magical birthday experiences for your loved ones with beautiful animations, custom themes, and automatic email delivery.

## ✨ Features

- **Beautiful Landing Page** — Premium hero section with glassmorphism and animated backgrounds
- **Create Surprise Form** — Customizable birthday surprises with themes, messages, and photos
- **Interactive Birthday Flow** — 5-stage emotional journey with animations
- **Impossible "No" Button** — Uses mousemove distance calculation to always escape the cursor
- **Email Delivery** — Automatic HTML email with Nodemailer
- **5 Theme Options** — Blue, Pink, Purple, Golden, Dark
- **Premium Animations** — Balloons, hearts, sparkles, confetti, fireworks, gift opening
- **Fully Responsive** — Desktop, tablet, and mobile optimized

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite), Tailwind CSS, React Router DOM, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Email | Nodemailer |

## 📁 Project Structure

```
birthday-surprise/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/       # Reusable UI & animation components
│   │   ├── pages/            # Route pages
│   │   ├── layouts/          # Layout wrappers
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API services
│   │   └── utils/            # Constants & theme config
│   └── package.json
├── backend/                  # Express backend
│   ├── controllers/          # Request handlers
│   ├── models/               # Database models
│   ├── routes/               # API routes
│   ├── middleware/           # Validation & error handling
│   ├── services/             # Email & slug services
│   ├── config/               # DB & multer config
│   └── server.js
├── database.sql              # MySQL schema
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8+
- Gmail account (or other SMTP provider) for email

### 1. Database Setup

```bash
mysql -u root -p < database.sql
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` with your credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=birthday_surprise
FRONTEND_URL=http://localhost:5173
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
EMAIL_FROM=Ajay <your_email@gmail.com>
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/birthday/create` | Create a new birthday surprise |
| GET | `/api/birthday/:slug` | Get surprise by slug |
| PUT | `/api/birthday/:id` | Update surprise by ID |
| DELETE | `/api/birthday/:id` | Delete surprise by ID |
| GET | `/api/health` | Health check |

## 🎮 Birthday Page Flow

1. **Welcome** — Happy Birthday greeting with "Open Your Surprise" button
2. **Ready** — "Are you ready?" with Yes / Not Yet (shows popup)
3. **Celebrate** — "Will you celebrate?" with Yes / escaping No button
4. **Gift** — Animated gift box with "Open Gift" button
5. **Final** — Personal birthday message from sender

## 🎨 Themes

- **Blue** 💙 — Cool blue gradients
- **Pink** 💗 — Warm pink and rose tones
- **Purple** 💜 — Rich purple and violet (default)
- **Golden** ✨ — Luxurious gold and amber
- **Dark** 🌙 — Elegant dark mode

## 📧 Email Configuration (Gmail)

1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password: Google Account → Security → App Passwords
3. Use the app password as `SMTP_PASS` in `.env`

## 👤 Created By

**Ajay** — A special birthday surprise for Satguru ❤️

## 📄 License

MIT
