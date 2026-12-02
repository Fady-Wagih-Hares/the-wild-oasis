import BookingDetail from "../features/bookings/BookingDetail";

const Booking = () => {
  // the pages not fetch any data and not have side effects ==> it is a rule it makes pages a lot cleaner
  return <BookingDetail />;
};
export default Booking;
