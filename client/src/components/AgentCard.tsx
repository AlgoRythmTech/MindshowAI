import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";

interface AgentCardProps {
  name: string;
  type: string;
  description: string;
  icon: string;
  color: string;
  status: string;
}

const statusMessages: Record<string, string[]> = {
  orchestrator: [
    "Analyzing market viability...",
    "Coordinating agent tasks...",
    "Synthesizing team outputs...",
    "Planning execution strategy..."
  ],
  strategy: [
    "Developing GTM strategy...",
    "Analyzing business model...",
    "Creating roadmap...",
    "Assessing market position..."
  ],
  research: [
    "Scanning competitor data...",
    "Analyzing market trends...",
    "Researching industry insights...",
    "Gathering market intelligence..."
  ],
  "tech-lead": [
    "Designing architecture...",
    "Generating code...",
    "Optimizing performance...",
    "Reviewing technical specs..."
  ],
  marketing: [
    "Crafting ad copy...",
    "Planning campaigns...",
    "Analyzing user behavior...",
    "Optimizing conversion..."
  ],
  sales: [
    "Identifying prospects...",
    "Crafting outreach emails...",
    "Analyzing pipeline...",
    "Qualifying leads..."
  ],
  finance: [
    "Building financial model...",
    "Calculating projections...",
    "Analyzing costs...",
    "Forecasting revenue..."
  ],
  legal: [
    "Checking compliance...",
    "Reviewing contracts...",
    "Assessing risks...",
    "Analyzing regulations..."
  ]
};

export default function AgentCard({ name, type, description, icon, color, status }: AgentCardProps) {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const messages = statusMessages[type] || ["Processing..."];
    setCurrentMessage(messages[0]);

    const interval = setInterval(() => {
      setMessageIndex((prev) => {
        const next = (prev + 1) % messages.length;
        setCurrentMessage(messages[next]);
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [type]);

  const isActive = status === "active";
  const statusColor = {
    active: "green-500",
    thinking: "blue-500",
    researching: "purple-500",
    coding: "emerald-500",
    creating: "pink-500",
    prospecting: "orange-500",
    calculating: "yellow-500",
    reviewing: "red-500"
  }[status] || "gray-500";

  return (
    <Card className={`floating-card ${isActive ? 'agent-status-active' : ''}`} data-testid={`card-agent-${type}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white" data-testid={`text-agent-name-${type}`}>{name}</h3>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 bg-${statusColor} rounded-full agent-pulse`}></div>
            <span className={`text-xs text-${statusColor} capitalize`} data-testid={`text-agent-status-${type}`}>
              {status}
            </span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4" data-testid={`text-agent-description-${type}`}>
          {description}
        </p>
        
        <div className={`thinking-bubble bg-${color}/20 border border-${color}/30 rounded-lg p-3`}>
          <div className="flex items-center space-x-2">
            <div className="typing-indicator">
              <i className={`${icon} text-${color}`}></i>
            </div>
            <span className={`text-xs text-${color}`} data-testid={`text-agent-thinking-${type}`}>
              {currentMessage}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
