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
    <Card className={`group bg-slate-900/70 border-slate-700 hover:border-${color} transition-all duration-500 hover:shadow-2xl hover:shadow-${color}/20 backdrop-blur-xl ${isActive ? 'shadow-lg shadow-' + color + '/30 border-' + color : ''}`} data-testid={`card-agent-${type}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 bg-gradient-to-br from-${color} to-${color}/70 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <i className={`${icon} text-white text-lg`}></i>
            </div>
            <div>
              <h3 className="font-bold text-white text-lg" data-testid={`text-agent-name-${type}`}>{name}</h3>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 bg-${statusColor} rounded-full animate-pulse`}></div>
                <span className={`text-xs text-${statusColor} capitalize font-medium`} data-testid={`text-agent-status-${type}`}>
                  {status}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-slate-300 mb-6 leading-relaxed" data-testid={`text-agent-description-${type}`}>
          {description}
        </p>
        
        <div className={`bg-${color}/10 border border-${color}/30 rounded-xl p-4 group-hover:bg-${color}/20 transition-colors duration-300`}>
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 bg-${color} rounded-full animate-pulse`} style={{ animationDelay: `${i * 200}ms` }} />
              ))}
            </div>
            <span className={`text-sm text-${color} font-medium`} data-testid={`text-agent-thinking-${type}`}>
              {currentMessage}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
