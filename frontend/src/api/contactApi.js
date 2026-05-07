import api from "./axios";

export const createContactMessage = async (messageData) => {
  const response = await api.post("/contact", messageData);
  return response.data;
};

export const getContactMessages = async () => {
  const response = await api.get("/contact");
  return response.data;
};

export const deleteContactMessage = async (id) => {
  const response = await api.delete(`/contact/${id}`);
  return response.data;
};