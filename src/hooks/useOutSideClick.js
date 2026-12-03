import { useEffect, useRef } from "react";

export function useOutSideClick(handler, listenCapturing = true) {
  // selecting the element of Modal
  const ref = useRef();
  // handling clicking outside the Modal => doing some DOM Manipulation

  useEffect(
    function () {
      function handleClickOutSideModal(e) {
        // using the selecting element here with useRef hook
        if (ref.current && !ref.current.contains(e.target)) {
          // console.log("Click OutSide");
          handler();
        }
      }
      // not listen for this event in bubbling phase but in the capture phase => as the event moves down the DOM tree not moves up ===> so we need to pass 3rd argument that will be (true) that make the event in capture phase
      document.addEventListener(
        "click",
        handleClickOutSideModal,
        listenCapturing,
      );
      // clean up the useEffect
      return () =>
        document.removeEventListener(
          "click",
          handleClickOutSideModal,
          listenCapturing,
        );
    },
    [handler, listenCapturing],
  );
  return ref;
}
