import { useMutation } from "@tanstack/react-query";
import { userApi } from "@/lib/API";

export const useLogin = () => {
  return useMutation({
    mutationFn: userApi.authlogin,
    mutationKey: ["users"],
    onSuccess: (res) => {
      alert("logged in successfully");
      const token = res.data.token;
      localStorage.setItem("token", token);
    },
    onError: (err) => {
      alert(err);
    },
  });
};
