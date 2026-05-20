import React, { useEffect, useState } from "react";
import { Users, User, UserCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import StatsCard from "../components/dashboard/StatsCard";
import { useContacts } from "../hooks/useContacts";
import { getContacts } from "../services/api";
import { Loader } from "../components/ui/Loader";

export const Dashboard = () => {
  const { contacts, setContactsData, loading, setLoading } = useContacts();
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    recent: 0,
  });

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const data = await getContacts();
        setContactsData(data);

        // Calculate stats
        setStats({
          total: data.length,
          active: data.filter((c) => c.status === "Active").length,
          inactive: data.filter((c) => c.status === "Inactive").length,
          recent: Math.min(5, data.length),
        });
      } catch (error) {
        console.error("Failed to fetch contacts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 px-4 sm:px-6 pt-12 pb-8 md:ml-20 overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-12"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Welcome back! Here's your contact management overview.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatsCard
          icon={Users}
          title="Total Contacts"
          value={stats.total}
          color="blue"
        />
        <StatsCard
          icon={UserCheck}
          title="Active"
          value={stats.active}
          color="green"
        />
        <StatsCard
          icon={User}
          title="Inactive"
          value={stats.inactive}
          color="orange"
        />
        <StatsCard
          icon={Clock}
          title="Recently Added"
          value={stats.recent}
          color="purple"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-7xl mx-auto mt-12 card p-8"
      >
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Quick Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
              📝 Add Contacts
            </h3>
            <p className="text-sm text-blue-800 dark:text-blue-300">
              Start building your contact list by adding new contacts with their
              details.
            </p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h3 className="font-semibold text-green-900 dark:text-green-200 mb-2">
              🔍 Search & Filter
            </h3>
            <p className="text-sm text-green-800 dark:text-green-300">
              Quickly find contacts using search and filter them by status.
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h3 className="font-semibold text-purple-900 dark:text-purple-200 mb-2">
              📤 Export Data
            </h3>
            <p className="text-sm text-purple-800 dark:text-purple-300">
              Export your contacts to CSV for backup or sharing.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
