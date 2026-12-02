import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";

import toast from "react-hot-toast";

const useCheckOut = () => {
  const queryClient = useQueryClient();
  const { mutate: checkOut, isPending: isCheckedOut } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "checked-out",
      }),
    //   the data will return from mutation function so we use it in onSuccess
    onSuccess: (data) => {
      toast.success(`Booking #${data.id} Successfully Checked Out`);
      //   pass query key or pass an object with active:true
      queryClient.invalidateQueries({
        active: true,
      });
    },
    onError: () => toast.error("There Was An Error While Checking Out"),
  });
  return { checkOut, isCheckedOut };
};
export default useCheckOut;
