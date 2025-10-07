import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wallet, TrendingUp, Lock, Target, BookOpen, Shield, Smartphone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Wallet,
      title: "Manual Tracking",
      description: "Take control with mindful, manual entry of your income and expenses"
    },
    {
      icon: Target,
      title: "Goal-Based Savings",
      description: "Set and track multiple savings goals with visual progress monitoring"
    },
    {
      icon: TrendingUp,
      title: "Visual Insights",
      description: "Beautiful charts and analytics to understand your spending patterns"
    },
    {
      icon: Lock,
      title: "Privacy First",
      description: "No bank sync required - your financial data stays private and secure"
    },
    {
      icon: BookOpen,
      title: "Financial Education",
      description: "Learn about budgeting, investing, real estate, and cryptocurrency"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Bank-grade security for all your financial information"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-5" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-primary-light px-4 py-2 rounded-full">
                <Wallet className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Your Financial Companion</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Take Control of Your
                <span className="block bg-gradient-primary bg-clip-text text-transparent mt-2">
                  Financial Future
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground">
                Track expenses, set savings goals, and build better money habits with privacy-first manual tracking. No bank sync required.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary text-lg px-8"
                  onClick={() => navigate("/login")}
                >
                  Get Started Free
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                >
                  View Demo
                </Button>
              </div>

              <div className="flex items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  <span className="text-muted-foreground">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">100% Private & Secure</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
                <div className="relative bg-gradient-card rounded-3xl p-8 shadow-card">
                  <Smartphone className="h-full w-full text-primary opacity-10 absolute inset-0 m-auto" />
                  <div className="relative space-y-4">
                    <Card className="p-4 bg-card shadow-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Balance</p>
                          <p className="text-2xl font-bold text-success">R 45,230</p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-success" />
                      </div>
                    </Card>
                    <Card className="p-4 bg-card shadow-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Savings Goal</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 bg-muted rounded-full h-2">
                              <div className="bg-gradient-primary h-2 rounded-full" style={{width: '75%'}} />
                            </div>
                            <span className="text-sm font-semibold text-primary">75%</span>
                          </div>
                        </div>
                        <Target className="h-8 w-8 text-primary" />
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Everything You Need to Master Your Money
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help you take control of your finances and achieve your goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 bg-gradient-card shadow-card hover:shadow-lg transition-all group">
                  <div className="space-y-4">
                    <div className="p-4 bg-primary-light rounded-2xl inline-block group-hover:scale-110 transition-transform">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="p-12 bg-gradient-primary text-white shadow-lg text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-4xl font-bold">Ready to Start Your Financial Journey?</h2>
              <p className="text-xl text-white/90">
                Join thousands of users who are taking control of their finances with FinTrack
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-white/90 text-lg px-8"
                  onClick={() => navigate("/login")}
                >
                  Get Started Now
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => navigate("/education")}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 FinTrack. Your privacy-first financial companion.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
