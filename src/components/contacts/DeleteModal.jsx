import React from "react";
import { motion } from "framer-motion";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { AlertCircle } from "lucide-react";

export const DeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  contactName = "this contact",
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex p-3 bg-red-100 dark:bg-red-900/30 rounded-full mb-4"
        >
          <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
        </motion.div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
          Delete Contact
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Are you sure you want to delete{" "}
          <span className="font-medium">{contactName}</span>? This action cannot
          be undone.
        </p>
        <div className="flex gap-3">
          <Button
            onClick={onClose}
            variant="secondary"
            className="flex-1"
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            variant="danger"
            className="flex-1"
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteModal;
