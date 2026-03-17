# Nexus Scribe

Nexus Scribe is a cutting-edge book-writing application powered by AI, designed to help authors craft compelling stories, manage complex world-building, and engage directly with their audience through a unified platform.

## Features

### Core Workspace
- **Dashboard Hub**: A centralized command center with a seamless toggle between **Writer Mode** and **Fan Mode**.
  - **Writer Mode**: Focus on creation with access to the manuscript tree, live AI sidebar, and progress tracking.
  - **Fan Mode**: Switch to "Watch" mode to see real-time engagement, polls, and community feedback.
- **Dynamic Manuscript Editor**: A robust editing environment with a navigable chapter tree, integrated scene cards, and real-time Firestore persistence. Features include 'Burnout Shield' (micro-goals, voice-only mode) and 'Fork Manager' for parallel drafts.

### AI Writing & Analysis
- **AI Writing Co-pilot**: An omnipresent AI assistant (voice/text) providing context-aware suggestions, intelligent rephrasing, and dynamic plot/character help.
- **Style Mimic**: Adapts the AI's output to specific authorial voices based on user-provided samples.
- **Advanced Narrative Analysis**: Deep structural and stylistic analysis offering 'plot rescue', 'pacing pulse' evaluation, cliché detection, and a 'sensitivity radar'.

### Creative Tools
- **Character Forge**: Generate rich, context-aware characters with detailed backstories and relationship graphs.
- **Plot Weaver**: Interactive tool for generating structured narrative scenarios (3-Act, 6-Act, Hero's Journey, etc.).
- **Storyboard Canvas**: AI-driven generation of visual scene panels, exportable as GIF/PNG.
- **Audio Lab**: Generate high-quality text-to-speech for character dialogues and audiobook snippets.
- **Book Cover Generator**: Design professional-grade book covers using generative AI.

### Data & Engagement
- **Intelligent Ingestion**: AI-powered OCR and transcription for ingesting PDFs, notes, and voice memos into indexed story elements.
- **World Connector & Market Oracle**: Processes live trends (X Firehose), weather, and market data (Goodreads/Amazon) to suggest timely story ripples and strategic developments.
- **Fan Engagement Platform**: Features 'Preview Drops' (timed chapters), 'Fan-vote Overlays' (polls), 'Chat Circles', and a 'Tip Jar' for monetization.

## Project Documentation

Detailed technical documentation and blueprints can be found in the `docs/` directory:
- [App Blueprint](./docs/blueprint.md): Comprehensive feature breakdown and style guidelines.
- [Backend Specification](./docs/backend.json): JSON entity representing system architecture and data structures.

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

# AI Configuration (Optional for local dev)
GOOGLE_GENAI_API_KEY=your_google_ai_key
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
- `npm run genkit:dev`: Start Genkit in development mode to test AI flows.

## Tech Stack

- **Framework**: Next.js 15 (Turbopack enabled)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI (Radix-based)
- **Icons**: Lucide React
- **Backend**: Firebase (Firestore, Auth, App Hosting)
- **AI**: Genkit with Google Generative AI
- **Payments**: Stripe Integration
