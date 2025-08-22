#!/bin/bash

# AI Content Platform Setup Script
# This script sets up the development environment for the AI Content Platform

set -e

echo "🚀 Setting up AI Content Platform Development Environment"
echo "========================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm -v)"

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "⚠️  Docker is not installed. Some features may not work."
    echo "   Visit: https://docs.docker.com/get-docker/"
else
    echo "✅ Docker version: $(docker --version)"
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "⚠️  Docker Compose is not installed. Some features may not work."
    echo "   Visit: https://docs.docker.com/compose/install/"
else
    echo "✅ Docker Compose version: $(docker-compose --version)"
fi

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🔧 Setting up environment variables..."
if [ ! -f .env ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your actual values."
else
    echo "✅ .env file already exists."
fi

echo ""
echo "🗄️  Setting up database..."
if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
    echo "Starting PostgreSQL and Redis with Docker..."
    docker-compose up -d postgres redis
    
    echo "Waiting for database to be ready..."
    sleep 10
    
    echo "Running database migrations..."
    npm run db:generate
    npm run db:push
    
    echo "✅ Database setup complete!"
else
    echo "⚠️  Docker not available. Please set up PostgreSQL and Redis manually."
    echo "   Then run: npm run db:generate && npm run db:push"
fi

echo ""
echo "🎨 Setting up Tailwind CSS..."
if [ ! -f tailwind.config.js ]; then
    echo "❌ Tailwind config not found. Please check your setup."
else
    echo "✅ Tailwind CSS configured."
fi

echo ""
echo "🔍 Setting up linting and formatting..."
npm run lint --silent || echo "⚠️  Linting issues found. Run 'npm run lint' to see details."

echo ""
echo "🧪 Setting up testing environment..."
if [ ! -f jest.config.js ]; then
    echo "Creating Jest configuration..."
    cat > jest.config.js << 'EOF'
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['babel-jest', { presets: ['next/babel'] }],
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
  ],
};
EOF
    echo "✅ Jest configuration created."
fi

if [ ! -f jest.setup.js ]; then
    echo "Creating Jest setup file..."
    cat > jest.setup.js << 'EOF'
import '@testing-library/jest-dom';

// Mock Next.js router
jest.mock('next/router', () => ({
  useRouter() {
    return {
      route: '/',
      pathname: '/',
      query: {},
      asPath: '/',
      push: jest.fn(),
      pop: jest.fn(),
      reload: jest.fn(),
      back: jest.fn(),
      prefetch: jest.fn().mockResolvedValue(undefined),
      beforePopState: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
        emit: jest.fn(),
      },
      isFallback: false,
    };
  },
}));

// Mock Next.js image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />;
  },
}));
EOF
    echo "✅ Jest setup file created."
fi

echo ""
echo "📱 Setting up mobile development..."
if [ ! -f .babelrc ]; then
    echo "Creating Babel configuration..."
    cat > .babelrc << 'EOF'
{
  "presets": ["next/babel"],
  "plugins": [
    [
      "styled-components",
      {
        "ssr": true,
        "displayName": true,
        "preprocess": false
      }
    ]
  ]
}
EOF
    echo "✅ Babel configuration created."
fi

echo ""
echo "🚀 Setting up development scripts..."
if [ ! -f scripts/dev.sh ]; then
    echo "Creating development script..."
    mkdir -p scripts
    cat > scripts/dev.sh << 'EOF'
#!/bin/bash

echo "🚀 Starting AI Content Platform Development Environment"
echo "======================================================"

# Start database services
echo "🗄️  Starting database services..."
docker-compose up -d postgres redis

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 5

# Start development server
echo "🌐 Starting development server..."
npm run dev
EOF
    chmod +x scripts/dev.sh
    echo "✅ Development script created."
fi

echo ""
echo "📚 Creating documentation..."
mkdir -p docs
if [ ! -f docs/DEVELOPMENT.md ]; then
    cat > docs/DEVELOPMENT.md << 'EOF'
# Development Guide

## Getting Started

1. **Install dependencies**: `npm install`
2. **Set up environment**: Copy `.env.example` to `.env` and update values
3. **Start database**: `docker-compose up -d postgres redis`
4. **Run migrations**: `npm run db:push`
5. **Start development**: `npm run dev`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push database schema
- `npm run db:studio` - Open Prisma Studio

## Project Structure

```
src/
├── app/           # Next.js app router
├── components/    # Reusable UI components
├── lib/          # Utility functions and configurations
├── hooks/        # Custom React hooks
├── types/        # TypeScript type definitions
└── styles/       # Global styles and CSS modules
```

## Database

The project uses PostgreSQL with Prisma ORM. Run migrations with:

```bash
npm run db:push
```

## Testing

Run tests with:

```bash
npm run test
```

## Deployment

Build and deploy with Docker:

```bash
docker-compose up --build
```
EOF
    echo "✅ Development documentation created."
fi

echo ""
echo "🎯 Setting up Git hooks..."
if [ ! -f .husky/pre-commit ]; then
    echo "Installing Husky for Git hooks..."
    npx husky install
    npx husky add .husky/pre-commit "npm run lint && npm run test"
    echo "✅ Git hooks configured."
fi

echo ""
echo "✨ Setup complete! Here's what you can do next:"
echo ""
echo "1. 🚀 Start development: npm run dev"
echo "2. 🗄️  View database: npm run db:studio"
echo "3. 🧪 Run tests: npm run test"
echo "4. 📚 Read docs: docs/DEVELOPMENT.md"
echo "5. 🐳 Use Docker: docker-compose up"
echo ""
echo "Happy coding! 🎉"