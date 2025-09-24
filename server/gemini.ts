import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "AIzaSyDKzgY7nnE0Sz8Jaym-n4LuPYNko-WTZPQ"
});

export interface AgentThinking {
  step: string;
  status: 'thinking' | 'completed' | 'failed';
  details?: string;
}

export interface AgentResponse {
  message: string;
  thinking: AgentThinking[];
  action?: string;
  result?: any;
}

export async function callGeminiAgent(
  agentType: string,
  prompt: string,
  systemPrompt: string
): Promise<AgentResponse> {
  try {
    const thinking: AgentThinking[] = [
      { step: "Analyzing request...", status: 'thinking' },
      { step: "Processing with specialized knowledge...", status: 'thinking' },
      { step: "Generating response...", status: 'thinking' }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            message: { type: "string" },
            action: { type: "string" },
            thinking_process: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  step: { type: "string" },
                  details: { type: "string" }
                }
              }
            },
            result: {
              type: "object",
              properties: {
                data: { type: "string" }
              }
            }
          },
          required: ["message"]
        }
      },
      contents: prompt,
    });

    const rawJson = response.text;
    if (!rawJson) {
      throw new Error("Empty response from Gemini");
    }

    const data = JSON.parse(rawJson);
    
    // Update thinking steps with actual response
    const actualThinking: AgentThinking[] = data.thinking_process?.map((step: any) => ({
      step: step.step,
      status: 'completed' as const,
      details: step.details
    })) || thinking.map(t => ({ ...t, status: 'completed' as const }));

    return {
      message: data.message,
      thinking: actualThinking,
      action: data.action,
      result: data.result
    };
  } catch (error) {
    console.error(`Gemini API error for ${agentType}:`, error);
    
    return {
      message: "I encountered an issue processing your request. Let me try a different approach.",
      thinking: [
        { step: "Analyzing request...", status: 'completed' },
        { step: "API connection failed", status: 'failed', details: error instanceof Error ? error.message : 'Unknown error' },
        { step: "Switching to fallback response", status: 'completed' }
      ],
      action: "fallback_response"
    };
  }
}

export async function generateCode(prompt: string): Promise<{ code: string; explanation: string }> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: "You are a senior software engineer. Generate clean, production-ready code with explanations.",
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            code: { type: "string" },
            explanation: { type: "string" },
            tech_stack: { type: "string" }
          },
          required: ["code", "explanation"]
        }
      },
      contents: `Generate code for: ${prompt}`,
    });

    const data = JSON.parse(response.text || "{}");
    return {
      code: data.code || "// Code generation failed",
      explanation: data.explanation || "Unable to generate explanation"
    };
  } catch (error) {
    return {
      code: "// Code generation temporarily unavailable",
      explanation: "The code generation service is currently experiencing issues."
    };
  }
}

export async function analyzeIdea(idea: string): Promise<{
  analysis: string;
  marketViability: number;
  technicalFeasibility: number;
  recommendations: string[];
}> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: "You are a business analyst and startup advisor. Provide detailed analysis of startup ideas.",
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            analysis: { type: "string" },
            market_viability: { type: "number" },
            technical_feasibility: { type: "number" },
            recommendations: {
              type: "array",
              items: { type: "string" }
            }
          },
          required: ["analysis", "market_viability", "technical_feasibility", "recommendations"]
        }
      },
      contents: `Analyze this startup idea: ${idea}`,
    });

    const data = JSON.parse(response.text || "{}");
    return {
      analysis: data.analysis || "Analysis unavailable",
      marketViability: data.market_viability || 5,
      technicalFeasibility: data.technical_feasibility || 5,
      recommendations: data.recommendations || []
    };
  } catch (error) {
    return {
      analysis: "Unable to analyze idea at this time.",
      marketViability: 5,
      technicalFeasibility: 5,
      recommendations: ["Please try again later"]
    };
  }
}
