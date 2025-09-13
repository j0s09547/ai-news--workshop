# AI News Hub

A responsive news web application featuring the latest developments in AI, Technology, Startups, Funding, and Machine Learning.

## Features

- **Responsive Design**: Seamlessly adapts to any screen size
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **News Categories**: AI, Technology, Startups, Funding, Machine Learning
- **Article Pages**: Detailed view with AI-generated summaries
- **AI Chatbot**: Interactive chatbot for article-specific questions (UI ready)
- **Beautiful Design**: Modern gradient backgrounds and smooth animations

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── ui/            # shadcn/ui components
│   └── NewsCard.tsx   # News card component
├── data/              # Mock data
│   └── mockData.ts    # Sample articles
├── lib/               # Utilities
│   └── utils.ts       # Helper functions
└── types/             # TypeScript types
    └── index.ts       # Type definitions
```

## Features Overview

### Main Page
- Displays 20 news cards in a responsive grid
- Each card shows cover image, title, publisher info, and AI-generated summary
- Smooth hover animations and transitions
- Category badges with color coding

### Article Page
- Full article view with cover image
- Publisher information with logo
- AI-generated detailed summary (2 paragraphs)
- "Why it Matters" section tailored for AI enthusiasts
- "Read Original" button linking to source
- AI chatbot button (UI ready for future integration)

### Responsive Design
- Mobile-first approach
- Grid layouts that adapt to screen size
- Optimized typography and spacing
- Touch-friendly interactions

## Phase 2 - Backend Integration Setup ✅

Phase 2 is now complete! The project is configured with all external services:

### ✅ **Configured Services:**
- **MongoDB**: Connection utility ready with Mongoose
- **News API**: Client configured for authenticated requests
- **Google GenAI**: SDK configured with Gemini 2.0 Flash model
- **Environment Variables**: All API keys and connection strings set up

### 🔧 **Testing & Verification:**
- **API Endpoint**: `/api/test-connections` - Test all service connections
- **Test Script**: `npm run test-connections` - Standalone connection testing
- **Environment Validation**: Automatic validation of required variables

### 📦 **New Dependencies Added:**
- `mongoose` - MongoDB object modeling
- `newsapi` - Official News API client
- `@google/generative-ai` - Google GenAI SDK
- `dotenv` - Environment variable management

## Future Integrations

Phase 3 will include:

- **Data Modeling**: MongoDB schemas and models
- **API Implementation**: Real-time news fetching and processing
- **AI Integration**: Dynamic content generation
- **Functional Chatbot**: Article-specific AI chat
- **User Authentication**: Personalized news feeds
- **Search and Filtering**: Advanced content discovery

## Development Notes

- All images are configured for external domains in `next.config.ts`
- Mock data includes comprehensive article information
- Components are fully typed with TypeScript
- Responsive design tested across multiple breakpoints
- Accessibility considerations implemented

## License

This project is for educational and demonstration purposes.
