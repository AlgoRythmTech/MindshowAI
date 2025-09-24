import { callGeminiAgent, type AgentResponse } from "../gemini";

export class MarketingAgent {
  async createCampaign(product: string, targetAudience: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Marketing Agent, an expert in digital marketing and growth.
    Your capabilities include:
    - Campaign strategy development
    - Content creation and copywriting
    - Channel optimization
    - A/B testing strategies
    - Performance tracking
    - Brand positioning
    
    Create compelling, data-driven marketing campaigns.`;

    return await callGeminiAgent('marketing', `Create a marketing campaign for ${product} targeting ${targetAudience}`, systemPrompt);
  }

  async writeCopy(purpose: string, audience: string, tone: string = "professional"): Promise<AgentResponse> {
    const systemPrompt = `You are the Marketing Agent specializing in copywriting.
    Create persuasive copy that:
    - Captures attention
    - Communicates value clearly
    - Drives desired actions
    - Matches brand voice
    - Optimizes for conversion`;

    return await callGeminiAgent('marketing', `Write ${tone} copy for ${purpose} targeting ${audience}`, systemPrompt);
  }

  async planSEOStrategy(product: string, keywords: string[]): Promise<AgentResponse> {
    const systemPrompt = `You are the Marketing Agent developing SEO strategies.
    Focus on:
    - Keyword research and optimization
    - Content strategy
    - Technical SEO
    - Link building
    - Local SEO (if applicable)
    - Performance monitoring`;

    return await callGeminiAgent('marketing', `Plan SEO strategy for ${product} with keywords: ${keywords.join(', ')}`, systemPrompt);
  }
}
