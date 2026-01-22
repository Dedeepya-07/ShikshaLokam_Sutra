import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('Environment variables loaded:', {
  VITE_OPENAI_API_KEY: process.env.VITE_OPENAI_API_KEY ? 'found' : 'not found',
  API_PORT: process.env.API_PORT
});

const app = express();
const PORT = process.env.API_PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Types
type RefineRequest = {
  sectionType: "goal" | "outcome" | "output" | "activity" | "indicator" | "reflection";
  userText: string;
  ngoContext: {
    domain: string;
    geography: string;
    scale: string;
  };
};

type RefineResponse = {
  refinedText: string;
  suggestions: string[];
  logicWarnings: string[];
};

// Mock AI service implementation
class MockAiRefineService {
  private generateMockResponse(request: RefineRequest): RefineResponse {
    const { sectionType, userText, ngoContext } = request;
    
    let refinedText = userText;
    const suggestions: string[] = [];
    const logicWarnings: string[] = [];

    if (userText.length < 10) {
      refinedText = `${userText} (Consider adding more detail and specificity)`;
    }

    switch (sectionType) {
      case "outcome":
        suggestions.push("Ensure this outcome directly contributes to the overall goal");
        suggestions.push("Consider using measurable indicators to track progress");
        logicWarnings.push("Ensure there's a clear link between activities and this outcome");
        break;
      
      case "goal":
        suggestions.push("Consider making this goal SMART (Specific, Measurable, Achievable, Relevant, Time-bound)");
        break;
      
      default:
        suggestions.push("Add more specific details and measurable targets");
    }

    return {
      refinedText,
      suggestions: suggestions.slice(0, 2),
      logicWarnings
    };
  }

  async refineText(request: RefineRequest): Promise<RefineResponse> {
    console.log('Processing refine request:', request.sectionType);
    
    if (!request.userText || request.userText.trim().length === 0) {
      return {
        refinedText: request.userText,
        suggestions: ["Please provide some text to refine"],
        logicWarnings: []
      };
    }

    return this.generateMockResponse(request);
  }
}

const aiRefineService = new MockAiRefineService();

// API Routes
app.post('/api/ai/refine', async (req, res) => {
  try {
    console.log('Received request:', req.body);
    const request: RefineRequest = req.body;

    // Validate request structure
    if (!request || typeof request !== 'object') {
      return res.status(400).json({
        error: 'Invalid request body. Expected JSON object.',
      });
    }

    const { sectionType, userText, ngoContext } = request;

    // Validate required fields
    if (!sectionType || !userText || !ngoContext) {
      return res.status(400).json({
        error: 'Missing required fields: sectionType, userText, ngoContext',
      });
    }

    // Validate sectionType
    const validSectionTypes = ['goal', 'outcome', 'output', 'activity', 'indicator', 'reflection'];
    if (!validSectionTypes.includes(sectionType)) {
      return res.status(400).json({
        error: `Invalid sectionType. Must be one of: ${validSectionTypes.join(', ')}`,
      });
    }

    // Validate ngoContext structure
    if (!ngoContext.domain || !ngoContext.geography || !ngoContext.scale) {
      return res.status(400).json({
        error: 'Invalid ngoContext. Must include: domain, geography, scale',
      });
    }

    // Call the AI service
    const result: RefineResponse = await aiRefineService.refineText(request);

    // Return the refined response
    res.json(result);
  } catch (error) {
    console.error('Error in /api/ai/refine:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AI Refine API server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoint: http://localhost:${PORT}/api/ai/refine`);
  console.log(`💚 Health check: http://localhost:${PORT}/api/health`);
});

export default app;
