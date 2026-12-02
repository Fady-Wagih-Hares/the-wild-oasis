// import { useState } from "react";
import Button from "./../../ui/Button";
import CreateCabinForm from "./CreateCabinForm";
import Modal from "../../ui/Modal";
// import CabinTable from "./CabinTable-v1";

// make modal component with compound component pattern
const AddCabin = () => {
  return (
    // here modal will keep track which modal is open
    <div>
      <Modal>
        <Modal.Open opens="cabin-form">
          {/* pass in the button itself */}
          <Button variation="primary" size="medium">
            Add New Cabin
          </Button>
        </Modal.Open>
        <Modal.Window name="cabin-form">
          {/* placing the content itself */}
          <CreateCabinForm />
        </Modal.Window>
        {/* having multiple window in the same modal component */}
        {/* <Modal.Open opens="table">
        <Button variation="primary" size="medium">
        Show Table
        </Button>
        </Modal.Open>
        <Modal.Window name="table">
        <CabinTable />
        </Modal.Window> */}
      </Modal>
    </div>
  );
};

// const AddCabin = () => {
//   const [isOpenModal, setIsOpenModal] = useState(false);
//   return (
//     <div>
//       <Button
//         variation="primary"
//         size="medium"
//         onClick={() => setIsOpenModal((show) => !show)}>
//         Add New Cabin
//       </Button>
//       {isOpenModal && (
//         <Modal onClose={() => setIsOpenModal(false)}>
//           <CreateCabinForm onCloseModal={() => setIsOpenModal(false)} />
//         </Modal>
//       )}
//     </div>
//   );
// };
export default AddCabin;
