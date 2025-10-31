import { motion, AnimatePresence } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Button } from "./ui/button";

interface Expense {
  id: string;
  category: string;
  amount: number;
}

interface ExpenseListProps {
  expenses: Expense[];
  currency: string;
  onDeleteExpense: (id: string) => void;
}

export const ExpenseList = ({
  expenses,
  currency,
  onDeleteExpense,
}: ExpenseListProps) => {
  if (expenses.length === 0) {
    return null;
  }

  return (
    <motion.div
      className="glass-card p-6 space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2 className="text-xl font-bold">Your Expenses</h2>
      <AnimatePresence>
        {expenses.map((expense, index) => (
          <motion.div
            key={expense.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center justify-between p-4 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
          >
            <div>
              <p className="font-semibold">{expense.category}</p>
              <p className="text-2xl font-bold text-primary">
                {currency}
                {expense.amount.toFixed(2)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDeleteExpense(expense.id)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};
