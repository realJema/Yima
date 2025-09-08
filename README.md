# YIMA - Educational Archive Platform

YIMA is a comprehensive educational platform that provides access to exam archives, corrections, and study materials for students in Cameroon.

## Features

- 📚 Comprehensive exam archive with hierarchical organization
- 🔐 User authentication and profile management
- 💳 Mobile Money payment integration (MTN MoMo, Orange Money)
- 📱 Mobile-first responsive design
- 🌍 Bilingual support (English/French)
- ⚡ Offline access for premium users
- 👨‍💼 Admin dashboard for content management

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Internationalization**: next-intl
- **Payments**: MTN Mobile Money, Orange Money APIs

## Project Structure

```
yima/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── api/               # API routes
│   │   ├── admin/             # Admin dashboard
│   │   └── [locale]/          # Internationalized routes
│   ├── components/            # React components
│   │   ├── auth/             # Authentication components
│   │   ├── exams/            # Exam-related components
│   │   ├── subscription/     # Subscription components
│   │   └── ui/               # Reusable UI components
│   ├── lib/                  # Utility libraries
│   │   ├── auth/             # Authentication logic
│   │   ├── database/         # Database configuration
│   │   ├── payments/         # Payment integrations
│   │   └── offline/          # Offline functionality
│   ├── types/                # TypeScript type definitions
│   ├── utils/                # Utility functions
│   └── messages/             # Internationalization messages
├── public/                   # Static assets
└── tests/                    # Test files
```

## Database Schema

The database uses a hierarchical structure for organizing exams:

- **Academic Years** → **Sections** → **Establishments** → **Classes** → **Periods** → **Types** → **Subjects**

### Key Tables

- `user_profiles` - Extended user information
- `subscription_plans` - Available subscription plans
- `user_subscriptions` - User subscription records
- `payments` - Payment transaction records
- `exams` - Exam metadata and files
- `exam_corrections` - Correction files
- `user_downloads` - Download tracking
- `user_favorites` - User favorites

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# App Configuration
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# MTN Mobile Money
MTN_MOMO_COLLECTION_PRIMARY_KEY=your_mtn_primary_key
MTN_MOMO_COLLECTION_SECONDARY_KEY=your_mtn_secondary_key
MTN_MOMO_TARGET_ENVIRONMENT=sandbox
MTN_MOMO_CALLBACK_URL=http://localhost:3000/api/payments/mtn/callback

# Orange Money
ORANGE_MONEY_CLIENT_ID=your_orange_client_id
ORANGE_MONEY_CLIENT_SECRET=your_orange_client_secret
ORANGE_MONEY_MERCHANT_KEY=your_orange_merchant_key
ORANGE_MONEY_CALLBACK_URL=http://localhost:3000/api/payments/orange/callback
```

## Getting Started

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd yima
   npm install
   ```

2. **Set up Environment Variables**
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Supabase and payment API credentials

3. **Run Database Migrations**
   The database schema has already been set up via Supabase MCP.

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Open the Application**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run type-check` - Run TypeScript type checking

## Authentication Flow

1. Users can sign up with email/password
2. User profiles are created with type (student, parent, teacher, other)
3. Authentication state is managed globally via React Context
4. Protected routes require authentication

## Subscription System

- **Free Plan**: Limited downloads (3/month), preview access
- **Premium Plans**: Unlimited downloads, offline access, all corrections
- **Payment Methods**: MTN Mobile Money, Orange Money
- **Billing**: Monthly or Annual subscriptions

## Internationalization

The app supports English and French:
- Route-based locale switching (`/en/...`, `/fr/...`)
- Translation files in `src/messages/`
- User preference stored in profile

## Contributing

1. Follow the established code structure
2. Use TypeScript for all new files
3. Follow the naming conventions
4. Add tests for new features
5. Update documentation as needed

## Deployment

The application is designed to be deployed on:
- **Frontend**: Vercel, Netlify, or similar platforms
- **Database**: Supabase (managed PostgreSQL)
- **File Storage**: Supabase Storage or external CDN

## License

This project is proprietary. All rights reserved.