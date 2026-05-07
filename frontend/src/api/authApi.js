import api from "./axios";

export const loginAdmin = async (loginData) => {
  const response = await api.post("/auth/login", loginData);
  return response.data;
};

export const getCurrentAdmin = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};