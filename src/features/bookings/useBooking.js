import { useQuery } from "@tanstack/react-query";
import { getBooking } from "../../services/apiBookings";
import { useParams } from "react-router-dom";

export function useBooking() {
  // get the params from url if it exist
  const { bookingId } = useParams();

  // we going to use over time
  const {
    isPending,
    data: booking,
    error,
  } = useQuery({
    // it needs to be an array or array with string like this | this cabin we will see it in react query devtools | queryKey=> identify each data with it and if u use it in any component the data will be read from the cache
    queryKey: ["booking", bookingId],
    // function that responsible for querying | fetching the data from API | needs to return a promise
    queryFn: () => getBooking(bookingId),
    // if react query fails in fetching it will try 3 times to fetch the data ==> that makes non sense (if it fails 3 times to fetch that might been there was not data in the first place so it is no point on retrying)
    retry: false,
  });
  return {
    isPending,
    booking,
    error,
  };
}
