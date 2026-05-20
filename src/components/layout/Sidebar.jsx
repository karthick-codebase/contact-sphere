import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useContacts } from "../../hooks/useContacts";
import { LayoutDashboard, Users, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const location = useLocation();
  const { contacts } = useContacts();

  const contactCounts = {
    all: contacts.length,
    active: contacts.filter((c) => c.status === "Active").length,
    inactive: contacts.filter((c) => c.status === "Inactive").length,
  };

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/",
    },
    {
      label: "Contacts",
      icon: Users,
      path: "/contacts",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 md:hidden z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && !isDesktop && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 md:hidden z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isDesktop ? 0 : isOpen ? 0 : -256 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col fixed left-0 top-16 h-[calc(100vh-64px)] overflow-y-auto w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 md:sticky md:top-16 md:h-[calc(100vh-64px)] md:z-30 z-40"
      >
        <nav className=" flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <div key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                >
                  <motion.div
                    whileHover={{ x: 5 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      active
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                    {active && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto w-2 h-2 bg-white rounded-full"
                      />
                    )}
                  </motion.div>
                </Link>

                {item.label === "Contacts" && (
                  <div className="ml-6 mt-2 space-y-2 border-l border-slate-200 dark:border-slate-700 pl-4">
                    <Link
                      to="/contacts?filter=All"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <span>Total Contacts</span>
                      <span className="font-semibold">{contactCounts.all}</span>
                    </Link>

                    <Link
                      to="/contacts?filter=Active"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <span>Active</span>
                      <span className="font-semibold text-green-500">{contactCounts.active}</span>
                    </Link>

                    <Link
                      to="/contacts?filter=Inactive"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <span>Inactive</span>
                      <span className="font-semibold text-red-500">{contactCounts.inactive}</span>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <p className="text-xs text-slate-600 dark:text-slate-400 text-center">
            ContactSphere Pro v1.0
          </p>
        </div>
      </motion.aside>

      {/* Mobile Navigation Icons */}
      <div className="fixed bottom-6 left-6 md:hidden z-50 flex gap-2">
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 bg-slate-600 text-white rounded-full shadow-lg hover:bg-slate-700 transition-colors"
        >
          <span className="text-xs font-bold">📱</span>
        </motion.div>
      </div>
    </>
  );
};

export default Sidebar;
