import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../../services/apiCabins";

export function useCabins() {
  // we going to use over time
  const {
    isPending,
    data: cabins,
    error,
  } = useQuery({
    // it needs to be an array or array with string like this | this cabin we will see it in react query devtools | queryKey=> identify each data with it and if u use it in any component the data will be read from the cache
    queryKey: ["cabins"],
    // function that responsible for querying | fetching the data from API | needs to return a promise
    queryFn: getCabins,
  });
  return {
    isPending,
    cabins,
    error,
  };
}
