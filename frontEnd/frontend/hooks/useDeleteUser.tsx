import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { userApi } from "@/lib/API";

export const useDeletUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userApi.deleteUser,
    onSuccess: () => {
      alert("user deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: () => {
      alert("user can't be deleted");
    },
  });
};
