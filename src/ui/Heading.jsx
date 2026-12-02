import styled, { css } from "styled-components";
import { device } from "../styles/breakpoints";

// const test = css`
//   text-align: center;
//   ${10 > 5 && " background-color: yellow;"}
// `;
// passing props and use css function
const Heading = styled.h1`
  ${(props) =>
    props.as === "h1" &&
    css`
      font-size: 3rem;
      font-weight: 600;

      @media ${device.tablet} {
        font-size: 2.4rem;
      }
    `}
  ${(props) =>
    props.as === "h2" &&
    css`
      font-size: 2rem;
      font-weight: 600;

      @media ${device.tablet} {
        font-size: 1.8rem;
      }
    `}
  ${(props) =>
    props.as === "h3" &&
    css`
      font-size: 2rem;
      font-weight: 500;

      @media ${device.tablet} {
        font-size: 1.8rem;
      }
    `}
  ${(props) =>
    props.as === "h4" &&
    css`
      font-size: 3rem;
      font-weight: 600;
      text-align: center;

      @media ${device.tablet} {
        font-size: 2.4rem;
      }
    `}
  line-height:1.4;
`;

export default Heading;
