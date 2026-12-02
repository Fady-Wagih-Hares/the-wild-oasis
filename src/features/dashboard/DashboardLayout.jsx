import styled from "styled-components";
import { useRecentBookings } from "./useRecentBookings";
import Spinner from "./../../ui/Spinner";
import { useRecentStays } from "./useRecentStays";
import Statistics from "./Statistics";
import { useCabins } from "./../cabins/useCabins";
import SalesChart from "./SalesChart";
import DurationChart from "./DurationChart";
import TodayActivity from "../check-in-out/TodayActivity";
import { device } from "../../styles/breakpoints";
const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;

  /* charts must be allowed to shrink inside grid cells */
  & > * {
    min-width: 0;
  }

  /* stats stay in one row, "Today" and the pie chart get full-width rows */
  @media ${device.tabletLg} {
    grid-template-rows: auto;
  }

  /* stats become a 2 x 2 grid */
  @media ${device.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.6rem;
  }

  /* phones: everything in a single column */
  @media ${device.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const DashboardLayout = () => {
  const { isPending: isPendingBookings, bookings } = useRecentBookings();
  const {
    isPending: isPendingStays,

    confirmedStays,
    numDays,
  } = useRecentStays();
  const { cabins, isPending: isPendingCabins } = useCabins();
  // console.log(bookings);
  if (isPendingBookings || isPendingStays || isPendingCabins)
    return <Spinner />;
  return (
    <StyledDashboardLayout>
      <Statistics
        bookings={bookings}
        confirmedStays={confirmedStays}
        numDays={numDays}
        cabinCount={cabins.length}
      />
      <TodayActivity />
      <DurationChart confirmedStays={confirmedStays} />

      <SalesChart bookings={bookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
};
export default DashboardLayout;
