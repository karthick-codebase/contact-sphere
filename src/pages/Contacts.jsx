import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, Download } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useContacts } from "../hooks/useContacts";
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} from "../services/api";
import SearchBar from "../components/contacts/SearchBar";
import FilterTabs from "../components/contacts/FilterTabs";
import ContactTable from "../components/contacts/ContactTable";
import ContactCard from "../components/contacts/ContactCard";
import Modal from "../components/ui/Modal";
import ContactForm from "../components/contacts/ContactForm";
import DeleteModal from "../components/contacts/DeleteModal";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/ui/Button";
import Pagination from "../components/common/Pagination";
import { Loader, SkeletonLoader } from "../components/ui/Loader";
import { exportToCSV } from "../utils/helpers";

export const Contacts = () => {
  const {
    contacts,
    setContactsData,
    addContact,
    updateContactData,
    removeContact,
    loading,
    setLoading,
  } = useContacts();

  const [searchTerm, setSearchTerm] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get("filter") || "All";
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [sortBy, setSortBy] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch contacts on mount
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const data = await getContacts();
        setContactsData(data);
      } catch (error) {
        toast.error("Failed to fetch contacts");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);



  useEffect(() => {
    const filter = searchParams.get("filter") || "All";
    setActiveFilter(filter);
  }, [searchParams]);

  // Filter and search
  const filteredContacts = useMemo(() => {
    let filtered = contacts;

    // Apply filter
    if (activeFilter !== "All") {
      filtered = filtered.filter((c) => c.status === activeFilter);
    }

    // Apply search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.firstName.toLowerCase().includes(term) ||
          c.lastName.toLowerCase().includes(term) ||
          c.email.toLowerCase().includes(term),
      );
    }

    // Apply sort
    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        let aValue, bValue;

        if (sortBy === "name") {
          aValue = `${a.firstName} ${a.lastName}`.toLowerCase();
          bValue = `${b.firstName} ${b.lastName}`.toLowerCase();
        } else if (sortBy === "company") {
          aValue = a.company.toLowerCase();
          bValue = b.company.toLowerCase();
        } else if (sortBy === "date") {
          aValue = new Date(a.createdDate);
          bValue = new Date(b.createdDate);
        }

        if (sortOrder === "asc") {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }

    return filtered;
  }, [contacts, activeFilter, searchTerm, sortBy, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredContacts.length / itemsPerPage);
  const paginatedContacts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredContacts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredContacts, currentPage]);

  // Counts for tabs
  const counts = {
    All: contacts.length,
    Active: contacts.filter((c) => c.status === "Active").length,
    Inactive: contacts.filter((c) => c.status === "Inactive").length,
  };

  // Handlers
  const handleAddContact = () => {
    setEditingContact(null);
    setIsFormModalOpen(true);
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
    setIsFormModalOpen(true);
  };

  const handleViewContact = (contact) => {
    setSelectedContact(contact);
  };

  const handleDeleteClick = (contact) => {
    setSelectedContact(contact);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      if (editingContact) {
        const updated = await updateContact(editingContact.id, formData);
        updateContactData(editingContact.id, updated);
        toast.success("Contact updated successfully");
      } else {
        const newContact = await createContact({
          ...formData,
          createdDate: new Date().toISOString().split("T")[0],
        });
        addContact(newContact);
        toast.success("Contact added successfully");
      }
      setIsFormModalOpen(false);
    } catch (error) {
      toast.error("Failed to save contact");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setIsSubmitting(true);
      await deleteContact(selectedContact.id);
      removeContact(selectedContact.id);
      toast.success("Contact deleted successfully");
      setIsDeleteModalOpen(false);
      setSelectedContact(null);
    } catch (error) {
      toast.error("Failed to delete contact");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const handleExport = () => {
    exportToCSV(filteredContacts, "contacts.csv");
    toast.success("Contacts exported successfully");
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 px-4 sm:px-6 pt-12 pb-8 md:ml-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Contacts
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Manage all your contacts in one place
            </p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <Button
              onClick={handleExport}
              variant="secondary"
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button
              onClick={handleAddContact}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Contact
            </Button>
          </div>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 space-y-4"
        >
          <SearchBar onSearch={setSearchTerm} />
          <FilterTabs
            activeTab={activeFilter}
            onTabChange={(tab) => {
              setActiveFilter(tab);
              setSearchParams({ filter: tab });
              setCurrentPage(1);
            }}
            counts={counts}
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {paginatedContacts.length === 0 ? (
            <EmptyState
              title={searchTerm ? "No contacts found" : "No contacts yet"}
              description={
                searchTerm
                  ? "Try adjusting your search criteria"
                  : "Start by adding your first contact"
              }
              action={
                !searchTerm && (
                  <Button
                    onClick={handleAddContact}
                    className="flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add First Contact
                  </Button>
                )
              }
            />
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block card overflow-hidden">
                <ContactTable
                  contacts={paginatedContacts}
                  onView={handleViewContact}
                  onEdit={handleEditContact}
                  onDelete={handleDeleteClick}
                  sortBy={sortBy}
                  sortOrder={sortOrder}
                  onSort={handleSort}
                />
                {totalPages > 1 && (
                  <div className="px-6 py-4">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredContacts.length}
                    />
                  </div>
                )}
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {paginatedContacts.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    onView={handleViewContact}
                    onEdit={handleEditContact}
                    onDelete={handleDeleteClick}
                  />
                ))}
                {totalPages > 1 && (
                  <div className="mt-6">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredContacts.length}
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingContact(null);
        }}
        title={editingContact ? "Edit Contact" : "Add New Contact"}
        size="lg"
      >
        <ContactForm
          contact={editingContact}
          onSubmit={handleFormSubmit}
          isLoading={isSubmitting}
        />
      </Modal>

      {/* Delete Modal */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedContact(null);
        }}
        onConfirm={handleDeleteConfirm}
        isLoading={isSubmitting}
        contactName={
          selectedContact
            ? `${selectedContact.firstName} ${selectedContact.lastName}`
            : "this contact"
        }
      />

      {/* View Details Modal */}
      <Modal
        isOpen={!!selectedContact && !isDeleteModalOpen && !isFormModalOpen}
        onClose={() => setSelectedContact(null)}
        title="Contact Details"
        size="md"
      >
        {selectedContact && (
          <div className="space-y-4">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {selectedContact.firstName.charAt(0)}
                {selectedContact.lastName.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {selectedContact.firstName} {selectedContact.lastName}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {selectedContact.company}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Email
                </p>
                <p className="text-slate-900 dark:text-white break-all">
                  {selectedContact.email}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Phone
                </p>
                <p className="text-slate-900 dark:text-white">
                  {selectedContact.phone}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Status
                </p>
                <p
                  className={`font-medium ${
                    selectedContact.status === "Active"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {selectedContact.status}
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button
                onClick={() => {
                  handleEditContact(selectedContact);
                  setSelectedContact(null);
                }}
                variant="primary"
                className="flex-1"
              >
                Edit
              </Button>
              <Button
                onClick={() => {
                  handleDeleteClick(selectedContact);
                  setSelectedContact(null);
                }}
                variant="danger"
                className="flex-1"
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Contacts;
