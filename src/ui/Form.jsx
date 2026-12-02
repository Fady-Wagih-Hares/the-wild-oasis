import styled, { css } from "styled-components";
import { device } from "../styles/breakpoints";

const Form = styled.form`
  ${(props) =>
    props.type === "regular" &&
    css`
      padding: 2.4rem 4rem;

      /* Box */
      /* background-color: var(--color-grey-0);
      border: 1px solid var(--color-grey-100);
      border-radius: var(--border-radius-md); */

      @media ${device.tablet} {
        padding: 1.6rem 0;
      }
    `}

  ${(props) =>
    props.type === "modal" &&
    css`
      max-width: 100%;
      background-color: var(--color-grey-0);
      border: 1px solid var(--color-grey-100);
      border-radius: var(--border-radius-md);
      padding-bottom: 1rem;

      @media ${device.tablet} {
        border: none;
        padding-bottom: 0;
      }
    `}
    
  overflow: hidden;
  font-size: 1.4rem;
  max-width: 100%;
`;
Form.defaultProps = { type: "regular" };
export default Form;
