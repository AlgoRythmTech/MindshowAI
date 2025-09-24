import { useState, useEffect, useRef } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import useWebSocket from "@/hooks/useWebSocket";

interface ChatInterfaceProps {
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  message: string;
  agentType?: string;
  thinking?: string;
  createdAt: string;
}

interface AgentResponse {
  message: string;
  thinking: Array<{ step: string; status: string; details?: string }>;
  action?: string;
  result?: any;
}

export default function ChatInterface({ onClose }: ChatInterfaceProps) {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: messages, isLoading } = useQuery({
    queryKey: ['/api/chat/messages'],
  });

  const { sendMessage: sendWSMessage } = useWebSocket('/ws');

  const sendMessageMutation = useMutation({
    mutationFn: async (messageText: string) => {
      const response = await apiRequest('POST', '/api/chat/message', { message: messageText });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/chat/messages'] });
      setMessage("");
      setIsTyping(false);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
      setIsTyping(false);
    },
  });

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    setIsTyping(true);
    sendMessageMutation.mutate(message);
    
    // Send to WebSocket for real-time updates
    sendWSMessage({
      type: 'agent_request',
      message,
      agentType: determineAgentType(message)
    });
  };

  const determineAgentType = (msg: string): string => {
    const lowerMsg = msg.toLowerCase();
    if (lowerMsg.includes('email') || lowerMsg.includes('send')) return 'sales';
    if (lowerMsg.includes('code') || lowerMsg.includes('component')) return 'tech-lead';
    if (lowerMsg.includes('market') || lowerMsg.includes('research')) return 'research';
    if (lowerMsg.includes('strategy')) return 'strategy';
    if (lowerMsg.includes('marketing')) return 'marketing';
    if (lowerMsg.includes('finance')) return 'finance';
    if (lowerMsg.includes('legal')) return 'legal';
    return 'orchestrator';
  };

  const getAgentIcon = (agentType?: string): string => {
    const icons: Record<string, string> = {
      orchestrator: 'fas fa-brain',
      strategy: 'fas fa-chess',
      research: 'fas fa-search',
      'tech-lead': 'fas fa-code',
      marketing: 'fas fa-bullhorn',
      sales: 'fas fa-handshake',
      finance: 'fas fa-chart-line',
      legal: 'fas fa-gavel',
    };
    return icons[agentType || 'orchestrator'];
  };

  const getAgentColor = (agentType?: string): string => {
    const colors: Record<string, string> = {
      orchestrator: 'primary',
      strategy: 'blue-500',
      research: 'purple-500',
      'tech-lead': 'emerald-500',
      marketing: 'pink-500',
      sales: 'orange-500',
      finance: 'yellow-500',
      legal: 'red-500',
    };
    return colors[agentType || 'orchestrator'];
  };

  const renderThinkingProcess = (thinking: string | null) => {
    if (!thinking) return null;
    
    try {
      const thinkingData = JSON.parse(thinking);
      return (
        <div className="mt-2 space-y-1">
          {thinkingData.map((step: any, index: number) => (
            <div key={index} className="text-xs flex items-center space-x-2">
              <i className={`fas fa-${step.status === 'completed' ? 'check' : step.status === 'failed' ? 'times' : 'spinner fa-spin'} ${step.status === 'completed' ? 'text-green-400' : step.status === 'failed' ? 'text-red-400' : 'text-yellow-400'}`}></i>
              <span>{step.step}</span>
              {step.details && <span className="text-muted-foreground">- {step.details}</span>}
            </div>
          ))}
        </div>
      );
    } catch {
      return null;
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" data-testid="overlay-chat">
      <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-card border-l border-border shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div>
              <h3 className="text-lg font-semibold" data-testid="text-chat-title">Agent Chat</h3>
              <p className="text-sm text-muted-foreground">Talk to your AI workforce</p>
            </div>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-close-chat"
            >
              <i className="fas fa-times text-xl"></i>
            </Button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4" data-testid="container-chat-messages">
            {isLoading ? (
              <div className="text-center text-muted-foreground">Loading messages...</div>
            ) : (
              <>
                {/* Welcome Message */}
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-brain text-white text-sm"></i>
                  </div>
                  <div className="flex-1">
                    <Card className="bg-muted">
                      <CardContent className="p-3">
                        <p className="font-medium text-sm mb-1">Orchestrator Agent</p>
                        <p className="text-sm">
                          Hello! I'm your AI Agent Coordinator. I manage and delegate tasks to our specialized team. 
                          What would you like to accomplish today?
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Chat Messages */}
                {messages?.map((msg: ChatMessage) => (
                  <div key={msg.id} className={`flex items-start space-x-3 ${!msg.agentType ? 'justify-end' : ''}`}>
                    {msg.agentType && (
                      <div className={`w-8 h-8 bg-${getAgentColor(msg.agentType)} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <i className={`${getAgentIcon(msg.agentType)} text-white text-sm`}></i>
                      </div>
                    )}
                    
                    <div className="flex-1 max-w-xs">
                      <Card className={msg.agentType ? `bg-${getAgentColor(msg.agentType)}/20 border border-${getAgentColor(msg.agentType)}/30` : 'bg-primary'}>
                        <CardContent className="p-3">
                          {msg.agentType && (
                            <p className={`font-medium text-sm mb-1 text-${getAgentColor(msg.agentType)} capitalize`}>
                              {msg.agentType.replace('-', ' ')} Agent
                            </p>
                          )}
                          <p className={`text-sm ${!msg.agentType ? 'text-primary-foreground' : ''}`}>
                            {msg.message}
                          </p>
                          {renderThinkingProcess(msg.thinking)}
                        </CardContent>
                      </Card>
                    </div>

                    {!msg.agentType && (
                      <div className="w-8 h-8 bg-gradient-to-r from-primary to-green-500 rounded-full flex-shrink-0"></div>
                    )}
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-spinner fa-spin text-muted-foreground text-sm"></i>
                    </div>
                    <div className="flex-1">
                      <Card className="bg-muted/50">
                        <CardContent className="p-3">
                          <p className="text-sm text-muted-foreground">Agent is thinking...</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-6 border-t border-border">
            <div className="flex space-x-3">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask agents to send emails, write code, or analyze data..."
                className="flex-1 bg-muted border-border"
                disabled={sendMessageMutation.isPending}
                data-testid="input-chat-message"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim() || sendMessageMutation.isPending}
                className="bg-primary hover:bg-blue-600 text-primary-foreground"
                data-testid="button-send-message"
              >
                {sendMessageMutation.isPending ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <i className="fas fa-paper-plane"></i>
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              💡 Try: "Send an email to potential investors" or "Generate a React component"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
