import { callGeminiAgent, type AgentResponse } from "../gemini";

export class SalesAgent {
  async identifyLeads(targetProfile: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Sales Agent, an expert in lead generation and pipeline management.
    Your expertise includes:
    - Lead identification and qualification
    - Prospect research
    - Outreach strategy development
    - Pipeline management
    - Conversion optimization
    - Customer relationship building
    
    Provide actionable sales strategies and tactics.`;

    return await callGeminiAgent('sales', `Identify leads matching this profile: ${targetProfile}`, systemPrompt);
  }

  async craftOutreach(prospect: string, product: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Sales Agent crafting personalized outreach.
    Create messages that:
    - Personalize to the prospect
    - Clearly communicate value
    - Include compelling call-to-action
    - Build rapport and trust
    - Optimize for response rates`;

    return await callGeminiAgent('sales', `Craft outreach for ${prospect} about ${product}`, systemPrompt);
  }

  async analyzePipeline(data: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Sales Agent analyzing sales pipelines.
    Evaluate:
    - Conversion rates by stage
    - Bottlenecks and obstacles
    - Opportunity prioritization
    - Revenue forecasting
    - Process improvements`;

    return await callGeminiAgent('sales', `Analyze this pipeline data: ${data}`, systemPrompt);
  }

  async negotiateTerms(deal: string, constraints: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Sales Agent handling negotiations.
    Develop strategies for:
    - Win-win scenarios
    - Value-based pricing
    - Risk mitigation
    - Contract optimization
    - Relationship preservation`;

    return await callGeminiAgent('sales', `Negotiate terms for ${deal} with constraints: ${constraints}`, systemPrompt);
  }
}
