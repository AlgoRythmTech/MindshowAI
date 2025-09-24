import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="mb-8">
            <h1 className="text-7xl md:text-8xl font-black mb-4 tracking-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                Diffuer A.I.R
              </span>
            </h1>
            <div className="text-2xl md:text-3xl font-light text-slate-300 mb-2 tracking-widest">
              AGENTIC INTELLIGENCE FOR REALITY
            </div>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          </div>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            <span className="text-white font-semibold">Revolutionary AI workforce</span> that turns ideas into reality. 
            Watch specialized agents collaborate in real-time with visible thinking processes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={handleLogin}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-12 py-6 text-xl font-bold rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <i className="fas fa-brain mr-3 text-2xl"></i>
              Enter Reality
            </Button>
            <div className="flex items-center space-x-2 text-slate-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm">8 AI Agents Ready</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <Card className="group bg-slate-900/50 border-slate-700 hover:border-blue-400 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-brain text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Neural Orchestrator</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Advanced AI coordinator that intelligently manages and delegates complex tasks across specialized agent networks
              </p>
            </CardContent>
          </Card>

          <Card className="group bg-slate-900/50 border-slate-700 hover:border-emerald-400 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/20 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-code text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Reality Compiler</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Autonomous code generation with real-time execution - from concept to deployed reality in seconds
              </p>
            </CardContent>
          </Card>

          <Card className="group bg-slate-900/50 border-slate-700 hover:border-orange-400 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/20 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-satellite-dish text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Communication Matrix</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Intelligent outreach system that crafts and sends personalized communications across multiple channels
              </p>
            </CardContent>
          </Card>

          <Card className="group bg-slate-900/50 border-slate-700 hover:border-purple-400 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-eye text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Reality Scanner</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Deep market intelligence and competitive analysis using advanced AI reconnaissance algorithms
              </p>
            </CardContent>
          </Card>

          <Card className="group bg-slate-900/50 border-slate-700 hover:border-blue-400 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-chess-king text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Strategic Mind</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Master strategist that architects business models and go-to-market dominance plans
              </p>
            </CardContent>
          </Card>

          <Card className="group bg-slate-900/50 border-slate-700 hover:border-pink-400 transition-all duration-500 hover:shadow-2xl hover:shadow-pink-500/20 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-rocket text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Growth Engine</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Exponential growth acceleration through viral campaigns and conversion optimization
              </p>
            </CardContent>
          </Card>
        </div>

        {/* AI Showcase */}
        <Card className="bg-gradient-to-r from-slate-900/80 to-slate-800/80 border-slate-600 backdrop-blur-xl mb-20">
          <CardContent className="p-12">
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-6 text-white">Experience the Future</h3>
              <div className="relative bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 rounded-2xl p-16 border border-purple-500/30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 animate-pulse" />
                <div className="relative z-10">
                  <div className="flex justify-center mb-8">
                    <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/50">
                      <i className="fas fa-play text-white text-3xl"></i>
                    </div>
                  </div>
                  <p className="text-xl text-slate-300 mb-4">Live Agent Collaboration</p>
                  <p className="text-sm text-slate-400">Watch AI agents think, reason, and execute complex tasks in perfect harmony</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-4xl font-bold mb-6 text-white">Ready to Enter Reality?</h3>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Join the revolution where AI agents transform ideas into reality
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              onClick={handleLogin}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-12 py-6 text-xl font-bold rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <i className="fas fa-portal-enter mr-3"></i>
              Access Reality
            </Button>
            <div className="flex items-center justify-center space-x-4 text-slate-400">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-slate-900" />
                <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-slate-900" />
                <div className="w-8 h-8 bg-pink-500 rounded-full border-2 border-slate-900" />
              </div>
              <span className="text-sm">Trusted by innovators</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
