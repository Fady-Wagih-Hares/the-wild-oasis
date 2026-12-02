import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signUp as signUpApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignUp() {
  const queryClient = useQueryClient();
  const { mutate: signUp, isPending } = useMutation({
    mutationFn: signUpApi,
    onSuccess: (newUserCreated) => {
      toast.success(
        "Account Has Been Created SuccessFully! Please Verify The New Account From The User 's Email Address",
      );
      //   queryClient.invalidateQueries();
    },
  });

  return { signUp, isPending };
}
