import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function IdeaInput() {
  const [idea, setIdea] = useState("");
  const [title, setTitle] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const submitIdeaMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/ideas', {
        title: title || "New Startup Idea",
        description: idea
      });
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/ideas'] });
      queryClient.invalidateQueries({ queryKey: ['/api/activities/recent'] });
      
      setIdea("");
      setTitle("");
      
      toast({
        title: "Idea Submitted!",
        description: "Our AI agents are analyzing your startup idea...",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit idea. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (!idea.trim()) {
      toast({
        title: "Missing Information",
        description: "Please describe your startup idea.",
        variant: "destructive",
      });
      return;
    }
    
    submitIdeaMutation.mutate();
  };

  return (
    <Card className="floating-card" data-testid="card-idea-input">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-4">
          <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
          Submit Your Startup Idea
        </h2>
        
        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Idea title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-muted border-border"
            data-testid="input-idea-title"
          />
          
          <div className="flex space-x-4">
            <Input
              type="text"
              placeholder="Describe your startup idea..."
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              className="flex-1 bg-muted border-border"
              disabled={submitIdeaMutation.isPending}
              data-testid="input-idea-description"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSubmit();
                }
              }}
            />
            <Button
              onClick={handleSubmit}
              disabled={!idea.trim() || submitIdeaMutation.isPending}
              className="bg-primary hover:bg-blue-600 text-primary-foreground"
              data-testid="button-analyze-idea"
            >
              {submitIdeaMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Analyzing...
                </>
              ) : (
                "Analyze"
              )}
            </Button>
          </div>
        </div>
        
        {submitIdeaMutation.isPending && (
          <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <i className="fas fa-brain text-primary"></i>
              <span className="text-sm text-primary">
                AI agents are analyzing your idea for market viability and technical feasibility...
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
