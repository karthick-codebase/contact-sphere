import React from "react";
import { motion } from "framer-motion";
import { Eye, Edit2, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { getInitials, getAvatarColor, formatDate } from "../../utils/helpers";

export const ContactTable = ({
  contacts,
  onView,
  onEdit,
  onDelete,
  sortBy = null,
  sortOrder = "asc",
  onSort = () => {},
}) => {
  const SortIcon = ({ column }) => {
    if (sortBy !== column) return <div className="w-4 h-4" />;
    return sortOrder === "asc" ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  const handleSort = (column) => {
    onSort(column);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="overflow-x-auto"
    >
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800">
            <th className="px-6 py-4 text-left">
              <button
                onClick={() => handleSort("name")}
                className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
              >
                Name
                <SortIcon column="name" />
              </button>
            </th>
            <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
              Email
            </th>
            <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
              Phone
            </th>
            <th className="px-6 py-4 text-left">
              <button
                onClick={() => handleSort("company")}
                className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
              >
                Company
                <SortIcon column="company" />
              </button>
            </th>
            <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
              Status
            </th>
            <th className="px-6 py-4 text-left">
              <button
                onClick={() => handleSort("date")}
                className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
              >
                Date
                <SortIcon column="date" />
              </button>
            </th>
            <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact, index) => (
            <motion.tr
              key={contact.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <td className="px-6 py-4">
                <div className="flex items-center space-x-3">
                  <div
                    className={`${getAvatarColor(
                      contact.firstName + contact.lastName,
                    )} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm`}
                  >
                    {getInitials(contact.firstName, contact.lastName)}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {contact.firstName} {contact.lastName}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400 truncate">
                {contact.email}
              </td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                {contact.phone}
              </td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                {contact.company}
              </td>
              <td className="px-6 py-4">
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    contact.status === "Active"
                      ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200"
                      : "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200"
                  }`}
                >
                  {contact.status}
                </span>
              </td>
              <td className="px-6 py-4 text-slate-600 dark:text-slate-400 text-sm">
                {formatDate(contact.createdDate)}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => onView(contact)}
                    className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                    title="View"
                  >
                    <Eye className="w-4 h-4 text-blue-600" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => onEdit(contact)}
                    className="p-2 hover:bg-amber-100 dark:hover:bg-amber-900/30 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4 text-amber-600" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => onDelete(contact)}
                    className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </motion.button>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

export default ContactTable;
