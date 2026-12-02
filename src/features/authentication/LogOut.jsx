import { HiArrowRightOnRectangle } from "react-icons/hi2";
import ButtonIcon from "./../../ui/ButtonIcon";
import { useLogOut } from "./useLogOut";
import SpinnerMini from "./../../ui/SpinnerMini";
const LogOut = () => {
  const { logOut, isPending } = useLogOut();
  return (
    <ButtonIcon disabled={isPending} onClick={logOut}>
      {!isPending ? <HiArrowRightOnRectangle /> : <SpinnerMini />}
    </ButtonIcon>
  );
};
export default LogOut;
