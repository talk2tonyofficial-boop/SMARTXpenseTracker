import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const currencies = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { code: "CHF", symbol: "Fr", name: "Swiss Franc" },
];

interface CurrencySelectorProps {
  selectedCurrency: string;
  onCurrencyChange: (currency: string) => void;
}

export const CurrencySelector = ({
  selectedCurrency,
  onCurrencyChange,
}: CurrencySelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentCurrency = currencies.find(
    (c) => c.symbol === selectedCurrency
  ) || currencies[0];

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-card px-4 py-2 flex items-center gap-2 hover:scale-105 transition-transform"
        whileTap={{ scale: 0.98 }}
      >
        <span className="font-bold text-primary">{currentCurrency.symbol}</span>
        <span className="text-sm text-muted-foreground">{currentCurrency.code}</span>
        <ChevronDown className="w-4 h-4" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 mt-2 w-64 glass-card p-2 max-h-80 overflow-y-auto"
          >
            {currencies.map((currency) => (
              <motion.button
                key={currency.code}
                onClick={() => {
                  onCurrencyChange(currency.symbol);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  currency.symbol === selectedCurrency
                    ? "bg-primary/20 text-primary"
                    : "hover:bg-muted/50"
                }`}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{currency.name}</p>
                    <p className="text-sm text-muted-foreground">{currency.code}</p>
                  </div>
                  <span className="text-xl font-bold">{currency.symbol}</span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
