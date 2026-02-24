import React, { useState, useMemo } from "react";
import { CounterContext } from "./counterContext";
export const CounterProvider = ({ children }) => {
  const [count, SetCount] = useState(0);
  const increment = () => {
    SetCount((prev) => prev + 1);
  };
  const decrement = () => {
    SetCount((prev) => prev - 1);
  };
  const value = useMemo(() => {
    return { count, increment, decrement };
  }, [count]);
  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
};
