import styled from "styled-components";
import Tag from "./../../ui/Tag";
import { Flag } from "./../../ui/Flag";
import Button from "./../../ui/Button";
import { Link } from "react-router-dom";
import CheckoutButton from "./CheckoutButton";
import { device } from "../../styles/breakpoints";

const Guest = styled.div`
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`;

const StyledTodayItem = styled.li`
  display: grid;
  grid-template-columns: 9rem 2rem 1fr 7rem 9rem;
  gap: 1.2rem;
  align-items: center;

  font-size: 1.4rem;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--color-grey-100);

  &:first-child {
    border-top: 1px solid var(--color-grey-100);
  }

  /* phones: two compact lines
     [flag] [guest name ......] [tag]
            [n nights ........] [button] */
  @media ${device.mobile} {
    grid-template-columns: 2rem minmax(0, 1fr) auto;
    grid-template-areas:
      "flag guest tag"
      "flag nights action";
    column-gap: 1.2rem;
    row-gap: 0.4rem;
    padding: 1.2rem 0;

    & > span {
      grid-area: tag;
      justify-self: end;
    }
    & > img {
      grid-area: flag;
    }
    & > ${Guest} {
      grid-area: guest;
    }
    & > div:nth-of-type(2) {
      grid-area: nights;
      color: var(--color-grey-500);
      font-size: 1.3rem;
    }
    & > a,
    & > button {
      grid-area: action;
      justify-self: end;
    }
  }
`;

const TodayItem = ({ activity }) => {
  const { id, guests, numNights, status } = activity;
  return (
    <StyledTodayItem>
      {status === "unconfirmed" && <Tag type="green">Arriving</Tag>}
      {status === "checked-in" && <Tag type="blue">Departing</Tag>}
      <Flag src={guests.countryFlag} alt={`Flag Of ${guests.country}`} />
      <Guest>{guests.fullName}</Guest>
      <div>{numNights} Nights</div>

      {status === "unconfirmed" && (
        <Button
          size="small"
          variation="primary"
          as={Link}
          to={`/check-in/${id}`}>
          Check In
        </Button>
      )}
      {status === "checked-in" && <CheckoutButton bookingId={id} />}
    </StyledTodayItem>
  );
};
export default TodayItem;
