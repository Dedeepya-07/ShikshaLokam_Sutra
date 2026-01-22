# SUTRA LFA Navigator - Logical Framework Builder

A comprehensive web application for NGOs to create, manage, and export Logical Framework Approach (LFA) documents with AI-powered assistance and validation.

## 🚀 Features

- **4-Level Guided LFA Builder**: Step-by-step process with 50+ contextual questions
- **AI-Powered Refinement**: Smart suggestions for goals, outcomes, indicators, and activities
- **Stakeholder Mapping**: Visual mapping of stakeholders to activities with practice changes
- **Founder Leadership Reflection**: High-impact reflection section with AI enhancement
- **Real-time Validation**: Rule-based and AI logic validation with export blocking
- **Professional Export**: Generate funder-ready PDF and DOC documents
- **Firebase Authentication**: Secure user authentication with data isolation
- **Reliability & Maintenance**: Centralized error logging and graceful error handling

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, Node.js
- **AI Integration**: OpenAI GPT-4o-mini
- **Authentication**: Firebase Auth
- **State Management**: React Context API
- **Error Handling**: Centralized logging system

## 📦 Installation & Setup

### 🚀 Quick Start (5 Minutes)

Follow these steps to get the SUTRA LFA Navigator running locally:

#### **Step 1: Clone the Repository**
```bash
git clone https://github.com/your-org/sutra-lfa-navigator.git
cd sutra-lfa-navigator
```

#### **Step 2: Install Dependencies**
```bash
# Install all required packages
npm install
```

#### **Step 3: Set Up Environment Variables**
```bash
# Copy the environment template
cp .env.example .env.local

# Edit the .env.local file with your API keys
# You'll need:
# - OpenAI API Key
# - Firebase Configuration
# - API Security Key
```

#### **Step 4: Start Development Server**
```bash
# Start the development server
npm run dev
```

**🎉 Your application will be available at:**
- **Frontend**: http://localhost:3000 (or 3001 if 3000 is in use)
- **API**: http://localhost:3001/api

---

### 📋 Detailed Setup Instructions

