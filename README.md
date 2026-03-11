# 💰 Budgeting AI Dashboard

A modern, AI-powered personal finance management dashboard built with React, TypeScript, and Express.js. Track expenses, manage budgets, and gain insights into your financial habits with intelligent categorization and reporting.

## ✨ Features

- **📊 Dashboard Overview** - Real-time financial insights and summaries
- **💳 Transaction Management** - Add, edit, and categorize transactions
- **📈 Budget Planning** - Set and monitor budget goals
- **🏷️ Smart Categories** - AI-powered transaction categorization
- **📋 Reports & Analytics** - Detailed financial reports and trends
- **🔐 Secure Authentication** - User authentication and data protection
- **📱 Responsive Design** - Works seamlessly on desktop and mobile
- **⚡ Real-time Updates** - Live data synchronization

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **TanStack Query** - Powerful data fetching and caching
- **Better Auth** - Authentication solution

### Backend
- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Type-safe backend development
- **Drizzle ORM** - TypeScript-first SQL query builder
- **PostgreSQL** - Robust relational database
- **Better Auth** - Authentication backend
- **Zod** - Schema validation

### Infrastructure
- **Docker & Docker Compose** - Containerized development environment
- **PostgreSQL** - Primary database
- **pgAdmin** - Database administration (optional)
- **pnpm** - Fast, disk-efficient package manager

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18
- **pnpm** >= 8
- **Docker** & **Docker Compose**
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Haulingman/dashboard-budgeting-ai.git
   cd dashboard-budgeting-ai
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the database**
   ```bash
   pnpm run db:up
   ```

5. **Push database schema**
   ```bash
   pnpm run db:push
   ```

6. **Start development servers**
   ```bash
   pnpm run dev
   ```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Database**: localhost:5432
- **pgAdmin** (optional): http://localhost:5050

## 📁 Project Structure

```
dashboard-budgeting-ai/
├── apps/
│   ├── api/                 # Backend Express.js API
│   │   ├── src/
│   │   │   ├── auth.ts      # Authentication setup
│   │   │   ├── db/          # Database configuration & schema
│   │   │   ├── middleware/  # Express middleware
│   │   │   ├── routes/      # API route handlers
│   │   │   └── scripts/     # Database utilities
│   │   ├── drizzle/         # Database migrations
│   │   └── package.json
│   └── web/                 # Frontend React application
│       ├── src/
│       │   ├── components/  # Reusable React components
│       │   ├── hooks/       # Custom React hooks
│       │   ├── lib/         # Utility libraries
│       │   ├── pages/       # Page components
│       │   ├── providers/   # React context providers
│       │   └── services/    # API service functions
│       ├── public/          # Static assets
│       └── package.json
├── docker/
│   └── init.sql            # Database initialization
├── docker-compose.yml      # Docker services configuration
├── package.json           # Monorepo package configuration
├── pnpm-workspace.yaml    # pnpm workspace configuration
└── README.md
```

## 🗄️ Database

The application uses PostgreSQL with Drizzle ORM for type-safe database operations.

### Database Commands

```bash
# Start database
pnpm run db:up

# Stop database
pnpm run db:down

# Reset database (removes all data)
pnpm run db:reset

# Push schema changes
pnpm run db:push

# Drop all tables
pnpm run db:drop

# Open Drizzle Studio
pnpm run db:studio
```

### Default Database Credentials

- **Host**: localhost
- **Port**: 5432
- **Database**: budgeting_ai
- **Username**: budgeting
- **Password**: budgeting123

## 🔧 Development

### Available Scripts

```bash
# Start all services (frontend + backend)
pnpm run dev

# Start only frontend
pnpm run dev:web

# Start only backend
pnpm run dev:api

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database
POSTGRES_USER=budgeting
POSTGRES_PASSWORD=budgeting123
POSTGRES_DB=budgeting_ai
POSTGRES_PORT=5432

# pgAdmin (optional)
PGADMIN_EMAIL=admin@budgetingai.dev
PGADMIN_PASSWORD=admin123
PGADMIN_PORT=5050

# API
API_PORT=3000

# Frontend
VITE_API_URL=http://localhost:3000
```

## 🧪 Testing

```bash
# Run tests (when implemented)
pnpm run test

# Run linting
pnpm run lint
```

## 🚢 Deployment

### Build for Production

```bash
# Build all applications
pnpm run build
```

### Docker Deployment

```bash
# Build and run with Docker Compose
docker compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Use TypeScript for all new code
- Follow ESLint configuration
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 📝 API Documentation

The API provides RESTful endpoints for:

- **Authentication** - User login/register/logout
- **Transactions** - CRUD operations for financial transactions
- **Budgets** - Budget creation and monitoring
- **Categories** - Transaction categorization
- **Reports** - Financial analytics and insights
- **Settings** - User preferences and configuration

API base URL: `http://localhost:3000`

## 🔒 Security

- Authentication handled by Better Auth
- Password hashing and secure session management
- Input validation with Zod schemas
- CORS configuration for cross-origin requests
- Environment variables for sensitive data

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - A JavaScript library for building user interfaces
- [Express.js](https://expressjs.com/) - Fast, unopinionated web framework
- [Drizzle ORM](https://orm.drizzle.team/) - TypeScript ORM
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Vite](https://vitejs.dev/) - Next generation frontend tooling

## 📞 Support

If you have any questions or need help:

1. Check the [Issues](https://github.com/Haulingman/dashboard-budgeting-ai/issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

---

**Happy budgeting! 💰📊**