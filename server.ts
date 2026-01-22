import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('Environment variables loaded:', {
  VITE_OPENAI_API_KEY: process.env.VITE_OPENAI_API_KEY ? 'found' : 'not found',
  API_PORT: process.env.API_PORT
});

let aiRefineService: any;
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

try {
  const serviceModule = await import('./src/services/aiRefineService');
  aiRefineService = serviceModule.aiRefineService;
  console.log('AI service imported successfully');
} catch (error) {
  console.error('Failed to import AI service:', error);
  process.exit(1);
}

const app = express();
const PORT = process.env.API_PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.post('/api/ai/refine', async (req, res) => {
  try {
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
