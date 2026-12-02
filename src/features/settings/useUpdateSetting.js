import {
  // QueryClient,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
// import { createEditCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";
import { updateSetting as updateSettingApi } from "../../services/apiSettings";
export function useUpdateSetting() {
  const queryClient = useQueryClient();
  const { mutate: updateSetting, isPending: isUpdating } = useMutation({
    mutationFn: updateSettingApi,
    onSuccess: () => {
      toast.success(" Setting Successfully Updated");
      queryClient.invalidateQueries({ queryKey: ["settings"] });

      // reset the form after submitting
      //   reset();
    },
    onError: (err) => toast.error(err.message),
  });

  return { isUpdating, updateSetting };
}
