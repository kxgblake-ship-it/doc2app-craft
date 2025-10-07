import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen, Calculator, TrendingUp, Home, Bitcoin, PiggyBank, GraduationCap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Education = () => {
  const articles = [
    {
      title: "Introduction to Budgeting",
      category: "Beginner",
      icon: PiggyBank,
      description: "Learn the basics of creating and maintaining a budget",
      readTime: "5 min"
    },
    {
      title: "Understanding Real Estate Investment",
      category: "Intermediate",
      icon: Home,
      description: "A comprehensive guide to property investment in South Africa",
      readTime: "10 min"
    },
    {
      title: "Cryptocurrency Basics",
      category: "Beginner",
      icon: Bitcoin,
      description: "Introduction to blockchain, Bitcoin, and crypto trading",
      readTime: "8 min"
    },
    {
      title: "Building an Emergency Fund",
      category: "Beginner",
      icon: PiggyBank,
      description: "Why you need one and how to start saving today",
      readTime: "6 min"
    },
    {
      title: "The 50/30/20 Budget Rule",
      category: "Beginner",
      icon: Calculator,
      description: "A simple budgeting framework for financial success",
      readTime: "4 min"
    },
    {
      title: "Investment Portfolio Diversification",
      category: "Advanced",
      icon: TrendingUp,
      description: "Strategies for spreading risk across assets",
      readTime: "12 min"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-light rounded-lg">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Financial Education</h1>
              <p className="text-sm text-muted-foreground">Learn, grow, and master your finances</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="articles" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="articles">Articles & Guides</TabsTrigger>
            <TabsTrigger value="calculators">Calculators</TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="space-y-8">
            {/* Featured Article */}
            <Card className="p-8 bg-gradient-primary text-white shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Featured Guide</span>
                  <h2 className="text-3xl font-bold mt-4 mb-3">Master Your Money in 2025</h2>
                  <p className="text-white/90 mb-6">
                    A complete guide to financial freedom, covering budgeting, investing, and building wealth in South Africa.
                  </p>
                  <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                    Start Reading
                  </Button>
                </div>
                <div className="hidden md:flex justify-center">
                  <div className="p-8 bg-white/10 rounded-3xl backdrop-blur-sm">
                    <BookOpen className="h-32 w-32 text-white" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Articles Grid */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Browse Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article, index) => {
                  const Icon = article.icon;
                  return (
                    <Card key={index} className="p-6 bg-gradient-card shadow-card hover:shadow-lg transition-all cursor-pointer group">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="p-3 bg-primary-light rounded-xl group-hover:scale-110 transition-transform">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            article.category === 'Beginner' 
                              ? 'bg-success-light text-success'
                              : article.category === 'Intermediate'
                              ? 'bg-warning-light text-warning'
                              : 'bg-destructive-light text-destructive'
                          }`}>
                            {article.category}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {article.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <span className="text-xs text-muted-foreground">
                            📖 {article.readTime} read
                          </span>
                          <Button variant="ghost" size="sm" className="text-primary">
                            Read →
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="calculators" className="space-y-8">
            {/* Mortgage Calculator */}
            <Card className="p-6 bg-gradient-card shadow-card">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary-light rounded-xl">
                      <Home className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold">Mortgage Calculator</h2>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Calculate your monthly mortgage payments and total interest
                  </p>

                  <form className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="property-price">Property Price (R)</Label>
                      <Input id="property-price" type="number" placeholder="2000000" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="deposit">Deposit (R)</Label>
                      <Input id="deposit" type="number" placeholder="200000" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="interest-rate">Interest Rate (%)</Label>
                      <Input id="interest-rate" type="number" placeholder="11.5" step="0.1" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="loan-term">Loan Term (years)</Label>
                      <Input id="loan-term" type="number" placeholder="20" />
                    </div>
                    <Button type="button" className="w-full bg-gradient-primary">
                      Calculate Payment
                    </Button>
                  </form>
                </div>

                <div className="bg-muted/50 rounded-xl p-8 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <p className="text-sm text-muted-foreground">Monthly Payment</p>
                    <p className="text-5xl font-bold text-primary">R 18,450</p>
                    <div className="pt-4 border-t border-border space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Interest:</span>
                        <span className="font-semibold">R 2,628,000</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Amount:</span>
                        <span className="font-semibold">R 4,428,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* More Calculators */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 bg-gradient-card shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-success-light rounded-xl">
                    <Bitcoin className="h-6 w-6 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold">Crypto ROI Calculator</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Calculate potential returns on cryptocurrency investments
                </p>
                <Button variant="outline" className="w-full">
                  Open Calculator
                </Button>
              </Card>

              <Card className="p-6 bg-gradient-card shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-warning-light rounded-xl">
                    <Calculator className="h-6 w-6 text-warning" />
                  </div>
                  <h3 className="text-xl font-semibold">Debt Payoff Calculator</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Plan your debt repayment strategy and timeline
                </p>
                <Button variant="outline" className="w-full">
                  Open Calculator
                </Button>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Education;
