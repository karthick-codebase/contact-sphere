import React from "react";
import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import ThemeToggle from "../common/ThemeToggle";
import { motion } from "framer-motion";

export const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 h-16"
    >
      <div className="max-w-full h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center space-x-2 group">
          <motion.div
            whileHover={{ rotate: 10 }}
            className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg"
          >
            <Users className="w-5 h-5 text-white" />
          </motion.div>
          <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ContactSphere
          </span>
        </Link>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
