import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3001/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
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
export interface userDataType {
  id: number;
  name: string;
  email: string;
  age: number;
}
export const userApi = {
  //get users
  getUsers: () => apiClient.get("/users"),
  //add users
  addUsers: (userData: userDataType) => apiClient.post("/users", userData),
  //deleteUser
  deleteUser: (id: number) => apiClient.delete(`/users/${id}`),
};
