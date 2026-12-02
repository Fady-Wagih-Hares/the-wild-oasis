import styled from "styled-components";
import Input from "./Input";
import { device } from "../styles/breakpoints";

const StyledFormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 24rem 1fr 1.2fr;
  gap: 2.4rem;

  padding: 1.2rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 1.2rem;
  }

  @media ${device.tabletLg} {
    grid-template-columns: 20rem 1fr 1fr;
    gap: 1.6rem;
  }

  /* label on top, field, then the error message below */
  @media ${device.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.8rem;
    align-items: stretch;
  }

  /* phones: action buttons share the full width */
  @media ${device.mobile} {
    &:has(button) > * {
      flex: 1 1 auto;
    }
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;
const FormRow = ({ label, error, children }) => {
  return (
    <StyledFormRow>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
};
export default FormRow;
