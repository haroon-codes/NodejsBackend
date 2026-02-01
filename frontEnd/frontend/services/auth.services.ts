import apiClient from "@/lib/API";

export const login = async (data: { email: string; password: string }) => {
  const res = await apiClient.post("/auth/login", data);

  // 🔐 save token
  localStorage.setItem("token", res.data.token);

  return res.data;
};
