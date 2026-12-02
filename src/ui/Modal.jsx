import {
  cloneElement,
  createContext,
  useContext,
  // useEffect,
  // useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import styled from "styled-components";
import { useOutSideClick } from "../hooks/useOutSideClick";
import { device } from "../styles/breakpoints";

const StyledModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 3.2rem 4rem;
  transition: all 0.5s;
  /* never taller than the screen: long forms scroll inside the modal */
  max-height: calc(100dvh - 3.2rem);
  overflow-y: auto;

  @media ${device.tablet} {
    width: max-content;
    min-width: min(44rem, calc(100vw - 3.2rem));
    max-width: calc(100vw - 3.2rem);
    padding: 4.8rem 2rem 2.4rem;
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;
  transition: all 0.5s;
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;
  position: absolute;
  top: 1.2rem;
  right: 1.9rem;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    /* Sometimes we need both */
    /* fill: var(--color-grey-500);
    stroke: var(--color-grey-500); */
    color: var(--color-grey-500);
  }
`;
// implementing  compound component
// 1. create new context
const ModalContext = createContext();
// 2.Create parent component
function Modal({ children }) {
  // here we will track which widow is opened
  const [openName, setOpenName] = useState("");
  const close = () => setOpenName("");
  const open = setOpenName;
  return (
    <ModalContext.Provider value={{ openName, close, open }}>
      {children}
    </ModalContext.Provider>
  );
}
function Open({ children, opens: opensWidowName }) {
  const { open } = useContext(ModalContext);
  // adding function to the children => advanced react function called cloneElement | notice that do not overuse this technique
  // create new version of children but with new props
  return cloneElement(children, { onClick: () => open(opensWidowName) });
}
const Window = ({ children, name }) => {
  const { openName, close } = useContext(ModalContext);
  const ref = useOutSideClick(close);
  if (name !== openName) return null;
  return createPortal(
    <Overlay>
      <StyledModal ref={ref}>
        <Button onClick={close}>
          <HiXMark />
        </Button>
        <div>{cloneElement(children, { onCloseModal: close })}</div>
      </StyledModal>
    </Overlay>,
    // select where element to stay (which node)
    document.body,
  );
};

// 3. set a properties for modal
Modal.Open = Open;
Modal.Window = Window;
export default Modal;
