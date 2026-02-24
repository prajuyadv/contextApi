import { useContext } from "react";
import { AuthContext } from "./context/authContext/authContext";

export default function Logout() {
  const { logout } = useContext(AuthContext);
  return (
    <div>
      <h2>Logout Page</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}