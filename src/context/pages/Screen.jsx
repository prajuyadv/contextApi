import React, { useContext, useEffect } from "react";
import { AuthContext } from "../authContext/authContext";
import { CounterContext } from "../counterContext/counterContext";
import { useNavigate } from "react-router-dom";
const Screen = () => {
    const navigate = useNavigate();
  const { count, increment, decrement } = useContext(CounterContext);
  const { user, login } = useContext(AuthContext);
  useEffect(() => {
    if (user) {
   navigate("/logout");
    }
  }, [user,navigate]);
  return (
    <div>
          <h1>{count}</h1>
          <button onClick={increment}>  Increment</button>
          <button onClick={decrement} > Decrement</button>
          <button onClick={login}> Login </button>
   </div>
  );
};

export default Screen;
