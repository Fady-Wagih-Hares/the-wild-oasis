// this hook is releated with cabinfeature so it does not place in hooks folder

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCabin as deleteCabinApi } from "../../services/apiCabins";

export function useDeleteCabin() {
  // making mutations with react query
  const queryClint = useQueryClient();
  const { isPending: isDeleting, mutate: deleteCabin } = useMutation({
    // mutationFn: (id) => deleteCabin(id),
    // we inputing the same value so we can write it like this
    mutationFn: deleteCabinApi,
    // refetching the data and update the UI ==> make invalidate then fetch again
    onSuccess: () => {
      toast.success("Cabin Successfully Deleted");
      queryClint.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (error) => toast.error(error.message),
  });
  return { isDeleting, deleteCabin };
}
