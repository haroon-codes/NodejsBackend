import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/lib/API";

export const useDeletUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userApi.deleteUser,
    onSuccess: () => {
      alert("user deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => {
      console.log(err?.message);
      alert("user can't be deleted");
    },
  });
};
