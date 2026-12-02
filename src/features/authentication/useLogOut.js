import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logOut as logOutApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";

export function useLogOut() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: logOut, isPending } = useMutation({
    mutationFn: logOutApi,
    onSuccess: () => {
      // remove all quires from react query cache
      queryClient.removeQueries();
      navigate("/login", { replace: true });
    },
  });
  return { logOut, isPending };
}
