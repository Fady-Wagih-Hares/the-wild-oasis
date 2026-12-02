import { useSearchParams } from "react-router-dom";
import Select from "./Select";

const SortBy = ({ options }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSortedBy = searchParams.get("sortBy") || "";
  const handleChange = (event) => {
    searchParams.set("sortBy", event.target.value);
    setSearchParams(searchParams);
  };
  return (
    <Select
      options={options}
      type="white"
      onChange={handleChange}
      value={currentSortedBy}
    />
  );
};
export default SortBy;
