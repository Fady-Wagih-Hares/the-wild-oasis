// this hook is releated with cabinfeature so it does not place in hooks folder

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteBooking as deleteBookingApi } from "../../services/apiBookings";

export function useDeleteBooking() {
  // making mutations with react query
  const queryClint = useQueryClient();
  const { isPending: isDeleting, mutate: deleteBooking } = useMutation({
    // mutationFn: (id) => deleteCabin(id),
    // we inputing the same value so we can write it like this
    mutationFn: deleteBookingApi,
    // refetching the data and update the UI ==> make invalidate then fetch again
    onSuccess: () => {
      toast.success("Booking Successfully Deleted");
      queryClint.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: (error) => toast.error(error.message),
  });
  return { isDeleting, deleteBooking };
}
