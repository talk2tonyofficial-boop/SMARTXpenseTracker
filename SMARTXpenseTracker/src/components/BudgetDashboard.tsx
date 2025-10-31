import { motion } from "framer-motion";
import { AlertTriangle, DollarSign, TrendingDown, TrendingUp } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";

interface Expense {
  id: string;
  category: string;
  amount: number;
}

interface BudgetDashboardProps {
  budget: number;
  expenses: Expense[];
  currency: string;
  onBudgetChange: (budget: number) => void;
}

export const BudgetDashboard = ({
  budget,
  expenses,
  currency,
  onBudgetChange,
}: BudgetDashboardProps) => {
  const [budgetInput, setBudgetInput] = useState(budget.toString());

  const totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = budget - totalExpense;
  const isOverBudget = remaining < 0;

  const topCategory = expenses.reduce((acc, exp) => {
    const existing = acc.find((item) => item.category === exp.category);
    if (existing) {
      existing.total += exp.amount;
    } else {
      acc.push({ category: exp.category, total: exp.amount });
    }
    return acc;
  }, [] as { category: string; total: number }[])
    .sort((a, b) => b.total - a.total)[0];

  const handleSaveBudget = () => {
    const value = parseFloat(budgetInput);
    if (!isNaN(value) && value >= 0) {
      onBudgetChange(value);
    }
  };

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="glass-card p-6 space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          Set Monthly Budget
        </h2>
        <div className="flex gap-2">
          <Input
            type="number"
            value={budgetInput}
            onChange={(e) => setBudgetInput(e.target.value)}
            className="glass-input"
            placeholder="Enter your budget"
          />
          <Button
            onClick={handleSaveBudget}
            className="bg-primary hover:bg-primary/90"
          >
            Save
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          className="glass-card p-6 space-y-2"
          whileHover={{ scale: 1.02 }}
        >
          <p className="text-sm text-muted-foreground">Total Budget</p>
          <p className="text-2xl font-bold text-primary">
            {currency}
            {budget.toFixed(2)}
          </p>
        </motion.div>

        <motion.div
          className="glass-card p-6 space-y-2"
          whileHover={{ scale: 1.02 }}
        >
          <p className="text-sm text-muted-foreground">Total Expense</p>
          <p className="text-2xl font-bold text-secondary">
            {currency}
            {totalExpense.toFixed(2)}
          </p>
        </motion.div>

        <motion.div
          className="glass-card p-6 space-y-2"
          whileHover={{ scale: 1.02 }}
        >
          <p className="text-sm text-muted-foreground">Remaining</p>
          <p
            className={`text-2xl font-bold flex items-center gap-2 ${
              isOverBudget ? "text-destructive" : "text-success"
            }`}
          >
            {isOverBudget ? (
              <TrendingDown className="w-5 h-5" />
            ) : (
              <TrendingUp className="w-5 h-5" />
            )}
            {currency}
            {Math.abs(remaining).toFixed(2)}
          </p>
        </motion.div>

        <motion.div
          className="glass-card p-6 space-y-2"
          whileHover={{ scale: 1.02 }}
        >
          <p className="text-sm text-muted-foreground">Top Category</p>
          <p className="text-lg font-bold">
            {topCategory?.category || "None"}
          </p>
          {topCategory && (
            <p className="text-sm text-muted-foreground">
              {currency}
              {topCategory.total.toFixed(2)}
            </p>
          )}
        </motion.div>
      </div>

      {isOverBudget && (
        <motion.div
          className="glass-card p-4 bg-destructive/10 border-destructive flex items-center gap-3"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <AlertTriangle className="w-5 h-5 text-destructive" />
          <p className="font-semibold text-destructive">
            ⚠️ Over Budget! You've exceeded your budget by {currency}
            {Math.abs(remaining).toFixed(2)}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};
