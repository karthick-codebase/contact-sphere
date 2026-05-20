import axios from "axios";

const API_BASE_URL = "https://contact-sphere-pro-data.onrender.com";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Get all contacts
 */
export const getContacts = async () => {
  try {
    const response = await apiClient.get("/contacts");
    return response.data;
  } catch (error) {
    console.error("Error fetching contacts:", error);
    throw error;
  }
};

/**
 * Get single contact
 */
export const getContact = async (id) => {
  try {
    const response = await apiClient.get(`/contacts/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching contact:", error);
    throw error;
  }
};

/**
 * Create new contact
 */
export const createContact = async (contactData) => {
  try {
    const response = await apiClient.post("/contacts", contactData);
    return response.data;
  } catch (error) {
    console.error("Error creating contact:", error);
    throw error;
  }
};

/**
 * Update contact
 */
export const updateContact = async (id, contactData) => {
  try {
    const response = await apiClient.put(`/contacts/${id}`, contactData);
    return response.data;
  } catch (error) {
    console.error("Error updating contact:", error);
    throw error;
  }
};

/**
 * Delete contact
 */
export const deleteContact = async (id) => {
  try {
    await apiClient.delete(`/contacts/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Error deleting contact:", error);
    throw error;
  }
};

export default apiClient;
