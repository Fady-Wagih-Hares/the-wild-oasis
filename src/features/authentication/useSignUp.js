import { useMutation } from "@tanstack/react-query";
import { signUp as signUpApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignUp() {
  const { mutate: signUp, isPending } = useMutation({
    mutationFn: signUpApi,
    onSuccess: (data) => {
      if (data?.needsEmailConfirmation) {
        toast.success(
          "Account created! Please check your email inbox to confirm your account before logging in.",
          { duration: 6000 },
        );
      } else {
        toast.success(
          "Account successfully created! You can now log in with your credentials.",
        );
      }
    },
    onError: (error) => {
      toast.error(
        error.message || "Could not create account. Please try again.",
        { duration: 6000 },
      );
    },
  });

  return { signUp, isPending };
}
