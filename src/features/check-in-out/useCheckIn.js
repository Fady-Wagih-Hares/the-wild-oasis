import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const useCheckIn = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: checkIn, isPending: isCheckedIn } = useMutation({
    mutationFn: ({ bookingId, breakfast }) =>
      updateBooking(bookingId, {
        status: "checked-in",
        isPaid: true,
        ...breakfast,
      }),
    //   the data will return from mutation function so we use it in onSuccess
    onSuccess: (data) => {
      toast.success(`Booking #${data.id} Successfully Checked In`);
      //   pass query key or pass an object with active:true
      queryClient.invalidateQueries({
        active: true,
      });
      navigate("/");
    },
    onError: () => toast.error("There Was An Error While Checking In"),
  });
  return { checkIn, isCheckedIn };
};
export default useCheckIn;
