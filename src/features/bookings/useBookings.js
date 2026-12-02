import { useQuery, useQueryClient } from "@tanstack/react-query";

import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

export function useBookings() {
  // it similar to what we did with query invalidation
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  // Filter ServerSide Implementation
  const filterValue = searchParams.get("status");
  const filterOptions =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", value: filterValue };
  // : { field: "status", value: filterValue, method: "gte" };
  // SortingBy ServerSide Implementation
  const sortByRaw = searchParams.get("sortBy") || "startDate-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortByOptions = { field, direction };
  // Pagination calc the current page
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  // we going to use over time
  const {
    isPending,
    data: { bookings, count } = {},
    error,
  } = useQuery({
    // it needs to be an array or array with string like this | this cabin we will see it in react query devtools | queryKey=> identify each data with it and if u use it in any component the data will be read from the cache
    queryKey: ["bookings", filterOptions, sortByOptions, page], // dependency array of useQuery
    // function that responsible for querying | fetching the data from API | needs to return a promise
    queryFn: () => getBookings({ filterOptions, sortByOptions, page }),
  });
  // PreFetching
  /*
  1. u need queryClient
  2. call prefetch method
   */
  // in the context of pagination that means prefetching with react query means that we will prepare the next page before it actually displayed (it is saved in the cache) the purpose of doing that to make ux a bit better
  // also u can implement infinite quires for infinite scroll with react query see the docs
  const pageCount = Math.ceil(page / PAGE_SIZE);
  // next pagination prefetching
  if (page < pageCount)
    // not in the last page to avoid cache data that not exist
    queryClient.prefetchQuery({
      queryKey: ["bookings", filterOptions, sortByOptions, page + 1], //
      queryFn: () =>
        getBookings({ filterOptions, sortByOptions, page: page + 1 }),
    });
  // previous pagination prefetching
  if (page > 1)
    // not in the last page to avoid cache data that not exist
    queryClient.prefetchQuery({
      queryKey: ["bookings", filterOptions, sortByOptions, page - 1], //
      queryFn: () =>
        getBookings({ filterOptions, sortByOptions, page: page - 1 }),
    });
  return {
    isPending,
    bookings,
    error,
    count,
  };
}
