import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, ArrowUpRight, ArrowDownRight, Search, Filter } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const transactions = [
    { id: 1, name: "Monthly Salary", category: "Income", amount: 28500, type: "income", date: "2025-01-05", description: "Monthly salary deposit" },
    { id: 2, name: "Grocery Shopping", category: "Food & Dining", amount: -850, type: "expense", date: "2025-01-07", description: "Weekly groceries at Checkers" },
    { id: 3, name: "Electricity Bill", category: "Utilities", amount: -1250, type: "expense", date: "2025-01-08", description: "Eskom monthly payment" },
    { id: 4, name: "Freelance Project", category: "Income", amount: 3200, type: "income", date: "2025-01-09", description: "Web design project" },
    { id: 5, name: "Netflix Subscription", category: "Entertainment", amount: -159, type: "expense", date: "2025-01-10", description: "Monthly subscription" },
    { id: 6, name: "Fuel", category: "Transportation", amount: -750, type: "expense", date: "2025-01-11", description: "Petrol station" },
    { id: 7, name: "Restaurant", category: "Food & Dining", amount: -450, type: "expense", date: "2025-01-12", description: "Dinner with friends" },
    { id: 8, name: "Savings Transfer", category: "Savings", amount: -5000, type: "expense", date: "2025-01-15", description: "Emergency fund contribution" },
  ];

  const categories = {
    income: ["Salary", "Freelance", "Investment Returns", "Other Income"],
    expense: ["Food & Dining", "Transportation", "Utilities", "Entertainment", "Shopping", "Healthcare", "Education", "Savings", "Other"]
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
          <p className="text-sm text-muted-foreground">Track your income and expenses</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Income</span>
              <ArrowUpRight className="h-5 w-5 text-success" />
            </div>
            <p className="text-3xl font-bold text-success">R 31,700</p>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Expenses</span>
              <ArrowDownRight className="h-5 w-5 text-destructive" />
            </div>
            <p className="text-3xl font-bold text-destructive">R 13,459</p>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Net Balance</span>
              <div className="h-5 w-5 rounded-full bg-primary-light" />
            </div>
            <p className="text-3xl font-bold text-primary">R 18,241</p>
            <p className="text-xs text-muted-foreground mt-1">Available balance</p>
          </Card>
        </div>

        {/* Actions & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="lg">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-gradient-primary">
                <Plus className="h-4 w-4 mr-2" />
                Add Transaction
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Transaction</DialogTitle>
              </DialogHeader>
              <form className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Transaction Type</Label>
                  <Select defaultValue="expense">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (R)</Label>
                  <Input id="amount" type="number" placeholder="0.00" step="0.01" required />
                </div>

                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.expense.map(cat => (
                        <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" placeholder="What was this for?" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" required />
                </div>

                <Button type="submit" className="w-full bg-gradient-primary">
                  Add Transaction
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Transactions List */}
        <Card className="shadow-card">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
            <div className="space-y-2">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-border"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${
                      transaction.type === 'income' ? 'bg-success-light' : 'bg-destructive-light'
                    }`}>
                      {transaction.type === 'income' ? (
                        <ArrowUpRight className="h-5 w-5 text-success" />
                      ) : (
                        <ArrowDownRight className="h-5 w-5 text-destructive" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{transaction.name}</p>
                      <p className="text-sm text-muted-foreground">{transaction.category}</p>
                      <p className="text-xs text-muted-foreground mt-1">{transaction.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-semibold ${
                      transaction.type === 'income' ? 'text-success' : 'text-destructive'
                    }`}>
                      {transaction.type === 'income' ? '+' : ''}R {Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(transaction.date).toLocaleDateString('en-ZA', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Transactions;
