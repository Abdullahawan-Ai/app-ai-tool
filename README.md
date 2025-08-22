# AI Content Platform

A production-grade, AI-powered platform that automates daily content research, analysis, and viral idea generation for YouTube and social media (Instagram, TikTok, X).

## 🚀 Features

- **Content Calendar & Planner** - AI-powered scheduling with smart reminders
- **Video Script & Idea Generator** - Viral content ideas with hooks, titles, and descriptions
- **Captions Generator** - Platform-optimized captions with A/B variants
- **Hashtags Finder** - Trending and niche-relevant hashtags with metrics
- **Trending Audio Suggestions** - Curated sounds with trend velocity
- **Thumbnail & Title Ideas** - CTR-optimized with honesty checks
- **Analytics Dashboard** - Cross-platform performance insights
- **Collaboration Hub** - Team workflows with role-based access
- **AI Branding Kit** - Brand palettes, fonts, and templates
- **Trending Topic Discovery** - Real-time viral content analytics

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, NestJS, GraphQL
- **Database**: PostgreSQL with pgvector, Redis
- **AI Services**: OpenAI/Anthropic compatible LLMs
- **Storage**: S3-compatible object storage
- **Authentication**: OAuth2/OIDC with RBAC

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Run development server
npm run dev

# Build for production
npm run build
```

## 📋 Environment Variables

Create a `.env` file with:

```env
# Database
DATABASE_URL="postgresql://..."
REDIS_URL="redis://..."

# AI Services
OPENAI_API_KEY="your-key"
ANTHROPIC_API_KEY="your-key"

# OAuth
GOOGLE_CLIENT_ID="your-id"
GOOGLE_CLIENT_SECRET="your-secret"

# Storage
S3_ACCESS_KEY="your-key"
S3_SECRET_KEY="your-secret"
S3_BUCKET="your-bucket"
```

## 🏗️ Architecture

The platform follows a modular architecture with:

- **API Layer**: RESTful endpoints with GraphQL support
- **AI Engine**: LLM integration with structured outputs
- **Analytics Engine**: Real-time metrics and insights
- **Integration Layer**: OAuth connections to social platforms
- **Storage Layer**: Secure cloud storage with encryption

## 📱 Supported Platforms

- YouTube (Data API v3)
- Instagram (Graph API)
- TikTok (Developer API)
- X/Twitter (API v2)
- Google Workspace integration
- Notion integration
- Canva integration

## 🔒 Security & Compliance

- SOC2-ready practices
- GDPR/CCPA compliant
- AES-256 encryption at rest
- TLS 1.2+ in transit
- Row-level security
- Comprehensive audit logging

## 📊 Performance Targets

- API P95 < 500ms
- 99.9% uptime
- Support for 200 RPS reads, 20 RPS writes
- Real-time analytics updates

## 🤝 Contributing

Please read our contributing guidelines and ensure all code follows our standards.

## 📄 License

This project is licensed under the MIT License.
