import { useContext ,useEffect} from "react";
import AuthContext from "../context/AuthContext";

const LogoutPage = () => {
  const { logoutUser } = useContext(AuthContext);

  // Call the logout function when the component mounts
  useEffect(() => {
    logoutUser();
  }, [logoutUser]);

  return (
    <div>
      <h1>Logging out...</h1>
    </div>
  );
}

export default LogoutPage;