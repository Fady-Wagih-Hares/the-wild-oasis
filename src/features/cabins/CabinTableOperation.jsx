import TableOperations from "./../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
// implement filter and sort operations
const CabinTableOperation = () => {
  return (
    <TableOperations>
      <Filter
        filterField="discount"
        options={[
          {
            value: "all",
            label: "All",
          },
          {
            value: "no-discount",
            label: "No Discount",
          },
          {
            value: "with-discount",
            label: "With Discount",
          },
        ]}
      />
      <SortBy
        options={[
          { value: "name-ascending", label: "Sort By Name From (A-Z)" },
          { value: "name-descending", label: "Sort By Name From (Z-A)" },
          {
            value: "regularPrice-ascending",
            label: "Sort By Price From (Low First)",
          },
          {
            value: "regularPrice-descending",
            label: "Sort By Price From (High first)",
          },
          {
            value: "maxCapacity-ascending",
            label: "Sort By Capacity From (Low first)",
          },
          {
            value: "maxCapacity-descending",
            label: "Sort By Capacity From (High first)",
          },
        ]}
      />
    </TableOperations>
  );
};
export default CabinTableOperation;
