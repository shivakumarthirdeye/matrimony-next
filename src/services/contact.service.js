import axiosInstance from "../lib/axios";

export const createContact = (data) => {
  return axiosInstance.post("/contact", data);
};