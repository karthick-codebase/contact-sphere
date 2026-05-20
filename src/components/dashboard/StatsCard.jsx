import React from "react";
import { motion } from "framer-motion";

export const StatsCard = ({
  icon: Icon,
  title,
  value,
  change,
  color = "blue",
}) => {
  const bgColors = {
    blue: "bg-blue-50 dark:bg-blue-900/20",
    green: "bg-green-50 dark:bg-green-900/20",
    purple: "bg-purple-50 dark:bg-purple-900/20",
    orange: "bg-orange-50 dark:bg-orange-900/20",
  };

  const iconColors = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    purple: "text-purple-600 dark:text-purple-400",
    orange: "text-orange-600 dark:text-orange-400",
  };

  return (
    <motion.div whileHover={{ y: -5 }} className="card p-6 overflow-hidden">
      <div className={`inline-flex p-3 rounded-lg ${bgColors[color]} mb-4`}>
        <Icon className={`w-6 h-6 ${iconColors[color]}`} />
      </div>
      <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
        {title}
      </h3>
      <p className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
        {value}
      </p>
      {change && (
        <p
          className={`text-sm font-medium ${
            change > 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          {change > 0 ? "↑" : "↓"} {Math.abs(change)}% from last month
        </p>
      )}
    </motion.div>
  );
};

export default StatsCard;
