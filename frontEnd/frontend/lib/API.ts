import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3001/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    // "Authorization":`Bearer ${}`
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Standardize error format
    const errorMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      "An unknown error occurred";

    // Throw a clean error for React Query to catch
    return Promise.reject(new Error(errorMessage));
  }
);
export default apiClient;
export interface userDataType {
  id: number;
  name: string;
  email: string;
  password: string;
  age: number;
}
export interface loginDataType {
  email: string;
  password: string;
}
export const userApi = {
  //get users
  getUsers: () => apiClient.get("/users"),
  //add users
  addUsers: (userData: userDataType) => apiClient.post("/users", userData),
  //deleteUser
  deleteUser: (id: number) => apiClient.delete(`/users/${id}`),
  //login users
  authlogin: (data: loginDataType) => apiClient.post("/auth/login", data),
};
