import { motion, AnimatePresence } from "framer-motion";
import { X, PieChart, BarChart3 } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

interface Expense {
  id: string;
  category: string;
  amount: number;
}

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
  currency: string;
}

const COLORS = [
  "hsl(200, 95%, 55%)",
  "hsl(270, 70%, 65%)",
  "hsl(175, 80%, 50%)",
  "hsl(35, 95%, 55%)",
  "hsl(145, 65%, 50%)",
  "hsl(0, 85%, 60%)",
  "hsl(280, 65%, 60%)",
  "hsl(45, 90%, 55%)",
];

export const AnalyticsModal = ({
  isOpen,
  onClose,
  expenses,
  currency,
}: AnalyticsModalProps) => {
  const [chartType, setChartType] = useState<"pie" | "bar">("pie");

  const categoryData = expenses.reduce((acc, exp) => {
    const existing = acc.find((item) => item.category === exp.category);
    if (existing) {
      existing.amount += exp.amount;
    } else {
      acc.push({ category: exp.category, amount: exp.amount });
    }
    return acc;
  }, [] as { category: string; amount: number }[]);

  const chartData = categoryData.map((item) => ({
    name: item.category,
    value: parseFloat(item.amount.toFixed(2)),
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-card p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Expense Analytics</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-8 w-8 p-0"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {chartData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No expenses to analyze yet.</p>
                <p className="text-sm">Add some expenses to see charts!</p>
              </div>
            ) : (
              <>
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={chartType === "pie" ? "default" : "outline"}
                    onClick={() => setChartType("pie")}
                    className={chartType === "pie" ? "bg-primary" : ""}
                  >
                    <PieChart className="w-4 h-4 mr-2" />
                    Pie Chart
                  </Button>
                  <Button
                    variant={chartType === "bar" ? "default" : "outline"}
                    onClick={() => setChartType("bar")}
                    className={chartType === "bar" ? "bg-primary" : ""}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Bar Chart
                  </Button>
                </div>

                <motion.div
                  key={chartType}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-80"
                >
                  {chartType === "pie" ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPie>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={(entry) => `${entry.name}: ${currency}${entry.value}`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: number) => `${currency}${value.toFixed(2)}`}
                        />
                      </RechartsPie>
                    </ResponsiveContainer>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip
                          formatter={(value: number) => `${currency}${value.toFixed(2)}`}
                        />
                        <Legend />
                        <Bar dataKey="value" fill="hsl(200, 95%, 55%)" name="Amount" />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </motion.div>

                <div className="mt-6 space-y-2">
                  <h3 className="font-semibold">Category Breakdown</h3>
                  {categoryData
                    .sort((a, b) => b.amount - a.amount)
                    .map((cat, index) => (
                      <motion.div
                        key={cat.category}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex justify-between p-3 rounded-lg bg-muted/20"
                      >
                        <span className="font-medium">{cat.category}</span>
                        <span className="font-bold text-primary">
                          {currency}
                          {cat.amount.toFixed(2)}
                        </span>
                      </motion.div>
                    ))}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
