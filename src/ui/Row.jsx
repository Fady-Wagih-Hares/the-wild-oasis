import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;

  ${(props) =>
    props.type === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
      /* wraps the operations (filter / sort) below the heading when space runs out */
      flex-wrap: wrap;
      gap: 1.6rem;
    `}
  /* vertical is the default layout (when no type is passed) */
  ${(props) =>
    (!props.type || props.type === "vertical") &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}
`;

// Row.defaultProps = {
//   type: "vertical",
// };
export default Row;
