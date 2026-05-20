import React from "react";
import { motion } from "framer-motion";
import { Eye, Edit2, Trash2 } from "lucide-react";
import { getInitials, getAvatarColor, formatDate } from "../../utils/helpers";

export const ContactCard = ({ contact, onView, onEdit, onDelete }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className={`${getAvatarColor(
              contact.firstName + contact.lastName,
            )} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold`}
          >
            {getInitials(contact.firstName, contact.lastName)}
          </motion.div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {contact.firstName} {contact.lastName}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {contact.company}
            </p>
          </div>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${
            contact.status === "Active"
              ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200"
              : "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200"
          }`}
        >
          {contact.status}
        </span>
      </div>

      <div className="space-y-2 mb-4 text-sm">
        <p className="text-slate-600 dark:text-slate-400">
          <span className="font-medium">Email:</span> {contact.email}
        </p>
        <p className="text-slate-600 dark:text-slate-400">
          <span className="font-medium">Phone:</span> {contact.phone}
        </p>
        <p className="text-slate-500 dark:text-slate-500 text-xs">
          Added: {formatDate(contact.createdDate)}
        </p>
      </div>

      <div className="flex gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => onView(contact)}
          className="flex-1 flex items-center justify-center gap-1 btn-secondary text-sm py-2"
        >
          <Eye className="w-4 h-4" />
          View
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => onEdit(contact)}
          className="flex-1 flex items-center justify-center gap-1 btn-secondary text-sm py-2"
        >
          <Edit2 className="w-4 h-4" />
          Edit
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => onDelete(contact)}
          className="flex-1 flex items-center justify-center gap-1 btn-danger text-sm py-2"
        >
          <Trash2 className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ContactCard;
