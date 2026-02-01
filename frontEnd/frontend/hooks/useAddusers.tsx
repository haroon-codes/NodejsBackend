import { userApi } from "@/lib/API";
import { useMutation } from "@tanstack/react-query";

export const useAddUsers = () => {
  return useMutation({
    mutationFn: userApi.addUsers,
    mutationKey: ["users"],
    onSuccess: () => {
      alert("user created successfuly");
    },
    onError: () => {
      alert("can not create user");
    },
  });
};
