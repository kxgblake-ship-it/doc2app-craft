import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Target, TrendingUp, Calendar } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";

const Goals = () => {
  const goals = [
    {
      id: 1,
      name: "Emergency Fund",
      target: 50000,
      current: 37500,
      progress: 75,
      deadline: "2025-12-31",
      category: "Savings",
      color: "success"
    },
    {
      id: 2,
      name: "New Car",
      target: 200000,
      current: 90000,
      progress: 45,
      deadline: "2026-06-30",
      category: "Purchase",
      color: "primary"
    },
    {
      id: 3,
      name: "Vacation to Mauritius",
      target: 15000,
      current: 13500,
      progress: 90,
      deadline: "2025-07-15",
      category: "Travel",
      color: "warning"
    },
    {
      id: 4,
      name: "Investment Portfolio",
      target: 100000,
      current: 25000,
      progress: 25,
      deadline: "2027-01-01",
      category: "Investment",
      color: "chart-investment"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'success':
        return { bg: 'bg-success-light', text: 'text-success', gradient: 'bg-gradient-success' };
      case 'primary':
        return { bg: 'bg-primary-light', text: 'text-primary', gradient: 'bg-gradient-primary' };
      case 'warning':
        return { bg: 'bg-warning-light', text: 'text-warning', gradient: 'bg-warning' };
      default:
        return { bg: 'bg-primary-light', text: 'text-primary', gradient: 'bg-primary' };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Savings Goals</h1>
              <p className="text-sm text-muted-foreground">Track and achieve your financial targets</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-gradient-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  New Goal
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Create New Savings Goal</DialogTitle>
                </DialogHeader>
                <form className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="goal-name">Goal Name</Label>
                    <Input id="goal-name" placeholder="e.g., Emergency Fund" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="target-amount">Target Amount (R)</Label>
                    <Input id="target-amount" type="number" placeholder="50000" step="100" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="current-amount">Current Amount (R)</Label>
                    <Input id="current-amount" type="number" placeholder="0" step="100" defaultValue="0" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deadline">Target Date</Label>
                    <Input id="deadline" type="date" required />
                  </div>

                  <Button type="submit" className="w-full bg-gradient-primary">
                    Create Goal
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary-light rounded-xl">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Goals</p>
                <p className="text-2xl font-bold text-foreground">{goals.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-success-light rounded-xl">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Saved</p>
                <p className="text-2xl font-bold text-success">R 166,000</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-warning-light rounded-xl">
                <Calendar className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg. Progress</p>
                <p className="text-2xl font-bold text-foreground">59%</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const colors = getColorClasses(goal.color);
            const monthsLeft = Math.ceil(
              (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30)
            );

            return (
              <Card key={goal.id} className="p-6 bg-gradient-card shadow-card hover:shadow-lg transition-all">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{goal.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${colors.bg} ${colors.text} font-medium`}>
                        {goal.category}
                      </span>
                    </div>
                    <div className={`p-3 ${colors.bg} rounded-xl`}>
                      <Target className={`h-6 w-6 ${colors.text}`} />
                    </div>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-2xl font-bold text-foreground">
                        R {goal.current.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        of R {goal.target.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={goal.progress} className="h-3" />
                    <div className="flex justify-between items-center mt-2">
                      <span className={`text-sm font-semibold ${colors.text}`}>
                        {goal.progress}% Complete
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {monthsLeft > 0 ? `${monthsLeft} months left` : 'Deadline passed'}
                      </span>
                    </div>
                  </div>

                  {/* Amount Needed */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Still needed:</span>
                      <span className="text-lg font-semibold text-foreground">
                        R {(goal.target - goal.current).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-muted-foreground">Target date:</span>
                      <span className="text-sm font-medium text-foreground">
                        {new Date(goal.deadline).toLocaleDateString('en-ZA', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" className="flex-1">
                      Edit Goal
                    </Button>
                    <Button className={`flex-1 ${colors.gradient} text-white`}>
                      Add Savings
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Motivational Section */}
        <Card className="mt-8 p-8 bg-gradient-primary text-white shadow-lg">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">Keep Going! You're Doing Great! 🎯</h2>
            <p className="text-white/90 max-w-2xl mx-auto">
              You've saved R 166,000 across {goals.length} goals. Stay consistent with your contributions and you'll reach your targets before you know it!
            </p>
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Learn About Smart Saving Strategies
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Goals;