#### **Prerequisites**
Ensure you have these installed:
- **Node.js** (v18 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download Git](https://git-scm.com/)

#### **Environment Variables Setup**

Create your `.env.local` file with the following variables:

```env
# OpenAI API Key (Required for AI-powered features)
VITE_OPENAI_API_KEY=sk-your-openai-api-key-here

# Firebase Configuration (Required for authentication)
VITE_FIREBASE_API_KEY=AIzaSy-your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id

# API Security (Required for API protection)
VITE_API_KEY=your-secret-api-key-here
```

**Where to get these keys:**

1. **OpenAI API Key**:
   - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create a new API key
   - Copy and paste it as `VITE_OPENAI_API_KEY`

2. **Firebase Configuration**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or use existing one
   - Enable Authentication (Email/Password and Google providers)
   - Go to Project Settings → General → Your apps
   - Copy the Firebase config values

3. **API Security Key**:
   - Generate a secure random string
   - Use it as `VITE_API_KEY`

#### **Running the Application**

**Option 1: Development Mode (Recommended for development)**
```bash
# Start development server with hot reload
npm run dev

# The server will automatically open in your browser
# If port 3000 is busy, it will use 3001
```

**Option 2: Production Build (Test production build locally)**
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

**Option 3: Start Both Frontend and Backend**
```bash
# Start both servers simultaneously
npm run dev:all
```

#### **Available Scripts**

```bash
# Development
npm run dev          # Start development server
npm run dev:api      # Start API server only
npm run dev:all      # Start both frontend and API

# Building
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
npm run deploy:prod   # Deploy to production (Vercel)
npm run deploy:preview # Deploy preview (Vercel)

# Testing & Quality
npm run test         # Run tests
npm run lint         # Run linting
npm run type-check   # TypeScript type checking
```

#### **Troubleshooting Common Issues**

**Issue: "Port 3000 is already in use"**
```bash
# The app will automatically use port 3001
# Or manually kill the process on port 3000
npx kill-port 3000
```

**Issue: "Module not found" errors**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Issue: Environment variables not working**
```bash
# Ensure your .env.local file is in the project root
# Variables must start with VITE_ for Vite to recognize them
# Restart the dev server after changing .env.local
```

**Issue: Firebase authentication not working**
```bash
# Verify Firebase configuration is correct
# Check that Authentication is enabled in Firebase Console
# Ensure authorized domains include localhost
```

**Issue: OpenAI API not working**
```bash
# Verify your OpenAI API key is valid and has credits
# Check that the key starts with "sk-"
# Ensure you're using the correct endpoint
```

#### **Development Workflow**

1. **Start Development**:
   ```bash
   npm run dev
   ```

2. **Make Changes**:
   - Edit files in `src/` directory
   - Changes will auto-reload in browser

3. **Test Changes**:
   - Open browser developer tools
   - Check console for errors
   - Test all features

4. **Commit Changes**:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push
   ```

#### **Project Structure for Development**

```
sutra-lfa-navigator/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   ├── contexts/          # React Context providers
│   ├── lib/               # Utility functions and error handling
│   ├── pages/             # Page components
│   ├── services/          # API services
│   ├── types/             # TypeScript definitions
│   └── data/              # Static data
├── .env.local            # Environment variables (create this)
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

#### **Next Steps After Setup**

1. **Test Authentication**:
   - Go to http://localhost:3000
   - Try signing up with email/password
   - Test Google authentication

2. **Test LFA Builder**:
   - Complete the onboarding form
   - Go through all 4 levels of the LFA builder
   - Test PDF export functionality

3. **Test AI Features**:
   - Try the AI-powered text refinement
   - Test validation features

4. **Check Error Handling**:
   - Open browser console
   - Look for any error messages
   - Test error recovery features

---

**🎯 You're now ready to use the SUTRA LFA Navigator!**

## 🔧 Environment Variables

```env
# OpenAI API Key
VITE_OPENAI_API_KEY=your_openai_api_key

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# API Security
VITE_API_KEY=your_api_secret_key
```

## 📋 Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts for state management
├── lib/                # Utility libraries and error handling
├── pages/              # Page components
├── services/           # API services and business logic
├── types/              # TypeScript type definitions
└── data/               # Static data and configurations
```

## 🔒 Reliability & Maintenance

### 📊 Logging Strategy

The application implements a comprehensive logging strategy for reliability and debugging:

#### **Centralized Error Logging System**
- **Location**: `src/lib/errorLogger.ts`
- **Features**:
  - Automatic error capture and categorization
  - Session tracking with unique session IDs
  - User context integration
  - Local storage persistence for debugging
  - Real-time console logging with different levels

#### **Log Categories**
- **AUTHENTICATION**: Login, logout, session management errors
- **API**: Network requests, server responses, API failures
- **VALIDATION**: LFA validation logic and rule checks
- **UI**: React component errors and user interface issues
- **STORAGE**: Local storage, data persistence errors
- **NETWORK**: Connectivity and network-related issues
- **UNKNOWN**: Unclassified errors

#### **Log Levels**
- **ERROR**: Critical errors affecting functionality
- **WARN**: Warning messages for potential issues
- **INFO**: Informational messages about system state
- **DEBUG**: Detailed debugging information

#### **Error Monitoring**
```typescript
// Global error handlers for unhandled errors
window.addEventListener('error', handleError);
window.addEventListener('unhandledrejection', handleRejection);

// Automatic error logging with context
errorLogger.apiError('API request failed', error, {
  endpoint: '/api/ai/validate',
  userId: 'user_123',
  sessionId: 'session_456'
});
```

### 🔄 Graceful API Error Handling

#### **API Error Handler**
- **Location**: `src/lib/apiErrorHandler.ts`
- **Features**:
  - Automatic retry mechanism for failed requests
  - Network error detection and user-friendly messages
  - HTTP status code handling with specific error messages
  - Request/response logging for debugging
  - Fallback responses for service unavailability

#### **Error Classification**
- **Network Errors**: Offline status, connection failures
- **Server Errors**: 5xx status codes with retry logic
- **Client Errors**: 4xx status codes with specific guidance
- **Authentication Errors**: 401/403 with login prompts

#### **Retry Strategy**
```typescript
// Automatic retry with exponential backoff
const response = await retryApiRequest('/api/ai/validate', {
  maxRetries: 3,
  delay: 1000,
  context: { service: 'validation' }
});
```

### 🛡️ React Error Boundaries

#### **Error Boundary Component**
- **Location**: `src/components/ErrorBoundary.tsx`
- **Features**:
  - Catches React component errors
  - Provides user-friendly error UI
  - Error reporting to centralized logging
  - Recovery options (retry, reload)
  - Development mode error details

#### **Error Recovery**
- **Try Again**: Re-render the failed component
- **Reload Page**: Full page refresh
- **Error Details**: Development information (dev only)

### 💾 Data Backup Strategy

#### **Client-Side Data Persistence**
- **User-Specific Storage**: `lfa_{userId}_state` keys
- **Automatic Saving**: Real-time state persistence
- **Session Recovery**: Automatic data restoration on login
- **Data Validation**: Integrity checks on load/save

#### **Backup Recommendations**
1. **Regular Data Exports**: Users should export LFA documents regularly
2. **Browser Storage**: LocalStorage as primary backup
3. **Cloud Sync**: Future integration with cloud storage
4. **Version Control**: Git history for code backup

#### **Data Recovery**
```typescript
// Automatic data loading on user authentication
useEffect(() => {
  if (user) {
    const savedState = localStorage.getItem(`lfa_${user.id}_state`);
    if (savedState) {
      setState(JSON.parse(savedState));
    }
  }
}, [user]);
```

### 🏗️ Modular Service Design

#### **Service Architecture**
The application follows a modular service architecture for maintainability:

#### **Core Services**
- **Authentication Service**: Firebase Auth integration
- **LFA Service**: Logical Framework data management
- **Validation Service**: Rule-based and AI validation
- **AI Service**: OpenAI integration for text refinement
- **Export Service**: PDF/DOC document generation

#### **Utility Services**
- **Error Logger**: Centralized error management
- **API Handler**: HTTP request/response management
- **Storage Manager**: Local storage operations
- **Session Manager**: User session handling

#### **Service Benefits**
- **Separation of Concerns**: Each service handles specific functionality
- **Testability**: Services can be unit tested independently
- **Reusability**: Services can be used across components
- **Maintainability**: Easy to modify and extend individual services
- **Error Isolation**: Failures in one service don't affect others

#### **Service Communication**
```typescript
// Service-to-service communication with error handling
class ValidationService {
  static async validateLFA(lfaData: LFAData): Promise<ValidationResult> {
    try {
      // Rule-based validation
      const ruleWarnings = this.validateRules(lfaData);
      
      // AI validation with error handling
      const aiWarnings = await this.validateWithAI(lfaData);
      
      return { warnings: [...ruleWarnings, ...aiWarnings] };
    } catch (error) {
      errorLogger.validationError('LFA validation failed', { lfaDataKeys: Object.keys(lfaData) });
      return this.getFallbackResult();
    }
  }
}
```

### 🔍 Monitoring & Debugging

#### **Debug Tools**
- **Console Logging**: Real-time error reporting
- **Local Storage**: Error logs persisted for debugging
- **Session Tracking**: User session identification
- **Performance Monitoring**: Request timing and success rates

#### **Error Export**
```typescript
// Export all logs for debugging
const logs = errorLogger.exportLogs();
console.log('Application logs:', logs);
```

#### **Health Checks**
- **API Health**: `/api/health` endpoint monitoring
- **Service Status**: Individual service availability
- **Performance Metrics**: Request duration and success rates

### 🚨 Incident Response

#### **Error Severity Levels**
- **Critical**: Application crashes, data loss
- **High**: Core functionality unavailable
- **Medium**: Feature degradation, poor UX
- **Low**: Minor issues, cosmetic problems

#### **Response Procedures**
1. **Detection**: Automatic error logging and alerting
2. **Assessment**: Error categorization and impact analysis
3. **Resolution**: Bug fixes and service recovery
4. **Prevention**: Improved error handling and monitoring

### 📈 Performance Considerations

#### **Error Handling Performance**
- **Non-blocking**: Error logging doesn't block UI
- **Batch Processing**: Log entries processed in batches
- **Memory Management**: Log buffer size limits
- **Storage Optimization**: Efficient local storage usage

#### **Service Performance**
- **Async Operations**: Non-blocking API calls
- **Caching**: Response caching for repeated requests
- **Lazy Loading**: Services loaded on demand
- **Resource Cleanup**: Proper memory and connection management

## 🔐 Security

- **Firebase Authentication**: Secure user authentication
- **API Key Protection**: Server-side API key validation
- **Data Isolation**: User-specific data storage
- **Input Validation**: Comprehensive input sanitization
- **Error Information**: Sanitized error messages for users

## 🧪 Testing

- **Unit Tests**: Service and utility function testing
- **Integration Tests**: API endpoint testing
- **Error Scenarios**: Network failures, invalid responses
- **User Testing**: Authentication and data flow testing

## 📞 Support

For issues and support:
1. Check browser console for error logs
2. Export error logs using `errorLogger.exportLogs()`
3. Review network tab for API request failures
4. Verify environment variables are correctly set

## 🚀 Deployment & Hosting

### 🌐 Vercel Deployment

The SUTRA LFA Navigator is designed for seamless deployment on Vercel with automatic HTTPS, global CDN, and serverless functions.

#### **🔧 Quick Deploy**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to production
npm run deploy:prod

# Deploy preview
npm run deploy:preview
```

#### **⚙️ Vercel Configuration**

The application includes comprehensive Vercel configuration:

- **Frontend**: Static React application with automatic optimization
- **Backend API**: Serverless functions for AI integration
- **Environment Variables**: Secure handling of API keys and secrets
- **HTTPS**: Automatic SSL certificates and secure connections
- **Global CDN**: Fast content delivery worldwide

#### **📁 Deployment Files**

- `vercel.json` - Vercel platform configuration
- `.env.example` - Environment variables template
- `.env.production` - Production environment template
- `scripts/deploy.js` - Automated deployment script
- `.github/workflows/deploy.yml` - CI/CD pipeline

### 🔐 Environment Variables

#### **Required Environment Variables**

```env
# OpenAI API Configuration
VITE_OPENAI_API_KEY=your_openai_api_key

# Firebase Authentication
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# API Security
VITE_API_KEY=your_api_secret_key

# Database (Future Implementation)
DATABASE_URL=your_database_connection_string
POSTGRES_URL=your_postgres_connection_string
```

#### **🔧 Environment Setup**

1. **Development**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API keys
   ```

2. **Production**:
   ```bash
   cp .env.production .env.local
   # Edit with production API keys
   ```

3. **Vercel Dashboard**:
   - Go to Vercel project settings
   - Add environment variables in "Environment Variables" section
   - Select appropriate environments (Production, Preview, Development)

### 🗄️ Database Configuration

#### **Current Setup**
- **Authentication**: Firebase Authentication (user management)
- **Storage**: LocalStorage (client-side data persistence)
- **Session Management**: Firebase Auth tokens

#### **Planned Database Migration**
- **Primary Database**: PostgreSQL (via Vercel Postgres)
- **Backup**: Firebase Firestore (real-time sync)
- **Cache**: Redis (session and performance optimization)

#### **Database Migration Plan**
```sql
-- User Management
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  firebase_uid VARCHAR(128) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- LFA Projects
CREATE TABLE lfa_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  organization_type VARCHAR(100),
  domain VARCHAR(100),
  geography VARCHAR(100),
  scale VARCHAR(50),
  lfa_data JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Export History
CREATE TABLE export_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES lfa_projects(id),
  export_type VARCHAR(50) NOT NULL,
  file_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 🔒 Security Configuration

#### **HTTPS by Default**
- **Automatic SSL**: Vercel provides free SSL certificates
- **HTTPS Redirects**: All HTTP traffic automatically redirected to HTTPS
- **Secure Headers**: Security headers configured in vercel.json

#### **Security Headers**
```json
{
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin"
}
```

#### **API Security**
- **API Key Authentication**: Bearer token validation
- **CORS Configuration**: Proper cross-origin resource sharing
- **Rate Limiting**: Vercel's built-in rate limiting
- **Input Validation**: Comprehensive input sanitization

### 🔄 CI/CD Pipeline

#### **GitHub Actions Integration**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main, production]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Build application
        run: npm run build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
```

#### **Deployment Environments**
- **Production**: `main` branch → `sutra-lfa-navigator.vercel.app`
- **Preview**: Pull requests → `pr-{number}.sutra-lfa-navigator.vercel.app`
- **Development**: Local development → `localhost:3000`

### 📊 Monitoring & Analytics

#### **Vercel Analytics**
- **Performance Metrics**: Page load times, Core Web Vitals
- **User Analytics**: Page views, unique visitors
- **Error Tracking**: Error rates and performance issues
- **Geographic Data**: User location distribution

#### **Custom Monitoring**
```typescript
// Performance monitoring
import { errorLogger } from '@/lib/errorLogger';

// Track API performance
const startTime = Date.now();
const response = await fetch('/api/ai/validate');
const duration = Date.now() - startTime;

errorLogger.info(ErrorCategory.API, 'API request completed', {
  endpoint: '/api/ai/validate',
  duration,
  status: response.status
});
```

### 🚀 Production Deployment Steps

#### **1. Repository Setup**
```bash
# Clone repository
git clone https://github.com/your-org/sutra-lfa-navigator.git
cd sutra-lfa-navigator

# Install dependencies
npm install
```

#### **2. Vercel Project Setup**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Link project
vercel link
```

#### **3. Environment Configuration**
```bash
# Set production environment variables
vercel env add VITE_OPENAI_API_KEY
vercel env add VITE_FIREBASE_API_KEY
vercel env add VITE_FIREBASE_PROJECT_ID
vercel env add VITE_API_KEY
```

#### **4. Deploy to Production**
```bash
# Deploy main branch to production
git checkout main
git push origin main

# Or manually deploy
npm run deploy:prod
```

#### **5. Verify Deployment**
- Check `https://sutra-lfa-navigator.vercel.app`
- Test authentication flow
- Verify API endpoints
- Check console for errors

### 🛠️ Local Development Setup

#### **Development Server**
```bash
# Start frontend only
npm run dev

# Start API server only
npm run dev:api

# Start both servers
npm run dev:all
```

#### **Environment Variables**
```bash
# Copy environment template
cp .env.example .env.local

# Edit with your API keys
# VITE_OPENAI_API_KEY=sk-...
# VITE_FIREBASE_API_KEY=AIza...
# VITE_API_KEY=your-secret-key
```

### 📱 Mobile & PWA Support

#### **Responsive Design**
- **Mobile-First**: Optimized for mobile devices
- **Touch Interface**: Touch-friendly UI components
- **Offline Support**: Service worker for offline functionality

#### **PWA Features (Future)**
- **App Manifest**: Installable web app
- **Service Worker**: Offline caching
- **Push Notifications**: Real-time updates

### 🔧 Performance Optimization

#### **Frontend Optimization**
- **Code Splitting**: Automatic code splitting with React.lazy
- **Tree Shaking**: Unused code elimination
- **Image Optimization**: WebP format and lazy loading
- **Bundle Analysis**: Bundle size monitoring

#### **Backend Optimization**
- **Serverless Functions**: Cold start optimization
- **API Caching**: Response caching for repeated requests
- **Database Indexing**: Optimized database queries
- **CDN Integration**: Global content delivery

### 🚨 Troubleshooting

#### **Common Deployment Issues**

**Build Failures**
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Environment Variable Issues**
```bash
# Verify environment variables
vercel env ls

# Check specific variable
vercel env pull .env.production
```

**API Connection Issues**
```bash
# Test API health
curl https://sutra-lfa-navigator.vercel.app/api/health

# Check server logs
vercel logs
```

#### **Debug Mode**
```bash
# Deploy with debug logging
DEBUG=* npm run deploy:prod

# Check real-time logs
vercel logs --follow
```

### 📈 Scaling Considerations

#### **Vercel Scaling**
- **Automatic Scaling**: Vercel automatically scales based on traffic
- **Serverless Functions**: Each function scales independently
- **Global Edge**: Content delivered from edge locations
- **DDoS Protection**: Built-in DDoS mitigation

#### **Database Scaling**
- **Connection Pooling**: Efficient database connections
- **Read Replicas**: Read-heavy workloads optimization
- **Caching Layer**: Redis for frequently accessed data
- **Backup Strategy**: Automated backups and point-in-time recovery

---

**Built with ❤️ for NGOs and social impact organizations**
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
