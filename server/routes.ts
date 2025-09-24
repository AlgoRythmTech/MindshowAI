import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertIdeaSchema, insertChatMessageSchema } from "@shared/schema";
import { OrchestratorAgent } from "./agents/orchestrator";
import { StrategyAgent } from "./agents/strategy";
import { ResearchAgent } from "./agents/research";
import { TechLeadAgent } from "./agents/techLead";
import { MarketingAgent } from "./agents/marketing";
import { SalesAgent } from "./agents/sales";
import { FinanceAgent } from "./agents/finance";
import { LegalAgent } from "./agents/legal";
import { analyzeIdea } from "./gemini";
import { sendEmail, sendInvestorEmail, sendOutreachEmails } from "./sendgrid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Initialize agents
  const orchestrator = OrchestratorAgent.getInstance();
  const strategyAgent = new StrategyAgent();
  const researchAgent = new ResearchAgent();
  const techLeadAgent = new TechLeadAgent();
  const marketingAgent = new MarketingAgent();
  const salesAgent = new SalesAgent();
  const financeAgent = new FinanceAgent();
  const legalAgent = new LegalAgent();

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Ideas routes
  app.post('/api/ideas', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const ideaData = insertIdeaSchema.parse(req.body);

      const idea = await storage.createIdea(userId, ideaData);

      // Start analysis process
      const analysis = await analyzeIdea(ideaData.description);

      // Create initial agent activity
      await storage.createAgentActivity({
        ideaId: idea.id,
        agentType: 'orchestrator',
        action: 'analyze_idea',
        thinking: 'Analyzing startup idea for market viability and technical feasibility...',
        result: JSON.stringify(analysis),
        status: 'completed'
      });

      res.json({ idea, analysis });
    } catch (error) {
      console.error("Error creating idea:", error);
      res.status(500).json({ message: "Failed to create idea" });
    }
  });

  app.get('/api/ideas', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const ideas = await storage.getIdeasByUser(userId);
      res.json(ideas);
    } catch (error) {
      console.error("Error fetching ideas:", error);
      res.status(500).json({ message: "Failed to fetch ideas" });
    }
  });

  // Agent activities routes
  app.get('/api/activities/recent', isAuthenticated, async (req: any, res) => {
    try {
      const activities = await storage.getRecentActivities(10);
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  app.get('/api/ideas/:ideaId/activities', isAuthenticated, async (req: any, res) => {
    try {
      const { ideaId } = req.params;
      const activities = await storage.getActivitiesByIdea(ideaId);
      res.json(activities);
    } catch (error) {
      console.error("Error fetching idea activities:", error);
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  // Chat routes
  app.get('/api/chat/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const messages = await storage.getChatMessagesByUser(userId, 50);
      res.json(messages.reverse()); // Return in chronological order
    } catch (error) {
      console.error("Error fetching chat messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post('/api/chat/message', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const messageData = insertChatMessageSchema.parse(req.body);

      // Save user message
      const userMessage = await storage.createChatMessage(userId, messageData);

      // Determine which agent should respond
      const message = messageData.message.toLowerCase();
      let agentResponse;
      let agentType = 'orchestrator';

      if (message.includes('email') || message.includes('send')) {
        agentType = 'sales';
        agentResponse = await salesAgent.craftOutreach('potential customers', 'our AI platform');
      } else if (message.includes('code') || message.includes('component') || message.includes('develop')) {
        agentType = 'tech-lead';
        agentResponse = await techLeadAgent.generateCode(messageData.message);
      } else if (message.includes('market') || message.includes('research')) {
        agentType = 'research';
        agentResponse = await researchAgent.analyzeMarket(messageData.message);
      } else if (message.includes('strategy') || message.includes('business')) {
        agentType = 'strategy';
        agentResponse = await strategyAgent.analyzeBusinessModel(messageData.message);
      } else if (message.includes('marketing') || message.includes('campaign')) {
        agentType = 'marketing';
        agentResponse = await marketingAgent.createCampaign('our product', 'target audience');
      } else if (message.includes('finance') || message.includes('cost') || message.includes('revenue')) {
        agentType = 'finance';
        agentResponse = await financeAgent.createFinancialModel('startup', messageData.message);
      } else if (message.includes('legal') || message.includes('compliance')) {
        agentType = 'legal';
        agentResponse = await legalAgent.assessCompliance('startup', messageData.message);
      } else {
        agentResponse = await orchestrator.processRequest(messageData.message);
      }

      // Save agent response
      const agentMessage = await storage.createAgentMessage(
        userId, 
        agentType, 
        agentResponse.message,
        JSON.stringify(agentResponse.thinking)
      );

      res.json({ userMessage, agentMessage, agentResponse });
    } catch (error) {
      console.error("Error processing chat message:", error);
      res.status(500).json({ message: "Failed to process message" });
    }
  });

  // Email routes
  app.post('/api/email/send', isAuthenticated, async (req: any, res) => {
    try {
      const { to, subject, message } = req.body;

      const result = await sendEmail({
        to,
        from: 'demo@axiis.ai',
        subject,
        text: message,
        html: `<p>${message.replace(/\n/g, '<br>')}</p>`
      });

      // Create agent activity for email sending
      await storage.createAgentActivity({
        ideaId: null,
        agentType: 'sales',
        action: 'send_email',
        thinking: `Composing and sending email to ${to}...`,
        result: JSON.stringify(result),
        status: result.success ? 'completed' : 'failed'
      });

      res.json(result);
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ message: "Failed to send email" });
    }
  });

  app.post('/api/email/investor', isAuthenticated, async (req: any, res) => {
    try {
      const { email, pitch } = req.body;

      const result = await sendInvestorEmail(email, pitch);

      await storage.createAgentActivity({
        ideaId: null,
        agentType: 'sales',
        action: 'send_investor_email',
        thinking: `Crafting personalized investor pitch email...`,
        result: JSON.stringify(result),
        status: result.success ? 'completed' : 'failed'
      });

      res.json(result);
    } catch (error) {
      console.error("Error sending investor email:", error);
      res.status(500).json({ message: "Failed to send investor email" });
    }
  });

  app.post('/api/email/outreach', isAuthenticated, async (req: any, res) => {
    try {
      const { contacts, product } = req.body;

      const results = await sendOutreachEmails(contacts, product);

      await storage.createAgentActivity({
        ideaId: null,
        agentType: 'sales',
        action: 'send_outreach_campaign',
        thinking: `Sending personalized outreach emails to ${contacts.length} prospects...`,
        result: JSON.stringify(results),
        status: 'completed'
      });

      res.json(results);
    } catch (error) {
      console.error("Error sending outreach emails:", error);
      res.status(500).json({ message: "Failed to send outreach emails" });
    }
  });

  // Code generation routes
  app.post('/api/code/generate', isAuthenticated, async (req: any, res) => {
    try {
      const { specification } = req.body;

      const agentResponse = await techLeadAgent.generateCode(specification);

      await storage.createAgentActivity({
        ideaId: null,
        agentType: 'tech-lead',
        action: 'generate_code',
        thinking: `Analyzing requirements and generating code...`,
        result: JSON.stringify(agentResponse.result),
        status: 'completed'
      });

      res.json(agentResponse);
    } catch (error) {
      console.error("Error generating code:", error);
      res.status(500).json({ message: "Failed to generate code" });
    }
  });

  // Full-stack app builder endpoint
  app.post('/api/app/build', isAuthenticated, async (req: any, res) => {
    try {
      const { name, description, features, techStack } = req.body;

      // Generate comprehensive app using orchestrator
      const appSpec = `Build a complete ${techStack} application called "${name}".

Description: ${description}

Features required:
${features.map((f: string) => `- ${f}`).join('\n')}

Tech Stack: ${techStack}

Please generate:
1. Complete file structure
2. Frontend components
3. Backend API routes
4. Database schema
5. Configuration files
6. Documentation`;

      const orchestratorResponse = await orchestrator.processRequest(appSpec);

      // Get tech lead to generate actual code files
      const codeResponse = await techLeadAgent.generateCode(`Create a complete ${techStack} application with the following structure: ${appSpec}`);

      // Generate multiple files
      const files: Record<string, string> = {
        'README.md': `# ${name}\n\n${description}\n\n## Features\n${features.map((f: string) => `- ${f}`).join('\n')}\n\n## Tech Stack\n- ${techStack}\n\n## Setup Instructions\n1. npm install\n2. npm run dev`,
        'package.json': JSON.stringify({
          name: name.toLowerCase().replace(/\s+/g, '-'),
          version: '1.0.0',
          description,
          main: 'index.js',
          scripts: {
            dev: 'npm run dev',
            build: 'npm run build',
            start: 'npm start'
          },
          dependencies: {
            react: '^18.0.0',
            'react-dom': '^18.0.0',
            express: '^4.18.0'
          }
        }, null, 2),
        'src/App.jsx': codeResponse.code || codeResponse.result?.code || `import React from 'react';\n\nfunction App() {\n  return (\n    <div className="min-h-screen bg-gray-100">\n      <h1 className="text-3xl font-bold text-center py-8">${name}</h1>\n      <p className="text-center text-gray-600">${description}</p>\n    </div>\n  );\n}\n\nexport default App;`,
        'server/index.js': `const express = require('express');\nconst app = express();\nconst PORT = process.env.PORT || 5000;\n\napp.use(express.json());\n\napp.get('/api/health', (req, res) => {\n  res.json({ message: '${name} API is running!' });\n});\n\napp.listen(PORT, () => {\n  console.log(\`Server running on port \${PORT}\`);\n});`
      };

      const buildPlan = `🚀 ${name} Build Plan

1. **Project Structure**
   - Frontend: ${techStack} application
   - Backend: Express.js API server
   - Database: Ready for integration

2. **Generated Files**
   - README.md: Project documentation
   - package.json: Dependencies and scripts
   - src/App.jsx: Main React component
   - server/index.js: Express server

3. **Features Implementation**
${features.map((f: string, i: number) => `   ${i + 1}. ${f}`).join('\n')}

4. **Next Steps**
   - Review generated code
   - Install dependencies: npm install
   - Start development: npm run dev
   - Customize features as needed

Agent Coordination:
- Orchestrator: ${orchestratorResponse.message.substring(0, 100)}...
- Tech Lead: Generated core application structure
- Ready for deployment on Replit!`;

      res.json({
        files,
        plan: buildPlan,
        orchestratorResponse,
        codeResponse
      });
    } catch (error) {
      console.error("Error building app:", error);
      res.status(500).json({ message: "Failed to build app" });
    }
  });

  // MVP routes
  app.get('/api/ideas/:ideaId/mvp', isAuthenticated, async (req: any, res) => {
    try {
      const { ideaId } = req.params;
      const mvp = await storage.getMVPByIdea(ideaId);
      res.json(mvp);
    } catch (error) {
      console.error("Error fetching MVP:", error);
      res.status(500).json({ message: "Failed to fetch MVP" });
    }
  });

  app.post('/api/ideas/:ideaId/mvp', isAuthenticated, async (req: any, res) => {
    try {
      const { ideaId } = req.params;
      const { code, preview, techStack } = req.body;

      const mvp = await storage.createMVP(ideaId, code, preview, techStack);

      await storage.createAgentActivity({
        ideaId,
        agentType: 'tech-lead',
        action: 'create_mvp',
        thinking: `Building MVP based on requirements...`,
        result: JSON.stringify({ mvpId: mvp.id }),
        status: 'completed'
      });

      res.json(mvp);
    } catch (error) {
      console.error("Error creating MVP:", error);
      res.status(500).json({ message: "Failed to create MVP" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket setup for real-time agent communication
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws: WebSocket) => {
    console.log('WebSocket client connected');

    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());

        if (message.type === 'agent_request') {
          // Process agent request and send thinking process
          ws.send(JSON.stringify({
            type: 'agent_thinking',
            agentType: message.agentType,
            step: 'Analyzing request...',
            status: 'thinking'
          }));

          // Simulate processing delay
          setTimeout(() => {
            ws.send(JSON.stringify({
              type: 'agent_thinking',
              agentType: message.agentType,
              step: 'Processing with AI...',
              status: 'thinking'
            }));
          }, 1000);

          setTimeout(() => {
            ws.send(JSON.stringify({
              type: 'agent_response',
              agentType: message.agentType,
              response: 'Task completed successfully!',
              status: 'completed'
            }));
          }, 3000);
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  return httpServer;
}