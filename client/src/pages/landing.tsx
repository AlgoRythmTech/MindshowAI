import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-slate-900 to-background">
      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6">
            <span className="gradient-text">AXIIS</span>
          </h1>
          <h2 className="text-3xl font-semibold text-foreground mb-4">
            AI Agent Workforce Platform
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            From idea to MVP in minutes. Complete AI workforce that handles strategy, development, 
            marketing, sales, and operations - all with visible thinking processes.
          </p>
          <Button 
            onClick={handleLogin}
            className="bg-primary hover:bg-blue-600 text-primary-foreground px-8 py-4 text-lg font-semibold rounded-lg"
          >
            <i className="fas fa-rocket mr-2"></i>
            Enter Platform
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <Card className="floating-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-brain text-primary text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Orchestrator</h3>
              <p className="text-muted-foreground text-sm">
                Central coordinator that manages and delegates tasks across specialized AI agents
              </p>
            </CardContent>
          </Card>

          <Card className="floating-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-code text-emerald-500 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Code Generation</h3>
              <p className="text-muted-foreground text-sm">
                Tech Lead agent generates production-ready code with real execution capabilities
              </p>
            </CardContent>
          </Card>

          <Card className="floating-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-envelope text-orange-500 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Email Automation</h3>
              <p className="text-muted-foreground text-sm">
                Sales agent sends real emails to prospects and investors via API integration
              </p>
            </CardContent>
          </Card>

          <Card className="floating-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-search text-purple-500 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Market Research</h3>
              <p className="text-muted-foreground text-sm">
                Research agent analyzes markets, competitors, and trends with AI-powered insights
              </p>
            </CardContent>
          </Card>

          <Card className="floating-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-chess text-blue-500 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Strategy Planning</h3>
              <p className="text-muted-foreground text-sm">
                Strategy agent develops business models, GTM strategies, and roadmaps
              </p>
            </CardContent>
          </Card>

          <Card className="floating-card">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-chart-line text-pink-500 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Growth Marketing</h3>
              <p className="text-muted-foreground text-sm">
                Marketing agent creates campaigns, copy, and growth strategies
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Demo Video/Preview */}
        <Card className="floating-card mb-16">
          <CardContent className="p-8">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4">See AXIIS in Action</h3>
              <div className="bg-slate-900 rounded-lg p-12 border-2 border-dashed border-slate-600">
                <i className="fas fa-play-circle text-6xl text-primary mb-4"></i>
                <p className="text-muted-foreground">Interactive demo showing agent collaboration</p>
                <p className="text-sm text-muted-foreground mt-2">Watch agents think, collaborate, and execute tasks in real-time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-4">Ready to Transform Your Startup?</h3>
          <p className="text-muted-foreground mb-6">
            Join the future of startup operations with AI agents that actually work
          </p>
          <Button 
            onClick={handleLogin}
            className="bg-primary hover:bg-blue-600 text-primary-foreground px-8 py-4 text-lg font-semibold rounded-lg"
          >
            Get Started Now
          </Button>
        </div>
      </div>
    </div>
  );
}
