import React from "react";
import { Routes, Route } from "react-router-dom";
import Screen from "./context/pages/Screen";
import Logout from "./context/pages/logout";

const Stack = () => {
  return (
    <Routes>
      <Route path="/" element={<Screen />} />
      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
};

export default Stack;