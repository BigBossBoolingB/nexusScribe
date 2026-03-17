# Nexus Scribe

Nexus Scribe is a book-writing application powered by AI, designed to help authors craft compelling stories and engage with their audience.

## Features

- **Dashboard Hub**: Seamlessly toggle between **Writer Mode** and **Fan Mode**.
  - **Writer Mode**: Manage your manuscript, use the AI Writing Co-pilot, and track your progress.
  - **Fan Mode**: Engage with your audience through preview drops, polls, and chat.
- **AI Writing Co-pilot**: Get context-aware suggestions, rephrasing, and assistance with plots and characters.
- **Manuscript Editor**: A dedicated space for writing and organizing your chapters.
- **AI Tools**: Access powerful tools like Character Forge, Plot Weaver, World Anvil, and more.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd nexus-scribe
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Setup Environment Variables

Create a `.env.local` file in the root directory and add the necessary environment variables. You will need Firebase and Stripe credentials.

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Stripe Configuration
STRIPE_CREATOR_TIER_PRICE_ID=your_stripe_price_id
STRIPE_PRO_TIER_PRICE_ID=your_stripe_price_id
```

## Running the Application

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

## Other Scripts

- `npm run build`: Build the application for production.
- `npm run start`: Start the production server.
- `npm run lint`: Run ESLint to check for code quality issues.
- `npm run typecheck`: Run TypeScript type checking.
- `npm run genkit:dev`: Start Genkit in development mode.

## Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI (Radix-based)
- **Icons**: Lucide React
- **Backend**: Firebase (Firestore, Auth)
- **AI**: Genkit with Google Generative AI
- **Payments**: Stripe
