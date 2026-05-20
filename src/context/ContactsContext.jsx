import React, { createContext, useState, useCallback } from "react";

export const ContactsContext = createContext();

export const ContactsProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const setContactsData = useCallback((data) => {
    setContacts(data);
  }, []);

  const addContact = useCallback((contact) => {
    setContacts((prev) => [...prev, contact]);
  }, []);

  const updateContactData = useCallback((id, updatedContact) => {
    setContacts((prev) =>
      prev.map((contact) => (contact.id === id ? updatedContact : contact)),
    );
  }, []);

  const removeContact = useCallback((id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  }, []);

  const value = {
    contacts,
    setContactsData,
    addContact,
    updateContactData,
    removeContact,
    loading,
    setLoading,
    error,
    setError,
  };

  return (
    <ContactsContext.Provider value={value}>
      {children}
    </ContactsContext.Provider>
  );
};
