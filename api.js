import axios from "axios";

const API_URL = "http://localhost:5000";

export const uploadBill = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(`${API_URL}/upload`, formData);
};

export const getAnalytics = async () => {
  return axios.get(`${API_URL}/analytics`);
};
export const getChartData = async () => {
  return axios.get("http://localhost:5000/chart-data");
};