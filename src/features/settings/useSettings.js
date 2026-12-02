import { useQuery } from "@tanstack/react-query";
import { getSettings } from "../../services/apiSettings";
export function useSettings() {
  const {
    isPending,
    error,
    data: settings,
  } = useQuery({
    // uniquely identify the query in cache
    queryKey: ["settings"],
    queryFn: getSettings,
  });
  return { isPending, error, settings };
}
