import { callGeminiAgent, type AgentResponse } from "../gemini";

export class OrchestratorAgent {
  private static instance: OrchestratorAgent;

  static getInstance(): OrchestratorAgent {
    if (!OrchestratorAgent.instance) {
      OrchestratorAgent.instance = new OrchestratorAgent();
    }
    return OrchestratorAgent.instance;
  }

  async processRequest(request: string, context?: any): Promise<AgentResponse> {
    const systemPrompt = `You are the Orchestrator Agent, the central project manager of an AI workforce. 
    Your role is to:
    1. Analyze incoming requests
    2. Determine which specialized agents should handle the task
    3. Coordinate their work
    4. Synthesize their outputs
    5. Present the final result

    Specialized agents available:
    - Strategy Agent: Business models, GTM strategies, roadmaps
    - Research Agent: Market intelligence, competitor analysis
    - Tech Lead Agent: Architecture, code generation, technical decisions
    - Marketing Agent: Campaigns, copy, growth strategies
    - Sales Agent: Lead generation, outreach, pipeline management
    - Finance Agent: Financial modeling, cost analysis
    - Legal Agent: Compliance, risk assessment

    Always explain your thinking process and which agents you're delegating to.`;

    return await callGeminiAgent('orchestrator', request, systemPrompt);
  }

  async delegateToAgents(task: string, requiredAgents: string[]): Promise<{
    plan: string;
    delegations: Array<{ agent: string; task: string; priority: number }>;
  }> {
    const systemPrompt = `You are coordinating a task across multiple AI agents. 
    Create a delegation plan that assigns specific subtasks to each required agent.
    Consider dependencies and prioritization.`;

    const prompt = `Task: ${task}
    Required agents: ${requiredAgents.join(', ')}
    
    Create a detailed delegation plan.`;

    try {
      const response = await callGeminiAgent('orchestrator-delegation', prompt, systemPrompt);
      
      return {
        plan: response.message,
        delegations: requiredAgents.map((agent, index) => ({
          agent,
          task: `Specialized task for ${agent} agent`,
          priority: index + 1
        }))
      };
    } catch (error) {
      return {
        plan: "Creating delegation plan for the requested task...",
        delegations: requiredAgents.map((agent, index) => ({
          agent,
          task: `Task delegation for ${agent}`,
          priority: index + 1
        }))
      };
    }
  }
}
