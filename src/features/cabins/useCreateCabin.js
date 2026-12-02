import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditCabin } from "../../services/apiCabins";

export function useCreateCabin() {
  const queryClient = useQueryClient();
  // using react query mutation ==> we will change something in subabase
  const { mutate: createCabin, isPending: isCreated } = useMutation({
    mutationFn: (newCabinData) => createEditCabin(newCabinData),
    onSuccess: () => {
      toast.success("New Cabin Was Created Successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });

      // reset the form after submitting
      //   reset();
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreated, createCabin };
}
