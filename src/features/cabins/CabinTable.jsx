// import { useQuery } from "@tanstack/react-query";
// import styled from "styled-components";
// import { getCabins } from "../../services/apiCabins";
import Spinner from "./../../ui/Spinner";

import CabinRow from "./CabinRow";
import { useCabins } from "./useCabins";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router-dom";
import Empty from "../../ui/Empty";

// const Table = styled.div`
//   border: 1px solid var(--color-grey-200);

//   font-size: 1.4rem;
//   background-color: var(--color-grey-0);
//   border-radius: 7px;
//   overflow: hidden;
// `;

// const TableHeader = styled.header`
//   display: grid;
//   grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
//   column-gap: 2.4rem;
//   align-items: center;

//   background-color: var(--color-grey-50);
//   border-bottom: 1px solid var(--color-grey-100);
//   text-transform: uppercase;
//   letter-spacing: 0.4px;
//   font-weight: 600;
//   color: var(--color-grey-600);
//   padding: 1.6rem 2.4rem;
// `;

const CabinTable = () => {
  const { isPending, cabins } = useCabins();
  const [searchParams] = useSearchParams();
  // console.log(x);
  // isPending V5 === isLoading V4
  // console.log(isPending);
  if (!cabins?.length) return <Empty resourceName="cabins" />;
  if (isPending) return <Spinner />;
  // 1.Filter Implementation
  const filterValue = searchParams.get("discount") || "all";
  // console.log(filterValue);
  let filteredCabins;
  if (filterValue === "all") filteredCabins = cabins;
  if (filterValue === "no-discount")
    filteredCabins = cabins.filter(
      (cabin) => !cabin.discount || Number(cabin.discount) === 0,
    );

  if (filterValue === "with-discount")
    filteredCabins = cabins.filter((cabin) => Number(cabin.discount) > 0);
  // 2.SortBy Implementation
  const sortBy = searchParams.get("sortBy") || "startDate-ascending";
  const [field, direction] = sortBy.split("-");
  const modifier = direction === "ascending" ? 1 : -1;
  const sortedCabins = filteredCabins.sort(
    (a, b) => (a[field] - b[field]) * modifier,
  );
  return (
    <Menus>
      <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Cabin</div>
          <div>Capacity</div>
          <div>Price</div>
          <div>Discount</div>
          <div></div>
        </Table.Header>
        {/* apply render props pattern
      1. pass data
      2. pass render function to tell the component how to render the data
      */}
        <Table.Body
          // data={cabins}
          // data={filteredCabins}
          data={sortedCabins}
          render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} />}
        />

        {/* {cabins.map((cabin) => (
        <CabinRow cabin={cabin} key={cabin.id} />
        ))} */}
      </Table>
    </Menus>
  );
};
export default CabinTable;
