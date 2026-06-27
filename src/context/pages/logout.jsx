import React, { useContext } from "react";
import { AuthContext } from "../authContext/authContext";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <h2>Logout Page</h2>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}