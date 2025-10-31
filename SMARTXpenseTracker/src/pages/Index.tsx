import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart3, Trash2 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ModeSelector } from "@/components/ModeSelector";
import { BudgetDashboard } from "@/components/BudgetDashboard";
import { CurrencySelector } from "@/components/CurrencySelector";
import { ExpenseEntry } from "@/components/ExpenseEntry";
import { ExpenseList } from "@/components/ExpenseList";
import { AnalyticsModal } from "@/components/AnalyticsModal";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface Expense {
  id: string;
  category: string;
  amount: number;
}

interface AppData {
  mode: string;
  budget: number;
  currency: string;
  expenses: Expense[];
}

const Index = () => {
  const [mode, setMode] = useState("personal");
  const [budget, setBudget] = useState(0);
  const [currency, setCurrency] = useState("$");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showAnalytics, setShowAnalytics] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("expenseTrackerData");
    if (savedData) {
      const data: AppData = JSON.parse(savedData);
      setMode(data.mode);
      setBudget(data.budget);
      setCurrency(data.currency);
      setExpenses(data.expenses);
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    const data: AppData = {
      mode,
      budget,
      currency,
      expenses,
    };
    localStorage.setItem("expenseTrackerData", JSON.stringify(data));
  }, [mode, budget, currency, expenses]);

  const handleAddExpenses = (newExpenses: Expense[]) => {
    setExpenses([...expenses, ...newExpenses]);
    toast({
      title: "Expenses Added!",
      description: `${newExpenses.length} expense(s) added successfully.`,
    });
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
    toast({
      title: "Expense Deleted",
      description: "The expense has been removed.",
    });
  };

  const handleClearAll = () => {
    setMode("personal");
    setBudget(0);
    setCurrency("$");
    setExpenses([]);
    toast({
      title: "Data Cleared",
      description: "All your data has been reset.",
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.header
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Smart Expense Tracker
            </h1>
            <p className="text-muted-foreground mt-2">
              Track your spending smartly and stay on budget
            </p>
          </div>
          <div className="flex items-center gap-3">
            <CurrencySelector
              selectedCurrency={currency}
              onCurrencyChange={setCurrency}
            />
            <ThemeToggle />
          </div>
        </motion.header>

        {/* Mode Selector */}
        <ModeSelector selectedMode={mode} onModeChange={setMode} />

        {/* Budget Dashboard */}
        <BudgetDashboard
          budget={budget}
          expenses={expenses}
          currency={currency}
          onBudgetChange={setBudget}
        />

        {/* Expense Entry */}
        <ExpenseEntry
          mode={mode}
          currency={currency}
          onAddExpenses={handleAddExpenses}
        />

        {/* Expense List */}
        <ExpenseList
          expenses={expenses}
          currency={currency}
          onDeleteExpense={handleDeleteExpense}
        />

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => setShowAnalytics(true)}
            className="flex-1 glass-card hover:scale-105 transition-transform bg-secondary hover:bg-secondary/90"
            size="lg"
          >
            <BarChart3 className="w-5 h-5 mr-2" />
            Show Analytics
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                className="flex-1 hover:scale-105 transition-transform"
                size="lg"
              >
                <Trash2 className="w-5 h-5 mr-2" />
                Clear All Data
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="glass-card">
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all your expenses, budget, and settings.
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleClearAll}
                  className="bg-destructive hover:bg-destructive/90"
                >
                  Delete Everything
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {/* Ad Space */}
        <motion.div
          className="glass-card p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground text-lg">
            📢 Ad Space — Coming Soon
          </p>
        </motion.div>
      </div>

      {/* Analytics Modal */}
      <AnalyticsModal
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
        expenses={expenses}
        currency={currency}
      />
    </div>
  );
};

export default Index;
