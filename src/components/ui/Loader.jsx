import React from "react";
import { motion } from "framer-motion";

export const Loader = ({ size = "md", fullScreen = false }) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  const loader = (
    <div className={`flex items-center justify-center ${sizeClasses[size]}`}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-full h-full border-4 border-slate-200 dark:border-slate-700 border-t-blue-600 rounded-full"
      />
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-slate-950 z-50">
        {loader}
      </div>
    );
  }

  return loader;
};

export const SkeletonLoader = ({ count = 3, rows = 1 }) => {
  return (
    <div className="space-y-4">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-16 bg-slate-200 dark:bg-slate-800 rounded-lg"
          />
        ))}
    </div>
  );
};

export default Loader;
