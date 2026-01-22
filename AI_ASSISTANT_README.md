# SUTRA AI Assistant Layer

This AI Assistant Layer helps NGOs design better Logical Frameworks (LFA) by providing intelligent suggestions and refinements for different sections of their projects.

## Features

- **Text Refinement**: Improves clarity, structure, and professionalism of LFA content
- **Smart Suggestions**: Provides contextual suggestions based on section type and NGO context
- **Logic Chain Validation**: Flags missing connections between activities, outputs, outcomes, and goals
- **Indicator Recommendations**: Suggests relevant indicators for outcomes and outputs
- **Fallback Mode**: Works without API keys using intelligent mock responses

## API Endpoint

### POST `/api/ai/refine`

Refines LFA section text using AI assistance.

#### Request Body

```json
{
  "sectionType": "goal | outcome | output | activity | indicator | reflection",
  "userText": "string",
  "ngoContext": {
    "domain": "string",
    "geography": "string", 
    "scale": "string"
  }
}
```

#### Response

```json
{
  "refinedText": "string",
  "suggestions": ["string"],
  "logicWarnings": ["string"]
}
```

## Setup

### 1. Environment Configuration

Add your OpenAI API key to the `.env` file:

```bash
# Get your API key from https://platform.openai.com/api-keys
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

### 2. Start the Development Servers

Run both the frontend and API server:

```bash
# Start both servers simultaneously
npm run dev:all

# Or start them separately
npm run dev          # Frontend (Vite)
npm run dev:api      # API Server (Express)
```

The API will be available at `http://localhost:3001` and the frontend at `http://localhost:3000`.

### 3. Test the API

```bash
# Test the API endpoint
node test-api.js
```

## Usage in Components

The `AIAssistant` component can be used in any React component:

```tsx
import { AIAssistant } from '@/components/AIAssistant';

<AIAssistant
  currentAnswer="Your current text"
  questionContext="What this section is about"
  sectionType="outcome"
  ngoContext={{
    domain: "Education",
    geography: "Rural Kenya", 
    scale: "Community"
  }}
  onSuggestion={(refinedText) => {
    // Handle the refined text
    setValue(refinedText);
  }}
/>
```

## Section Types

The AI assistant provides specialized suggestions for each LFA section:

- **Goal**: High-level, inspiring, long-term objectives
- **Outcome**: Changes in behavior, condition, or status
- **Output**: Tangible products, services, or deliverables  
- **Activity**: Specific actions that will be implemented
- **Indicator**: Specific, measurable, and time-bound metrics
- **Reflection**: Insights and lessons learned

## AI Behavior

The AI assistant acts as an **assistive copilot** that:

- ✅ Improves clarity and structure
- ✅ Suggests 1-2 relevant indicators
- ✅ Flags missing logic connections
- ✅ Maintains user intent
- ❌ Does not introduce new goals
- ❌ Does not hallucinate information
- ❌ Does not fundamentally change user intent

## Fallback Mode

If no OpenAI API key is configured, the system uses intelligent mock responses that:

- Provide basic text improvements
- Offer section-specific suggestions
- Generate relevant warnings based on content analysis
- Maintain the same API interface for seamless integration

## Health Check

Check if the API server is running:

```bash
curl http://localhost:3001/api/health
```

## Error Handling

The API provides detailed error messages for:

- Invalid request structure
- Missing required fields
- Invalid section types
- Internal server errors
- API service failures

All errors include appropriate HTTP status codes and descriptive messages.
