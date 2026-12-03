import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  // useMutation ==> because there is actually changing in the server
  const { mutate: login, isPending: isLogin } = useMutation({
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (user) => {
      // store the user in react query cache
      // console.log(user);
      queryClient.setQueryData(["user"], user.user);
      navigate("/dashboard", { replace: true });
    },
    onError: (error) => {
      console.error("Error", error);
      const isConfirmationError = /not confirmed/i.test(error?.message);
      toast.error(
        isConfirmationError
          ? error.message
          : "Provided Email Or Password Are Incorrect",
      );
    },
  });

  return { login, isLogin };
}
