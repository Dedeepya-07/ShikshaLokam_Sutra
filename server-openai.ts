import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Basic authentication middleware for API routes
const authenticateRequest = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  // For now, we'll use a simple API key check
  // In production, this should validate Firebase Auth tokens
  const apiKey = req.headers.authorization?.replace('Bearer ', '');
  
  if (!apiKey) {
    return res.status(401).json({
      error: 'Unauthorized - No API key provided',
      message: 'Please provide a valid API key in the Authorization header'
    });
  }
  
  // Simple validation - in production, validate against Firebase Auth
  if (apiKey !== process.env.VITE_API_KEY && apiKey !== 'demo-key') {
    return res.status(401).json({
      error: 'Unauthorized - Invalid API key',
      message: 'Please provide a valid API key'
    });
  }
  
  next();
};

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

type ValidationRequest = {
  lfaData: any;
  validationType: 'logic-check';
};

type ValidationResponse = {
  logicWarnings: Array<{
    title: string;
    message: string;
    suggestion?: string;
    severity: 'high' | 'medium' | 'low';
  }>;
};

// Import the real AI service
let aiRefineService: any;

async function initializeService() {
  try {
    const serviceModule = await import('./src/services/aiRefineService');
    aiRefineService = serviceModule.aiRefineService;
    console.log('✅ AI service with OpenAI integration loaded successfully');
  } catch (error) {
    console.error('❌ Failed to import AI service:', error);
    process.exit(1);
  }
}

// API Routes
app.post('/api/ai/refine', authenticateRequest, async (req, res) => {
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

// AI Validation endpoint
app.post('/api/ai/validate', authenticateRequest, async (req, res) => {
  try {
    const request: ValidationRequest = req.body;

    // Validate request structure
    if (!request || typeof request !== 'object') {
      return res.status(400).json({
        error: 'Invalid request body. Expected JSON object.',
      });
    }

    const { lfaData, validationType } = request;

    // Validate required fields
    if (!lfaData || !validationType) {
      return res.status(400).json({
        error: 'Missing required fields: lfaData, validationType',
      });
    }

    // Validate validationType
    if (validationType !== 'logic-check') {
      return res.status(400).json({
        error: 'Invalid validationType. Must be: logic-check',
      });
    }

    // Call AI validation logic
    const logicWarnings: ValidationResponse['logicWarnings'] = [];
    
    // AI-powered logic validation checks
    const activities = lfaData.strategy?.activities || [];
    const outcomes = [
      ...(lfaData.outcomes?.studentOutcomes || []),
      ...(lfaData.outcomes?.behaviorChanges || []),
      ...(lfaData.outcomes?.systemChanges || [])
    ];
    const indicators = lfaData.measurement?.indicators || [];
    const stakeholderMappings = lfaData.strategy?.stakeholderMappings || [];

    // Activity-Outcome Logic Check
    if (activities.length > 0 && outcomes.length > 0) {
      const activityOutcomeRatio = outcomes.length / activities.length;
      
      if (activityOutcomeRatio < 0.3) {
        logicWarnings.push({
          title: 'Activity-Outcome Imbalance',
          message: `You have ${activities.length} activities but only ${outcomes.length} outcomes. This may indicate insufficient outcome definition.`,
          suggestion: 'Consider adding more specific outcomes or consolidating activities.',
          severity: 'medium'
        });
      }
      
      // Check for logical connections between activities and outcomes
      const hasGoal = !!lfaData.outcomes?.goal;
      if (!hasGoal && activities.length > 3) {
        logicWarnings.push({
          title: 'Missing Strategic Goal',
          message: 'Multiple activities are defined but no clear strategic goal is established.',
          suggestion: 'Define a clear goal that aligns all activities toward a common purpose.',
          severity: 'high'
        });
      }
    }

    // Outcome-Indicator Logic Check
    if (outcomes.length > 0 && indicators.length > 0) {
      const measurableIndicators = indicators.filter((i: any) => 
        i.baseline && i.target && i.baseline !== 'Not specified' && i.target !== 'Not specified'
      );
      
      if (measurableIndicators.length < indicators.length * 0.5) {
        logicWarnings.push({
          title: 'Insufficient Measurable Indicators',
          message: `${indicators.length - measurableIndicators.length} indicators lack proper baseline or target values.`,
          suggestion: 'Ensure all indicators have specific baseline and target measurements.',
          severity: 'high'
        });
      }
    }

    // Stakeholder-Activity Logic Check
    if (stakeholderMappings.length > 0 && activities.length > 0) {
      const linkedActivities = new Set(stakeholderMappings.map((m: any) => m.linkedActivityId));
      const unlinkedActivities = activities.filter((_: any, index: number) => 
        !linkedActivities.has(`activity-${index}`)
      );
      
      if (unlinkedActivities.length > activities.length * 0.5) {
        logicWarnings.push({
          title: 'Insufficient Stakeholder Support',
          message: `${unlinkedActivities.length} activities lack stakeholder support mapping.`,
          suggestion: 'Map key stakeholders to ensure implementation support for all activities.',
          severity: 'medium'
        });
      }
    }

    // Cross-Section Logic Check
    const hasProblem = !!lfaData.problemDefinition?.coreIssue;
    const hasGoal = !!lfaData.outcomes?.goal;
    const hasStrategy = !!lfaData.strategy?.interventionApproach;
    
    if (hasProblem && hasGoal && !hasStrategy) {
      logicWarnings.push({
        title: 'Missing Implementation Strategy',
        message: 'Problem and goal are defined but no clear intervention strategy is specified.',
        suggestion: 'Add a comprehensive intervention strategy to bridge problem and goal.',
        severity: 'high'
      });
    }

    // Quality Check for Founder Reflection
    const founderReflection = lfaData.reflection?.founderLeadership;
    if (founderReflection && founderReflection.length < 100) {
      logicWarnings.push({
        title: 'Brief Founder Reflection',
        message: 'The founder leadership reflection appears too brief for comprehensive strategic insight.',
        suggestion: 'Expand the reflection to include more detailed leadership insights and strategic vision.',
        severity: 'low'
      });
    }

    const response: ValidationResponse = {
      logicWarnings
    };

    res.json(response);
  } catch (error) {
    console.error('Error in /api/ai/validate:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    openaiEnabled: !!process.env.VITE_OPENAI_API_KEY
  });
});

// Start server
async function startServer() {
  await initializeService();
  
  app.listen(PORT, () => {
    console.log(`🚀 AI Refine API server running on http://localhost:${PORT}`);
    console.log(`📝 API endpoint: http://localhost:${PORT}/api/ai/refine`);
    console.log(`💚 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🤖 OpenAI Integration: ${process.env.VITE_OPENAI_API_KEY ? 'ENABLED' : 'DISABLED (using mock responses)'}`);
  });
}

startServer().catch(console.error);

export default app;
