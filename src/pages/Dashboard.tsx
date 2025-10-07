import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Wallet, Target, BookOpen, Plus } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      label: "Total Balance",
      value: "R 45,230",
      change: "+12.5%",
      trend: "up",
      icon: Wallet,
    },
    {
      label: "Monthly Income",
      value: "R 28,500",
      change: "+5.2%",
      trend: "up",
      icon: TrendingUp,
    },
    {
      label: "Monthly Expenses",
      value: "R 18,750",
      change: "-3.1%",
      trend: "down",
      icon: TrendingDown,
    },
    {
      label: "Savings Goals",
      value: "3 Active",
      change: "65% avg",
      trend: "up",
      icon: Target,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">FinTrack</h1>
              <p className="text-sm text-muted-foreground">Your Financial Companion</p>
            </div>
            <Button size="sm" className="bg-gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Transaction
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back, User! 👋</h2>
          <p className="text-muted-foreground">Here's your financial overview for {new Date().toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' })}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 bg-gradient-card shadow-card hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${
                    stat.trend === 'up' ? 'bg-success-light' : 'bg-primary-light'
                  }`}>
                    <Icon className={`h-6 w-6 ${
                      stat.trend === 'up' ? 'text-success' : 'text-primary'
                    }`} />
                  </div>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                    stat.trend === 'up' 
                      ? 'bg-success-light text-success' 
                      : 'bg-destructive-light text-destructive'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Recent Transactions */}
          <Card className="lg:col-span-2 p-6 bg-gradient-card shadow-card">
            <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
            <div className="space-y-4">
              {[
                { name: "Grocery Shopping", category: "Food", amount: "-R 850", date: "Today", type: "expense" },
                { name: "Salary Deposit", category: "Income", amount: "+R 28,500", date: "Yesterday", type: "income" },
                { name: "Internet Bill", category: "Utilities", amount: "-R 599", date: "2 days ago", type: "expense" },
                { name: "Freelance Payment", category: "Income", amount: "+R 3,200", date: "3 days ago", type: "income" },
              ].map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{transaction.name}</p>
                    <p className="text-sm text-muted-foreground">{transaction.category} • {transaction.date}</p>
                  </div>
                  <span className={`text-lg font-semibold ${
                    transaction.type === 'income' ? 'text-success' : 'text-destructive'
                  }`}>
                    {transaction.amount}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Savings Goals */}
          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Savings Goals</h3>
              <Target className="h-5 w-5 text-primary" />
            </div>
            <div className="space-y-6">
              {[
                { name: "Emergency Fund", progress: 75, target: "R 50,000", current: "R 37,500" },
                { name: "New Car", progress: 45, target: "R 200,000", current: "R 90,000" },
                { name: "Vacation", progress: 90, target: "R 15,000", current: "R 13,500" },
              ].map((goal, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-sm text-foreground">{goal.name}</span>
                    <span className="text-sm font-semibold text-primary">{goal.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mb-1">
                    <div 
                      className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">{goal.current} of {goal.target}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Educational Resources Banner */}
        <Card className="p-6 bg-gradient-primary text-primary-foreground shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl">
                <BookOpen className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">Learn & Grow</h3>
                <p className="text-primary-foreground/90">Explore financial education resources, calculators, and investment guides</p>
              </div>
            </div>
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
              Explore Now
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
