import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Expense {
  id: string;
  category: string;
  amount: number;
}

interface ExpenseEntryProps {
  mode: string;
  currency: string;
  onAddExpenses: (expenses: Expense[]) => void;
}

const categoryMap: Record<string, string[]> = {
  personal: ["Food", "Transport", "Entertainment", "Shopping", "Health", "Bills", "Other"],
  business: ["Office Rent", "Salaries", "Marketing", "Equipment", "Travel", "Utilities", "Other"],
  dropshipping: ["Product Cost", "Shipping", "Ads", "Platform Fees", "Returns", "Packaging", "Other"],
  investment: ["Stocks", "Crypto", "Real Estate", "Bonds", "Mutual Funds", "Gold", "Other"],
};

interface TempExpense {
  id: string;
  category: string;
  amount: string;
  customCategory: string;
}

export const ExpenseEntry = ({ mode, currency, onAddExpenses }: ExpenseEntryProps) => {
  const [tempExpenses, setTempExpenses] = useState<TempExpense[]>([
    { id: "1", category: "", amount: "", customCategory: "" },
  ]);

  const categories = categoryMap[mode] || categoryMap.personal;

  const addNewExpense = () => {
    setTempExpenses([
      ...tempExpenses,
      {
        id: Date.now().toString(),
        category: "",
        amount: "",
        customCategory: "",
      },
    ]);
  };

  const removeExpense = (id: string) => {
    if (tempExpenses.length > 1) {
      setTempExpenses(tempExpenses.filter((exp) => exp.id !== id));
    }
  };

  const updateExpense = (id: string, field: keyof TempExpense, value: string) => {
    setTempExpenses(
      tempExpenses.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  const handleSubmit = () => {
    const validExpenses = tempExpenses
      .filter((exp) => {
        const category = exp.category === "Other" ? exp.customCategory : exp.category;
        return category && exp.amount && parseFloat(exp.amount) > 0;
      })
      .map((exp) => ({
        id: exp.id,
        category: exp.category === "Other" ? exp.customCategory : exp.category,
        amount: parseFloat(exp.amount),
      }));

    if (validExpenses.length > 0) {
      onAddExpenses(validExpenses);
      setTempExpenses([{ id: Date.now().toString(), category: "", amount: "", customCategory: "" }]);
    }
  };

  return (
    <motion.div
      className="glass-card p-6 space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-xl font-bold">Add Expenses</h2>

      <AnimatePresence>
        {tempExpenses.map((expense, index) => (
          <motion.div
            key={expense.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3 p-4 rounded-lg bg-muted/20"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">
                Expense #{index + 1}
              </span>
              {tempExpenses.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExpense(expense.id)}
                  className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <Select
              value={expense.category}
              onValueChange={(value) => updateExpense(expense.id, "category", value)}
            >
              <SelectTrigger className="glass-input">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="glass-card">
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {expense.category === "Other" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
              >
                <Input
                  placeholder="Enter custom category"
                  value={expense.customCategory}
                  onChange={(e) =>
                    updateExpense(expense.id, "customCategory", e.target.value)
                  }
                  className="glass-input"
                />
              </motion.div>
            )}

            {expense.category && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="relative"
              >
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-primary">
                  {currency}
                </span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={expense.amount}
                  onChange={(e) => updateExpense(expense.id, "amount", e.target.value)}
                  className="glass-input pl-10"
                  step="0.01"
                />
              </motion.div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="flex gap-2">
        <Button
          onClick={addNewExpense}
          variant="outline"
          className="flex-1 glass-card hover:scale-105 transition-transform"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
        <Button
          onClick={handleSubmit}
          className="flex-1 bg-primary hover:bg-primary/90"
        >
          Save Expenses
        </Button>
      </div>
    </motion.div>
  );
};
