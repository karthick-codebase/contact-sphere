import React from "react";
import { motion } from "framer-motion";

export const FilterTabs = ({
  tabs = ["All", "Active", "Inactive"],
  activeTab,
  onTabChange,
  counts = {},
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex gap-2 mb-6 flex-wrap"
    >
      {tabs.map((tab) => (
        <motion.button
          key={tab}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onTabChange(tab)}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === tab
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          {tab}
          {counts[tab] !== undefined && (
            <span className="ml-2 text-sm opacity-75">({counts[tab]})</span>
          )}
        </motion.button>
      ))}
    </motion.div>
  );
};

export default FilterTabs;
