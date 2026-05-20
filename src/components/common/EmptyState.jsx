import React from "react";
import { Users } from "lucide-react";

export const EmptyState = ({
  icon: Icon = Users,
  title = "No contacts found",
  description = "Start by adding your first contact",
  action = null,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="mb-4 p-4 bg-slate-100 dark:bg-slate-800 rounded-full">
        <Icon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-center mb-6">
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  );
};

export default EmptyState;
