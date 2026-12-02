import styled from "styled-components";
import { useUser } from "./../features/authentication/useUser";
import Spinner from "./Spinner";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const FullPage = styled.div`
  height: 100dvh;
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  align-items: center;
`;
const ProtectedRoute = ({ children }) => {
  // u can call it in the useEffect or handle Function not on the top level of the component
  const navigate = useNavigate();
  // 1. load authenticated user
  const { isPending, isAuthenticated } = useUser();

  //   2. if there is no authenticated user redirect the user to /login page
  useEffect(
    function () {
      // while loading the user is not Authenticated also
      if (!isAuthenticated && !isPending) navigate("/login");
    },
    [isAuthenticated, isPending, navigate],
  );

  //   3. while loading, show spinner
  if (isPending)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  //  4. if there is authenticated user render the app
  if (isAuthenticated) return children;
};
export default ProtectedRoute;
